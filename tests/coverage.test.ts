import { expect, test } from 'vitest';
import { ABROAD, COUNTED, REGIONS, SURVEY } from '@/content/coverage';
import { CENSUS, DEPARTMENTS_MAP, MAP_SIZE } from '@/content/departments';
import { BY_DEPARTMENT, BY_REGION, COUNTRY_RATE, POPULATION } from '@/lib/coverage';
import { DEPARTMENTS } from '@/lib/psychiatrists';

test('the map has the 19 departments, inside its frame, with the population of the census', () => {
  expect(new Set(DEPARTMENTS_MAP.map((department) => department.name)).size).toBe(19);
  expect(POPULATION).toBe(3_499_451);
  for (const { name, at, path } of DEPARTMENTS_MAP) {
    expect(path, name).toMatch(/^M[\d.]+ [\d.]+(L[\d.]+ [\d.]+)+/);
    const numbers = path.match(/[\d.]+/g)!.map(Number);
    for (const [x, y] of [at, ...numbers.flatMap((value, n) => (n % 2 ? [] : [[value, numbers[n + 1]!]]))]) {
      expect(x, name).toBeLessThanOrEqual(MAP_SIZE.width);
      expect(y, name).toBeLessThanOrEqual(MAP_SIZE.height);
    }
  }
  // A department the directory writes in another way would be missing from the map.
  expect(DEPARTMENTS.filter((name) => !DEPARTMENTS_MAP.some((department) => department.name === name))).toEqual([]);
});

test('the regions of the survey cover the country once', () => {
  const all = REGIONS.flatMap((region) => region.departments);
  expect(all.toSorted()).toEqual(DEPARTMENTS_MAP.map((department) => department.name).toSorted());
  // Some work in two regions, so together they are more than the people.
  expect(REGIONS.reduce((sum, region) => sum + region.working, 0)).toBeGreaterThanOrEqual(COUNTED.active);
  for (const url of [SURVEY.url, CENSUS.url]) expect(url).toMatch(/^https:\/\/\S+$/);
});

test('the figures are what the page says about them', () => {
  const rate = (name: string) => BY_REGION.find((region) => region.name === name)!.rate;
  expect(rate('Montevideo')).toBeCloseTo((256 / 1_302_954) * 100_000, 0);
  // "Lo muy desigual es el reparto": the capital first and by far.
  for (const region of BY_REGION.slice(1)) expect(rate('Montevideo') / region.rate, region.name).toBeGreaterThan(3);
  // "Más que las Américas, parecido a Europa según la OMS y la mitad de la mayoría de Eurostat."
  const [eurostat, europe, americas] = ABROAD.map((row) => row.value) as [number, number, number];
  expect(COUNTRY_RATE).toBeGreaterThan(americas);
  expect(Math.abs(COUNTRY_RATE - europe)).toBeLessThan(1);
  expect(COUNTRY_RATE / eurostat).toBeCloseTo(0.5, 1);
});

test('a department with nobody published has no step on the map, and the others have people and a page', () => {
  for (const { people, rate, level, publishers, name } of BY_DEPARTMENT) {
    expect([people > 0, rate > 0, publishers > 0], name).toEqual(Array(3).fill(level > 0));
  }
});
