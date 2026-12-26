import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { allArticles, ARTICLES_READ, type Article } from '@/lib/articles';
import { all, now, run, transaction } from '@/lib/db';
import { SITE } from '@/lib/site';
import { problemsOfArticle, readArticle } from './article-check';
import { fetchBytes, fetchJson, mapLimit } from './http';

/*
 * Brings the pages of /temas from their files to the database. The files live in the repository, so each page has its
 * history and is undone like anything else; the site reads the database, so a new page needs no build and no restart.
 */

export const FOLDER = 'content/temas';
const IMAGES = 'imagenes/';
const isArticle = (path: string) => /^[a-z0-9-]+\.json$/.test(path);
const isImage = (path: string) => /^imagenes\/[a-z0-9-]+\.webp$/.test(path);
const slugOf = (path: string) => path.replace(/\.json$/, '');

export interface Files {
  list: { path: string; sha: string }[];
  read: (path: string) => Uint8Array | Promise<Uint8Array>;
}

/** The name git gives to these bytes. */
export const gitSha = (bytes: Uint8Array) => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');

export function fromFolder(folder = FOLDER): Files {
  const names = (inside: string) =>
    existsSync(join(folder, inside)) ? readdirSync(join(folder, inside)).map((name) => inside + name) : [];
  const read = (path: string) => readFileSync(join(folder, path));
  return {
    list: [...names(''), ...names(IMAGES)]
      .filter((path) => isArticle(path) || isImage(path))
      .map((path) => ({ path, sha: gitSha(read(path)) })),
    read,
  };
}

const REPO = new URL(SITE.repo).pathname.slice(1);
/** What `main` has now. Nothing here needs a key: the repository is public. */
export async function fromRepository(): Promise<Files> {
  const { tree, truncated } = await fetchJson<{ tree: { path: string; type: string; sha: string }[]; truncated: boolean }>(
    `https://api.github.com/repos/${REPO}/git/trees/${encodeURIComponent(`main:${FOLDER}`)}?recursive=1`,
  );
  if (truncated) throw new Error('GitHub no mandó la lista entera de temas');
  return {
    list: tree.filter(({ path, type }) => type === 'blob' && (isArticle(path) || isImage(path))).map(({ path, sha }) => ({ path, sha })),
    read: async (path) => new Uint8Array(await fetchBytes(`https://raw.githubusercontent.com/${REPO}/main/${FOLDER}/${path}`)),
  };
}

const MAX_IMAGE_BYTES = 400_000;
/** Width and height of a WebP, from its header. */
export function webpSize(bytes: Uint8Array) {
  const view = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  // Shorter than its own header: it was cut.
  if (view.length < 30) return undefined;
  if (view.toString('latin1', 0, 4) !== 'RIFF' || view.toString('latin1', 8, 12) !== 'WEBP') return undefined;
  switch (view.toString('latin1', 12, 16)) {
    case 'VP8 ':
      return { width: view.readUInt16LE(26) & 0x3fff, height: view.readUInt16LE(28) & 0x3fff };
    case 'VP8L': {
      const bits = view.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    case 'VP8X':
      return { width: view.readUIntLE(24, 3) + 1, height: view.readUIntLE(27, 3) + 1 };
    default:
      return undefined;
  }
}
function problemOfImage(bytes: Uint8Array) {
  const size = webpSize(bytes);
  if (!size) return 'no es una imagen WebP';
  if (bytes.length > MAX_IMAGE_BYTES) return `pesa ${Math.round(bytes.length / 1000)} KB: el máximo es ${MAX_IMAGE_BYTES / 1000}`;
  if (size.width < 640) return `mide ${size.width} px de ancho: hacen falta 640`;
  return undefined;
}

/** A check that breaks on what somebody wrote says no to that file, and the others go on. */
function problemsBy(look: () => string[]) {
  try {
    return look();
  } catch (error) {
    return [`no se pudo revisar: ${(error as Error).message}.`];
  }
}

/** Everything wrong with the files of a folder, by file. */
export async function check(files: Files) {
  const problems = new Map<string, string[]>();
  const articles: Article[] = [];
  const images = new Set<string>();
  for (const { path } of files.list) {
    const bytes = await files.read(path);
    if (isImage(path)) {
      const problem = problemOfImage(bytes);
      if (problem) problems.set(path, [problem]);
      images.add(path.slice(IMAGES.length));
      continue;
    }
    const read = readArticle(slugOf(path), new TextDecoder().decode(bytes));
    if (read.article) articles.push(read.article);
    else problems.set(path, read.problems);
  }
  const slugs = new Set(files.list.filter(({ path }) => isArticle(path)).map(({ path }) => slugOf(path)));
  for (const article of articles) {
    const found = problemsBy(() => problemsOfArticle(article, { slugs, images, others: articles }));
    if (found.length) problems.set(`${article.slug}.json`, found);
  }
  return { articles, problems };
}

const setFile = (path: string, sha: string, error = '') =>
  run(
    'INSERT INTO article_files (path, sha, error) VALUES (?1, ?2, ?3) ON CONFLICT (path) DO UPDATE SET sha = ?2, error = ?3',
    path,
    sha,
    error,
  );
function saveArticle({ slug, ...doc }: Article) {
  run(
    `INSERT INTO articles (slug, heading, description, category, published_on, checked_on, doc, loaded_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
     ON CONFLICT (slug) DO UPDATE SET heading = ?2, description = ?3, category = ?4, published_on = ?5, checked_on = ?6, doc = ?7, loaded_at = ?8`,
    slug,
    doc.heading,
    doc.description,
    doc.category,
    doc.publishedOn,
    doc.checkedOn,
    JSON.stringify(doc),
    now(),
  );
}
function saveImage(file: string, sha: string, bytes: Uint8Array) {
  const { width, height } = webpSize(bytes)!;
  run(
    `INSERT INTO article_images (file, sha, width, height, bytes) VALUES (?1, ?2, ?3, ?4, ?5)
     ON CONFLICT (file) DO UPDATE SET sha = ?2, width = ?3, height = ?4, bytes = ?5`,
    file,
    sha,
    width,
    height,
    bytes,
  );
}

/**
 * Brings what changed. A page that fails a check is not published, and one that was already there stays as it was; its
 * file is tried again each time, because the code it waits for may have come. A file that is gone takes its page away,
 * unless it only changed its name and the new one is not here yet.
 */
export async function loadArticles(files: Files) {
  const known = new Map(
    all<{ path: string; sha: string; error: string }>('SELECT path, sha, error FROM article_files').map((file) => [file.path, file]),
  );
  const listed = new Set(files.list.map(({ path }) => path));
  const gone = [...known.keys()].filter((path) => !listed.has(path));
  // A list that came half empty is a failure of somebody else, not an order to withdraw the pages.
  if (gone.length > 3 && gone.length > known.size / 2) throw new Error(`la lista de temas perdió ${gone.length} de ${known.size} archivos`);

  const lines: string[] = [];
  const changed = files.list.filter(({ path, sha }) => known.get(path)?.sha !== sha || known.get(path)?.error);
  const came = await mapLimit(changed, 4, async (file) => {
    try {
      const bytes = await files.read(file.path);
      // GitHub keeps a copy for some minutes: the new one comes in the next run.
      if (gitSha(bytes) !== file.sha) throw new Error('todavía llega la versión anterior');
      return { ...file, bytes };
    } catch (error) {
      lines.push(`${file.path}: no se pudo bajar (${(error as Error).message})`);
      return undefined;
    }
  });
  const ready = came.filter((file) => file !== undefined);
  const complete = ready.length === changed.length;

  const refuse = (path: string, sha: string, problems: string[]) => {
    // What it lacks may be in a file that did not arrive: nobody is told until all of them do.
    if (complete) setFile(path, sha, problems.join('\n'));
    lines.push(`${path}: NO SE PUBLICA. ${problems.join(' ')}`);
  };
  for (const { path, sha, bytes } of ready.filter(({ path }) => isImage(path))) {
    const problem = problemOfImage(bytes);
    if (problem) refuse(path, sha, [problem]);
    else
      transaction(() => {
        saveImage(path.slice(IMAGES.length), sha, bytes);
        setFile(path, sha);
      });
  }

  const read = ready
    .filter(({ path }) => isArticle(path))
    .map((file) => {
      const text = new TextDecoder().decode(file.bytes);
      return { ...file, text, ...readArticle(slugOf(file.path), text) };
    });
  const images = new Set(all<{ file: string }>('SELECT file FROM article_images').map(({ file }) => file));
  const stored = allArticles().filter(({ slug }) => listed.has(`${slug}.json`));
  const refused = new Map(read.filter(({ article }) => !article).map(({ path, problems }) => [path, problems]));
  const isStored = ({ slug }: { slug: string }) => stored.some((one) => one.slug === slug);
  // Those that readers already have go first: when two compete, the new one is refused.
  const coming = read.flatMap(({ article }) => article ?? []).sort((one, other) => Number(isStored(other)) - Number(isStored(one)));
  // One that is refused is not there for the others to lead to: they are looked at again without it.
  for (let before = -1; before < refused.size;) {
    before = refused.size;
    const left = coming.filter(({ slug }) => !refused.has(`${slug}.json`));
    const slugs = new Set([...stored, ...left].map(({ slug }) => slug));
    // Of one whose new version was refused, readers still have the one before.
    const others = stored.filter(({ slug }) => !left.some((one) => one.slug === slug));
    for (const article of left) {
      const found = problemsBy(() => problemsOfArticle(article, { slugs, images, others }));
      if (found.length) refused.set(`${article.slug}.json`, found);
      else others.push(article);
    }
  }
  for (const { path, sha, article } of read) {
    const found = refused.get(path);
    if (!article || found) {
      refuse(path, sha, found ?? []);
      continue;
    }
    transaction(() => {
      saveArticle(article);
      setFile(path, sha);
    });
    lines.push(`${path}: publicada`);
  }

  const waitsFor = (slug: string) =>
    !complete ||
    read.some(({ path, text, article }) => refused.has(path) && (article ? article.formerly?.includes(slug) : text.includes(`"${slug}"`)));
  const kept = gone.filter((path) => isArticle(path) && waitsFor(slugOf(path)));
  for (const path of gone.filter((path) => isArticle(path) && !kept.includes(path)))
    transaction(() => {
      run('DELETE FROM articles WHERE slug = ?', slugOf(path));
      run('DELETE FROM article_files WHERE path = ?', path);
      lines.push(`${path}: retirada`);
    });
  // A picture leaves after the last page that shows it.
  const shown = new Set(
    allArticles().flatMap(({ sections }) =>
      sections.flatMap(({ blocks }) => blocks.flatMap((one) => (one.type === 'image' ? one.file : []))),
    ),
  );
  for (const path of gone.filter((path) => isImage(path) && !shown.has(path.slice(IMAGES.length))))
    transaction(() => {
      run('DELETE FROM article_images WHERE file = ?', path.slice(IMAGES.length));
      run('DELETE FROM article_files WHERE path = ?', path);
      lines.push(`${path}: retirada`);
    });
  for (const path of kept) lines.push(`${path}: sigue publicada hasta que llegue la que la reemplaza`);
  if (complete) run('INSERT INTO settings (name, value) VALUES (?1, ?2) ON CONFLICT (name) DO UPDATE SET value = ?2', ARTICLES_READ, now());
  return lines;
}

/** What the job runs. From its first time on, `ARTICLES_READ` tells how long the pages have not come. */
export async function bringArticles() {
  run('INSERT OR IGNORE INTO settings (name, value) VALUES (?, ?)', ARTICLES_READ, now());
  return loadArticles(await fromRepository());
}
