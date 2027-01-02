import { closeIssues } from '@/lib/newsletter';
import { announce } from './announce';
import { bringArticles } from './articles';
import { collect } from './collect';
import { sendIssues } from './newsletter';
import { notify } from './notify';
import { jobs } from './jobs';
import { medicines } from './medicine-pages';
import { sendOffers } from './offers';
import { index } from './passages';
import { psychiatrists } from './psychiatrists';
import { novelties } from './novelties';
import { references } from './references';
import { research } from './research';
import { triage } from './triage';
import { alert, backup, clean } from './upkeep';
import { write } from './write';

let failed = false;
/** What rides along with another job: one that fails is told, and hides nothing of the other. */
const orTell = (what: string, lines: Promise<string[]>) =>
  lines.catch((error: Error) => ((failed = true), [`FALLÓ ${what}: ${error.stack}`]));

/** `node dist/jobs.mjs collect triage write` runs the named jobs in order. The timers live in deploy/box13; `psychiatrists`, `references`, `novelties` and `medicines` run every week and `research` every month in .github/workflows. */
const JOBS: Record<string, () => string[] | Promise<string[]>> = {
  // The pages of /temas ride along: the timer that runs `collect` is on the server and knows no other name.
  collect: async () => {
    const pages = await orTell('temas', bringArticles());
    return [...pages, ...(await collect())];
  },
  triage,
  // The notices go right after what they are about; then the offers of /trabajo and who waits for them, and what the
  // searches know, ours and the others. The timer that runs `write` is on the server and knows no other name.
  write: async () => {
    const lines = await write();
    return [
      ...lines,
      ...(await orTell('avisos', notify())),
      ...(await orTell('ofertas', jobs())),
      ...(await orTell('avisos de trabajo', sendOffers())),
      ...(await orTell('índice', index())),
      ...(await orTell('buscadores', announce())),
    ];
  },
  notify: () => notify(),
  jobs: () => jobs(),
  offers: () => sendOffers(),
  index: () => index(),
  announce: () => announce(),
  issue: () => closeIssues(),
  send: () => sendIssues(),
  clean,
  backup,
  // What the provider's daily limit left out on Friday goes out here. The daily timer knows only the name `alert`.
  alert: async () => [...(await orTell('boletín', sendIssues())), ...(await alert())],
  psychiatrists,
  research,
  references,
  novelties,
  medicines,
};

for (const name of process.argv.slice(2)) {
  const job = JOBS[name];
  if (!job) throw new Error(`No existe la tarea ${name}. Hay: ${Object.keys(JOBS).join(', ')}`);
  const start = Date.now();
  let lines: string[];
  try {
    lines = await job();
  } catch (error) {
    // The next job still runs: stories already sorted can be written although a new batch could not be.
    failed = true;
    lines = [`FALLÓ: ${(error as Error).stack ?? error}`];
  }
  console.log([`== ${name} (${Math.round((Date.now() - start) / 1000)} s)`, ...lines].join('\n'));
}
if (failed) process.exitCode = 1;
