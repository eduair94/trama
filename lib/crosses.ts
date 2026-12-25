import type { AgeKey, MethodKey, ThemeKey } from '@/content/research-vocabulary';
import { PSYCHIATRY_HOURS, SUICIDE_BY_AGE_2021_2025, SUICIDE_BY_DEPARTMENT, SUICIDE_DEATHS } from '@/content/series';
import { THEME_COUNTS, WORKS, type Work } from './research';

/* Official figures beside what the catalog has on the same group or place. Everything is counted here, so the pages never carry a figure by hand. */

const SUICIDE = WORKS.filter((work) => work.themes.includes('suicidio'));
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

/** Deaths come in groups of five years; the ages of the catalog are the closest ones. */
const BANDS: { label: string; from: number; to: number; ages: AgeKey[] }[] = [
  { label: '10 a 19', from: 10, to: 19, ages: ['infancia', 'adolescencia'] },
  { label: '20 a 29', from: 20, to: 29, ages: ['jovenes'] },
  { label: '30 a 64', from: 30, to: 64, ages: ['adultos'] },
  { label: '65 o más', from: 65, to: 120, ages: ['mayores'] },
];
const FIVE_YEARS = sum(SUICIDE_BY_AGE_2021_2025.groups.flatMap((group) => group.deaths));
export const suicideByAge = BANDS.map(({ label, from, to, ages }) => {
  const deaths = sum(SUICIDE_BY_AGE_2021_2025.groups.filter((group) => group.from >= from && group.from <= to).flatMap((g) => g.deaths));
  return {
    label,
    deaths,
    share: Math.round((deaths / FIVE_YEARS) * 100),
    works: SUICIDE.filter((work) => work.ages.some((age) => ages.includes(age))).length,
    /** Works on this age and no other. */
    only: SUICIDE.filter((work) => work.ages.length > 0 && work.ages.every((age) => ages.includes(age))).length,
  };
});
export const suicideWorks = { all: SUICIDE.length, withAge: SUICIDE.filter((work) => work.ages.length).length };

const lastFive = SUICIDE_DEATHS.slice(-5);
const deathsOf = (sex: 'men' | 'women') => sum(lastFive.map((row) => row[sex]));
export const suicideBySex = (['men', 'women'] as const).map((sex) => ({
  sex,
  deaths: deathsOf(sex),
  share: Math.round((deathsOf(sex) / sum(lastFive.map((row) => row.deaths))) * 100),
  works: SUICIDE.filter((work) => work.groups.includes(sex === 'men' ? 'varones' : 'mujeres')).length,
}));

const naming = (works: Work[], name: string) => works.filter((work) => work.departments.includes(name)).length;
/** Hours of a psychiatrist a month for every thousand users of 15 years and over. */
const perThousand = (hours: number, users: number) => Math.round((hours / users) * 10_000) / 10;
/** Highest rate first. Six years are averaged because a small department changes a lot from one to the next. */
export const byDepartment = Object.entries(SUICIDE_BY_DEPARTMENT.rates)
  .map(([name, rates]) => {
    const { asse, mutual, users, children } = PSYCHIATRY_HOURS.byDepartment[name]!;
    return {
      name,
      rate: Math.round((sum(rates) / rates.length) * 10) / 10,
      works: naming(WORKS, name),
      suicide: naming(SUICIDE, name),
      hours: perThousand(asse + mutual, sum(users)),
      /** Whether ASSE has hours of child psychiatry on record there. `undefined`: the published table is cut before that row. */
      hasPublicChildPsychiatry: children && children[0] > 0,
    };
  })
  .sort((a, b) => b.rate - a.rate);

const childHours = Object.entries(PSYCHIATRY_HOURS.byDepartment).map(([name, { children }]) => ({ name, hours: sum(children ?? []) }));
/** Part of the hours of child psychiatry in the table that are in Montevideo. */
export const childShare = Math.round(
  (childHours.find(({ name }) => name === 'Montevideo')!.hours / sum(childHours.map(({ hours }) => hours))) * 100,
);

/** What kind of answer each method can give. */
export const KINDS_OF_ANSWER = {
  measures: { label: 'Mide', methods: ['encuesta', 'registros', 'instrumento'] },
  understands: { label: 'Describe o discute', methods: ['cualitativo', 'documental', 'teorico', 'revision', 'caso'] },
  follows: { label: 'Sigue en el tiempo', methods: ['seguimiento'] },
  compares: { label: 'Prueba o evalúa', methods: ['ensayo-clinico', 'evaluacion'] },
} as const satisfies Record<string, { label: string; methods: MethodKey[] }>;
export type AnswerKind = keyof typeof KINDS_OF_ANSWER;
const using = (works: Work[], methods: readonly MethodKey[]) =>
  works.filter((work) => work.methods.some((method) => methods.includes(method))).length;
/** Only what was done in Uruguay: a trial in twenty countries does not say how a treatment works here. */
const LOCAL = WORKS.filter((work) => !work.shared);
export const answersByTheme = THEME_COUNTS.map(({ theme }) => {
  const works = LOCAL.filter((work) => work.themes.includes(theme));
  const counts = Object.fromEntries(Object.entries(KINDS_OF_ANSWER).map(([kind, { methods }]) => [kind, using(works, methods)]));
  return { theme: theme as ThemeKey, all: works.length, ...(counts as Record<AnswerKind, number>) };
});
