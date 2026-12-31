import { addDays, today } from '@/lib/dates';
import { all, get, now, run, transaction } from '@/lib/db';
import { oldestDay, sourceOf, SOURCES, type SourceConfig } from '@/lib/sources';
import { mapLimit } from './http';
import { plainLetters, readBody, readSource, type Found } from './readers';
import { mentionsSubject } from './subject';

export function keep(source: SourceConfig, found: Found[], day = today()) {
  const oldest = oldestDay(source, day);
  return found.filter((item) => item.published.slice(0, 10) >= oldest && (source.all || source.byText || mentionsSubject(item)));
}

const INSERT = `INSERT INTO items (source, url, title, excerpt, body, published_at, seen_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (url) DO NOTHING`;
export const saveItem = (source: string, item: Found) =>
  Number(run(INSERT, source, item.url, item.title, item.excerpt, item.body ?? '', item.published, now()).changes);

/** `every`: minutes between reads. */
export const isDue = (id: string, every = 30) => {
  const last = get<{ read_at: string | null }>('SELECT read_at FROM sources WHERE id = ?', id)?.read_at;
  return !last || Date.now() - Date.parse(last) >= (every - 5) * 60_000;
};

const isReadable = (source: SourceConfig) =>
  source.reader !== 'push' && (source.reader !== 'instagram' || Boolean(process.env.IGAPI_TOKEN));

const MAY_BE_EMPTY: SourceConfig['reader'][] = ['instagram', 'pubmed', 'parliament'];

/** Reads a source and notes whether it answered: one that fails for long is told to a person. */
export async function noting(id: string, read: () => Promise<string>) {
  try {
    const told = await read();
    run(
      `INSERT INTO sources (id, read_at, ok_at) VALUES (?1, ?2, ?2)
       ON CONFLICT (id) DO UPDATE SET read_at = ?2, ok_at = ?2, failures = 0, error = ''`,
      id,
      now(),
    );
    return `${id}: ${told}`;
  } catch (error) {
    const reason = (error as Error).message.slice(0, 200);
    run(
      `INSERT INTO sources (id, read_at, failures, error) VALUES (?1, ?2, 1, ?3)
       ON CONFLICT (id) DO UPDATE SET read_at = ?2, failures = failures + 1, error = ?3`,
      id,
      now(),
      reason,
    );
    return `${id}: FALLÓ (${reason})`;
  }
}
/** A list that parses to nothing usually means the page changed: that is a failure to look at, not a quiet day. */
export const EMPTY_LIST = 'la lista llegó vacía';

const readOne = (source: SourceConfig) =>
  noting(source.id, async () => {
    const lastRead = get<{ ok_at: string | null }>('SELECT ok_at FROM sources WHERE id = ?', source.id)?.ok_at;
    const found = await readSource(source, lastRead ?? undefined);
    if (!found.length && !MAY_BE_EMPTY.includes(source.reader)) throw new Error(EMPTY_LIST);
    const added = withoutRepeats(source, keep(source, found)).reduce((sum, item) => sum + saveItem(source.id, item), 0);
    return `${found.length} leídas, ${added} nuevas`;
  });

/** The ministry lists some norms twice, under two addresses and two dates: the first one signed, or already stored, stays. */
export function withoutRepeats(source: SourceConfig, found: Found[]) {
  if (source.reader !== 'norms') return found;
  const numberOf = (title: string) => /^(.+? N\S* [\d.]+\/\d+)/.exec(title)?.[1] ?? title;
  const known = new Set(all<{ title: string }>('SELECT title FROM items WHERE source = ?', source.id).map((item) => numberOf(item.title)));
  return found
    .toSorted((a, b) => a.published.localeCompare(b.published))
    .filter((item) => !known.has(numberOf(item.title)) && known.add(numberOf(item.title)));
}

/** How long a text that is not there yet is asked for again: the gazette prints a decree weeks after it is signed. */
const TEXT_DAYS = 45;
const NO_TEXT = 'sin un texto que se pueda leer';
/** Sets aside an item that cannot be sorted without its text, once that text has been missing for long. */
export function giveUpOnText(item: { id: number; source: string; seen_at: string }, day = today()) {
  if (sourceOf(item.source)?.byText && item.seen_at.slice(0, 10) < addDays(day, -TEXT_DAYS))
    run("UPDATE items SET state = 'off', note = ? WHERE id = ?", NO_TEXT, item.id);
}

/** How long a text waits for its pictures to be read. After that it goes on without them, and says so. */
const PICTURE_DAYS = 2;
const waitsForPictures = (item: { seen_at: string }) => Date.now() - Date.parse(item.seen_at) < PICTURE_DAYS * 86_400_000;

/**
 * Answers set aside before the pictures were read (December 2026) are read again, once: the new text does not carry
 * these words. Exported for its test.
 */
export const readPicturesOfOldAnswers = () =>
  run(
    "UPDATE items SET state = 'new', body = '', note = '', seen_at = ? WHERE state = 'off' AND body LIKE '%en imagen, que no se pudieron leer: %'",
    now(),
  );

/**
 * Notes of the Observatorio set aside by their title alone, before their text was read (December 2026), are sorted
 * again, once: then they have a text. Exported for its test.
 */
export const readObservatorioAgain = () =>
  run(
    "UPDATE items SET state = 'new', note = '', seen_at = ? WHERE source = 'observatorio-salud' AND state = 'off' AND body = '' AND note <> ?",
    now(),
    NO_TEXT,
  );

const INSTAGRAM = SOURCES.filter((source) => source.reader === 'instagram').map((source) => source.id);
/**
 * Posts stored before their styled letters were read as plain ones (December 2026) get plain ones, once. A story that
 * was stopped with such a text is written again: its checks took true figures for invented ones. Exported for its test.
 */
export const plainStoredPosts = () =>
  transaction(() => {
    const posts = all<{ id: number; story_id: number | null; title: string; excerpt: string; body: string }>(
      `SELECT id, story_id, title, excerpt, body FROM items WHERE source IN (${INSTAGRAM.map(() => '?').join(', ')})`,
      ...INSTAGRAM,
    );
    for (const { id, story_id, ...texts } of posts) {
      const [title, excerpt, body] = [texts.title, texts.excerpt, texts.body].map(plainLetters) as [string, string, string];
      if (title === texts.title && excerpt === texts.excerpt && body === texts.body) continue;
      run('UPDATE items SET title = ?, excerpt = ?, body = ? WHERE id = ?', title, excerpt, body, id);
      run("UPDATE stories SET status = 'draft', written_from = 0, attempts = 0 WHERE id = ? AND status = 'held'", story_id);
    }
  });

/** Whether to ask again for a text that did not come: on every run the first day, then in one hour of each day. */
export const isTimeToRead = (item: { id: number; seen_at: string }, at = new Date()) =>
  at.getTime() - Date.parse(item.seen_at) < 86_400_000 || at.getUTCHours() === item.id % 24;

/** Reads every source that is due, then the text of the new items that came without one. */
export async function collect() {
  readPicturesOfOldAnswers();
  readObservatorioAgain();
  plainStoredPosts();
  const lines = await mapLimit(
    SOURCES.filter((source) => isReadable(source) && isDue(source.id, source.every)),
    5,
    readOne,
  );
  const bare = all<{ id: number; url: string; source: string; seen_at: string }>(
    "SELECT id, url, source, seen_at FROM items WHERE state = 'new' AND body = '' ORDER BY id",
  )
    .filter((item) => !sourceOf(item.source)?.lead && isTimeToRead(item))
    .slice(0, 60);
  await mapLimit(bare, 3, async (item) => {
    try {
      const body = await readBody(item.url, sourceOf(item.source), waitsForPictures(item));
      if (body) run('UPDATE items SET body = ?, text_at = ? WHERE id = ?', body.slice(0, 20_000), now(), item.id);
      else giveUpOnText(item);
    } catch (error) {
      giveUpOnText(item);
      lines.push(`sin texto: ${item.url} (${(error as Error).message.slice(0, 80)})`);
    }
  });
  return lines;
}
