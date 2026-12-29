import { describe, expect, test } from 'vitest';
import { PROCESSES } from '@/content/processes';
import { GAPS, GAPS_CHECKED_ON } from '@/content/research-gaps';
import { departments } from '@/content/research-vocabulary';
import { PSYCHIATRY_HOURS, SUICIDE_BY_AGE_2021_2025, SUICIDE_BY_DEPARTMENT, SUICIDE_DEATHS } from '@/content/series';
import { answersByTheme, byDepartment, childShare, suicideByAge, suicideBySex, suicideWorks } from '@/lib/crosses';
import { knownFigures } from '@/lib/careful';
import { findWorks, isTheme, workFilters, WORKS } from '@/lib/research';
import { thousands } from '@/lib/text';
import { figures } from '@/pipeline/check';

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

describe('what is missing', () => {
  test('each one has its own address, official sources and works that are in the catalog', () => {
    expect(GAPS_CHECKED_ON).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(new Set(GAPS.map((gap) => gap.id)).size).toBe(GAPS.length);
    const slugs = PROCESSES.map((process) => process.slug);
    for (const gap of GAPS) {
      expect(gap.why.length, gap.id).toBeGreaterThan(0);
      for (const { source } of [...gap.why, ...(gap.decision ? [gap.decision] : [])]) expect(source.url, gap.id).toMatch(/^https:\/\/\S+$/);
      expect(gap.themes.every(isTheme), gap.id).toBe(true);
      expect(
        gap.processes.filter((slug) => !slugs.includes(slug)),
        gap.id,
      ).toEqual([]);
      expect(
        gap.works.filter((id) => !WORKS.some((work) => work.id === id)),
        gap.id,
      ).toEqual([]);
    }
  });
  test('those with a date go first, the closest before', () => {
    const years = GAPS.map((gap) => gap.decision?.by ?? 9999);
    expect(years).toEqual(years.toSorted((a, b) => a - b));
  });
  test('the search behind each count is one the page of works understands', () => {
    for (const { filters } of GAPS.flatMap((gap) => gap.counts))
      expect(workFilters({ ...filters }), JSON.stringify(filters)).toEqual(filters);
  });
  /** It fails when the catalog grows past what a person read: read the new works, write again what is missing, then raise the number. */
  test.each(GAPS.flatMap((gap) => gap.counts.map((count) => [`${gap.id}: ${count.label}`, count] as const)))('%s', (_, count) => {
    expect(findWorks(count.filters).length).toBeLessThanOrEqual(count.atMost);
  });
  test.each(GAPS.map((gap) => [gap.id, gap] as const))('%s: each figure of what we found is in a work it lists', (_, gap) => {
    const works = WORKS.filter((work) => gap.works.includes(work.id));
    const known = knownFigures(JSON.stringify(works));
    expect(figures(gap.found).filter((figure) => !known.has(figure))).toEqual([]);
  });
  test('the figures of suicide by sex and age are the ones of the series', () => {
    const { text } = GAPS.find((gap) => gap.id === 'suicidio-varones-y-mayores')!.why[0]!;
    const total = sum(SUICIDE_BY_AGE_2021_2025.groups.flatMap((group) => group.deaths));
    for (const count of [total, suicideBySex[0]!.deaths, suicideByAge.at(-1)!.deaths]) expect(text).toContain(thousands(count));
  });
});

describe('official figures beside the catalog', () => {
  test('ages add up to the deaths of each year', () => {
    SUICIDE_DEATHS.slice(-5).forEach((row, index) => {
      const known = sum(SUICIDE_BY_AGE_2021_2025.groups.map((group) => group.deaths[index]!));
      // Some years have a death whose age is not on record.
      expect(row.deaths - known, String(row.year)).toBeGreaterThanOrEqual(0);
      expect(row.deaths - known, String(row.year)).toBeLessThanOrEqual(2);
    });
    expect(sum(suicideByAge.map((row) => row.deaths))).toBe(sum(SUICIDE_BY_AGE_2021_2025.groups.flatMap((group) => group.deaths)));
    expect(sum(suicideBySex.map((row) => row.share))).toBe(100);
    expect(suicideWorks.withAge).toBeLessThanOrEqual(suicideWorks.all);
  });
  test('the nineteen departments are in every table, highest rate first', () => {
    const names = [...departments].sort();
    expect(Object.keys(SUICIDE_BY_DEPARTMENT.rates).sort()).toEqual(names);
    expect(Object.keys(PSYCHIATRY_HOURS.byDepartment).sort()).toEqual(names);
    expect(byDepartment.map((row) => row.rate)).toEqual(byDepartment.map((row) => row.rate).toSorted((a, b) => b - a));
  });
  test('hours of a psychiatrist: what the table of the ministry gives', () => {
    const hours = Object.fromEntries(byDepartment.map((row) => [row.name, row.hours]));
    // (2,289 + 8,878 + 6,158 + 9,169) hours for (356,056 + 811,501) users.
    expect(hours).toMatchObject({ Montevideo: 22.7, Canelones: 5.5, 'San José': 39.5 });
    // "En siete" and "de Artigas no se sabe" are written by hand in the gap about the rest of the country.
    expect(byDepartment.filter((row) => row.hasPublicChildPsychiatry === false)).toHaveLength(7);
    expect(byDepartment.filter((row) => row.hasPublicChildPsychiatry === undefined).map((row) => row.name)).toEqual(['Artigas']);
    expect(childShare).toBe(62);
  });
  test('kinds of answer never count more works than the theme has', () => {
    for (const { all, theme, ...kinds } of answersByTheme)
      for (const [kind, count] of Object.entries(kinds)) expect(count, `${theme} ${kind}`).toBeLessThanOrEqual(all);
  });
});
