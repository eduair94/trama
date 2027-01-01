import { describe, expect, test } from 'vitest';
import {
  accuracyByTruth,
  CONDITIONS,
  elsewhere,
  findStudies,
  howTested,
  KINDS,
  LOOKS,
  MAP,
  median,
  rangeOf,
  rankCorrelation,
  READINGS,
  standingPhotos,
  STUDIES,
  studiesAddress,
  studyFilters,
  tally,
  TRUTHS,
  VALIDATIONS,
} from '@/lib/ai-studies';

describe('the map of AI that looks at people', () => {
  test('each study is there once, with words that the pages know', () => {
    expect(new Set(STUDIES.map(({ id }) => id)).size).toBe(STUDIES.length);
    for (const study of STUDIES) {
      expect(Object.keys(KINDS), study.id).toContain(study.kind);
      for (const key of study.condition) expect(Object.keys(CONDITIONS), study.id).toContain(key);
      for (const key of study.looks ?? []) expect(Object.keys(LOOKS), study.id).toContain(key);
      if (study.validation) expect(Object.keys(VALIDATIONS), study.id).toContain(study.validation);
      if (study.truth) expect(Object.keys(TRUTHS), study.id).toContain(study.truth);
      if (study.accuracy !== undefined) expect(study.accuracy > 1 && study.accuracy <= 100, study.id).toBe(true);
      if (study.auc !== undefined) expect(study.auc > 0 && study.auc <= 1, study.id).toBe(true);
      expect(study.year, study.id).toBeLessThanOrEqual(Number(MAP.checkedOn.slice(0, 4)));
    }
  });
  test('the ways to test add up to all the readings', () => {
    expect(Object.values(howTested).reduce((a, b) => a + b)).toBe(READINGS.length);
    expect(elsewhere.readings).toBeGreaterThan(100);
  });
  test('the list is narrowed by the address, and what is unknown counts for nothing', () => {
    const filters = studyFilters({ mira: 'cara', condicion: ['autismo', 'nada'], marca: 'retirado', otra: 'x' });
    expect(filters).toEqual({ mira: 'cara', condicion: 'autismo', marca: 'retirado' });
    const found = findStudies(filters);
    expect(found.length).toBeGreaterThan(5);
    expect(found.every((study) => study.retracted && study.looks!.includes('cara'))).toBe(true);
    expect(studiesAddress(filters, 2)).toBe('/investigacion/ia/estudios?mira=cara&condicion=autismo&marca=retirado&pagina=2');
    expect(findStudies({ prueba: 'no-dice' }).length).toBe(howTested.unsaid);
  });
});

test('sums', () => {
  expect([median([3, 1, 2]), median([4, 1, 2, 3])]).toEqual([2, 2.5]);
  expect(tally([['a', 'b'], ['b'], undefined])).toEqual([
    ['b', 2],
    ['a', 1],
  ]);
  expect(
    rankCorrelation([
      [1, 10],
      [2, 20],
      [3, 30],
    ]),
  ).toBeCloseTo(1);
  expect(
    rankCorrelation([
      [1, 30],
      [2, 20],
      [3, 10],
    ]),
  ).toBeCloseTo(-1);
  // With ties, checked by hand.
  expect(
    rankCorrelation([
      [1, 1],
      [1, 2],
      [2, 2],
    ]),
  ).toBeCloseTo(0.5);
});

test('says between which values a share may be', () => {
  // Wilson for 13 of 44, and for none of 10: never below zero.
  expect(rangeOf(13, 44).map(Math.round)).toEqual([18, 44]);
  expect(rangeOf(0, 10)[0]).toBeCloseTo(0);
  expect(rangeOf(0, 10)[1]).toBeCloseTo(27.75, 1);
});

test('says how many of the works with pictures of the internet are retracted, and what is left without them', () => {
  const photos = accuracyByTruth.find(({ truth }) => truth === 'fotos-publicas')!;
  expect([photos.works, photos.retracted, photos.median]).toEqual([8, 4, 95.25]);
  expect(standingPhotos).toEqual({ works: 4, median: 96 });
  // The page says that none of them tells its size.
  expect(READINGS.filter(({ truth, people, accuracy }) => truth === 'fotos-publicas' && people && accuracy !== undefined)).toEqual([]);
});
