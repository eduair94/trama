import { SERVICES } from '@/content/services';
import type { Source } from './processes';
import { chosenFrom, fits, given, listOf, lone, withFilters, wordsFrom, type Several } from './filters';
import { TITLE_ROOM } from './site';
import { clip, plain } from './text';
import { alsoCalled, isCrisis, stem, wordsOf } from './words';

export { isCrisis };

/** What a service mainly is. `title` and `about` are for its own list, which is also a page for search engines. */
export const KINDS = {
  rehabilitacion: {
    label: 'Rehabilitación psicosocial',
    title: 'Centros de rehabilitación psicosocial',
    about: 'Centros diurnos, talleres, viviendas con apoyo y trabajo para personas con un trastorno mental que afecta su vida diaria.',
  },
  drogas: {
    label: 'Drogas, alcohol y juego',
    title: 'Centros de tratamiento por drogas, alcohol y juego',
    about: 'Dónde consultar, tratamiento sin internación, centros residenciales y grupos de ayuda mutua.',
  },
  publico: {
    label: 'Atención pública',
    title: 'Atención pública en salud mental',
    about: 'Hospitales, centros comunitarios y otros servicios del Estado.',
  },
  clinica: {
    label: 'Clínicas',
    title: 'Clínicas de salud mental',
    about: 'Clínicas privadas con equipo de salud mental, algunas con internación.',
  },
  psicoterapia: {
    label: 'Psicoterapia',
    title: 'Dónde hacer psicoterapia',
    about:
      'Clínicas de universidades, asociaciones e institutos que atienden al público, algunas con costo reducido. Muchas también atienden en línea.',
  },
  apoyo: {
    label: 'Grupos y familias',
    title: 'Grupos de apoyo y asociaciones de familias',
    about: 'Asociaciones y grupos de personas que pasan o pasaron por lo mismo.',
  },
  informacion: {
    label: 'Información y derechos',
    title: 'Información oficial y organizaciones profesionales',
    about: 'Dónde leer información confiable, comprobar un título, reclamar o formarse.',
  },
} as const;
export type Kind = keyof typeof KINDS;
export const kindKeys = Object.keys(KINDS) as Kind[];

export const RUN_BY = {
  publico: 'Público',
  privado: 'Privado',
  'sociedad-civil': 'Organización social',
  universidad: 'Universidad',
} as const;
export type RunBy = keyof typeof RUN_BY;

export const PEOPLE = {
  ninos: 'Niñas y niños',
  adolescentes: 'Adolescentes',
  adultos: 'Personas adultas',
  mayores: 'Personas mayores',
  familias: 'Familias',
} as const;
export type Person = keyof typeof PEOPLE;
export const personKeys = Object.keys(PEOPLE) as Person[];

export interface ServicePlace {
  name?: string;
  address?: string;
  city?: string;
  department: string;
  phones?: ServicePhone[];
  mail?: string;
  hours?: string;
  /** What to know before calling or going: another number, a condition. */
  note?: string;
}
export interface ServicePhone {
  number: string;
  /** "WhatsApp", "interno 5", "sólo mensajes". */
  note?: string;
  /** It belongs to another team that can point the way. The page says so in `note`; search engines do not get it. */
  other?: true;
}
/** One entry of `content/services/`. Whatever its pages do not say stays out, or goes in `unknowns`. */
export interface Service {
  slug: string;
  name: string;
  /** Title for search results, when people look for it with other words. */
  searchTitle?: string;
  kind: Kind;
  runBy: RunBy;
  /** Who it sees, only when its page says it. Adults include older people unless the page sets an upper age: then name both. */
  people: Person[];
  /** One sentence: what it is and for whom. */
  summary: string;
  about: string[];
  offers: string[];
  /** How to get in: who can ask, the first step, papers, agreements. */
  access: string[];
  cost?: string;
  /** Its page says it costs nothing. */
  free?: true;
  /** Somebody of the place said that nobody pays, and no page of its own says it. `cost` tells who and when. */
  saidFree?: true;
  /** For whoever refers or works with patients. */
  professionals?: string[];
  places: ServicePlace[];
  /** Where its page says it works, besides the departments of `places`. */
  reaches?: string[] | 'todo el país';
  phones: ServicePhone[];
  mail?: string;
  site?: string;
  hours?: string;
  /** Attends by video call. */
  online?: true;
  /** What a person would ask and its pages do not answer. */
  unknowns: string[];
  /** What to know about the source: old, undated, copied from an archive. */
  caveat?: string;
  /** Day a person or an agent read the pages in `sources`. */
  checkedOn: string;
  sources: Source[];
}

export const ONLINE = 'En línea';
const DESCRIPTION_ROOM = 170;
const byName = (a: string, b: string) => a.localeCompare(b, 'es');
export const departmentsOf = (service: Service) => [...new Set(service.places.map((place) => place.department))].sort(byName);
/** The numbers its page gives for a call to this service: not those of another team, nor those that only take messages. */
const numbersOf = ({ phones, places }: Service) =>
  new Set(
    [...phones, ...places.flatMap((place) => place.phones ?? [])].flatMap(({ number, note, other }) =>
      other || note?.includes('sólo mensajes') ? [] : number,
    ),
  );
/**
 * The name and what most people look for next to it, when the page has it: "Aleros: teléfonos y direcciones". A name that
 * fills a search result, or that already explains itself after a colon, stays alone.
 */
export function searchTitleOf(service: Service) {
  const { name, searchTitle, places } = service;
  if (searchTitle) return searchTitle;
  const numbers = numbersOf(service);
  const addresses = places.filter((place) => place.address).length;
  const has = [numbers.size && (numbers.size > 1 ? 'teléfonos' : 'teléfono'), addresses && (addresses > 1 ? 'direcciones' : 'dirección')];
  const title = `${name}: ${has.filter(Boolean).join(' y ')}`;
  return !has.some(Boolean) || name.includes(':') || title.length > TITLE_ROOM ? name : title;
}
/** Departments with a place, and online last. */
export const WHERE = [...[...new Set(SERVICES.flatMap(departmentsOf))].sort(byName), ONLINE];

export interface Filters {
  tipo?: Several<Kind>;
  donde?: Several;
  para?: Several<Person>;
  gratis?: 'si';
  q?: string;
}
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const filtersFrom = ({ tipo, donde, para, gratis, q }: Record<string, string | string[] | undefined>): Filters =>
  given({
    tipo: chosenFrom(tipo, kindKeys),
    donde: chosenFrom(donde, WHERE),
    para: chosenFrom(para, personKeys),
    gratis: gratis === 'si' ? gratis : undefined,
    q: wordsFrom(q),
  });
export const addressOf = (filters: Filters) => withFilters('/servicios', filters);

/** Everything its page says, for a search. */
export const wordsIn = (service: Service) => {
  const text = plain(
    [
      service.name,
      service.summary,
      ...service.offers,
      ...service.about,
      ...service.people.map((person) => PEOPLE[person]),
      service.free ? 'gratis gratuito' : '',
      service.online ? 'en linea online virtual videollamada distancia' : '',
      ...service.places.flatMap((place) => [place.name, place.city, place.department]),
    ].join(' '),
  );
  // The words of its kind. Gambling and tobacco are filed with drugs, and are neither.
  if (service.kind === 'rehabilitacion') return `${text} rehabilitacion centro`;
  return service.kind === 'drogas' && /droga|alcohol|sustancias|adiccion/.test(text)
    ? `${text} drogas alcohol adicciones rehabilitacion centro`
    : text;
};
const matches = (text: string, words: string[]) =>
  words.every((word) => [stem(word), ...alsoCalled(word)].some((option) => text.includes(option)));

/** Whoever lives in one of these can ask for it. */
const reachedBy = (service: Service) => [
  ...departmentsOf(service),
  ...(service.reaches === 'todo el país' ? WHERE.filter((where) => where !== ONLINE) : (service.reaches ?? [])),
];
export const findServices = ({ tipo, donde, para, gratis, q }: Filters, from = SERVICES) => {
  const crisis = isCrisis(q);
  // Whatever says that somebody is in danger looks for the same.
  const words = wordsOf(crisis ? 'suicidio' : q);
  return from
    .filter(
      (service) =>
        // In a crisis no other filter hides who can help. Places to read or complain see nobody, so no age hides them.
        (crisis ||
          (fits(tipo, [service.kind]) &&
            fits(donde, [...reachedBy(service), ...(service.online ? [ONLINE] : [])]) &&
            (fits(para, service.people) || (service.kind === 'informacion' && listOf(tipo).includes('informacion'))) &&
            (!gratis || service.free))) &&
        (!words.length || matches(wordsIn(service), words)),
    )
    .sort((a, b) => byName(a.name, b.name));
};

/**
 * What fits the other filters but whose page does not say whether it sees that group: hiding it would read as "not for you".
 * An entry that names some ages does not see the others. Places to read or complain see nobody.
 */
export const unsureServices = ({ para, ...rest }: Filters, from = SERVICES) =>
  findServices(rest, from).filter(
    ({ kind, people }) =>
      para &&
      !isCrisis(rest.q) &&
      kind !== 'informacion' &&
      !fits(para, people) &&
      (listOf(para).includes('familias') || people.every((person) => person === 'familias')),
  );

/** Filters that are a page of their own for search engines: one kind, what costs nothing, or one department with enough in it. */
export const isOwnPage = (filters: Filters) => {
  const [only, ...more] = Object.keys(filters);
  if (Object.values(filters).some((chosen) => typeof chosen !== 'string')) return false;
  return (
    !more.length &&
    (only === 'tipo' || only === 'gratis' || (only === 'donde' && findServices(filters).filter((service) => !service.reaches).length >= 3))
  );
};
/** The kind that has a page of its own, with what each one costs: search engines get that one. */
export const REHABILITATION = '/rehabilitacion';
/** The one address of a list, whatever the filters it is opened with. */
export const canonicalOf = (filters: Filters) =>
  !isOwnPage(filters) ? '/servicios' : filters.tipo === 'rehabilitacion' ? REHABILITATION : addressOf(filters);
export const FILTER_PAGES: Filters[] = [
  ...kindKeys.filter((tipo) => tipo !== 'rehabilitacion').map((tipo) => ({ tipo })),
  { gratis: 'si' as const },
  ...WHERE.map((donde) => ({ donde })),
].filter(isOwnPage);

/** A list of one kind, or of one place, is a page about that. */
export const titleOf = (filters: Filters) => {
  if (!isOwnPage(filters)) return 'Servicios de salud mental en Uruguay';
  const kind = lone(filters.tipo);
  if (kind) return `${KINDS[kind].title} en Uruguay`;
  if (filters.gratis) return 'Servicios de salud mental gratis en Uruguay';
  return filters.donde === ONLINE ? 'Salud mental en línea en Uruguay' : `Servicios de salud mental en ${filters.donde}`;
};

export const serviceBySlug = (slug: string) => SERVICES.find((service) => service.slug === slug);
/** "Montevideo, Salto y en línea"; a network with places in many departments says how many. */
export const whereOf = (service: Service) => {
  const departments = departmentsOf(service);
  const places = departments.length > 4 ? `${departments.length} departamentos` : departments.join(', ');
  return [places, service.online && (places ? 'y en línea' : ONLINE)].filter(Boolean).join(' ');
};
/** What it is and where, for a list of results. Many have no place on file, and some already say it. */
export const sentenceOf = (service: Service) => {
  const departments = departmentsOf(service);
  const where = [...(departments.length > 4 ? [`${departments.length} departamentos`] : departments), ...(service.online ? [ONLINE] : [])];
  const said = plain(service.summary);
  return where.every((place) => said.includes(plain(place))) ? service.summary : `${service.summary} ${whereOf(service)}.`;
};
/** For search engines: the same, and what the page has. How to get in is not promised: many pages say that nobody published it. */
export function descriptionOf(service: Service) {
  const { places, mail, cost, free } = service;
  const has = [
    ...(numbersOf(service).size ? ['teléfono'] : []),
    ...(places.some((place) => place.address) ? ['dirección'] : []),
    ...(mail ? ['correo'] : []),
    // A service may describe its fees without a price or cite a public contract as a reference.
    ...(free || (cost && !/no publica/i.test(cost) && /\$\s*\d/.test(cost)) ? ['costo'] : []),
  ];
  const text = sentenceOf(service);
  const whole = has.length > 1 ? `${text} Acá: ${has.slice(0, -1).join(', ')} y ${has.at(-1)}.` : text;
  return whole.length <= DESCRIPTION_ROOM ? whole : clip(text, DESCRIPTION_ROOM);
}
