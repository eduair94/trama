import { describe, expect, test } from 'vitest';
import { GUIDE } from '@/content/guide';
import { SERVICES } from '@/content/services';
import {
  addressOf,
  departmentsOf,
  FILTER_PAGES,
  filtersFrom,
  findServices,
  isOwnPage,
  kindKeys,
  ONLINE,
  whereOf,
  type Service,
} from '@/lib/services';
import { serviceData } from '@/lib/structured';
import { harmfulWords } from '@/pipeline/check';

const DEPARTMENTS =
  'Artigas,Canelones,Cerro Largo,Colonia,Durazno,Flores,Florida,Lavalleja,Maldonado,Montevideo,Paysandú,Río Negro,Rivera,Rocha,Salto,San José,Soriano,Tacuarembó,Treinta y Tres'.split(
    ',',
  );
const phonesOf = (service: Service) => [...service.phones, ...service.places.flatMap((place) => place.phones ?? [])];
const textOf = (service: Service) => [
  service.name,
  service.summary,
  ...service.about,
  ...service.offers,
  ...service.access,
  ...service.unknowns,
  ...(service.professionals ?? []),
  service.cost ?? '',
  service.caveat ?? '',
];

describe('entries', () => {
  test('addresses are unique, and every kind has somebody in it', () => {
    expect(new Set(SERVICES.map((service) => service.slug)).size).toBe(SERVICES.length);
    expect(new Set(SERVICES.map((service) => service.name)).size).toBe(SERVICES.length);
    for (const tipo of kindKeys) expect(findServices({ tipo }).length, tipo).toBeGreaterThan(0);
  });

  test.each(SERVICES.map((service) => [service.slug, service] as const))('%s', (slug, service) => {
    expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(service.checkedOn).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(service.sources.length).toBeGreaterThan(0);
    for (const { url } of service.sources) expect(url).toMatch(/^https?:\/\/[^\s]+$/);
    expect(service.about.length).toBeGreaterThan(0);
    for (const department of departmentsOf(service)) expect(DEPARTMENTS).toContain(department);
    // What a phone dials: a short line (*1020, 1934), or eight or nine digits with or without the country, or 0800.
    for (const { number } of phonesOf(service))
      expect(number).toMatch(/^(\*?\d{3,4}|0800 \d{4}|1950 \d{4}|2\d{3} \d{4}|4\d{3} \d{4}|09\d \d{3} \d{3}|\*\d{4})$/);
    // Somebody who reads the page can reach the service.
    expect(phonesOf(service).length + (service.mail ? 1 : 0) + (service.site ? 1 : 0) + service.places.length).toBeGreaterThan(0);
    // Two places written the same would be one place twice (they are its keys).
    const places = service.places.map((place) => [place.name, place.address, place.city, place.department].join());
    expect(new Set(places).size).toBe(places.length);
    for (const list of [service.about, service.offers, service.access, service.unknowns, service.professionals ?? []])
      expect(new Set(list).size).toBe(list.length);
  });

  test('the texts follow the rules of the site', () => {
    const plain = [
      ...SERVICES.flatMap(textOf),
      ...Object.values(GUIDE).flatMap((steps) => steps.flatMap((step) => [step.title, step.detail])),
    ];
    expect(harmfulWords({ title: '', summary: '', plain, pro: [], unknowns: [], disagreement: '', claims: [] })).toEqual([]);
    expect(plain.filter((line) => /[—–!¡]/.test(line))).toEqual([]);
  });

  test('the guide names an official text for each entry', () => {
    for (const steps of Object.values(GUIDE)) {
      expect(steps.length).toBeGreaterThan(0);
      expect(new Set(steps.map((step) => step.title)).size).toBe(steps.length);
      for (const step of steps)
        expect(new URL(step.source.url).hostname).toMatch(/(\.gub\.uy|\.impo\.com\.uy|\.bps\.gub\.uy|^www\.gub\.uy|\.edu\.uy)$/);
    }
  });
});

const service = (over: Partial<Service>): Service => ({
  slug: 'a',
  name: 'Centro A',
  kind: 'rehabilitacion',
  runBy: 'privado',
  people: ['adultos'],
  summary: 'Un centro.',
  about: ['Talleres de huerta.'],
  offers: [],
  access: [],
  places: [{ department: 'Montevideo' }],
  phones: [],
  unknowns: [],
  checkedOn: '2026-12-24',
  sources: [],
  ...over,
});
const LIST = [
  service({ slug: 'z', name: 'Zeta', free: true }),
  service({ slug: 'b', name: 'Beta', kind: 'psicoterapia', places: [], online: true, people: ['adolescentes'] }),
  service({ slug: 'a', name: 'Ánfora', places: [{ department: 'Salto', city: 'Salto' }] }),
];
const slugs = (filters: Parameters<typeof findServices>[0]) => findServices(filters, LIST).map((found) => found.slug);

describe('search', () => {
  test('without filters gives everything in alphabetical order, accents aside', () => expect(slugs({})).toEqual(['a', 'b', 'z']));
  test('each filter narrows, and together they all count', () => {
    expect(slugs({ tipo: 'rehabilitacion' })).toEqual(['a', 'z']);
    expect(slugs({ tipo: 'rehabilitacion', donde: 'Salto' })).toEqual(['a']);
    expect(slugs({ donde: ONLINE })).toEqual(['b']);
    expect(slugs({ para: 'adolescentes' })).toEqual(['b']);
    expect(slugs({ gratis: 'si' })).toEqual(['z']);
    expect(slugs({ gratis: 'si', donde: 'Salto' })).toEqual([]);
  });
  test('words are found without accents, in any order and in what it does', () => {
    expect(slugs({ q: 'ANFORA' })).toEqual(['a']);
    expect(slugs({ q: 'huerta salto' })).toEqual(['a']);
    expect(slugs({ q: 'nada' })).toEqual([]);
  });
  test('an address with values that do not exist is the whole list', () => {
    expect(filtersFrom({ tipo: 'constructor', donde: 'Marte', para: ['ninos'], gratis: 'no', q: ' ' })).toEqual({});
    const filters = filtersFrom({ tipo: 'drogas', q: 'salto' });
    expect(addressOf(filters)).toBe('/servicios?tipo=drogas&q=salto');
    expect(addressOf({})).toBe('/servicios');
  });
  test('only a list of one kind or one place is a page for search engines', () => {
    expect(isOwnPage({ tipo: 'drogas' })).toBe(true);
    expect(isOwnPage({ tipo: 'drogas', donde: 'Montevideo' })).toBe(false);
    expect(isOwnPage({ q: 'x' })).toBe(false);
    expect(isOwnPage({})).toBe(false);
    for (const filters of FILTER_PAGES) expect(findServices(filters).length).toBeGreaterThan(0);
  });
  test('says where a service is', () => {
    expect(whereOf(LIST[1]!)).toBe(ONLINE);
    expect(whereOf({ ...LIST[0]!, online: true })).toBe('Montevideo y en línea');
    expect(whereOf(service({ places: ['Salto', 'Rocha', 'Flores', 'Durazno', 'Artigas'].map((department) => ({ department })) }))).toBe(
      '5 departamentos',
    );
  });
});

test('structured data says nothing the entry does not', () => {
  const data = serviceData(service({ places: [{ department: 'Salto', address: 'Calle 1' }] }));
  expect(data).not.toHaveProperty('telephone');
  expect(data.location[0]!.address).toEqual({
    '@type': 'PostalAddress',
    streetAddress: 'Calle 1',
    addressRegion: 'Salto',
    addressCountry: 'UY',
  });
});
