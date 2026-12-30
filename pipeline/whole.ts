import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { load } from 'cheerio';
import { markOf } from '@/lib/research';
import { plain } from '@/lib/text';
import { fetchDocument, fetchText, isRefusal } from './http';
import { handleOf, openPapers, type Paper, type Wanted } from './papers';
import { pdfText } from './pdf';
import { NCBI } from './readers';

/*
 * The whole document of a work of the catalog, from where its authors or its journal left it open: the archive of the
 * Revista de Psiquiatría, PubMed Central and the copies that OpenAlex knows. A site that turns programs away is not
 * insisted on; the files of Colibrí and ResearchGate come only as `papers.ts` says. The texts have an owner: they stay out
 * of the repository, and only what we write from them goes out.
 */

/**
 * Where the text of a work is kept, by its mark, so that nobody is asked twice for it. `TRAMA_TEXTS`: another folder, for a
 * machine that leaves its data where others can take it.
 */
function placeOf(id: string) {
  const data = process.env.TRAMA_DATA || './data';
  const folder = process.env.TRAMA_TEXTS || (data === ':memory:' ? '' : join(data, 'textos'));
  return folder ? join(folder, `${markOf(id)}.json`) : undefined;
}
/** A thesis has hundreds of pages, and its findings are at the end. */
const MAX_PAGES = 500;
const [START, END] = [20_000, 40_000];
/** Shorter than this it is a cover, a letter or the notice of a wall. */
const SHORTEST = 2000;
/** They answer programs with a wall, or say no in words. */
const CLOSED = /(?:^|\.)(?:researchgate\.net|colibri\.udelar\.edu\.uy|academia\.edu)$/;
const TIMEOUT = 60_000;
/** Addresses that one file may send to: a DOI, its journal, the journal's new site and the file itself. */
const HOPS = 6;

export interface Document extends Wanted {
  id: string;
  doi?: string;
  /** Its number in PubMed Central. */
  pmc?: string;
  /** Addresses of open files, the best one first. */
  copies?: string[];
}
/** What was read, and the address of its file when readers can open it too. */
export interface Whole {
  text: string;
  file?: string;
}

const tidy = (text: string) => text.replace(/\s+/g, ' ').trim();
/** Without the hyphens of the ends of lines: a quote has the word whole. */
const joined = (text: string) => tidy(text).replace(/(\p{L})- (?=\p{Ll})/gu, '$1');

/** Most of the long words of the title are at the start of the file. */
export function isAbout(text: string, title: string) {
  const [long, inside] = [plain(title).match(/[a-z]{5,}/g) ?? [], plain(text)];
  return long.filter((word) => inside.includes(word)).length >= long.length * 0.6;
}

/** Without the works it cites, whose titles are findings of others; of a long one, how it begins and how it ends. */
export function essence(text: string) {
  const names = [
    ...text.matchAll(
      /\b(?:Referencias(?: bibliogr[aá]ficas)?|REFERENCIAS|Bibliograf[ií]a|BIBLIOGRAF[IÍ]A|References|REFERENCES|Referências|REFERÊNCIAS|Bibliography|BIBLIOGRAPHY)\b:?/g,
    ),
  ];
  // With two points and another one after it, it is the key of a table.
  const marks = names.filter(([name], at) => !name.endsWith(':') || at === names.length - 1);
  const last = marks.at(-1)?.index ?? 0;
  const yearsIn = (from: number, to: number) => (text.slice(from, to).match(/\b(?:19|20)\d\d[a-z]?\b/g) ?? []).length;
  // Some files print the word at the top of each page of the list. The list of a chapter is another thing: text comes after it.
  const isList = (index: number) => yearsIn(index, index + 1500) >= 6 && yearsIn(index, last) >= ((last - index) / 1000) * 2.5;
  const list = marks.find(({ index }) => index > text.length * 0.4 && isList(index));
  // The index of a thesis names them too, and so may a sentence: they are the last part.
  const body = text.slice(0, (list ?? marks.findLast(({ index, 0: name }) => index > text.length * 0.5 && !name.endsWith(':')))?.index);
  return body.length > START + END ? `${body.slice(0, START)}\n(…)\n${body.slice(-END)}` : body;
}

/** Whether a `robots.txt` lets us read a path, for its text to be an input of a model. */
export function allows(robots: string, path: string) {
  if (/^[ \t]*content-signal:.*\b(?:ai-input\s*=\s*no|use\s*=\s*reference)\b/im.test(robots)) return false;
  const groups: { agents: string[]; rules: { isAllowed: boolean; path: string }[] }[] = [];
  let isNaming = false;
  for (const line of robots.split(/\r?\n/)) {
    const [, field = '', value = ''] = /^\s*([\w-]+)\s*:\s*([^#]*)/.exec(line) ?? [];
    const name = field.toLowerCase();
    if (name === 'user-agent') {
      if (!isNaming) groups.push({ agents: [], rules: [] });
      groups.at(-1)!.agents.push(value.trim().toLowerCase());
    } else if ((name === 'allow' || name === 'disallow') && value.trim())
      groups.at(-1)?.rules.push({ isAllowed: name === 'allow', path: value.trim() });
    if (name) isNaming = name === 'user-agent';
  }
  const ours = groups.filter(({ agents }) => agents.some((agent) => 'tramabot'.startsWith(agent)));
  const rules = (ours.length ? ours : groups.filter(({ agents }) => agents.includes('*'))).flatMap((group) => group.rules);
  const fits = (rule: string) =>
    new RegExp(
      `^${rule
        .replace(/[.+?^{}()|[\]\\]/g, '\\$&')
        .replaceAll('*', '.*')
        .replace(/\$(?!$)/g, '\\$')}`,
    ).test(path);
  // The longest rule wins, and the one that allows when two are as long.
  const [first] = rules
    .filter((rule) => fits(rule.path))
    .sort((a, b) => b.path.length - a.path.length || Number(b.isAllowed) - Number(a.isAllowed));
  return first?.isAllowed ?? true;
}
const policies = new Map<string, Promise<string>>();
async function mayRead(address: string) {
  const { origin, hostname, pathname, search } = new URL(address);
  if (CLOSED.test(hostname)) return false;
  // Without a file of rules there are none. When the site does not answer for them, it may have: it is for another day.
  if (!policies.has(origin))
    policies.set(
      origin,
      fetchText(`${origin}/robots.txt`, undefined, 15_000).catch((error: unknown) => {
        if (isRefusal(error)) return '';
        policies.delete(origin);
        throw error;
      }),
    );
  return allows((await policies.get(origin)!).slice(0, 100_000), pathname + search);
}

/** The files of one site are asked for one after the other. */
const lines = new Map<string, Promise<unknown>>();
function inLine<T>(address: string, work: () => Promise<T>) {
  const { hostname } = new URL(address);
  const turn = (lines.get(hostname) ?? Promise.resolve()).then(work);
  lines.set(
    hostname,
    turn.catch(() => undefined),
  );
  return turn;
}

/** Each site on the way says first whether it lets us in: a file that is sent to a closed one is not asked for there. */
async function bytesOf(address: string) {
  let at = address;
  for (let hop = 0; hop < HOPS; hop++) {
    if (!(await mayRead(at))) return;
    const { bytes, to } = await inLine(at, () => fetchDocument(at, { redirect: 'manual' }, TIMEOUT));
    if (!to) return bytes;
    at = new URL(to, at).href;
  }
}
async function fromFile(address: string, work: Document): Promise<Whole | undefined> {
  const bytes = await bytesOf(address);
  const text = bytes && (await textOf(bytes, work));
  return text ? { text, file: address } : undefined;
}
/** The text of a file, when it has one and is the work we look for. */
async function textOf(bytes: ArrayBuffer, work: Document) {
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') return;
  // An old file in pictures has no text, and a broken one does not open.
  const text = joined(await pdfText(bytes, MAX_PAGES).catch(() => ''));
  const start = text.slice(0, 8000);
  if (text.length < SHORTEST || !(isAbout(start, work.title) || (work.doi && start.toLowerCase().includes(work.doi)))) return;
  return text;
}
let papers: ReturnType<typeof openPapers> | undefined;
/** What went wrong today with the files of Colibrí and ResearchGate. */
export const papersTroubles = () => papers?.troubles() ?? [];
async function fromPapers(work: Document, from: (open: NonNullable<typeof papers>) => AsyncGenerator<Paper>): Promise<Whole | undefined> {
  const key = process.env.RESEARCHGATE_API_KEY;
  if (!key) {
    // Without it nobody can say that there is no file where one is known to be.
    if (handleOf(work.url) || work.researchgate?.file) throw new Error('falta RESEARCHGATE_API_KEY');
    return;
  }
  for await (const { bytes, file } of from((papers ??= openPapers(key)))) {
    const text = await textOf(bytes, work);
    if (text) return { text, ...(file && { file }) };
  }
}
/** The text of an article of PubMed Central. It gives whole only what its licence lets programs read. */
export function fromCentral(xml: string) {
  const $ = load(xml, { xml: true });
  $('ref-list, xref, table-wrap-foot, fn-group').remove();
  // Every piece ends in a space: the title of a part would stick to its first word.
  $('title, p, td, th, label').append(' ');
  const body = tidy($('body').text());
  return body && tidy(`${$('abstract').first().text()} ${body}`);
}
async function fromPmc(pmc: string): Promise<Whole | undefined> {
  const query = new URLSearchParams({ db: 'pmc', id: pmc.replace(/\D/g, ''), tool: 'trama' });
  const address = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?${query}`;
  const text = fromCentral(await inLine(address, () => fetchText(address, NCBI, TIMEOUT)));
  return text.length < SHORTEST ? undefined : { text, file: `https://pmc.ncbi.nlm.nih.gov/articles/PMC${pmc.replace(/\D/g, '')}/` };
}

/**
 * The whole text of a work. `null`: nobody has it open. `undefined`: somebody has, and did not answer, so another day it
 * may come.
 */
export async function wholeOf(work: Document): Promise<Whole | null | undefined> {
  const kept = placeOf(work.id);
  if (kept && existsSync(kept)) return JSON.parse(readFileSync(kept, 'utf8')) as Whole;
  const files = [...(work.id.startsWith('spu:') && work.url.endsWith('.pdf') ? [work.url] : []), ...(work.copies ?? [])];
  const ways = [
    ...(work.pmc ? [() => fromPmc(work.pmc!)] : []),
    ...[...new Set(files)].filter((file) => !/\/\/(?:pmc|www)\.ncbi\./.test(file)).map((file) => () => fromFile(file, work)),
    () => fromPapers(work, ({ ofColibri }) => ofColibri(work)),
    () => fromPapers(work, ({ ofResearchGate }) => ofResearchGate(work)),
  ];
  let failed = false;
  for (const way of ways) {
    const whole = await way().catch((error: unknown) => void (failed ||= !isRefusal(error)));
    if (!whole) continue;
    if (kept) {
      mkdirSync(dirname(kept), { recursive: true });
      writeFileSync(kept, JSON.stringify(whole));
    }
    return whole;
  }
  return failed ? undefined : null;
}
