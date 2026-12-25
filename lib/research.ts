import catalog from '@/content/research.json';
import {
  AGES,
  FORMATS,
  GROUPS,
  METHODS,
  THEMES,
  type AgeKey,
  type FormatKey,
  type GroupKey,
  type MethodKey,
  type ThemeKey,
} from '@/content/research-vocabulary';
import { plain } from './text';

/** A thesis, article, book or report about mental health in Uruguay. An entry of `content/research.json`, written by the `research` job. */
export interface Work {
  id: string;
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
}
interface Catalog {
  checkedOn: string;
  /** What the job read and why it left things out, for the page that explains the count. */
  read: { repositories: number; pubmed: number; openalex: number; journal: number; candidates: number };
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
/** The years the analysis of gaps looks at: what is older no longer says how things are today. */
export const RECENT_FROM = 2016;
export const recent = (works: Work[]) => works.filter((work) => work.year >= RECENT_FROM);

export interface WorkFilters {
  tema?: ThemeKey;
  edad?: AgeKey;
  grupo?: GroupKey;
  metodo?: MethodKey;
  formato?: FormatKey;
  depto?: string;
  q?: string;
}
const OPTIONS = { tema: THEMES, edad: AGES, grupo: GROUPS, metodo: METHODS, formato: FORMATS } as const;
const DEPARTMENTS = new Set(WORKS.flatMap((work) => work.departments));

/** Reads the address of the page; a value that does not exist counts as no filter. */
export function workFilters(search: Record<string, string | string[] | undefined>): WorkFilters {
  const one = (key: string) => (typeof search[key] === 'string' ? search[key].trim().slice(0, 80) : '');
  const known = Object.entries(OPTIONS).flatMap(([key, options]) => (Object.hasOwn(options, one(key)) ? [[key, one(key)]] : []));
  return {
    ...(Object.fromEntries(known) as WorkFilters),
    ...(DEPARTMENTS.has(one('depto')) && { depto: one('depto') }),
    ...(one('q') && { q: one('q') }),
  };
}
export const worksAddress = (filters: WorkFilters, page = 1) => {
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value) as [string, string][]);
  if (page > 1) query.set('pagina', String(page));
  return `/investigacion/trabajos${query.size ? `?${query}` : ''}`;
};

export function findWorks({ tema, edad, grupo, metodo, formato, depto, q }: WorkFilters, from = WORKS) {
  const words = plain(q ?? '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return from.filter(
    (work) =>
      (!tema || work.themes.includes(tema)) &&
      (!edad || work.ages.includes(edad)) &&
      (!grupo || work.groups.includes(grupo)) &&
      (!metodo || work.methods.includes(metodo)) &&
      (!formato || work.format === formato) &&
      (!depto || work.departments.includes(depto)) &&
      (!q ||
        (words.length > 0 &&
          includesAll(plain(`${work.title} ${work.about} ${work.authors.join(' ')} ${work.where} ${work.year}`), words))),
  );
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

const includesAll = (text: string, words: string[]) => words.every((word) => text.includes(word));

/** How many works carry each value of a list, most first. */
export function tally<K extends string>(works: Work[], field: (work: Work) => readonly K[]): [K, number][] {
  const counts = new Map<K, number>();
  for (const work of works) for (const key of field(work)) counts.set(key, (counts.get(key) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}
