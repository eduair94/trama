/**
 * What was chosen in one question of a list. One value is written alone and several as a list, so that an address, a
 * link of the site and a test read the same: `{ donde: 'Salto' }`, `{ donde: ['Rivera', 'Salto'] }`.
 */
export type Several<T extends string = string> = T | readonly T[];

export const listOf = <T extends string>(chosen: Several<T> | undefined): readonly T[] =>
  chosen === undefined ? [] : typeof chosen === 'string' ? [chosen] : chosen;
export const several = <T extends string>(values: readonly T[]): Several<T> | undefined => (values.length > 1 ? values : values[0]);
/** The only value chosen, if it is only one. */
export const lone = <T extends string>(chosen: Several<T> | undefined) => (typeof chosen === 'string' ? chosen : undefined);
/** Whether something passes a question: nothing was chosen, or it has at least one of the values that were. */
export const fits = (chosen: Several | undefined, has: readonly string[]) =>
  chosen === undefined || listOf(chosen).some((value) => has.includes(value));

/** A word of an address: once, several times or not at all. */
export type Word = string | readonly string[] | undefined;
/** The values of the address that the question has, each one once and in the order of the question. The rest counts as nothing chosen. */
export function chosenFrom<T extends string>(word: Word, options: readonly T[]): Several<T> | undefined {
  const asked = [word ?? []].flat().map((value) => value.trim());
  return several(options.filter((option) => asked.includes(option)));
}
/** The words that somebody typed to search. */
const readWords = (word: Word, limit: number) => (typeof word === 'string' ? word.trim().slice(0, limit) : '') || undefined;
export const wordsFrom = (word: Word) => readWords(word, 80);
/** The last words of a question can change who can help. Keep the full input through the site search. */
export const SITE_SEARCH_LIMIT = 300;
export const siteWordsFrom = (word: Word) => readWords(word, SITE_SEARCH_LIMIT);
/** Without the questions where nothing was chosen. */
export const given = <Filters extends object>(filters: Filters) =>
  Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== undefined)) as Filters;

/** The words of an address as Next gives them to a page: one that comes several times is a list. */
export const searchIn = (query: URLSearchParams): Record<string, string | string[]> =>
  Object.fromEntries(
    [...new Set(query.keys())].map((name) => {
      const values = query.getAll(name);
      return [name, values.length > 1 ? values : values[0]!];
    }),
  );

/** The address of a list with what was chosen; an empty choice is left out. */
export const withFilters = (path: string, filters: object, page = 1) => {
  const query = new URLSearchParams();
  for (const [name, chosen] of Object.entries(filters) as [string, Several | undefined][])
    for (const value of listOf(chosen)) if (value) query.append(name, value);
  if (page > 1) query.set('pagina', String(page));
  return `${path}${query.size ? `?${query}` : ''}`;
};

export interface Choice {
  value: string;
  label: string;
  /** How many are left when it is chosen and the other questions stay. */
  count?: number;
}
export const choicesOf = (options: Record<string, string>): Choice[] => Object.entries(options).map(([value, label]) => ({ value, label }));
/** Answers that are written as they are kept, as the name of a place. */
export const namesOf = (names: readonly string[]): Choice[] => names.map((name) => ({ value: name, label: name }));
/** One question about a list, with every answer that can be chosen at once. */
export interface Question {
  name: string;
  title: string;
  /** How it reads while nothing is chosen. */
  none: string;
  groups: { label?: string; options: Choice[] }[];
  /** What to know about the answers. */
  note?: string;
  /** The answers tell something about the reader: whoever measures the site does not see them pressed. */
  unmeasured?: boolean;
}
/** "Montevideo", "Montevideo y Salto", "3 opciones". */
export const summaryOf = ({ none, groups }: Pick<Question, 'none' | 'groups'>, chosen: readonly string[]) => {
  const labels = groups.flatMap(({ options }) => options.filter(({ value }) => chosen.includes(value)).map(({ label }) => label));
  return labels.length > 2 ? `${labels.length} opciones` : labels.join(' y ') || none;
};
/** The filters without one value of one question. */
export const without = <Filters extends object>(filters: Filters, name: string, value: string): Filters => {
  const left = listOf((filters as Record<string, Several | undefined>)[name]).filter((one) => one !== value);
  return { ...filters, [name]: several(left) };
};
