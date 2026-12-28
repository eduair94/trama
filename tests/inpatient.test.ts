import { existsSync, readdirSync, statSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { ADMISSION, ASK, CENTRES, CHECKED_ON, OTHERS } from '@/content/inpatient';
import { SERVICES } from '@/content/services';
import { WARDS } from '@/content/services/wards';
import {
  addressOf,
  ANSWERS,
  centreBySlug,
  criteria,
  CRITERIA,
  filtersFrom,
  findAmong,
  findCentres,
  HALFWAY,
  isOpen,
  isSilent,
  LISTED,
  opinionPoints,
  PENALTY,
  PROVIDERS,
  providersOf,
  PUBLIC,
  ranked,
  type Centre,
} from '@/lib/inpatient';
import { harmfulWords } from '@/pipeline/check';

const isLink = (url: string) => /^https?:\/\/[^\s]+$/.test(url);
const DAY = /^\d{4}-\d\d-\d\d$/;
const sizes = (file: string) => [480, 960].map((width) => `public/fotos/${file}-${width}.webp`);

describe('content', () => {
  test('the centre the directory was made for is in it', () => expect(centreBySlug('centro-klinos')).toBeDefined());
  test('each one is a service, once', () => {
    expect(new Set(CENTRES.map(({ slug }) => slug)).size).toBe(CENTRES.length);
    for (const { slug } of CENTRES) expect(SERVICES.map((service) => service.slug)).toContain(slug);
  });
  test.each(CENTRES.map((centre) => [centre.slug, centre] as const))('%s', (_, centre) => {
    for (const { file, alt, source, licence } of centre.photos) {
      if (licence) expect(licence.by && isLink(licence.url)).toBeTruthy();
      for (const path of sizes(file)) expect(existsSync(path), path).toBe(true);
      expect(alt.length).toBeGreaterThan(10);
      expect(isLink(source.url)).toBe(true);
    }
    for (const { provider, says, year, source } of centre.agreements) {
      expect(provider && says).toBeTruthy();
      expect(year).toBeGreaterThan(2000);
      expect(isLink(source.url)).toBe(true);
    }
    for (const { sources } of centre.precedents) {
      expect(sources.length).toBeGreaterThan(0);
      expect(sources.every(({ url }) => isLink(url))).toBe(true);
    }
    if (centre.listed) expect(new URL(centre.listed.source.url).hostname).toMatch(/\.gub\.uy$/);
    expect(new Set(centre.answers).size).toBe(centre.answers.length);
    if (!centre.reviews) return;
    const { rating, count, stars, readOn, url } = centre.reviews;
    expect(readOn).toMatch(DAY);
    expect(url).toMatch(/^https:\/\/www\.google\.com\/maps\//);
    // The figures were copied by hand: the average of the stars has to give the rating.
    expect(stars.reduce((sum, many) => sum + many, 0)).toBe(count);
    expect(Math.abs(stars.reduce((sum, many, index) => sum + many * (5 - index), 0) / count - rating)).toBeLessThan(0.06);
  });
  test('no picture is left without its centre, and none is heavy', () => {
    const used = CENTRES.flatMap(({ photos }) => photos.flatMap(({ file }) => sizes(file))).sort();
    const kept = readdirSync('public/fotos').map((name) => `public/fotos/${name}`);
    expect(kept.sort()).toEqual(used);
    for (const path of kept) expect(statSync(path).size, path).toBeLessThan(path.includes('-480') ? 70_000 : 200_000);
  });
  test('the texts follow the rules of the site', () => {
    const plain = [
      ...ASK,
      ...[...ADMISSION, ...OTHERS].flatMap((step) => [step.title, step.detail]),
      ...CENTRES.flatMap(({ photos, agreements, claims, precedents, comments = [], listed }) => [
        ...photos.map(({ alt }) => alt),
        ...agreements.map(({ says }) => says),
        ...precedents.map(({ text }) => text),
        ...comments.flatMap(({ says }) => says),
        claims?.says ?? '',
        listed?.says ?? '',
      ]),
    ];
    expect(harmfulWords({ title: '', summary: '', plain, pro: [], unknowns: [], disagreement: '', claims: [] })).toEqual([]);
    expect(plain.filter((line) => /[—–!¡]/.test(line))).toEqual([]);
    expect(CHECKED_ON).toMatch(DAY);
    // Only the month: the day could tell who wrote.
    for (const { comments = [] } of CENTRES) for (const { received } of comments) expect(received).toMatch(/^\d{4}-\d{2}$/);
    for (const step of [...ADMISSION, ...OTHERS]) expect(isLink(step.source.url)).toBe(true);
  });
});

const centre = (over: Partial<Centre>): Centre => ({
  slug: SERVICES[0]!.slug,
  photos: [],
  agreements: [],
  answers: [],
  precedents: [],
  ...over,
});
const source = { name: 'x', url: 'https://x.gub.uy/' };
const agreement = (provider: string) => ({ provider, says: 'x', year: 2024, source });

describe('the order', () => {
  test('the four parts add up to a hundred', () => {
    expect(criteria.reduce((sum, key) => sum + CRITERIA[key].most, 0)).toBe(100);
    expect(Object.keys(ANSWERS).length * 5).toBe(CRITERIA.informacion.most);
    for (const { total } of LISTED) expect(total).toBeLessThanOrEqual(100);
  });
  test('few reviews weigh less than many', () => {
    expect(opinionPoints({ rating: 5, count: 2 })).toBeLessThan(opinionPoints({ rating: 4, count: 150 }));
    expect(opinionPoints({ rating: 1, count: 2 })).toBeGreaterThan(opinionPoints({ rating: 1.5, count: 100 }));
  });
  test('an open investigation leaves a centre without a position, and the next one takes it', () => {
    const [a, b, c] = SERVICES.map(({ slug }) => slug) as [string, string, string];
    const listed = { says: 'x', source };
    const list = ranked([
      centre({
        slug: a,
        listed,
        agreements: [agreement('A'), agreement('B')],
        precedents: [{ year: 2026, text: 'x', stage: 'open', sources: [source] }],
      }),
      centre({ slug: b, listed }),
      centre({ slug: c }),
    ]);
    expect(list.map(({ slug, position }) => [slug, position])).toEqual([
      [b, 1],
      [c, 2],
      [a, undefined],
    ]);
  });
  test('the same points are the same position, and the same provider counts once', () => {
    const [a, b] = SERVICES.map(({ slug }) => slug) as [string, string];
    const list = ranked([
      centre({ slug: a, agreements: [agreement('A'), agreement('A')] }),
      centre({ slug: b, agreements: [agreement('B')] }),
    ]);
    expect(providersOf(centre({ agreements: [{ ...agreement('A'), past: true }] }))).toEqual([]);
    expect(list.map(({ position, total }) => [position, total])).toEqual([
      [1, 25],
      [1, 25],
    ]);
  });
  test('what was established takes points off once, and what is old or unclear does not', () => {
    const slug = SERVICES[0]!.slug;
    const totalOf = (...precedents: Centre['precedents']) =>
      ranked([centre({ slug, listed: { says: 'x', source }, precedents })])[0]!.total;
    const precedent = (year: number, stage: 'proven' | 'unclear') => ({ year, stage, text: 'x', sources: [source] });
    const clean = totalOf();
    expect(totalOf(precedent(2024, 'proven'), precedent(2025, 'proven'))).toBe(clean - PENALTY.points);
    expect(totalOf(precedent(2010, 'proven'))).toBe(clean);
    expect(totalOf(precedent(2024, 'unclear'))).toBe(clean);
  });
  test('whoever has an open investigation is never numbered', () => {
    for (const one of LISTED) expect(one.position === undefined).toBe(isOpen(one));
  });
});

describe('filters', () => {
  test('a provider leads to the centres that name it', () => {
    for (const convenio of PROVIDERS) {
      const { found } = findCentres({ convenio });
      expect(found.length).toBeGreaterThan(0);
      for (const { agreements } of found) expect(agreements.map(({ provider }) => provider)).toContain(convenio);
    }
  });
  test('whoever does not say its ages is shown apart, not hidden', () => {
    const { found, unsure } = findCentres({ para: 'adultos' });
    for (const { service } of found) expect(service.people).toContain('adultos');
    expect(unsure.length).toBeGreaterThan(0);
    for (const { service } of unsure) expect(isSilent(service)).toBe(true);
    // It names older people and does not say who else: read from its `unknowns`.
    expect(unsure.map(({ slug }) => slug)).toContain('sanatorio-parque');
    expect(findCentres({ para: 'mayores' }).found.map(({ slug }) => slug)).toEqual(
      expect.arrayContaining(['sanatorio-parque', 'sanatorio-villa-carmen', 'centro-klinos']),
    );
    expect(findCentres({}).unsure).toEqual([]);
    expect(findCentres({}).found).toEqual(LISTED);
  });
  test('one that says it works with many providers is still shown to whoever chose another', () => {
    const { found, mayTake } = findCentres({ convenio: 'COMECA' });
    expect(found.map(({ slug }) => slug)).toEqual(['comeca-internacion-psiquiatrica']);
    expect(mayTake.length).toBeGreaterThan(0);
    for (const { claims } of mayTake) expect(claims).toBeDefined();
  });
  test('a halfway house is not in the order, and keeps its page', () => {
    for (const { slug } of HALFWAY) {
      expect(LISTED.map((one) => one.slug)).not.toContain(slug);
      expect(centreBySlug(slug)).toBeDefined();
    }
  });
  test('the public places are listed apart, and the ones that closed their doors say so', () => {
    expect(PUBLIC.map(({ slug }) => slug)).toEqual(expect.arrayContaining(['hospital-vilardebo', 'ex-colonias-etchepare-rossi']));
    for (const { slug, closed, service } of PUBLIC) {
      expect(LISTED.map((one) => one.slug)).not.toContain(slug);
      expect(centreBySlug(slug)).toBeDefined();
      if (closed) expect(service.summary).toMatch(/no recibe|no admite/i);
    }
    expect(PUBLIC.map(({ slug }) => slug)).toEqual(expect.arrayContaining(WARDS.map(({ slug }) => slug)));
    // Its page opens with them.
    for (const { service } of PUBLIC) expect(service.phones, service.name).not.toEqual([]);
    for (const { service } of PUBLIC.filter(({ works }) => works)) expect(service.offers.join(), service.name).not.toMatch(/internación/i);
    expect(findAmong(PUBLIC, { convenio: 'ASSE' }).found).toEqual(PUBLIC);
    expect(findAmong(PUBLIC, { convenio: 'COMECA' }).found).toEqual([]);
    expect(findAmong(PUBLIC, { donde: 'San José' }).found.map(({ slug }) => slug)).toContain('ex-colonias-etchepare-rossi');
  });
  test('nobody is sent to ask at a place that admits nobody', () => {
    for (const para of ['ninos', 'adolescentes'] as const)
      for (const { slug, closed } of findAmong(PUBLIC, { para }).unsure) expect(closed, slug).toBeUndefined();
    const { found, unsure } = findAmong(PUBLIC, { para: 'adolescentes' });
    expect(found.map(({ slug }) => slug)).toContain('hospital-maciel');
    // Nothing says from which age it takes people.
    expect(unsure.map(({ slug }) => slug)).toContain('hospital-de-rivera');
    // The wards for adults start at 15: nobody sends a child there.
    expect(findAmong(PUBLIC, { para: 'ninos' })).toMatchObject({ found: [], unsure: [] });
    expect(findAmong(PUBLIC, { para: ['ninos', 'adolescentes'] }).unsure).toEqual(unsure);
  });
  test('an address with values that do not exist is the whole list', () => {
    expect(filtersFrom({ convenio: 'constructor', para: 'nadie', donde: 'Marte' })).toEqual({});
    expect(addressOf({ para: 'adultos' })).toBe('/internacion?para=adultos');
  });
});
