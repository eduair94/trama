import { SERVICES } from '@/content/services';
import type { Source } from './processes';
import { plain } from './text';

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
  /** For whoever refers or works with patients. */
  professionals?: string[];
  places: ServicePlace[];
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
const byName = (a: string, b: string) => a.localeCompare(b, 'es');
export const departmentsOf = (service: Service) => [...new Set(service.places.map((place) => place.department))].sort(byName);
/** Departments with a place, and online last. */
export const WHERE = [...[...new Set(SERVICES.flatMap(departmentsOf))].sort(byName), ONLINE];

export interface Filters {
  tipo?: Kind;
  donde?: string;
  para?: Person;
  gratis?: 'si';
  q?: string;
}
/** Reads the address of the page; a value that does not exist counts as no filter. */
export function filtersFrom(search: Record<string, string | string[] | undefined>): Filters {
  const one = (key: string) => (typeof search[key] === 'string' ? search[key].trim().slice(0, 80) : '');
  const [tipo, donde, para, q] = [one('tipo'), one('donde'), one('para'), one('q')];
  return {
    ...(Object.hasOwn(KINDS, tipo) && { tipo: tipo as Kind }),
    ...(WHERE.includes(donde) && { donde }),
    ...(Object.hasOwn(PEOPLE, para) && { para: para as Person }),
    ...(one('gratis') === 'si' && { gratis: 'si' as const }),
    ...(q && { q }),
  };
}
export const addressOf = (filters: Filters) => {
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value) as [string, string][]).toString();
  return `/servicios${query && `?${query}`}`;
};

/** What people type, and the words the pages use for it. */
const ALSO = new Map<string, string[]>([
  ['alcoholismo', ['alcohol']],
  ['alcoholico', ['alcohol']],
  ['adiccion', ['droga', 'alcohol', 'adiccion']],
  ['adicciones', ['droga', 'alcohol', 'adiccion']],
  ['drogadiccion', ['droga']],
  ['ludopatia', ['jugar', 'juego']],
  ['tabaquismo', ['fumar']],
  ['cigarrillo', ['fumar']],
  ['anorexia', ['trastornos alimentarios']],
  ['bulimia', ['trastornos alimentarios']],
  ['esquizofrenia', ['trastorno mental', 'trastornos mentales', 'trastornos de salud mental']],
  ['psicosis', ['trastorno mental', 'trastornos mentales', 'trastornos de salud mental']],
  ['bipolar', ['trastorno mental', 'trastornos mentales', 'trastornos de salud mental']],
  ['bipolaridad', ['trastorno mental', 'trastornos mentales', 'trastornos de salud mental']],
]);
/** The word without its ending, so "psicólogo" finds "psicología" and "talleres" finds "taller". Short words stay whole. */
const stem = (word: string) => (word.length > 5 ? word.replace(/(es|[aeo]s|[aeos])$/, '') : word);

const wordsIn = (service: Service) =>
  plain(
    [
      service.name,
      service.summary,
      KINDS[service.kind].label,
      ...service.offers,
      ...service.about,
      ...service.people.map((person) => PEOPLE[person]),
      service.free ? 'gratis gratuito' : '',
      ...service.places.flatMap((place) => [place.name, place.city, place.department]),
    ].join(' '),
  );
const matches = (text: string, words: string[]) =>
  words.every((word) => [stem(word), ...(ALSO.get(word) ?? [])].some((option) => text.includes(option)));

export const findServices = ({ tipo, donde, para, gratis, q }: Filters, from = SERVICES) => {
  const words = plain(q ?? '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return from
    .filter(
      (service) =>
        (!tipo || service.kind === tipo) &&
        (!donde || (donde === ONLINE ? service.online : service.places.some((place) => place.department === donde))) &&
        (!para || service.people.includes(para)) &&
        (!gratis || service.free) &&
        (!words.length || matches(wordsIn(service), words)),
    )
    .sort((a, b) => byName(a.name, b.name));
};

/** What fits the other filters but whose page does not say whom it sees: hiding it would read as "not for you". */
export const unsureServices = ({ para, ...rest }: Filters, from = SERVICES) =>
  para ? findServices(rest, from).filter(({ people }) => !people.some((person) => person === para || person !== 'familias')) : [];

/** Filters that are a page of their own for search engines: one kind, or one department with enough in it. */
export const isOwnPage = (filters: Filters) => {
  const [only, ...more] = Object.keys(filters);
  return !more.length && (only === 'tipo' || (only === 'donde' && findServices(filters).length >= 3));
};
export const FILTER_PAGES: Filters[] = [...kindKeys.map((tipo) => ({ tipo })), ...WHERE.map((donde) => ({ donde }))].filter(isOwnPage);

export const serviceBySlug = (slug: string) => SERVICES.find((service) => service.slug === slug);
/** "Montevideo, Salto y en línea"; a network with places in many departments says how many. */
export const whereOf = (service: Service) => {
  const departments = departmentsOf(service);
  const places = departments.length > 4 ? `${departments.length} departamentos` : departments.join(', ');
  return [places, service.online && (places ? 'y en línea' : ONLINE)].filter(Boolean).join(' ');
};
