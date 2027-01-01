import { describe, expect, test } from 'vitest';
import { GUIDE } from '@/content/guide';
import { SERVICES } from '@/content/services';
import { WARDS } from '@/content/services/wards';
import {
  addressOf,
  departmentsOf,
  descriptionOf,
  FILTER_PAGES,
  filtersFrom,
  findServices,
  isCrisis,
  isOwnPage,
  kindKeys,
  ONLINE,
  searchTitleOf,
  sentenceOf,
  unsureServices,
  whereOf,
  type Service,
} from '@/lib/services';
import { TITLE_ROOM } from '@/lib/site';
import { serviceData } from '@/lib/structured';
import { harmfulWords } from '@/pipeline/check';
import { DEPARTMENTS, DIALLABLE } from './support';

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
  service.hours ?? '',
  ...phonesOf(service).map((phone) => phone.note ?? ''),
  ...service.places.flatMap((place) => [place.name ?? '', place.hours ?? '', place.note ?? '']),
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
    for (const { number } of phonesOf(service)) expect(number).toMatch(DIALLABLE);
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

describe('the description for search results', () => {
  test('says where once, and never ends in a full stop with nothing before it', () => {
    const wrong = SERVICES.map((entry) => [entry.slug, descriptionOf(entry)] as const).filter(
      ([, text]) => /\s\.|\.\./.test(text) || /(\d+ departamentos)\D+\1/.test(text) || text.length > 170,
    );
    expect(wrong).toEqual([]);
  });
  test('names what its page has to get in touch, and nothing else', () => {
    const one = service({ slug: 'a', name: 'Aleros', summary: 'Ayuda.', places: [], phones: [], access: [] });
    expect(descriptionOf(one)).toBe('Ayuda.');
    expect(descriptionOf({ ...one, places: [{ department: 'Salto', address: 'Uruguay 1' }], free: true })).toBe(
      'Ayuda. Salto. Acá: dirección y costo.',
    );
    expect(descriptionOf({ ...one, phones: [{ number: '098 000 000', note: 'sólo mensajes' }], mail: 'a@b.uy' })).toBe('Ayuda.');
    expect(descriptionOf({ ...one, summary: `${'Ayuda '.repeat(27)}hoy.`, phones: [{ number: '1' }], mail: 'a@b.uy' })).not.toContain(
      'Acá',
    );
  });
  test('does not promise a price, or a way in, that the page says nobody published', () => {
    const promised = SERVICES.filter((entry) => /costo|empezar/.test(descriptionOf(entry).split('Acá:')[1] ?? ''));
    expect(promised.length).toBeGreaterThan(20);
    expect(promised.filter(({ cost, free }) => !free && (!cost || /no publica/i.test(cost)))).toEqual([]);
    expect(descriptionOf(SERVICES.find(({ slug }) => slug === 'ex-colonias-etchepare-rossi')!)).not.toContain('empezar');
  });
  test('a fee to be agreed or an unpublished amount is not a price in search results', () => {
    const entry = service({ slug: 'a', name: 'Aleros', summary: 'Ayuda.', mail: 'a@b.uy' });
    const offersCost = (cost: string) =>
      descriptionOf({ ...entry, cost })
        .split('Acá:')[1]
        ?.includes('costo') ?? false;
    expect(offersCost('Arancel social. El monto no está publicado.')).toBe(false);
    expect(offersCost('El costo se define en la entrevista. Hay becas de hasta el 50 %.')).toBe(false);
    expect(offersCost('La guía de 2022 no dice cuánto.')).toBe(false);
    expect(offersCost('La consulta cuesta $ 1.600.')).toBe(true);
  });
  test('a place that the summary names in another order is not said again', () => {
    const places = [{ department: 'Maldonado' }, { department: 'Montevideo' }];
    const one = service({ slug: 'a', name: 'Aleros', summary: 'Sedes en Montevideo y Maldonado, y en línea.', places, online: true });
    expect(sentenceOf(one)).toBe(one.summary);
    expect(sentenceOf({ ...one, summary: 'Sede en Montevideo.' })).toBe('Sede en Montevideo. Maldonado, Montevideo y en línea.');
  });
});

describe('the title for search results', () => {
  const of = (over: Partial<Service>) => searchTitleOf(service({ slug: 'a', name: 'Aleros', places: [], phones: [], ...over }));
  const salto = { department: 'Salto', address: 'Uruguay 1' };
  test('names the phone and the address that its page has, and nothing else', () => {
    expect(of({})).toBe('Aleros');
    expect(of({ phones: [{ number: '2900 0000' }] })).toBe('Aleros: teléfono');
    expect(of({ places: [{ department: 'Salto' }] })).toBe('Aleros');
    expect(of({ places: [salto] })).toBe('Aleros: dirección');
    expect(of({ places: [{ ...salto, phones: [{ number: '4730 0000' }] }] })).toBe('Aleros: teléfono y dirección');
    expect(of({ places: [salto, { ...salto, address: 'Artigas 2' }], phones: [{ number: '1' }, { number: '2' }] })).toBe(
      'Aleros: teléfonos y direcciones',
    );
  });
  test('a number of another team, or that takes no calls, is not promised', () => {
    expect(of({ phones: [{ number: '2900 0000', other: true }] })).toBe('Aleros');
    expect(of({ phones: [{ number: '098 000 000', note: 'WhatsApp, sólo mensajes' }] })).toBe('Aleros');
  });
  test('what is added to a name of the directory never fills the result', () => {
    const added = SERVICES.filter((entry) => !entry.searchTitle && searchTitleOf(entry) !== entry.name);
    expect(added.length).toBeGreaterThan(50);
    for (const entry of added) expect(searchTitleOf(entry).length, entry.slug).toBeLessThanOrEqual(60);
  });
  test('no title is longer than what a search result shows: the rest would be cut', () => {
    const cut = SERVICES.filter((entry) => searchTitleOf(entry).length > TITLE_ROOM).map(({ slug }) => slug);
    expect(cut).toEqual([]);
  });
  test('a name that fills the result or already explains itself stays alone', () => {
    expect(of({ name: 'Helpers: apoyo emocional', places: [salto] })).toBe('Helpers: apoyo emocional');
    expect(of({ name: 'N'.repeat(55), places: [salto] })).toBe('N'.repeat(55));
    expect(of({ searchTitle: 'Otro', places: [salto] })).toBe('Otro');
  });
});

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
  test('a hospital with a ward is found by its name, its town and as an emergency', () => {
    const find = (q: string) => findServices({ q }).map((found) => found.slug);
    for (const { slug, name, places } of WARDS) {
      expect(find(name), name).toContain(slug);
      expect(find(`internación ${places[0]!.department}`), name).toContain(slug);
      expect(find('emergencia psiquiátrica'), name).toContain(slug);
    }
    expect(find('emergencia psiquiátrica')).toContain('hospital-de-clinicas');
  });
  test('people find a service with their own words', () => {
    const own = [
      service({ slug: 'aa', summary: 'Grupos para dejar el alcohol.', free: true }),
      service({ slug: 'ta', summary: 'Clínica para trastornos alimentarios.' }),
      service({ slug: 'ps', summary: 'Consultas de psicología.', free: true }),
    ];
    const find = (q: string) => findServices({ q }, own).map((found) => found.slug);
    expect(find('alcoholismo')).toEqual(['aa']);
    expect(find('Anorexia')).toEqual(['ta']);
    expect(find('psicólogo gratis')).toEqual(['ps']);
    expect(find('constructor')).toEqual([]);
    for (const q of [
      ...['alcoholismo', 'adicciones', 'cocaina', 'heroina', 'marihuana', 'pasta base', 'crack', 'ludopatia', 'apuestas', 'tabaquismo'],
      ...[
        'esquizofrenia',
        'bipolar',
        'anorexia',
        'bulimia',
        'pánico',
        'soledad',
        'ancianos',
        'insomnio',
        'angustia',
        'estrés',
        'autolesión',
        'conducta suicida',
      ],
      ...[
        'psicólogo gratis',
        'psiquiatra',
        'talleres',
        'online',
        'terapia online',
        'rehabilitación',
        'internación',
        'autismo',
        'violencia',
      ],
    ])
      expect(findServices({ q }).length, q).toBeGreaterThan(0);
  });
  test('the kind counts in a search, except gambling and tobacco under drugs', () => {
    const found = (q: string) => findServices({ q }).map(({ slug }) => slug);
    for (const { slug } of findServices({ tipo: 'rehabilitacion' })) expect(found('centro de rehabilitacion')).toContain(slug);
    expect(found('centro de rehabilitacion de drogas')).toContain('portal-amarillo');
    for (const slug of ['ciudadela', 'portal-amarillo', 'alcoholicos-anonimos']) expect(found('alcoholismo')).toContain(slug);
    for (const slug of ['jugadores-anonimos', 'jug-anon', 'programa-tabaquismo-fnr']) expect(found('alcohol')).not.toContain(slug);
    expect(findServices({ tipo: 'informacion', para: 'adultos' })).toEqual(findServices({ tipo: 'informacion' }));
  });
  test('a search that may come from somebody in danger puts the help line first', () => {
    for (const q of [
      ...[
        'suicidio',
        'Autolesión',
        'quiero morir',
        'me quiero matar',
        'mi hijo se quiere matar',
        'no quiero vivir más',
        'quitarse la vida',
      ],
      ...['terminar con mi vida', 'lastimarme', 'cortarse', 'me corto', 'hacerme daño', 'autoeliminación'],
    ]) {
      expect(isCrisis(q), q).toBe(true);
      expect(
        findServices({ q }).map((found) => found.slug),
        q,
      ).toContain('ultimo-recurso');
    }
    for (const q of [undefined, '', 'talleres', 'Montevideo', 'corto plazo', 'Matarazzo', 'calidad de vida'])
      expect(isCrisis(q), q).toBe(false);
    const filtered = { q: 'suicidio', tipo: 'drogas', para: 'ninos', donde: 'Salto' } as const;
    expect(findServices(filtered)).toEqual(findServices({ q: 'suicidio' }));
    expect(unsureServices(filtered)).toEqual([]);
  });
  test('who a page does not name is shown apart, not hidden', () => {
    const silent = [
      ...LIST,
      service({ slug: 's', name: 'Sin dato', people: [] }),
      service({ slug: 'f', name: 'Familia', people: ['familias'] }),
    ];
    const unsure = (filters: Parameters<typeof findServices>[0]) => unsureServices(filters, silent).map((found) => found.slug);
    expect(unsure({ para: 'adultos' })).toEqual(['f', 's']);
    expect(unsure({ para: 'familias' })).toEqual(['a', 'b', 's', 'z']);
    expect(unsureServices({ para: 'ninos' }).filter(({ kind }) => kind === 'informacion')).toEqual([]);
    expect(unsure({ para: 'adultos', tipo: 'psicoterapia' })).toEqual([]);
    expect(unsure({ tipo: 'rehabilitacion' })).toEqual([]);
    // The lines anybody can call are never missing for an adult who looks for help with drugs.
    const drugs = { tipo: 'drogas', para: 'adultos' } as const;
    const shown = [...findServices(drugs), ...unsureServices(drugs)].map((found) => found.slug);
    for (const slug of ['linea-1020', 'ciudadela', 'alcoholicos-anonimos', 'narcoticos-anonimos']) expect(shown).toContain(slug);
  });
  test('an address with values that do not exist is the whole list', () => {
    expect(filtersFrom({ tipo: 'constructor', donde: 'Marte', para: ['nadie'], gratis: 'no', q: ' ' })).toEqual({});
    const filters = filtersFrom({ tipo: 'drogas', q: 'salto' });
    expect(addressOf(filters)).toBe('/servicios?tipo=drogas&q=salto');
    expect(addressOf({})).toBe('/servicios');
  });
  test('several answers to a question add up, and each question still counts', () => {
    const slugs = (filters: Parameters<typeof findServices>[0]) => findServices(filters).map((found) => found.slug);
    const both = slugs({ donde: ['Rivera', 'Salto'] });
    expect(both).toEqual(expect.arrayContaining([...slugs({ donde: 'Rivera' }), ...slugs({ donde: 'Salto' })]));
    expect(both.length).toBeLessThan(slugs({}).length);
    const narrow = slugs({ donde: ['Rivera', 'Salto'], tipo: 'drogas' });
    expect(narrow.every((slug) => both.includes(slug) && slugs({ tipo: 'drogas' }).includes(slug))).toBe(true);
    // The order of the address does not matter: the same choice is always the same address.
    const filters = filtersFrom({ donde: ['Salto', 'Marte', 'Rivera', 'Salto'] });
    expect(filters).toEqual({ donde: ['Rivera', 'Salto'] });
    expect(addressOf(filters)).toBe('/servicios?donde=Rivera&donde=Salto');
    expect(isOwnPage(filters)).toBe(false);
  });
  test('only a list of one kind or one place is a page for search engines', () => {
    expect(isOwnPage({ tipo: 'drogas' })).toBe(true);
    expect(isOwnPage({ gratis: 'si' })).toBe(true);
    expect(isOwnPage({ gratis: 'si', donde: 'Montevideo' })).toBe(false);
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
  expect(serviceData(service({ phones: [{ number: '*1020', other: true }, { number: '2900 0000' }] })).telephone).toBe('2900 0000');
  expect(data.location[0]!.address).toEqual({
    '@type': 'PostalAddress',
    streetAddress: 'Calle 1',
    addressRegion: 'Salto',
    addressCountry: 'UY',
  });
});
