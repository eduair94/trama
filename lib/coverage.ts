import { COUNTED, REGIONS } from '@/content/coverage';
import { DEPARTMENTS_MAP, type Department } from '@/content/departments';
import { findPsychiatrists } from './psychiatrists';

const per100k = (people: number, population: number) => (people / population) * 100_000;
const populationOf = (names: string[]) =>
  DEPARTMENTS_MAP.filter(({ name }) => names.includes(name)).reduce((sum, { population }) => sum + population, 0);

export const POPULATION = DEPARTMENTS_MAP.reduce((sum, { population }) => sum + population, 0);

/** Steps of the map, by people for every 100,000. Zero is not a step: it means that nobody published anything. */
export const LEVELS = ['Menos de 3', 'De 3 a 6', '6 o más'] as const;
export type Level = 0 | 1 | 2 | 3;
const levelOf = (rate: number): Level => (rate === 0 ? 0 : rate < 3 ? 1 : rate < 6 ? 2 : 3);

export interface Coverage extends Department {
  /** Psychiatrists we know attend there. Whoever works in two departments counts in both. */
  people: number;
  rate: number;
  level: Level;
  /** Institutions and private practices that publish somebody there: with few, the figure says little. */
  publishers: number;
}
export const BY_DEPARTMENT: Coverage[] = DEPARTMENTS_MAP.map((department) => {
  const isHere = ({ places }: { places: { department: string }[] }) => places.some((place) => place.department === department.name);
  const people = findPsychiatrists({ depto: department.name });
  const rate = per100k(people.length, department.population);
  const publishers = new Set([
    ...people.flatMap((person) => person.practices.filter(isHere).map((practice) => practice.institution)),
    ...people.flatMap((person) => person.own.filter(isHere).map((own) => own.source.url)),
  ]);
  return { ...department, people: people.length, rate, level: levelOf(rate), publishers: publishers.size };
}).sort((a, b) => b.rate - a.rate || a.name.localeCompare(b.name, 'es'));

/** The 2022 count over the population of the 2023 census: the rates it prints do not match its own numbers of people. */
export const BY_REGION = REGIONS.map((region) => ({ ...region, rate: per100k(region.working, populationOf(region.departments)) }));
export const COUNTRY_RATE = per100k(COUNTED.active, POPULATION);
