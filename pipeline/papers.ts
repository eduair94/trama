import { setTimeout as sleep } from 'node:timers/promises';
import { surnames, titleKey } from '@/lib/text';
import { HttpError, fetchDocument, isRefusal } from './http';

/*
 * The files of Colibrí, the public repository of the Universidad de la República, and of ResearchGate. Neither shows them
 * to a program that comes by itself: they arrive through the owner's own API, who has leave to read them there (owner,
 * 2026-12-30). A no stays a no: what a site keeps for itself is not asked for in another way.
 */
export const API = 'https://researchgate-api.checkleaked.cc';

export interface Wanted {
  title: string;
  url: string;
  authors: string[];
  year?: number;
  researchgate?: { id: string; file?: true };
}
export interface Paper {
  bytes: ArrayBuffer;
  /** Where a reader opens it, when the record of the work does not lead there already. */
  file?: string;
}
interface Item {
  uuid: string;
  title: string;
  /** The surname first: "Pérez, Ana". */
  authors?: string[];
  date?: string | null;
  handle?: string | null;
  landingUrl?: string | null;
  files?: { id: string }[];
}

type Ask = (path: string) => Promise<Awaited<ReturnType<typeof fetchDocument>> | undefined>;

/** Half a second of rest between requests, and never more than sixty that start in a minute. */
const [REST, PACE] = [500, 1000];
/** A file of forty megabytes, or one that a browser has to open there. */
const TIMEOUT = 180_000;
const LONGEST_WAIT = 300;
/** Failures in a row of one place: it is down, or a wall is up, and its files wait for another day. */
const TOO_MANY = 3;
/** The monthly run has an hour for everything, and loses what it read if it is cut. What does not fit waits for the next one. */
const BUDGET = 15 * 60_000;

/** The number that Colibrí gives to a record, when the address of a work leads there. */
export const handleOf = (url: string) => /\b20\.500\.12008\/\d+/.exec(url)?.[0];
/** The place answered that this file is not for us. A key that stopped working is another thing: it says nothing of the file. */
const isNo = (error: unknown) =>
  error instanceof HttpError && ([400, 404].includes(error.status) || (error.status === 403 && error.reason === 'restricted'));

export function openPapers(key: string, pause: (ms: number) => Promise<unknown> = sleep, clock: () => number = Date.now) {
  const init: RequestInit = { headers: { 'X-API-Key': key }, redirect: 'error' };
  const until = clock() + BUDGET;
  const troubles = new Set<string>();
  let last: Promise<unknown> = Promise.resolve();

  async function patient(path: string, again = true): Promise<Awaited<ReturnType<typeof fetchDocument>>> {
    try {
      return await fetchDocument(`${API}${path}`, init, TIMEOUT);
    } catch (error) {
      if (!again || isRefusal(error)) throw error;
      const { wait = 10 } = error instanceof HttpError ? error : {};
      if (wait > LONGEST_WAIT) throw error;
      await pause(wait * 1000);
      return patient(path, false);
    }
  }
  /** Asks one place, one request at a time whoever asks. Nothing when it says no; an error when we could not know. */
  function openPlace(name: string): Ask {
    let failures = 0;
    async function answerOf(path: string) {
      if (failures >= TOO_MANY) throw new Error(`${name} no entrega archivos hoy`);
      if (clock() > until) {
        troubles.add('se acabó el tiempo de esta corrida para bajar documentos');
        throw new Error('sin tiempo para más documentos');
      }
      const start = clock();
      try {
        const answer = await patient(path);
        failures = 0;
        return answer;
      } catch (error) {
        if (isNo(error)) {
          failures = 0;
          return undefined;
        }
        if (++failures >= TOO_MANY) troubles.add(`${name} dejó de entregar archivos: ${(error as Error).message}`);
        throw new Error(`${name}: ${(error as Error).message}`, { cause: error });
      } finally {
        await pause(Math.max(REST, PACE - (clock() - start)));
      }
    }
    return (path) => {
      const turn = last.then(() => answerOf(path));
      last = turn.catch(() => undefined);
      return turn;
    };
  }
  // Its files are a place apart: a search that answers says nothing of them.
  const [askColibri, askFile, askResearchGate] = ['Colibrí', 'Colibrí (archivos)', 'ResearchGate'].map(openPlace) as [Ask, Ask, Ask];
  const dataOf = async <T>(path: string) => {
    const answer = await askColibri(path);
    return answer && (JSON.parse(answer.text()) as { data: T }).data;
  };

  /** The records of a work in Colibrí: the one of its address, or the ones with its title, its year and one of its authors. */
  async function recordsOf({ title, url, authors, year }: Wanted) {
    const handle = handleOf(url);
    const ours = surnames(authors);
    const isSame = (item: Item) =>
      handle
        ? item.handle === handle
        : titleKey(item.title) === titleKey(title) &&
          (!year || !item.date || Math.abs(parseInt(item.date) - year) <= 1) &&
          !ours.isDisjointFrom(surnames((item.authors ?? []).map((name) => name.split(', ').reverse().join(' '))));
    // A word cut in half finds nothing.
    const words = `${title} `.replace(/"/g, ' ').slice(0, 200).replace(/\S*$/, '').trim();
    // The number of a record finds it when its title does not.
    for (const q of handle ? [handle.split('/')[1]!, words] : [words]) {
      const found = await dataOf<{ items: Item[] }>(`/colibri/search?${new URLSearchParams({ q, limit: '50' })}`);
      const same = (found?.items ?? []).filter(isSame);
      if (same.length) return same;
    }
    return [];
  }
  async function* ofColibri(work: Wanted): AsyncGenerator<Paper> {
    for (const { uuid } of await recordsOf(work)) {
      const { files = [], landingUrl } = (await dataOf<Item>(`/colibri/items/${uuid}`)) ?? {};
      for (const { id } of files) {
        const answer = await askFile(`/colibri/files/${id}`);
        if (answer) yield { bytes: answer.bytes, ...(!handleOf(work.url) && landingUrl && { file: landingUrl }) };
      }
    }
  }
  async function* ofResearchGate({ researchgate }: Wanted): AsyncGenerator<Paper> {
    if (!researchgate?.file) return;
    const answer = await askResearchGate(`/publications/${researchgate.id}/file`);
    if (answer) yield { bytes: answer.bytes };
  }
  /** `troubles`: what a person should know of this run. */
  return { ofColibri, ofResearchGate, troubles: () => [...troubles] };
}
