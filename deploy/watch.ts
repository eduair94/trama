import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Looks at the live site from outside, because a server that is down cannot say so. `.github/workflows/watch.yml` runs it
 * with plain Node, so it imports nothing of the project. It only writes what a person should be told: the workflow sends it.
 */
const HEALTH_URL = 'https://tramasalud.uy/api/health';
const PANEL = 'https://tramasalud.uy/revision';

type Waiting = 'messages' | 'held' | 'unwritten';
/** What `app/api/health` answers, as far as this needs it. */
export interface Health {
  ok: boolean;
  lastRead: string | null;
  failingSources: number;
  /** When the files of /temas were last read whole. The version that is live may not say it yet. */
  lastArticles?: string | null;
  /** `articles` came later: the version that is live may not say it yet. */
  waiting: Record<Waiting | 'unsorted' | 'unsent', number> & { articles?: number };
  newest?: Record<Waiting, number | null>;
}

/** What is wrong, by name: how much of it there is and, when it waits for a person, the last one. */
export type Problems = Partial<
  Record<Waiting | 'down' | 'reading' | 'sources' | 'unsorted' | 'unsent' | 'articles' | 'pages', { count: number; last?: number }>
>;
type Name = keyof Problems;

/** The site reads its sources every half hour. */
const HOURS_WITHOUT_READING = 3;
/** GitHub, where the pages of /temas come from, can fail for a while without anybody missing them. */
const HOURS_WITHOUT_PAGES = 6;

export function problemsOf(health: Health | undefined, at = new Date()): Problems {
  if (!health?.ok) return { down: { count: 1 } };
  const hoursSince = (moment: string) => (at.getTime() - Date.parse(moment)) / 3_600_000;
  const isReading = hoursSince(health.lastRead ?? '') < HOURS_WITHOUT_READING;
  const isWithoutPages = health.lastArticles !== undefined && !(hoursSince(health.lastArticles ?? '') <= HOURS_WITHOUT_PAGES);
  const { waiting, newest } = health;
  const person = (name: Waiting) => ({ count: waiting[name], last: newest?.[name] ?? 0 });
  const all: Problems = {
    reading: { count: isReading ? 0 : 1 },
    sources: { count: health.failingSources },
    unsorted: { count: waiting.unsorted },
    unsent: { count: waiting.unsent },
    articles: { count: waiting.articles ?? 0 },
    pages: { count: isWithoutPages ? 1 : 0 },
    unwritten: person('unwritten'),
    held: person('held'),
    messages: person('messages'),
  };
  return Object.fromEntries(Object.entries(all).filter(([, problem]) => problem.count > 0));
}

const SAYS: Record<Name, (count: number) => string> = {
  down: () => 'El sitio no responde.',
  reading: () => `Hace más de ${HOURS_WITHOUT_READING} horas que no se leen las fuentes: no entran novedades.`,
  sources: (count) => `Fuentes que dejaron de responder: ${count}.`,
  unsorted: (count) => `Publicaciones que esperan hace más de un día que el modelo las clasifique: ${count}.`,
  unsent: (count) =>
    `Personas que todavía no recibieron el boletín del viernes: ${count}. El motivo está en el registro de «send» y «alert», en el servidor.`,
  unwritten: (count) =>
    `Notas que no se pudieron escribir y no se vuelven a intentar solas: ${count}. El motivo está en el registro de «write», en el servidor.`,
  articles: (count) =>
    `Archivos de /temas que no pasan los controles y no se publicaron: ${count}. El motivo está en el registro de «collect», en el servidor.`,
  pages: () =>
    `Hace más de ${HOURS_WITHOUT_PAGES} horas que no se pueden traer las páginas de /temas. El motivo está en el registro de «collect», en el servidor.`,
  held: (count) => `Notas frenadas por los controles, para que las mires: ${count}.`,
  messages: (count) => `Mensajes sin leer: ${count}.`,
};
const NAMES = Object.keys(SAYS) as Name[];
/** What waits for a person is solved by that person, who does not need to be told. `unsent` is not here: it also ends when a new issue leaves the old one behind. */
const NOW_FINE: Partial<Record<Name, string>> = {
  down: 'El sitio volvió a responder.',
  reading: 'Las fuentes se leen otra vez.',
  sources: 'Todas las fuentes responden.',
  unsorted: 'Ya no hay publicaciones demoradas.',
  articles: 'Todos los archivos de /temas están publicados.',
  pages: 'Las páginas de /temas se traen otra vez.',
};
const IN_PANEL: Name[] = ['held', 'messages'];

/** What waits for a person is told each time there is a new one; the rest, only when there is twice as much of it. */
function isNews(name: Name, before: Problems, now: Problems) {
  const [told, seen] = [before[name], now[name]];
  if (!seen || !told) return Boolean(seen);
  if (name in NOW_FINE) return seen.count >= told.count * 2;
  return seen.count > told.count || (seen.count === told.count && seen.last !== told.last);
}

/** What to tell of what changed since the last time, or nothing: the same problem is told once. */
export function noticeOf(before: Problems, now: Problems) {
  const news = NAMES.filter((name) => isNews(name, before, now));
  // While the site is down nobody knows about the rest.
  const solved = now.down ? [] : NAMES.filter((name) => before[name] && !now[name]).flatMap((name) => NOW_FINE[name] ?? []);
  const lines = [...news.map((name) => SAYS[name](now[name]!.count)), ...solved];
  if (!lines.length) return undefined;
  const panel = news.some((name) => IN_PANEL.includes(name)) ? [`Panel: ${PANEL}`] : [];
  return { subject: `Trama: ${lines[0]}`, text: ['Trama', ...lines, ...panel].join('\n') };
}

/** What to remember for the next time: how much of each problem was told. While the site is down, the rest stays as it was. */
export function remember(before: Problems, now: Problems): Problems {
  if (now.down) return { ...before, down: now.down };
  const kept = (name: Name) => (name in NOW_FINE && !isNews(name, before, now) ? before[name] : now[name]);
  return Object.fromEntries(NAMES.filter((name) => now[name]).map((name) => [name, kept(name)]));
}

/** A restart takes a few seconds: only what fails for over a minute is down. */
async function readHealth(tries = 4, pause = 25_000): Promise<Health | undefined> {
  for (let n = 1; n <= tries; n++) {
    try {
      const response = await fetch(HEALTH_URL, { signal: AbortSignal.timeout(20_000) });
      if (response.ok) return (await response.json()) as Health;
      console.log(`intento ${n}: ${response.status}`);
    } catch (error) {
      console.log(`intento ${n}: ${(error as Error).message}`);
    }
    if (n < tries) await new Promise((done) => setTimeout(done, pause));
  }
  return undefined;
}

/** `node deploy/watch.ts <state.json> <notice.json>`: the second file is written only when there is something to tell. */
async function main([stateFile, noticeFile]: string[]) {
  const before = existsSync(stateFile!) ? (JSON.parse(readFileSync(stateFile!, 'utf8')) as Problems) : {};
  const now = problemsOf(await readHealth());
  const notice = noticeOf(before, now);
  console.log('antes', before, 'ahora', now, notice ? 'hay que avisar' : 'nada nuevo');
  if (notice) writeFileSync(noticeFile!, JSON.stringify(notice));
  writeFileSync(stateFile!, JSON.stringify(remember(before, now)));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main(process.argv.slice(2));
