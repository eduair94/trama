import { describe, expect, test } from 'vitest';
import { inPeople, invited, outcomeOf, peopleFor, percentFrom } from '@/lib/screening';

describe('what a positive is worth', () => {
  test('the same test is worth less where what it looks for is rare', () => {
    const good = { sensitivity: 90, specificity: 90 };
    expect(outcomeOf(good, 50).positive).toBeCloseTo(90);
    // 9 found and 99 alarmed of 1,000.
    const rare = outcomeOf(good, 1);
    expect([rare.found, rare.missed, rare.alarmed, rare.cleared].map(Math.round)).toEqual([9, 1, 99, 891]);
    expect(rare.positive).toBeCloseTo(8.33, 2);
    expect(rare.negative).toBeCloseTo(99.89, 2);
  });
  test('everybody is counted once', () => {
    const { found, missed, alarmed, cleared } = outcomeOf({ sensitivity: 71, specificity: 80.7 }, 13.4);
    expect(found + missed + alarmed + cleared).toBeCloseTo(1000);
  });
  test('in whole people it still adds up', () => {
    for (let frequency = 0; frequency <= 100; frequency += 0.7) {
      const { found, missed, alarmed, cleared, warned } = inPeople(outcomeOf({ sensitivity: 87.8, specificity: 80.8 }, frequency));
      expect(found + missed + alarmed + cleared).toBe(1000);
      expect(found + alarmed).toBe(warned);
      expect(Math.min(found, missed, alarmed, cleared)).toBeGreaterThanOrEqual(0);
    }
  });
  test('without positives there is no share of them', () => {
    expect(outcomeOf({ sensitivity: 0, specificity: 100 }, 10).positive).toBeNull();
    expect(outcomeOf({ sensitivity: 0, specificity: 100 }, 64.1).positive).toBeNull();
    expect(outcomeOf({ sensitivity: 100, specificity: 0 }, 10).negative).toBeNull();
  });
});

test('a percentage is read as people write it', () => {
  expect(['80', '80,7', ' 80.7 %', '0', '100'].map(percentFrom)).toEqual([80, 80.7, 80.7, 0, 100]);
  expect(['', '101', '-3', 'mucho', '1e2', undefined, ['1', '2']].map(percentFrom)).toEqual(Array(7).fill(undefined));
});

test('says how many people a study needs for its margin', () => {
  expect([5, 10, 15].map((margin) => peopleFor(80, margin))).toEqual([246, 62, 28]);
  expect(invited(62, 2)).toBe(3100);
});
