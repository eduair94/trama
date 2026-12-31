import { describe, expect, test } from 'vitest';
import { APA_MODEL, APPS, CHECKED_ON, GAPS } from '@/content/apps';
import * as families from '@/content/families';
import type { TalkList } from '@/content/care-sources';
import { CHECKED_ON as GUIDES_CHECKED_ON, REPORT_CHECKED_ON } from '@/content/care-sources';
import * as visit from '@/content/visit';
import { addressOf, evidenceKeys, filtersFrom, findApps, needKeys, storesOf, withEvidence, type App } from '@/lib/apps';
import { harmfulWords } from '@/pipeline/check';

const isLink = (url: string) => /^https:\/\/[^\s]+$/.test(url);
/** The check looks for harmful words only in a text about suicide: the first line makes every one of these such a text. */
const harmIn = (text: string[]) =>
  harmfulWords({ title: 'Sobre el suicidio', summary: '', plain: text, pro: [], unknowns: [], disagreement: '', claims: [] });
const follows = (text: string[]) => {
  expect(harmIn(text)).toEqual([]);
  expect(text.filter((line) => /[—–!¡]/.test(line))).toEqual([]);
};
const textOf = (app: App) => [
  app.name,
  app.summary,
  app.inTreatment,
  app.maker,
  app.cost,
  app.languages,
  app.privacy,
  app.evidence.text ?? '',
  ...app.careful,
];

describe('apps', () => {
  test('each one once, and every use has at least one', () => {
    expect(CHECKED_ON).toMatch(/^\d{4}-\d\d-\d\d$/);
    for (const key of ['slug', 'name'] as const) expect(new Set(APPS.map((app) => app[key])).size).toBe(APPS.length);
    for (const para of needKeys) expect(findApps({ para }).length, para).toBeGreaterThan(0);
  });
  test.each(APPS.map((app) => [app.name, app] as const))('%s', (_, app) => {
    expect(app.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(app.needs.length).toBeGreaterThan(0);
    expect(app.sources.length).toBeGreaterThan(0);
    if (app.android) expect(app.android.id).toMatch(/^[A-Za-z]\w*(\.\w+)+$/);
    if (app.iphone) expect(app.iphone.id).toMatch(/^\d{9,10}$/);
    for (const { updated } of storesOf(app)) if (updated) expect([updated.length === 10, updated <= CHECKED_ON]).toEqual([true, true]);
    // Somebody can install it.
    expect(Boolean(app.android ?? app.iphone)).toBe(true);
    // What is said about studies comes with them, and the other way round.
    expect(app.evidence.studies.length > 0).toBe(app.evidence.level !== 'none');
    if (app.evidence.level !== 'none') expect(app.evidence.text).toBeTruthy();
    const links = [...app.evidence.studies, ...app.sources].map((source) => source.url);
    expect([...links, ...storesOf(app).map((store) => store.url)].filter((url) => !isLink(url))).toEqual([]);
    expect(new Set(links).size).toBe(links.length);
    expect(Boolean(app.spanish)).toBe(app.languages.startsWith('Español'));
    // The page writes the full stop after these two.
    expect([app.languages, app.cost].filter((text) => text.endsWith('.'))).toEqual([]);
    follows(textOf(app));
  });
  test('each one has one level of evidence, and few reach the first', () => {
    expect(evidenceKeys.flatMap((level) => withEvidence(level))).toHaveLength(APPS.length);
    // Whoever adds one here has read a trial with a comparison group, in people like those the app is listed for.
    expect(withEvidence('improved').map((app) => app.slug)).toEqual(['insomnia-coach', 'medito']);
  });
  test('the notes around the list', () => {
    follows(GAPS);
    expect(isLink(APA_MODEL.url)).toBe(true);
  });
});

test('a harmful word is caught also where nothing else speaks of suicide', () => {
  expect(harmIn(['Un plan para quien pensó en una sobredosis.'])).toHaveLength(1);
});

test('the filters add up, and an unknown value is no filter', () => {
  expect(filtersFrom({ para: 'sueno', idioma: 'es' })).toEqual({ para: 'sueno', idioma: 'es' });
  expect(filtersFrom({ para: 'constructor', idioma: 'fr' })).toEqual({});
  const two = filtersFrom({ para: ['toc', 'sueno'] });
  expect(two.para).toHaveLength(2);
  expect(findApps(two).map((app) => app.slug)).toEqual(expect.arrayContaining(findApps({ para: 'toc' }).map((app) => app.slug)));
  expect(addressOf({ para: 'sueno', idioma: 'es' })).toBe('/apps?para=sueno&idioma=es');
  expect(addressOf({})).toBe('/apps');
  expect(findApps({}).length).toBe(APPS.length);
  expect(findApps({ idioma: 'es' }).every((app) => app.spanish)).toBe(true);
  expect(findApps({ para: 'crisis' }).map((app) => app.slug)).toEqual(['calm-harm', 'prevensuic', 'safety-plan']);
});

describe('care guides', () => {
  const steps = [
    visit.BEFORE,
    visit.DURING,
    visit.REPORT,
    visit.AFTER,
    families.START,
    families.TALKING,
    families.WITH_PSYCHIATRIST,
    families.CRISIS,
    families.YOURSELF,
  ];
  const lists: TalkList[][] = [visit.TELL, visit.ASK, visit.ASK_REPORT, [families.TELL, ...families.ASK]];
  test('every step and every list names where it comes from', () => {
    for (const day of [GUIDES_CHECKED_ON, REPORT_CHECKED_ON]) expect(day).toMatch(/^\d{4}-\d\d-\d\d$/);
    for (const step of steps.flat()) expect(isLink(step.source.url), step.title).toBe(true);
    for (const list of lists.flat()) {
      expect(list.sources.length, list.title).toBeGreaterThan(0);
      expect(list.sources.every((source) => isLink(source.url))).toBe(true);
    }
  });
  test('titles do not repeat inside a part (they are its keys)', () => {
    for (const part of [...steps, ...lists]) expect(new Set(part.map((entry) => entry.title)).size).toBe(part.length);
  });
  test('they follow the rules of every text of the site', () => {
    follows([
      ...steps.flat().flatMap((step) => [step.title, step.detail]),
      ...lists.flat().flatMap((list) => [list.title, ...list.items]),
      ...visit.SHEET,
    ]);
  });
});
