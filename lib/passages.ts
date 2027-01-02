import { all, get } from './db';
import { isMissing } from './missing';
import type { Source } from './processes';
import { plain } from './text';
import { alsoCalled, root, stem, tellingOf } from './words';

/*
 * What the pages of the site say, in pieces small enough to quote. The `index` job (pipeline/passages.ts) reads the pages
 * as a visitor gets them. No psychiatrist is in here: people are looked up in `lib/psychiatrists.ts`, so whoever is taken
 * out leaves with the next deploy and not when an index is made again.
 */

export interface Passage {
  /** Address of the page inside the site, with the place in it when it has one. */
  href: string;
  title: string;
  heading: string;
  text: string;
  /** What that part of the page links as its proof. */
  sources: Source[];
}
interface Row {
  id: number;
  path: string;
  title: string;
  heading: string;
  anchor: string;
  text: string;
  sources: string;
  /** SQLite's own measure: the lower, the better it fits. */
  rank: number;
}
const read = ({ path, anchor, title, heading, text, sources }: Row): Passage => ({
  href: anchor ? `${path}#${anchor}` : path,
  title,
  heading,
  text,
  sources: JSON.parse(sources) as Source[],
});

const quoted = (word: string) => `"${word.replaceAll('"', '')}"`;
/** Any of the words, by how they start, and what else the pages call them. A root is in more places, so it counts less by itself. */
const queryOf = (words: string[]) =>
  words
    .flatMap((word) =>
      (word.length > 3 ? [`${quoted(stem(word))}*`, `${quoted(root(word))}*`] : [quoted(word)]).concat(alsoCalled(word).map(quoted)),
    )
    .join(' OR ');
/** What a word that names no page weighs beside one that does: «cierran» is only how somebody talks. */
const TALK = 0.3;
const weightOf = (word: string) =>
  get('SELECT 1 FROM passages_fts WHERE passages_fts MATCH ? LIMIT 1', `{title} : (${queryOf([word])})`) ? 1 : TALK;
const weighted = (word: string) => ({ weight: weightOf(word), options: [word.length > 3 ? root(word) : word, ...alsoCalled(word)] });
/** How much of the words it has, from 0 to 1. SQLite likes one rare word in a short piece more than all of them in a long one. */
const shareOf = ({ title, heading, text }: Row, words: ReturnType<typeof weighted>[]) => {
  const said = ` ${plain(`${title} ${heading} ${text}`).replace(/[^a-z0-9]+/g, ' ')} `;
  const has = (word: string) => said.includes(word.length > 3 ? ` ${word}` : ` ${word} `);
  let [found, whole] = [0, 0];
  for (const { weight, options } of words) {
    whole += weight;
    if (options.some(has)) found += weight;
  }
  return found / whole;
};

/** The second side of a guide is kept with what follows its "?". */
function isGone(path: string) {
  const [page = '', search] = path.split('?');
  return isMissing(page, new URLSearchParams(search));
}
/** A story whose text changed after its page was read. */
const isOld = (path: string) =>
  path.startsWith('/noticias/') &&
  Boolean(
    get('SELECT 1 FROM stories JOIN pages_read ON path = ? WHERE slug = ? AND updated_at > read_at', path, path.slice('/noticias/'.length)),
  );

/** The pages of one kind have the same sections, as "Cuándo conviene consultar": after two of them, the others give way. */
const ALIKE = 2;
function takingTurns(rows: Row[]): Row[] {
  const seen = new Map<string, number>();
  const first: Row[] = [];
  const later: Row[] = [];
  for (const row of rows) {
    const section = `${row.path.split('/')[1]} ${row.heading}`;
    const before = seen.get(section) ?? 0;
    seen.set(section, before + 1);
    (row.heading && before >= ALIKE ? later : first).push(row);
  }
  return [...first, ...later];
}

const CANDIDATES = 150;
/** The pieces that answer best, at most `each` of one page. */
export function findPassages(q: string, limit = 8, each = 2): Passage[] {
  const words = tellingOf(q, 12);
  if (!words.length) return [];
  // Rank the index alone before fetching text and sources. The index job writes both tables in one transaction.
  const rows = all<Row>(
    `SELECT p.id, p.path, r.title, p.heading, p.anchor, p.text, p.sources, best.rank
     FROM (SELECT rowid, bm25(passages_fts, 5, 4, 1) rank FROM passages_fts
           WHERE passages_fts MATCH ? ORDER BY rank, rowid LIMIT ?) best
     JOIN passages p ON p.id = best.rowid JOIN pages_read r ON r.path = p.path
     ORDER BY best.rank, p.id`,
    queryOf(words),
    CANDIDATES,
  );
  if (!rows.length) return [];
  const weights = words.map(weighted);
  const taken = new Map<string, number>();
  const best = rows.map((row) => ({ ...row, rank: row.rank * shareOf(row, weights) })).sort((a, b) => a.rank - b.rank);
  const found = best.filter(({ path }) => {
    const before = taken.get(path) ?? 0;
    // A story withdrawn or corrected since the pages were read is not quoted.
    if (before >= each || (!before && (isGone(path) || isOld(path)))) return false;
    taken.set(path, before + 1);
    return true;
  });
  return takingTurns(found).slice(0, limit).map(read);
}

/** The addresses that were read, for whoever wants them all. */
export const pagesRead = () => all<{ path: string }>('SELECT path FROM pages_read ORDER BY path').map(({ path }) => path);

/** Whether the pages were ever read: not in a new database, until the job runs. */
export const isIndexed = () => Boolean(get('SELECT 1 FROM pages_read LIMIT 1'));

/** Everything one page says, in its order. */
export function readPage(path: string): { title: string; readAt: string; passages: Passage[] } | undefined {
  const page = get<{ title: string; read_at: string }>('SELECT title, read_at FROM pages_read WHERE path = ?', path);
  if (!page || isGone(path)) return undefined;
  const rows = all<Row>('SELECT * FROM passages WHERE path = ? ORDER BY id', path);
  return { title: page.title, readAt: page.read_at, passages: rows.map((row) => read({ ...row, title: page.title })) };
}
