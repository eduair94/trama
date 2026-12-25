import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Looks at the live site from outside, because a server that is down cannot say so. `.github/workflows/watch.yml` runs it
 * with plain Node, so it imports nothing of the project. It only writes what a person should be told: the workflow sends it.
 */
const HEALTH_URL = 'https://trama.cambio-uruguay.com/api/health';
const PANEL = 'https://trama.cambio-uruguay.com/revision';

/** What `app/api/health` answers, as far as this needs it. */
export interface Health {
  ok: boolean;
  lastRead: string | null;
  failingSources: number;
  waiting: { messages: number; held: number; unsorted: number };
}

/** What is wrong, by name, with how much of it there is. */
export type Problems = Partial<Record<'down' | 'reading' | 'sources' | 'unsorted' | 'held' | 'messages', number>>;

/** The site reads its sources every half hour. */
const HOURS_WITHOUT_READING = 3;

export function problemsOf(health: Health | undefined, at = new Date()): Problems {
  if (!health?.ok) return { down: 1 };
  const isReading = at.getTime() - Date.parse(health.lastRead ?? '') < HOURS_WITHOUT_READING * 3_600_000;
  const { messages, held, unsorted } = health.waiting;
  const all: Required<Omit<Problems, 'down'>> = { reading: isReading ? 0 : 1, sources: health.failingSources, unsorted, held, messages };
  return Object.fromEntries(Object.entries(all).filter(([, count]) => count > 0));
}

const SAYS: Record<keyof Problems, (count: number) => string> = {
  down: () => 'El sitio no responde.',
  reading: () => `Hace más de ${HOURS_WITHOUT_READING} horas que no se leen las fuentes: no entran novedades.`,
  sources: (count) => `Fuentes que dejaron de responder: ${count}.`,
  unsorted: (count) => `Publicaciones que esperan hace más de un día que el modelo las clasifique: ${count}.`,
  held: (count) => `Notas frenadas por los controles, para que las mires: ${count}.`,
  messages: (count) => `Mensajes sin leer: ${count}.`,
};
const SOLVED: Problems = { down: 1, reading: 1, sources: 1, unsorted: 1 };
const NOW_FINE: Record<string, string> = {
  down: 'El sitio volvió a responder.',
  reading: 'Las fuentes se leen otra vez.',
  sources: 'Todas las fuentes responden.',
  unsorted: 'Ya no hay publicaciones demoradas.',
};

/** What to tell of what changed since the last time, or nothing: the same problem is told once, and again if it grows. */
export function noticeOf(before: Problems, now: Problems) {
  const names = Object.keys(SAYS) as (keyof Problems)[];
  const worse = names.filter((name) => (now[name] ?? 0) > (before[name] ?? 0));
  // While the site is down nobody knows about the rest. What waits for a person is solved by that person.
  const solved = now.down ? [] : names.filter((name) => SOLVED[name] && before[name] && !now[name]).map((name) => NOW_FINE[name]!);
  const lines = [...worse.map((name) => SAYS[name](now[name]!)), ...solved];
  if (!lines.length) return undefined;
  const panel = worse.includes('held') || worse.includes('messages') ? [`Panel: ${PANEL}`] : [];
  return { subject: `Trama: ${lines[0]}`, text: ['Trama', ...lines, ...panel].join('\n') };
}

/** What to remember for the next time. While the site is down, the rest stays as it was last seen. */
export const remember = (before: Problems, now: Problems): Problems => (now.down ? { ...before, down: 1 } : now);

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
