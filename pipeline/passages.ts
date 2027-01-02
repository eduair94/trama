import { load } from 'cheerio';
import type { AnyNode } from 'domhandler';
import type { Source } from '@/lib/processes';
import { all, now, run, transaction } from '@/lib/db';
import { today } from '@/lib/dates';
import { SITE } from '@/lib/site';
import { fetchText, mapLimit } from './http';

/** Where the job asks for the pages: on the server, the site itself without going out to the internet. */
const SELF = () => (process.env.TRAMA_SELF || SITE.url).replace(/\/$/, '');

export interface Piece {
  heading: string;
  anchor: string;
  text: string;
  sources: Source[];
}

/** A piece longer than this says several things, and only one of them answers. */
const LONG = 1300;
/**
 * What is in a page and is not what the page says: controls, drawings, cards that lead to another page, and what somebody
 * told us and nobody confirmed.
 */
const NOT_TEXT =
  '[data-chrome], nav, form, button, script, style, svg, template, [hidden], [aria-hidden=true], [data-nosnippet], .entry, .sr-only';
/** Boxes that many pages repeat (components/blocks.tsx). In every page, they would answer every question. */
const REPEATED = new Set([
  'Si está pasando ahora',
  'Para saber más',
  'Si este tema te toca de cerca',
  'Si es urgente',
  'En esta página',
  'También puede servirte',
  'Temas cercanos',
]);
/** What a page says about itself: it is read with the page, and answers no question about its subject. */
const ABOUT_ITSELF = /^(?:De dónde sale|Fuentes|Qué es esta (?:ficha|página|guía|lista)|Antes de elegir)$/;
/** A text in more pages than this belongs to none of them. */
const TOO_MANY = 3;
const BLOCK = new Set(
  'address article aside blockquote caption dd details div dl dt fieldset figcaption figure footer h4 h5 h6 header hr li main ol p pre section summary table tbody tfoot thead tr ul'.split(
    ' ',
  ),
);
const tidy = (text: string) =>
  text
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .replace(/ ([,.;:)])/g, '$1')
    .trim();

/** Whole lines together, up to `LONG`. A line longer than that is cut at the end of a sentence. */
function pack(text: string) {
  const parts: string[] = [];
  const lines = text
    .split('\n')
    .flatMap((line) => (line.length > LONG ? (line.match(/[^.]+(?:\.(?!\s)[^.]*)*\.?\s*/g) ?? [line]) : [line]));
  for (const line of lines) {
    const last = parts.at(-1);
    if (last !== undefined && last.length + line.length < LONG) parts[parts.length - 1] = `${last}\n${line.trim()}`;
    else parts.push(line.trim());
  }
  return parts.filter(Boolean);
}

/** What a page of the site says, by its titles, as a visitor gets it. */
export function piecesOf(html: string): { title: string; pieces: Piece[] } {
  const $ = load(html);
  const main = $('main').first();
  const title = main.find('h1').first().text().trim();
  main.find(NOT_TEXT).remove();
  main.find('section, details').each((_, box) => {
    if (REPEATED.has($(box).children('h2, h3, summary').first().text().trim())) $(box).remove();
  });
  main.find('h1').remove();

  const found: { heading: string; anchor: string; text: string; sources: Source[] }[] = [];
  let section = '';
  let current = { heading: '', anchor: '', text: '', sources: [] as Source[] };
  const open = (heading: string, anchor: string) => {
    found.push(current);
    current = { heading, anchor, text: '', sources: [] };
  };
  const walk = (node: AnyNode) => {
    if (node.type === 'text') {
      current.text += node.data.replace(/\s+/g, ' ');
      return;
    }
    if (node.type !== 'tag') return;
    const element = $(node);
    const name = node.tagName;
    if (name === 'h2' || name === 'h3') {
      const words = tidy(element.text());
      const anchor = element.attr('id') ?? element.closest('[id]').not('main').attr('id') ?? '';
      if (name === 'h2') section = words;
      open(name === 'h3' && section && section !== words ? `${section}: ${words}` : words, anchor);
      return;
    }
    if (name === 'br') current.text += '\n';
    // The mark of a source in a page of /temas: a number that leads to the list at its end.
    const mark = name === 'a' && /^#fuente-[a-z0-9-]+$/.exec(element.attr('href') ?? '')?.[0];
    const proof = mark ? main.find(mark).find('a').first() : element;
    if (name === 'a' && /\bexternal\b/.test(proof.attr('rel') ?? '') && proof.attr('data-aside') === undefined) {
      const url = proof.attr('href')!;
      const words = tidy(proof.text());
      if (words && !current.sources.some((source) => source.url === url)) current.sources.push({ name: words, url });
    }
    if (mark) return;
    if (BLOCK.has(name)) current.text += '\n';
    node.children.forEach(walk);
    if (name === 'td' || name === 'th') current.text += ' | ';
    // A narrow table repeats the name of the column inside the cell.
    if (name === 'span') current.text += ' ';
    if (BLOCK.has(name)) current.text += '\n';
  };
  main.toArray().forEach(walk);
  found.push(current);
  return {
    title,
    pieces: found.flatMap(({ heading, anchor, text, sources }) =>
      pack(tidy(text.replace(/ \| (?=\n|$)/g, ''))).map((part) => ({ heading, anchor, text: part, sources: sources.slice(0, 12) })),
    ),
  };
}

/**
 * The pages worth reading: not the people, the lists that only narrow another one, nor the issues, which repeat the
 * stories. The guides of /que-hacer say other things to each of their two readers. More than a thousand studies would bury
 * the pages that help: `find_research` looks for them.
 */
const isRead = (path: string) =>
  (!path.includes('?') || path.startsWith('/que-hacer/')) &&
  !/^\/(?:psiquiatras\/(?!mapa$)|investigacion\/trabajos\/|trabajo\/|boletin\/|buscar|asistente|cuenta)/.test(path);
/** What is due changes with the day, without anybody touching the page. */
const DAILY = /^\/(?:$|seguimiento|trabajo$)/;

const AT_ONCE = 3;
type Get = (path: string) => Promise<string>;
const ask: Get = (path) => fetchText(`${SELF()}${path}`);

/**
 * Reads what changed: every page when the site has a new version, and a story when its text did. A page that fails keeps
 * what it said, and is asked for again next time.
 */
export async function index(get: Get = ask) {
  const { commit } = JSON.parse(await get('/api/health')) as { commit: string };
  const map = load(await get('/sitemap.xml'), { xml: true });
  const pages = map('url')
    .toArray()
    .map((entry) => {
      const { pathname, search } = new URL(map(entry).find('loc').text());
      const version = [commit, map(entry).find('lastmod').text(), DAILY.test(pathname) && today()].filter(Boolean).join(' ');
      return { path: pathname + search, version };
    })
    .filter(({ path }) => isRead(path));
  // A sitemap without pages is a fault of the site, and no reason to forget what it says.
  if (!pages.length) throw new Error('El mapa del sitio vino sin páginas');

  const known = new Map(
    all<{ path: string; version: string }>('SELECT path, version FROM pages_read').map((row) => [row.path, row.version]),
  );
  const changed = pages.filter(({ path, version }) => known.get(path) !== version || !commit);
  const failed: string[] = [];
  let pieces = 0;
  await mapLimit(changed, AT_ONCE, async ({ path, version }) => {
    try {
      const page = piecesOf(await get(path));
      if (!page.title) throw new Error('sin título');
      keep(path, version, page);
      pieces += page.pieces.length;
    } catch (error) {
      failed.push(`${path}: ${(error as Error).message}`);
    }
  });
  const there = new Set(pages.map(({ path }) => path));
  const gone = [...known.keys()].filter((path) => !there.has(path));
  for (const path of gone) transaction(() => forget(path));
  const lines = [
    `índice: ${pages.length} páginas, ${changed.length - failed.length} leídas (${pieces} pasajes), ${gone.length} que ya no están`,
    ...failed.slice(0, 5),
  ];
  // Said by many pages, it would answer with any of them.
  run(
    `DELETE FROM passages_fts WHERE rowid IN (SELECT id FROM passages WHERE text IN
        (SELECT text FROM passages GROUP BY text HAVING count(DISTINCT path) > ?))`,
    TOO_MANY,
  );
  // One page can fail while a story is being withdrawn; many is the site, or this reader.
  if (failed.length > Math.max(3, changed.length / 10)) throw new Error(lines.join('\n'));
  return lines;
}

function forget(path: string) {
  run('DELETE FROM passages_fts WHERE rowid IN (SELECT id FROM passages WHERE path = ?)', path);
  run('DELETE FROM pages_read WHERE path = ?', path);
}
export const keep = (path: string, version: string, { title, pieces }: ReturnType<typeof piecesOf>) =>
  transaction(() => {
    forget(path);
    run('INSERT INTO pages_read (path, version, title, read_at) VALUES (?, ?, ?, ?)', path, version, title, now());
    for (const { heading, anchor, text, sources } of pieces) {
      const { lastInsertRowid } = run(
        'INSERT INTO passages (path, heading, anchor, text, sources) VALUES (?, ?, ?, ?, ?)',
        path,
        heading,
        anchor,
        text,
        JSON.stringify(sources),
      );
      if (!ABOUT_ITSELF.test(heading))
        run('INSERT INTO passages_fts (rowid, title, heading, text) VALUES (?, ?, ?, ?)', lastInsertRowid, title, heading, text);
    }
  });
