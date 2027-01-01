import { describe, expect, test } from 'vitest';
import { CHECKED_ON, LOCAL_WORKS, NOVELTIES, SINCE } from '@/content/novelties';
import seen from '@/content/novelties-seen.json';
import { harmInStory } from '@/lib/careful';
import { addDays } from '@/lib/dates';
import { medicineBySlug } from '@/lib/medicines';
import { filtersFrom, findNovelties, inUruguay, newsOf, NOVELTIES_PATH, noveltiesToTell, type Novelty } from '@/lib/novelties';
import { worksWith } from '@/lib/research';
import { firstApprovals, lastApproval, newIn, ofTheMind } from '@/pipeline/novelties';

describe('novelties', () => {
  test.each(NOVELTIES.map((novelty) => [novelty.slug, novelty] as const))('%s', (_, novelty) => {
    const { date, addedOn, title, what, care = '', here = '', medicine, sources } = novelty;
    for (const day of [date, addedOn]) expect(day).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(date >= SINCE && date <= addedOn && addedOn <= CHECKED_ON).toBe(true);
    expect(sources.length).toBeGreaterThan(0);
    for (const { url } of sources) expect(url).toMatch(/^https:\/\/[^\s]+$/);
    if (medicine) expect(medicineBySlug(medicine), medicine).toBeDefined();
    expect(title).not.toMatch(/\.$/);
    for (const text of [title, what, care, here]) {
      expect(text).not.toMatch(/[—–!¡]/);
      expect(harmInStory(text)).toEqual([]);
    }
  });
  test('each one has its own address, and the works it names are in the catalog', () => {
    expect(new Set(NOVELTIES.map(({ slug }) => slug)).size).toBe(NOVELTIES.length);
    expect(worksWith(LOCAL_WORKS.map(({ id }) => id))).toHaveLength(LOCAL_WORKS.length);
  });
  test('are listed from the newest and by what was chosen', () => {
    const all = findNovelties({});
    expect(all.map(({ date }) => date)).toEqual(all.map(({ date }) => date).toSorted((a, b) => b.localeCompare(a)));
    const here = findNovelties(filtersFrom({ tipo: 'norma', donde: 'uruguay' }));
    expect(here.length).toBeGreaterThan(0);
    expect(here.every(({ kind, where }) => kind === 'norma' && where === 'uruguay')).toBe(true);
  });
  test('one from abroad says how it is here only as far as the list lets', () => {
    const say = (slug: string) => inUruguay(NOVELTIES.find((novelty) => novelty.slug === slug)!);
    expect(say('zuranolona-europa')).toBe('No figura en la lista del MSP de diciembre de 2025.');
    expect(say('rejoyn')).toContain('No encontramos un registro público');
    expect(say('psilocibina-en-evaluacion')).toBeUndefined();
    expect(say('recetas-mas-largas')).toBeUndefined();
    expect(newsOf('zuranolona').map(({ slug }) => slug)).toEqual(['zuranolona-europa']);
  });
  test('an issue takes what none has told, what changed here first, and leaves for the next what came that Friday', () => {
    const one = (slug: string, addedOn: string, where: Novelty['where']): Novelty => ({
      slug,
      date: '2027-02-01',
      addedOn,
      where,
      kind: 'medicamento',
      title: slug,
      what: '',
      sources: [],
    });
    const FRIDAY = '2027-02-12';
    const list = [
      one('too-old', addDays(FRIDAY, -91), 'uruguay'),
      one('abroad', addDays(FRIDAY, -9), 'exterior'),
      one('here', addDays(FRIDAY, -1), 'uruguay'),
      one('friday', FRIDAY, 'uruguay'),
    ];
    const told = (day: string, ...before: string[]) =>
      noveltiesToTell(day, new Set(before.map((slug) => `${NOVELTIES_PATH}#${slug}`)), list).map(({ slug }) => slug);
    expect(told(FRIDAY)).toEqual(['here', 'abroad']);
    // One that shipped after its issue closed is told in the next.
    expect(told(addDays(FRIDAY, 7), 'here')).toEqual(['friday', 'abroad']);
  });
});

describe('the weekly look', () => {
  test('the last approval is the first one or a new use, never a label nor one that was not approved', () => {
    const submission = (type: string, number: string, day: string, kind: string, status = 'AP') => ({
      submission_type: type,
      submission_number: number,
      submission_status: status,
      submission_status_date: day,
      submission_class_code: kind,
    });
    expect(
      lastApproval({
        application_number: 'NDA1',
        products: [{ brand_name: 'ALGO' }],
        submissions: [
          submission('ORIG', '1', '20220405', 'TYPE 3'),
          submission('SUPPL', '2', '20251119', 'EFFICACY'),
          submission('SUPPL', '3', '20261113', 'LABELING'),
          submission('SUPPL', '4', '20261201', 'EFFICACY', 'TA'),
        ],
      }),
    ).toEqual(['FDA NDA1 ALGO', '20251119 SUPPL-2']);
    expect(lastApproval({ application_number: 'NDA2' })).toBeUndefined();
  });
  test('of the European list only what is for people, for the mind, and not a generic', () => {
    const one = (name: string, area: string, more = {}) => ({
      category: 'Human',
      ema_product_number: 'EMEA/1',
      name_of_medicine: name,
      medicine_status: 'Authorised',
      therapeutic_area_mesh: area,
      generic: 'No',
      ...more,
    });
    expect(
      ofTheMind([
        one('Uno', 'Schizophrenia'),
        one('Copia', 'Schizophrenia', { generic: 'Yes' }),
        one('Perro', 'Anxiety, Separation', { category: 'Veterinary' }),
        one('Otro', 'Hypertension'),
        // The same name, asked for twice.
        one('Uno', 'Schizophrenia', { ema_product_number: 'EMEA/2', medicine_status: 'Refused' }),
      ]),
    ).toEqual({ 'EMA Uno EMEA/1': 'Authorised', 'EMA Uno EMEA/2': 'Refused' });
  });
  test('of the devices with a full approval only the first one of each', () => {
    const one = { pma_number: 'P1', trade_name: 'Algo', decision_date: '2025-12-08' };
    expect(firstApprovals([one, { ...one, supplement_number: 'S001', decision_date: '2026-02-01' }])).toEqual({
      'FDA P1 Algo': '2025-12-08',
    });
  });
  test('a person is told of what is new and of what changed, and of nothing else', () => {
    expect(newIn({ a: '1', b: '1', gone: '1' }, { a: '1', b: '2', c: '1' })).toEqual([
      'REVISAR b: decía 1 y ahora 2',
      'REVISAR c: es nuevo, 1',
    ]);
  });
  test('what the list tells of the FDA was seen by it', () => {
    const numbers = NOVELTIES.flatMap(({ sources }) => sources.flatMap(({ url }) => /(?:ApplNo=|\bid=)(P?\d+)/.exec(url)?.[1] ?? []));
    const names = Object.keys(seen).join('\n');
    // A generic is not watched.
    expect(numbers.filter((number) => number !== '217976' && !names.includes(number))).toEqual([]);
  });
});
