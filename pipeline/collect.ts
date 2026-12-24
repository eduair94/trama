import { addDays, today } from '@/lib/dates';
import { all, get, now, run } from '@/lib/db';
import { sourceOf, SOURCES, type SourceConfig } from '@/lib/sources';
import { plain } from '@/lib/text';
import { fetchText, mapLimit } from './http';
import { articleText, readSource, type Found } from './readers';

/** A first, free filter: only what names the subject goes on to be read by the model. */
const SUBJECT =
  /salud mental|salas? de internacion|psiqui|psicolog|psicoter|psicosoc|suicid|autoelimin|autoles|vilardebo|depresi|ansiedad|esquizofren|bipolar|adiccion|consumo problematico|desmanicomial|manicomi|19\.?529|neurodiver|autis|trastorno|bienestar emocional|musto|etchepare/;
export const mentionsSubject = (found: Pick<Found, 'title' | 'excerpt'>) => SUBJECT.test(plain(`${found.title} ${found.excerpt}`));

const MAX_AGE_DAYS = 14;
const RESEARCH_AGE_DAYS = 60;

export function keep(source: SourceConfig, found: Found[], day = today()) {
  const oldest = addDays(day, source.reader === 'pubmed' ? -RESEARCH_AGE_DAYS : -MAX_AGE_DAYS);
  return found.filter((item) => item.published.slice(0, 10) >= oldest && (source.all || mentionsSubject(item)));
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

async function readOne(source: SourceConfig) {
  try {
    const found = await readSource(source);
    // A list that parses to nothing usually means the page changed: that is a failure to look at, not a quiet day.
    const optional = source.reader === 'instagram' || source.reader === 'pubmed';
    if (!found.length && !optional) throw new Error('la lista llegó vacía');
    const added = keep(source, found).reduce((sum, item) => sum + saveItem(source.id, item), 0);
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

/** Reads every source that is due, then the text of the new items that came without one. */
export async function collect() {
  const lines = await mapLimit(
    SOURCES.filter((source) => isReadable(source) && isDue(source)),
    5,
    readOne,
  );
  const bare = all<{ id: number; url: string; source: string }>(
    "SELECT id, url, source FROM items WHERE state = 'new' AND body = '' ORDER BY id LIMIT 60",
  ).filter((item) => !sourceOf(item.source)?.lead);
  await mapLimit(bare, 3, async (item) => {
    try {
      const body = articleText(await fetchText(item.url));
      if (body) run('UPDATE items SET body = ? WHERE id = ?', body.slice(0, 20_000), item.id);
    } catch (error) {
      lines.push(`sin texto: ${item.url} (${(error as Error).message.slice(0, 80)})`);
    }
  });
  return lines;
}
