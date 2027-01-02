import { describe, expect, test } from 'vitest';
import { SYMBOLS } from '@/components/symbols';
import {
  BURNOUT,
  BURNOUT_IS,
  DISCLAIMERS,
  DISTRESS,
  DOCTORS_CAVEAT,
  LINKED_TO,
  NARCISSISM,
  SMALL_STUDIES,
  SUPPORT,
  SURVEY_2026,
} from '@/content/health-workers';
import { CARE_STEPS, COMPANY, COMPLAINTS, COVERAGE, EMERGENCY_APP, LINES, NATIONAL_LINE, THE_CALL, YOUTH_CENTRES } from '@/content/help';
import { PROCESSES } from '@/content/processes';
import { LAW_HISTORY, LAW_PARTS, NOT_IN_LAW } from '@/content/law';
import { GAPS } from '@/content/research-gaps';
import { CHECKED_ON, MEANINGS, REGISTER, REGISTER_COPY } from '@/content/treatments';
import { SUICIDE_BY_AGE_2025, SUICIDE_DEATHS } from '@/content/series';
import { FAMILY } from '@/lib/site';
import { harmfulWords } from '@/pipeline/check';

const law = Object.values(LAW_PARTS).flatMap((part) => part.steps);
const steps = [...law, ...CARE_STEPS, ...COVERAGE, ...COMPANY, ...COMPLAINTS, YOUTH_CENTRES];
const findings = [BURNOUT_IS, DOCTORS_CAVEAT, ...LINKED_TO, ...DISTRESS, ...NARCISSISM, SUPPORT];
const isLink = (url: string) => /^https:\/\/[^\s]+$/.test(url);

describe('commitments', () => {
  test('addresses are unique and symbols exist', () => {
    expect(new Set(PROCESSES.map((process) => process.slug)).size).toBe(PROCESSES.length);
    for (const process of PROCESSES) expect(SYMBOLS).toHaveProperty(process.symbol);
  });
  test.each(PROCESSES.flatMap((process) => process.milestones.map((milestone) => [milestone.title, milestone] as const)))(
    '%s',
    (_, milestone) => {
      expect(milestone.sources.length).toBeGreaterThan(0);
      expect(milestone.sources.every((source) => isLink(source.url))).toBe(true);
      if (milestone.date) expect(milestone.date).toMatch(/^\d{4}(-\d\d){0,2}$/);
      else expect(milestone.when).toBeTruthy();
      if (milestone.kind === 'promise') expect(milestone.owner).toBeTruthy();
      if (milestone.kept) expect(isLink(milestone.kept.source.url)).toBe(true);
    },
  );
  test('titles do not repeat inside a process (they are its keys)', () => {
    for (const process of PROCESSES) expect(new Set(process.milestones.map((m) => m.title)).size).toBe(process.milestones.length);
  });
});

test('the four sites are named alike, and in the same order, in their four repositories', () => {
  expect([FAMILY.name, FAMILY.page]).toEqual(['Uruguay a la vista', 'https://cambio-uruguay.com/proyectos']);
  expect(FAMILY.sites.map(({ name, href }) => [name, href])).toEqual([
    ['Cambio Uruguay', 'https://cambio-uruguay.com/'],
    ['Con la tuya', 'https://conlatuya.checkleaked.cc/'],
    ['Trama', null],
    ['Antojo', 'https://antojate.uy/'],
  ]);
});

test('every help text names its official source and the national line is there', () => {
  for (const step of [...steps, ...LINES]) expect(isLink(step.source.url)).toBe(true);
  for (const source of [...EMERGENCY_APP.sources, ...THE_CALL.sources]) expect(isLink(source.url)).toBe(true);
  for (const source of LAW_HISTORY.flatMap((change) => change.sources)) expect(isLink(source.url)).toBe(true);
  expect(LINES[0]!.numbers).toEqual([NATIONAL_LINE.number, NATIONAL_LINE.mobile]);
});

test('the national line explains confidentiality with its source and does not promise anonymity', () => {
  expect(THE_CALL.steps.join(' ')).toMatch(/confidencial/i);
  expect(THE_CALL.steps.join(' ')).not.toMatch(/anónim/i);
  expect(THE_CALL.sources.some(({ url }) => new URL(url).hostname === 'www.asse.com.uy')).toBe(true);
});

test('what an approval means names its official source', () => {
  expect(CHECKED_ON).toMatch(/^\d{4}-\d\d-\d\d$/);
  for (const source of [REGISTER, REGISTER_COPY, ...Object.values(MEANINGS).flatMap((meaning) => meaning.sources)])
    expect(isLink(source.url)).toBe(true);
});

test('every finding about health workers names its study', () => {
  const sources = [...findings.flatMap((finding) => finding.sources), ...BURNOUT.map((row) => row.source), ...SMALL_STUDIES, SURVEY_2026];
  for (const source of sources) expect(isLink(source.url), source.name).toBe(true);
  for (const finding of findings) expect(finding.sources.length, finding.text).toBeGreaterThan(0);
  // From the most answers to the fewest: ordering by the share would make a ranking the studies do not allow.
  expect(BURNOUT.map((row) => row.answers)).toEqual(BURNOUT.map((row) => row.answers).toSorted((a, b) => b - a));
});

test('hand-written texts follow the same rules as the generated ones', () => {
  const text = [
    ...PROCESSES.flatMap((p) => [
      p.summary,
      ...p.plain,
      ...p.pro,
      ...p.unknowns,
      ...p.milestones.flatMap((m) => [m.title, m.detail]),
      ...p.positions.map((x) => x.says),
    ]),
    ...steps.flatMap((step) => [step.title, step.detail]),
    ...NOT_IN_LAW,
    ...LAW_HISTORY.map((change) => change.text),
    ...LINES.map((line) => line.detail),
    EMERGENCY_APP.title,
    ...EMERGENCY_APP.steps,
    THE_CALL.title,
    ...THE_CALL.steps,
    ...findings.map((finding) => finding.text),
    ...DISCLAIMERS.flatMap(({ title, text }) => [title, text]),
    ...Object.values(MEANINGS).map((meaning) => meaning.means),
    ...GAPS.flatMap((gap) => [
      gap.title,
      ...gap.why.map((fact) => fact.text),
      ...gap.counts.map((count) => count.label),
      gap.found,
      gap.missing,
      gap.decision?.text ?? '',
      gap.question,
      gap.design,
      gap.data,
    ]),
  ];
  expect(harmfulWords({ title: '', summary: '', plain: text, pro: [], unknowns: [], disagreement: '', claims: [] })).toEqual([]);
  expect(text.filter((line) => /[—–!¡]/.test(line))).toEqual([]);
});

test('the yearly series is whole and the totals agree with their parts', () => {
  SUICIDE_DEATHS.forEach((row, index) => {
    expect(row.year).toBe(2000 + index);
    // The files have up to one death a year with no sex on record.
    expect(row.deaths - row.men - row.women).toBeGreaterThanOrEqual(0);
    expect(row.deaths - row.men - row.women).toBeLessThanOrEqual(1);
  });
  expect(SUICIDE_BY_AGE_2025.reduce((sum, row) => sum + row.deaths, 0)).toBe(SUICIDE_DEATHS.at(-1)!.deaths);
});
