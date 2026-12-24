import { expect, test } from 'vitest';
import { addDays, daysBetween, dayOf, longDate, shortDate } from '@/lib/dates';
import { fridayOf } from '@/lib/newsletter';

test('a day is the one in Montevideo, not the one in UTC', () => {
  expect(dayOf('2026-12-25T02:30:00Z')).toBe('2026-12-24');
  expect(dayOf('2026-12-25T03:00:00Z')).toBe('2026-12-25');
});
test('days are added and counted across months and years', () => {
  expect(addDays('2026-12-21', 120)).toBe('2027-04-20');
  expect(daysBetween('2026-12-21', '2027-04-20')).toBe(120);
});
test('a date is written only as far as it is known', () => {
  expect(shortDate('2026-12-24')).toBe('24 dic 2026');
  expect(shortDate('2029')).toBe('2029');
  expect(longDate('2026-09')).toBe('setiembre de 2026');
});
test('an issue belongs to the last Friday, that day included', () => {
  expect(fridayOf('2026-12-25')).toBe('2026-12-25');
  expect(fridayOf('2026-12-26')).toBe('2026-12-25');
  expect(fridayOf('2026-12-31')).toBe('2026-12-25');
  expect(fridayOf('2027-01-01')).toBe('2027-01-01');
});
