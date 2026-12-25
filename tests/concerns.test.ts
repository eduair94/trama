import { describe, expect, test } from 'vitest';
import { BENEFITS } from '@/content/benefits';
import { PARTS, SOURCES } from '@/content/benefits/psychiatrist';
import { SITUATIONS } from '@/content/benefits/situations';
import { CONCERNS } from '@/content/concerns';
import { GUIDE } from '@/content/guide';
import { addressOf, areaKeys, benefitBySlug, FILTER_PAGES, filtersFrom, findBenefits, type Benefit } from '@/lib/benefits';
import { cardOf } from '@/lib/cards';
import { concernsIn, pathOf, SECTIONS, servicesFor, type SectionKey, type Shelf } from '@/lib/concerns';

import { harmfulWords } from '@/pipeline/check';
import { DEPARTMENTS, DIALLABLE } from './support';

const draft = (plain: string[]) => ({ title: '', summary: '', plain, pro: [], unknowns: [], disagreement: '', claims: [] });
/** The name of a group, in its own words. */
const OWN_NAMES = /Adictos a Internet y la Tecnología Anónimos/g;
/** What any text of these pages must pass. Suicide is checked page by page, as a reader meets it. */
const wellWritten = (written: string[]) => {
  const texts = written.map((text) => text.replace(OWN_NAMES, 'ITAA'));
  expect(harmfulWords(draft(texts))).toEqual([]);
  expect(texts.filter((text) => /[—–!¡]|\*\*/.test(text))).toEqual([]);
  expect(texts.filter((text) => /\b(adict[oa]s?|loc[oa]s?|enferm[oa]s? mental(es)?|minusv[aá]lid[oa]s?|sufren? de)\b/i.test(text))).toEqual(
    [],
  );
  expect(texts.filter((text) => !text.trim())).toEqual([]);
};
const unique = (list: string[]) => expect(new Set(list).size).toBe(list.length);
const linked = (urls: string[]) => {
  unique(urls);
  for (const url of urls) expect(url).toMatch(/^https?:\/\/[^\s]+$/);
};

describe('addictions and disorders', () => {
  test('addresses are unique and every shelf has something', () => {
    unique(CONCERNS.map(pathOf));
    for (const [section, { shelves }] of Object.entries(SECTIONS))
      for (const shelf of Object.keys(shelves)) expect(concernsIn(section as SectionKey, shelf as Shelf).length, shelf).toBeGreaterThan(0);
    for (const concern of CONCERNS) expect(Object.keys(SECTIONS[concern.section].shelves)).toContain(concern.shelf);
  });
  test.each(CONCERNS.map((concern) => [pathOf(concern), concern] as const))('%s', (path, concern) => {
    expect(concern.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(concern.title.length).toBeLessThanOrEqual(60);
    expect(concern.checkedOn).toMatch(/^\d{4}-\d\d-\d\d$/);
    const { start, signs, helps, near = [], urgent = [], law = [], unknowns } = concern;
    for (const list of [start, signs, helps]) expect(list.length).toBeGreaterThan(0);
    for (const list of [start, signs, helps, near, urgent, law, unknowns]) unique(list);
    wellWritten([
      ...[concern.name, concern.summary, concern.notice ?? 'ok', ...start, ...signs, ...helps, ...near, ...urgent, ...law, ...unknowns],
      ...concern.resources.flatMap((resource) => [resource.title, resource.detail]),
    ]);
    linked(concern.sources.map((source) => source.url));
    linked(concern.resources.map((resource) => resource.url));
    expect(concern.sources.length).toBeGreaterThan(0);
    // A name written wrong would quietly take the service off the page.
    unique(concern.services);
    expect(servicesFor(concern).length).toBe(concern.services.length);
    // Shared by message, it never travels without the help line.
    expect(cardOf(path)?.sensitive).toBe(true);
  });
});

describe('benefits', () => {
  test('addresses are unique, and every subject has something', () => {
    unique(BENEFITS.map((benefit) => benefit.slug));
    unique(BENEFITS.map((benefit) => benefit.name));
    expect(BENEFITS.map((benefit) => benefit.slug)).not.toContain('con-tu-psiquiatra');
    for (const tema of areaKeys) expect(findBenefits({ tema }).length, tema).toBeGreaterThan(0);
    expect(FILTER_PAGES.length).toBe(areaKeys.length);
  });
  test.each(BENEFITS.map((benefit) => [benefit.slug, benefit] as const))('%s', (slug, benefit) => {
    expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    unique(benefit.where);
    for (const department of benefit.where) expect(DEPARTMENTS).toContain(department);
    expect(benefit.steps.length).toBeGreaterThan(0);
    // Either it says what it gives, or that nobody publishes it.
    expect(benefit.gives.length + benefit.unknowns.length).toBeGreaterThan(0);
    for (const list of [benefit.gives, benefit.who, benefit.papers, benefit.steps, benefit.unknowns]) unique(list);
    const { mental, time = 'ok', cost = 'ok', ifDenied = 'ok', caveat = 'ok' } = benefit;
    wellWritten([
      ...[benefit.name, benefit.summary, mental, time, cost, ifDenied, caveat],
      ...[...benefit.gives, ...benefit.who, ...benefit.papers, ...benefit.steps, ...benefit.unknowns],
      ...benefit.phones.map((phone) => phone.note ?? 'ok'),
    ]);
    for (const { number } of benefit.phones) expect(number).toMatch(DIALLABLE);
    linked(benefit.sources.map((source) => source.url));
    // An official page backs every one of them.
    expect(
      benefit.sources.some(({ url }) => /(\.gub\.uy|\.impo\.com\.uy|\.edu\.uy|\.com\.uy|\.org\.uy)$/.test(new URL(url).hostname)),
    ).toBe(true);
    expect(cardOf(`/beneficios/${slug}`)).toBeDefined();
  });
  test('every situation leads to benefits that exist', () => {
    for (const { see } of SITUATIONS) for (const slug of see) expect(benefitBySlug(slug), slug).toBeDefined();
    const pages = [...CONCERNS.map(pathOf), ...areaKeys.map((tema) => addressOf({ tema }))];
    for (const { more } of SITUATIONS) if (more) expect(pages).toContain(more.href);
    for (const { benefits = [] } of PARTS) for (const slug of benefits) expect(benefitBySlug(slug), slug).toBeDefined();
  });
  test('the guide to start with the psychiatrist follows the same rules', () => {
    unique(PARTS.map((part) => part.id));
    for (const part of PARTS) {
      expect(part.items.length).toBeGreaterThan(0);
      unique(part.items);
    }
    wellWritten(PARTS.flatMap((part) => [part.title, ...part.items]));
    linked(SOURCES.map((source) => source.url));
  });
  test('links from the guide of rights lead to a page of the site', () => {
    const inside = Object.values(GUIDE).flatMap((steps) => steps.flatMap((step) => step.more?.href ?? []));
    for (const href of inside.filter((address) => address.startsWith('/beneficios/')))
      expect(href === '/beneficios/con-tu-psiquiatra' || benefitBySlug(href.slice(12)), href).toBeTruthy();
  });
});

describe('filters of the benefits', () => {
  const benefit = (slug: string, area: Benefit['area'], where: string[]) => ({ slug, area, where }) as Benefit;
  const LIST = [benefit('pais', 'transporte', []), benefit('salto', 'transporte', ['Salto']), benefit('casa', 'vivienda', [])];
  const slugs = (filters: Parameters<typeof findBenefits>[0]) => findBenefits(filters, LIST).map((found) => found.slug);
  test('a department adds its own to what the whole country has, and puts it first', () => {
    expect(slugs({ donde: 'Salto' })).toEqual(['salto', 'pais', 'casa']);
    expect(slugs({ donde: 'Salto', tema: 'transporte' })).toEqual(['salto', 'pais']);
    expect(slugs({ donde: 'Rocha' })).toEqual(['pais', 'casa']);
  });
  test('without a department, what serves everybody goes first', () => expect(slugs({ tema: 'transporte' })).toEqual(['pais', 'salto']));
  test('what the address does not know is no filter', () => {
    expect(filtersFrom({ tema: 'constructor', donde: 'Narnia' })).toEqual({});
    expect(filtersFrom({ tema: 'transporte', otra: 'x' })).toEqual({ tema: 'transporte' });
    expect(addressOf({ tema: 'transporte' })).toBe('/beneficios?tema=transporte');
  });
});
