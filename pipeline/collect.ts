import { addDays, today } from '@/lib/dates';
import { all, get, now, run } from '@/lib/db';
import { plain } from '@/lib/text';
import { oldestDay, sourceOf, SOURCES, type SourceConfig } from '@/lib/sources';
import { mapLimit } from './http';
import { readBody, readSource, type Found } from './readers';
import { mentionsSubject, namesTreatment } from './subject';

export function keep(source: SourceConfig, found: Found[], day = today()) {
  const oldest = oldestDay(source, day);
  return found.filter(
    (item) =>
      item.published.slice(0, 10) >= oldest &&
      (!source.about || source.about.test(plain(`${item.title} ${item.excerpt}`)) || namesTreatment(`${item.title} ${item.excerpt}`)) &&
      (source.all || source.byText || mentionsSubject(item)),
  );
}

const INSERT = `INSERT INTO items (source, url, title, excerpt, body, published_at, seen_at) VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (url) DO NOTHING`;
export const saveItem = (source: string, item: Found) =>
  Number(run(INSERT, source, item.url, item.title, item.excerpt, item.body ?? '', item.published, now()).changes);

const isDue = (source: SourceConfig) => {
  const last = get<{ read_at: string | null }>('SELECT read_at FROM sources WHERE id = ?', source.id)?.read_at;
  return !last || Date.now() - Date.parse(last) >= ((source.every ?? 30) - 5) * 60_000;
};

const isReadable = (source: SourceConfig) =>
  source.reader !== 'push' && (source.reader !== 'instagram' || Boolean(process.env.IGAPI_TOKEN));

const MAY_BE_EMPTY: SourceConfig['reader'][] = ['instagram', 'pubmed', 'parliament'];

async function readOne(source: SourceConfig) {
  try {
    const lastRead = get<{ ok_at: string | null }>('SELECT ok_at FROM sources WHERE id = ?', source.id)?.ok_at;
    const found = await readSource(source, lastRead ?? undefined);
    // A list that parses to nothing usually means the page changed: that is a failure to look at, not a quiet day.
    if (!found.length && !MAY_BE_EMPTY.includes(source.reader)) throw new Error('la lista llegó vacía');
    const added = withoutRepeats(source, keep(source, found)).reduce((sum, item) => sum + saveItem(source.id, item), 0);
    run(
      `INSERT INTO sources (id, read_at, ok_at) VALUES (?1, ?2, ?2)
       ON CONFLICT (id) DO UPDATE SET read_at = ?2, ok_at = ?2, failures = 0, error = ''`,
      source.id,
      now(),
    );
    return `${source.id}: ${found.length} leídas, ${added} nuevas`;
  } catch (error) {
    const reason = (error as Error).message.slice(0, 200);
    run(
      `INSERT INTO sources (id, read_at, failures, error) VALUES (?1, ?2, 1, ?3)
       ON CONFLICT (id) DO UPDATE SET read_at = ?2, failures = failures + 1, error = ?3`,
      source.id,
      now(),
      reason,
    );
    return `${source.id}: FALLÓ (${reason})`;
  }
}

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
/** Its drugs go by name, and no list of names is ever whole: the model looks at all of these, some ten a year. */
const FORMULARY = 'formulario terapeutico';
const setAside = (id: number, why: string) => run("UPDATE items SET state = 'off', note = ? WHERE id = ?", why, id);

/** For a source filtered by its whole text: what does not name the subject, or got no text for long, goes no further. */
export function filterByText(item: { id: number; source: string; title: string; seen_at: string }, body: string, day = today()) {
  if (!sourceOf(item.source)?.byText) return;
  if (body) {
    if (!mentionsSubject({ title: item.title, excerpt: body }) && !plain(`${item.title} ${body}`).includes(FORMULARY))
      setAside(item.id, 'su texto no nombra el tema');
  } else if (item.seen_at.slice(0, 10) < addDays(day, -TEXT_DAYS)) setAside(item.id, 'sin un texto que se pueda leer');
}

/** Whether to ask again for a text that did not come: on every run the first day, then in one hour of each day. */
export const isTimeToRead = (item: { id: number; seen_at: string }, at = new Date()) =>
  at.getTime() - Date.parse(item.seen_at) < 86_400_000 || at.getUTCHours() === item.id % 24;

/** Reads every source that is due, then the text of the new items that came without one. */
export async function collect() {
  const lines = await mapLimit(
    SOURCES.filter((source) => isReadable(source) && isDue(source)),
    5,
    readOne,
  );
  const bare = all<{ id: number; url: string; source: string; title: string; seen_at: string }>(
    "SELECT id, url, source, title, seen_at FROM items WHERE state = 'new' AND body = '' ORDER BY id",
  )
    .filter((item) => !sourceOf(item.source)?.lead && isTimeToRead(item))
    .slice(0, 60);
  await mapLimit(bare, 3, async (item) => {
    try {
      const body = await readBody(item.url, sourceOf(item.source));
      if (body) run('UPDATE items SET body = ? WHERE id = ?', body.slice(0, 20_000), item.id);
      filterByText(item, body);
    } catch (error) {
      filterByText(item, '');
      lines.push(`sin texto: ${item.url} (${(error as Error).message.slice(0, 80)})`);
    }
  });
  return lines;
}
