import { describe, expect, test } from 'vitest';
import { CONCLUSIONS, CONCLUSIONS_CHECKED_ON, DEPRESSION_STUDIES } from '@/content/conclusions';
import { GAPS } from '@/content/research-gaps';
import {
  ATTEMPT_RATES_2024,
  POPULATION_BY_DEPARTMENT,
  SUICIDE_BY_AGE_2021_2025,
  SUICIDE_BY_DEPARTMENT,
  SUICIDE_DEATHS,
  SUICIDE_RISK,
} from '@/content/series';
import { attemptsPerDeath, departmentsNoise, drop, repeats, rise, schoolAndRegister, unclear } from '@/lib/conclusions';
import { harmfulWords } from '@/pipeline/check';

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

describe('the series behind the conclusions', () => {
  test('deaths by age and sex add up to the ones already published on the site', () => {
    SUICIDE_BY_AGE_2021_2025.groups
      .filter((group) => group.from < 90)
      .forEach(({ from, deaths }, index) => {
        const { men, women } = SUICIDE_RISK[index]!;
        expect(SUICIDE_RISK[index]!.from).toBe(from);
        expect(men[1][0] + women[1][0], `${from}, 2021-2024`).toBe(sum(deaths.slice(0, 4)));
        expect(men[2][0] + women[2][0], `${from}, 2025`).toBe(deaths[4]);
      });
    for (const sex of ['men', 'women'] as const) {
      expect(sum(SUICIDE_RISK.map((group) => group[sex][1][0] + group[sex][2][0]))).toBe(
        sum(SUICIDE_DEATHS.slice(-5).map((row) => row[sex])),
      );
    }
  });
  test('the population of the departments is the whole country, and none is missing', () => {
    expect(Object.keys(POPULATION_BY_DEPARTMENT).sort()).toEqual(Object.keys(SUICIDE_BY_DEPARTMENT.rates).sort());
    const country = sum(Object.values(POPULATION_BY_DEPARTMENT));
    expect(country).toBeGreaterThan(3_490_000);
    expect(country).toBeLessThan(3_520_000);
  });
  test('the rates read from a picture give back, within 3 %, the records of 2024', () => {
    expect(ATTEMPT_RATES_2024.women).toHaveLength(SUICIDE_RISK.length);
    expect(ATTEMPT_RATES_2024.men).toHaveLength(SUICIDE_RISK.length);
    const records = (sex: 'men' | 'women') => sum(attemptsPerDeath.filter((row) => row.sex === sex).map((row) => row.records));
    expect(Math.abs(records('women') / 4048 - 1)).toBeLessThan(0.03);
    expect(Math.abs(records('men') / 1656 - 1)).toBeLessThan(0.03);
  });
});

/** What the texts say in words. If a new year changes one of these, the text has to be written again, not the test. */
describe('what the texts say in words is what the sums give', () => {
  const band = <T extends { label: string }>(rows: T[], label: string) => rows.find((row) => row.label === label)!;
  test('the rise: it doubled from 20 to 34 and did not rise from 65', () => {
    expect(band(rise.bands, '20 a 34').now / band(rise.bands, '20 a 34').before).toBeCloseTo(2.03, 2);
    expect(band(rise.bands, '65 o más').now).toBeLessThan(band(rise.bands, '65 o más').before);
    expect(sum(rise.bands.map((row) => row.share))).toBeCloseTo(1);
    expect(Math.round(rise.extra)).toBe(816);
    // "Los varones mayores siguen teniendo la tasa más alta."
    expect(rise.olderMen.now).toBeGreaterThan(Math.max(...rise.bands.map((row) => row.now)));
  });
  test('the drop of 2025 is larger from 65', () => {
    expect(Math.round(drop.over65.change * 100)).toBe(-31);
    expect(Math.round(drop.under65.change * 100)).toBe(-11);
    expect(Math.min(...drop.bands.map((row) => row.change))).toBe(band(drop.bands, '65 o más').change);
  });
  test('departments: the yearly changes are the size of chance', () => {
    expect(departmentsNoise.byChance).toBe(95);
    // The middle 95 % of what chance gives with 95 free years.
    expect(departmentsNoise.observed).toBeGreaterThan(70);
    expect(departmentsNoise.observed).toBeLessThan(124);
    expect(departmentsNoise.everInTopThree).toBe(9);
    expect([departmentsNoise.rows[0]!.name, departmentsNoise.rows.at(-1)!.name]).toEqual(['Rocha', 'Montevideo']);
  });
  test('attempts: fewer than deaths in older men, less than 1 in 100 in the register', () => {
    expect(attemptsPerDeath.filter((row) => row.ratio < 1).map((row) => [row.sex, row.age])).toEqual([['men', '65 o más']]);
    expect(schoolAndRegister.women.registered).toBeLessThan(1);
    expect(Math.max(...ATTEMPT_RATES_2024.women)).toBe(ATTEMPT_RATES_2024.women[1]);
    expect(schoolAndRegister.men.times).toBeGreaterThan(schoolAndRegister.women.times);
  });
  test('repeated records doubled, and deaths of undetermined intent are six times more', () => {
    expect(repeats.at(-1)!.repeated / repeats[0]!.repeated).toBeGreaterThan(2);
    expect(Math.round(unclear.now / unclear.before)).toBe(6);
  });
});

describe('conclusions', () => {
  test('each one has its address, its sources and what was published before', () => {
    expect(CONCLUSIONS_CHECKED_ON).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(new Set(CONCLUSIONS.map(({ id }) => id)).size).toBe(CONCLUSIONS.length);
    for (const { id, sources, known, limits, gap } of CONCLUSIONS) {
      expect(sources.length, id).toBeGreaterThan(0);
      expect(known.sources.length, id).toBeGreaterThan(0);
      expect(limits.length, id).toBeGreaterThan(0);
      for (const source of [...sources, ...known.sources]) expect(source.url, id).toMatch(/^https:\/\/\S+$/);
      if (gap) expect(GAPS.map((one) => one.id)).toContain(gap);
      expect(known.text, id).toMatch(/[Nn]o encontramos/);
    }
    for (const study of DEPRESSION_STUDIES) if (study.any && study.strict) expect(study.strict, study.who).toBeLessThan(study.any);
  });
  test('they follow the rules of the site about suicide and style', () => {
    const text = CONCLUSIONS.flatMap(({ title, finding, known, limits, study }) => [
      title,
      ...finding,
      known.text,
      ...limits,
      ...Object.values(study),
    ]);
    expect(harmfulWords({ title: '', summary: '', plain: text, pro: [], unknowns: [], disagreement: '', claims: [] })).toEqual([]);
    expect(text.filter((line) => /[—–!¡]|NaN|undefined/.test(line))).toEqual([]);
  });
});
