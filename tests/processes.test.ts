import { describe, expect, test } from 'vitest';
import { deadlines, lastDayOf, processStatus, statusOf, timeline, type Milestone, type Process } from '@/lib/processes';

const source = { name: 'Fuente', url: 'https://example.org/' };
const promise = (date?: string, more: Partial<Milestone> = {}): Milestone => ({
  title: `Plazo ${date}`,
  detail: '',
  kind: 'promise',
  date,
  sources: [source],
  ...more,
});
const process = (milestones: Milestone[]): Process => ({
  slug: 'x',
  title: 'X',
  searchTitle: 'X',
  symbol: 'ley',
  summary: '',
  plain: [],
  pro: [],
  milestones,
  positions: [],
  unknowns: [],
  checkedOn: '2026-12-24',
});

describe('statusOf', () => {
  test('a deadline is late only after its last day', () => {
    expect(statusOf(promise('2026-12-31'), '2026-12-31')).toBe('soon');
    expect(statusOf(promise('2026-12-31'), '2027-01-01')).toBe('late');
  });
  test('a year or a month lasts until its last day', () => {
    expect(lastDayOf('2028-02')).toBe('2028-02-29');
    expect(lastDayOf('2026-12')).toBe('2026-12-31');
    expect(statusOf(promise('2026'), '2026-11-01')).toBe('open');
    expect(statusOf(promise('2026'), '2027-01-01')).toBe('late');
  });
  test('proof makes it kept, and what already happened has no status', () => {
    expect(statusOf(promise('2025', { kept: { on: '2025-12-01', source } }), '2026-12-24')).toBe('kept');
    expect(statusOf({ ...promise('2025'), kind: 'fact' }, '2026-12-24')).toBeUndefined();
    expect(statusOf(promise(), '2026-12-24')).toBe('undated');
  });
});

test('deadlines leave out kept and undated promises and go by date', () => {
  const list = deadlines(
    [process([promise('2029'), promise(), promise('2025'), promise('2026-12-29'), promise('2024', { kept: { on: '2024', source } })])],
    '2026-12-24',
  );
  expect(list.map((entry) => [entry.milestone.date, entry.status])).toEqual([
    ['2025', 'late'],
    ['2026-12-29', 'soon'],
    ['2029', 'open'],
  ]);
});
test('a process shows its most urgent promise', () => {
  expect(processStatus(process([promise('2029'), promise('2025')]), '2026-12-24')).toBe('late');
  expect(processStatus(process([promise('2025', { kept: { on: '2025', source } })]), '2026-12-24')).toBe('kept');
});
test('the timeline puts today between what passed and what comes', () => {
  const { past, next, undated } = timeline(
    process([promise('2029'), promise('2025'), { ...promise('2026-12-21'), kind: 'fact' }, promise()]),
    '2026-12-24',
  );
  expect(past.map((m) => m.date)).toEqual(['2025', '2026-12-21']);
  expect(next.map((m) => m.date)).toEqual(['2029']);
  expect(undated).toHaveLength(1);
});
