import { createHash } from 'node:crypto';
import { ACTIONS, NO_ACTION, type NoActionKey } from '@/content/practice';
import { NOT_LINKED } from '@/content/research-exceptions';
import catalog from '@/content/research.json';
import {
  AGES,
  AUDIENCES,
  CONTRIBUTIONS,
  FORMATS,
  GROUPS,
  METHODS,
  THEMES,
  type AgeKey,
  type AudienceKey,
  type ContributionKey,
  type FormatKey,
  type GroupKey,
  type MethodKey,
  type ThemeKey,
} from '@/content/research-vocabulary';
import { chosenFrom, fits, given, withFilters, wordsFrom, type Several, type Word } from './filters';
import { plain, slugify } from './text';

/** A thesis, article, book or report about mental health in Uruguay. An entry of `content/research.json`, written by the `research` job. */
export interface Work {
  id: string;
  /** Ids it had before its record joined another one: its page had another address. */
  was?: string[];
  title: string;
  /** What it studied, in one sentence of ours: never its results. */
  about: string;
  authors: string[];
  year: number;
  format: FormatKey;
  /** Journal, university or publisher. */
  where: string;
  url: string;
  lang?: string;
  /** It studied several countries, and Uruguay is one of them. */
  shared?: true;
  themes: ThemeKey[];
  ages: AgeKey[];
  groups: GroupKey[];
  methods: MethodKey[];
  departments: string[];
  /** Its page there, by the number that ResearchGate gives it. `file`: whoever opens it can download the document. */
  researchgate?: { id: string; file?: true };
  /** Where the document that we read is open to anybody. */
  file?: string;
  /** Somebody has its document open and did not answer: its page comes from the abstract, and the next reading asks again. */
  isLate?: true;
  /** What nobody could do yet with its new page: a reader who says what is not clear, or what it leads to. The next run tries again. */
  waits?: ('reader' | 'practice')[];
  /** Its page, written from its document or its abstract. `null`: there was neither, or what came out did not pass the checks. */
  digest?: Digest | null;
  /** What can be done with it: ids of `content/practice`, as the job read its page. */
  uses?: string[];
  /** Why it leads to none of them. */
  noUse?: NoActionKey;
}
/** What a work found and what it adds, each sentence checked against the text that `pipeline/digests.ts` read. */
export interface Digest {
  /** Written from the whole document and not from its abstract. */
  isWhole?: true;
  /** What it answers, in one or two sentences. It goes first. */
  answer: string;
  /** What they did, with whom and when. */
  did: string;
  /** Empty when what was read does not tell its results. `quote` is what proves it, in the words of the authors. */
  found: { text: string; quote: string; share?: { percent: number; of: string } }[];
  adds: { kind: ContributionKey; text: string; audience: AudienceKey[] }[];
  /** What the authors say that their work does not show. */
  limits: string[];
  /** What closes the page, written after it (`pipeline/sums.ts`). Not there: nobody has written it yet. */
  sums?: Sums;
}
/** Figures of a work side by side, each one checked against the words of its authors. */
export interface Chart {
  /** What it shows, as a conclusion. */
  title: string;
  /** What was counted, of whom, where and when. */
  measure: string;
  percent?: true;
  rows: { label: string; value: number }[];
}
export interface Sums {
  conclusion?: string;
  chart?: Chart;
}
export interface Catalog {
  checkedOn: string;
  /** What the job read and why it left things out, for the page that explains the count. */
  read: Record<'repositories' | 'abroad' | 'pubmed' | 'openalex' | 'journal' | 'medical' | 'researchgate' | 'candidates', number>;
  /** Works whose title names a method of suicide: counted here and never listed. */
  withheld: number;
  works: Work[];
  /** Short marks of what was read and does not belong, so nobody asks the model again. */
  discarded: string[];
}

/** What a second model, that did not see the first answers, said of a random sample of the candidates on 24 December 2026. */
export const SECOND_READING = { sample: 160, included: 155, both: 56, theme: 55, method: 53 };

export const RESEARCH = catalog as unknown as Catalog;
export const WORKS = RESEARCH.works;
const BY_ID = new Map(WORKS.map((work) => [work.id, work]));
/** These works, in this order, without the ones that left the catalog. */
export const worksWith = (ids: readonly string[]) => ids.map((id) => BY_ID.get(id)).filter((work) => work !== undefined);
/** The years the analysis of gaps looks at: what is older no longer says how things are today. */
export const RECENT_FROM = 2016;
export const recent = (works: Work[]) => works.filter((work) => work.year >= RECENT_FROM);

export interface WorkFilters {
  tema?: Several<ThemeKey>;
  edad?: Several<AgeKey>;
  grupo?: Several<GroupKey>;
  metodo?: Several<MethodKey>;
  formato?: Several<FormatKey>;
  depto?: Several;
  aporte?: Several<ContributionKey>;
  sirve?: Several<AudienceKey>;
  accion?: Several;
  q?: string;
}
const OPTIONS = {
  tema: THEMES,
  edad: AGES,
  grupo: GROUPS,
  metodo: METHODS,
  formato: FORMATS,
  aporte: CONTRIBUTIONS,
  sirve: AUDIENCES,
} as const;
const ALL_USES = [...Object.values(ACTIONS).flatMap((actions) => actions.map(({ id }) => id)), ...Object.keys(NO_ACTION)];
export const DEPARTMENTS = [...new Set(WORKS.flatMap((work) => work.departments))].sort((a, b) => a.localeCompare(b, 'es'));

/** Reads the address of the page; a value that does not exist counts as no filter. */
export function workFilters(search: Record<string, Word>): WorkFilters {
  const known = Object.entries(OPTIONS).map(([key, options]) => [key, chosenFrom(search[key], Object.keys(options))]);
  return given({
    ...(Object.fromEntries(known) as WorkFilters),
    depto: chosenFrom(search.depto, DEPARTMENTS),
    accion: chosenFrom(search.accion, ALL_USES),
    q: wordsFrom(search.q),
  });
}
export const worksAddress = (filters: WorkFilters, page = 1) => withFilters('/investigacion/trabajos', filters, page);

/** What a list of the catalog shows of a work, as the search compares it. Worked out once: they are over a thousand. */
const SHOWN = new WeakMap<Work, { record: string; all: string; authors: string[]; told?: string }>();
function shownOf(work: Work) {
  let shown = SHOWN.get(work);
  if (!shown) {
    const record = plain(`${work.title} ${work.about} ${work.where} ${work.year}`);
    const authors = work.authors.map(plain);
    SHOWN.set(work, (shown = { record, all: `${record} ${authors.join(' ')}`, authors }));
  }
  return shown;
}
/** What the page of a work tells, for a word that no list shows, such as the name of a medicine. */
function toldBy(work: Work) {
  const { answer = '', did = '', found = [], adds = [] } = work.digest ?? {};
  return (shownOf(work).told ??= plain([answer, did, ...[...found, ...adds].map(({ text }) => text)].join(' ')));
}
/** Whether these words are a name: somebody who signs most of these works has them all. A team may be called "Addictions". */
export const areOfAuthor = (works: Work[], words: string) => {
  const signed = works.filter((work) => shownOf(work).authors.some((author) => includesAll(author, plain(words).split(' '))));
  return signed.length > works.length / 2;
};

export function findWorks({ tema, edad, grupo, metodo, formato, depto, aporte, sirve, accion, q }: WorkFilters, from = WORKS) {
  const words = plain(q ?? '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const chosen = from.filter(
    (work) =>
      fits(tema, work.themes) &&
      fits(edad, work.ages) &&
      fits(grupo, work.groups) &&
      fits(metodo, work.methods) &&
      fits(formato, [work.format]) &&
      fits(depto, work.departments) &&
      fits(aporte, kindsOf(work)) &&
      fits(sirve, audienceOf(work)) &&
      fits(accion, [...usesOf(work), reasonOf(work) ?? '']),
  );
  if (!q) return chosen;
  if (!words.length) return [];
  const matches = chosen.filter((work) => includesAll(shownOf(work).all, words));
  if (!matches.length) return chosen.filter((work) => includesAll(`${shownOf(work).all} ${toldBy(work)}`, words));
  // A name and a surname are of one person: among hundreds of authors they turn up in two. Two surnames look for two people.
  const ofOnePerson = matches.filter((work) => {
    const { record, authors } = shownOf(work);
    // "ana" is not in "semana" nor in "analiza", and "uso" is in "usos".
    const names = words.filter((word) => !(word.length > 3 ? record.includes(word) : new RegExp(`\\b${word}\\w?\\b`).test(record)));
    return !names.length || authors.some((author) => includesAll(author, names));
  });
  return ofOnePerson.length ? ofOnePerson : matches;
}
/** The actions that name each work, by its id. */
const NAMED = new Map<string, Set<string>>();
for (const { id, why } of Object.values(ACTIONS).flat())
  for (const work of why.flatMap(({ works }) => works)) NAMED.set(work, (NAMED.get(work) ?? new Set()).add(id));
/** What can be done with a work: the actions that name it and the ones that the job found for it. */
export const usesOf = ({ id, uses = [] }: Work) => [...new Set([...(NAMED.get(id) ?? []), ...uses])];
/** Why a work leads to no action, when it leads to none. */
export const reasonOf = (work: Work) => (usesOf(work).length ? undefined : work.noUse);
/** What a work adds and who can use it, as its page says. */
export const kindsOf = ({ digest }: Work) => (digest?.adds ?? []).map(({ kind }) => kind);
export const audienceOf = ({ digest }: Work) => [...new Set((digest?.adds ?? []).flatMap(({ audience }) => audience))];

/** A short mark of an id. The address of a page ends with it, so that it still leads there when the title is corrected. */
export const markOf = (id: string) => createHash('sha256').update(id).digest('hex').slice(0, 10);
export const workSlug = ({ id, title }: Work) => `${slugify(title, 60)}-${markOf(id)}`;
export const workPath = (work: Work) => `/investigacion/trabajos/${workSlug(work)}`;
/** Its page in ResearchGate, where whoever has an account can also ask its authors for the document. */
export const inResearchGate = ({ id, researchgate }: Work) =>
  researchgate && !NOT_LINKED.has(id) ? `https://www.researchgate.net/publication/${researchgate.id}` : undefined;
/** Where a work can be read, the place that names it first. `isFile`: the document itself, open to anybody. */
export function placesOf(work: Work): { href: string; label: string; isFile?: true }[] {
  const { url, file, researchgate } = work;
  const there = inResearchGate(work);
  const page = there && {
    href: there,
    ...(researchgate!.file ? { label: 'Bajarlo de ResearchGate', isFile: true as const } : { label: 'Su ficha en ResearchGate' }),
  };
  // Colibrí has a page for each document, with its files.
  const label = file?.includes('colibri.udelar.edu.uy') ? 'Bajarlo de Colibrí' : 'Abrir el documento';
  const open = file && file !== url ? [{ href: file, label, isFile: true as const }] : [];
  // The DOIs that ResearchGate gives lead to that same page.
  if (page && /researchgate\.net|\/10\.13140\//i.test(url)) return [...open, page];
  return [{ href: url, label: 'Leer el trabajo original' }, ...open, ...(page ? [page] : [])];
}
const BY_MARK = new Map([
  ...WORKS.flatMap((work) => (work.was ?? []).map((id) => [markOf(id), work] as const)),
  ...WORKS.map((work) => [markOf(work.id), work] as const),
]);
/** The work of an address, whatever its words say: `workPath` tells the one it has today. */
export const workBySlug = (slug: string) => BY_MARK.get(slug.slice(slug.lastIndexOf('-') + 1));
/** A page of a work with nothing to tell but its record is for whoever looks for it here, not for search engines. */
export const tellsResults = ({ digest }: Work) => Boolean(digest?.found.length);

/** What makes two works alike, and how much: what they study before whom, and who signs last. */
const SHARED: [weight: number, field: (work: Work) => readonly string[]][] = [
  [2, ({ themes }) => themes],
  [1, ({ groups }) => groups],
  [1, ({ ages }) => ages],
  [0.5, ({ departments }) => departments],
  [0.5, ({ methods }) => methods],
  // A name is so rare that at full weight everything of one person would go before everything of the subject.
  [0.25, ({ authors }) => authors],
];
const COUNTS = SHARED.map(([weight, field]) => ({ weight, field, counts: new Map(tally(WORKS, field)) }));
/** The works closest to one, always of a theme of its own. What few works share says more than what half of them do. */
export function relatedTo(work: Work, most = 4) {
  const weights = COUNTS.map(
    ({ weight, field, counts }) =>
      [field, new Map(field(work).map((key) => [key, weight * Math.log(WORKS.length / (counts.get(key) ?? 1))]))] as const,
  );
  const worthOf = (other: Work) =>
    weights.reduce((sum, [field, worth]) => sum + field(other).reduce((own, key) => own + (worth.get(key) ?? 0), 0), 0);
  // The same work may be there twice, as a thesis and as an article.
  const titles = new Set([plain(work.title)]);
  const related: Work[] = [];
  const near = WORKS.filter((other) => other !== work && other.themes.some((theme) => work.themes.includes(theme)))
    .map((other) => ({ other, worth: worthOf(other) }))
    .sort((a, b) => b.worth - a.worth || b.other.year - a.other.year);
  for (const { other } of near) {
    if (related.length === most) break;
    const title = plain(other.title);
    if (!titles.has(title)) related.push(other);
    titles.add(title);
  }
  return related;
}

/** Pages of the theme, and what each one counts. */
export const themeAddress = (theme: ThemeKey) => `/investigacion/temas/${theme}`;
export const isTheme = (value: string): value is ThemeKey => Object.hasOwn(THEMES, value);
/** Themes whose pages always show the help line. */
export const isDelicateTheme = (theme: ThemeKey) => theme === 'suicidio' || theme === 'trauma';
export const THEME_COUNTS = (Object.keys(THEMES) as ThemeKey[])
  .map((theme) => {
    const works = WORKS.filter((work) => work.themes.includes(theme));
    return { theme, all: works.length, recent: recent(works).length };
  })
  .sort((a, b) => b.all - a.all);

/** Whoever signs, for a line of text: some works carry dozens of names, and the search and the CSV have them all. */
export const signedBy = ({ authors }: Work, most = 6) =>
  authors.length > most ? `${authors.slice(0, most).join(', ')} y otros` : authors.join(', ');

const includesAll = (text: string, words: string[]) => words.every((word) => text.includes(word));

/** How many works carry each value of a list, most first. */
export function tally<K extends string>(works: Work[], field: (work: Work) => readonly K[]): [K, number][] {
  const counts = new Map<K, number>();
  for (const work of works) for (const key of field(work)) counts.set(key, (counts.get(key) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}
