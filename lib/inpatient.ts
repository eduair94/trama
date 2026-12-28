import { CENTRES, CHECKED_ON } from '@/content/inpatient';
import { chosenFrom, fits, given, listOf, withFilters, type Several } from './filters';
import type { Source } from './processes';
import { departmentsOf, PEOPLE, personKeys, serviceBySlug, type Person, type Service } from './services';

/* The directory of places with psychiatric admission: what `/internacion` shows and how it puts it in order. */

/** A picture that the centre published of itself, or one with a free licence. Nobody can be recognised in it. */
export interface Photo {
  /** `public/fotos/<file>-480.webp` and `<file>-960.webp`, both with the shape 3:2. */
  file: string;
  alt: string;
  source: Source;
  /** Of a picture that somebody else took: its licence asks for all of this to be said wherever it is shown. */
  licence?: { by: string; year: number; name: string; url: string };
}
/** What Google Maps shows, copied by hand. Never the words of a review: they name people and tell what others went through. */
export interface Reviews {
  rating: number;
  count: number;
  /** How many gave five stars, four, three, two and one. */
  stars: readonly [number, number, number, number, number];
  url: string;
  readOn: string;
}
export interface Agreement {
  /** The provider by its short name: it is an answer of a filter. */
  provider: string;
  /** What is published about it, with its terms. */
  says: string;
  /** Of the document; for a page without a date, of the day it was read. */
  year: number;
  /** Nothing says that it goes on: it is told with its year, and neither gives points nor answers a filter. */
  past?: true;
  source: Source;
}
/**
 * Something serious in its care: a ruling, what a public body found, or an investigation by the prosecutor. One family's
 * word in the press is not enough. No names, no method, no place.
 */
export interface Precedent {
  year: number;
  text: string;
  /**
   * `open`: an investigation about harm in its care goes on, and meanwhile the centre has no position. `proven`: a judge
   * or a public body established it, and it takes points off. `unclear`: we did not find how it ended.
   */
  stage: 'open' | 'proven' | 'unclear';
  sources: Source[];
}
/**
 * What somebody wrote to us about it and nobody could confirm. In our words, without who wrote, who else was there or
 * anything that lets one guess it. It gives and takes no points, and no program reads it: see `Comments`.
 */
export interface Comment {
  /** The month it arrived: the day could tell who wrote. */
  received: string;
  says: string[];
}

/**
 * What its own page answers before somebody has to call. The same measure for all, and
 * only what it says of the psychiatric admission: `ingreso` is there when it tells which papers or steps it takes,
 * `visitas` when it tells who can visit or when, `edades` is there when it names at
 * least one age it takes, `equipo` when it says who leads or which professions work there, `dia` when it names an
 * activity or a group, `lugar` when the pictures are of the place itself.
 */
export const ANSWERS = {
  ingreso: 'Cómo se entra',
  visitas: 'Cómo son las visitas',
  edades: 'Qué edades recibe',
  equipo: 'Quién dirige o qué equipo tiene',
  lugar: 'Fotos de sus habitaciones o espacios',
  dia: 'Qué se hace durante el día',
} as const;
export type AnswerKey = keyof typeof ANSWERS;

/** One entry of `content/inpatient.ts`. The rest (address, phones, how to get in) is in its service, with the same slug. */
export interface Centre {
  slug: string;
  /** Or the town, when it is not in the capital. */
  neighbourhood?: string;
  /** The first one is the one of its card. */
  photos: Photo[];
  reviews?: Reviews;
  agreements: Agreement[];
  /** What it says of its agreements without naming a provider. It gives no points. */
  claims?: Omit<Agreement, 'provider'>;
  /** A step between admission and home, which does not take a crisis: it is shown apart, without points. */
  halfway?: true;
  /**
   * A public place, and whose patients it takes. It is shown apart, without points: nobody chooses it nor needs an
   * agreement, because one enters through an emergency room and the provider decides where.
   */
  publicOf?: string;
  /** It admits nobody new: its card says it before anything else. */
  closed?: true;
  /** Its ward is being rebuilt, and we do not know whether it admits people meanwhile. */
  works?: true;
  /** Its line in the table of licensed centres that the Ministry gave out. */
  listed?: { says: string; source: Source };
  answers: AnswerKey[];
  precedents: Precedent[];
  comments?: Comment[];
}

/** What the order is made of. The page shows this same list, and each centre its points in each one. */
export const CRITERIA = {
  opiniones: {
    label: 'Opiniones',
    most: 30,
    how: 'La nota de Google. Con pocas opiniones, la nota pesa menos y se acerca a un 3. Sin ninguna, cuenta como un 3.',
  },
  informacion: { label: 'Información', most: 30, how: 'Cinco puntos por cada respuesta que da su página, de una lista de seis.' },
  registro: {
    label: 'Lista del Ministerio',
    most: 20,
    how: 'Figura entre los centros habilitados que el Ministerio informó en marzo de 2024. No prueba que la habilitación siga vigente.',
  },
  convenios: {
    label: 'Convenios',
    most: 20,
    how: 'Diez puntos por un prestador que lo use para internar, y veinte por dos o más, con documento.',
  },
} as const;
/** Taken off once, however many there are, for what a judge or a public body established in these years. */
export const PENALTY = { points: 20, years: 10 };
export type Criterion = keyof typeof CRITERIA;
export const criteria = Object.keys(CRITERIA) as Criterion[];

/** As if everybody started with this many reviews of three stars: ten good ones do not go before two hundred. */
const START = { count: 20, rating: 3 };
export const opinionPoints = ({ rating, count }: Pick<Reviews, 'rating' | 'count'> = { rating: 0, count: 0 }) => {
  const fair = (START.count * START.rating + count * rating) / (START.count + count);
  return Math.round(((fair - 1) / 4) * CRITERIA.opiniones.most);
};
export const providersOf = ({ publicOf, agreements }: Centre) =>
  publicOf ? [publicOf] : [...new Set(agreements.filter(({ past }) => !past).map(({ provider }) => provider))];
export const pointsOf = (centre: Centre): Record<Criterion, number> => ({
  opiniones: opinionPoints(centre.reviews),
  informacion: centre.answers.length * 5,
  registro: centre.listed ? CRITERIA.registro.most : 0,
  convenios: Math.min(providersOf(centre).length, 2) * 10,
});

const YEAR = Number(CHECKED_ON.slice(0, 4));
export const penaltyOf = (centre: Centre) =>
  centre.precedents.some(({ stage, year }) => stage === 'proven' && year > YEAR - PENALTY.years) ? PENALTY.points : 0;

export interface Shown extends Centre {
  service: Service;
}
export interface Listed extends Shown {
  points: Record<Criterion, number>;
  /** What is taken off, as a positive figure. */
  penalty: number;
  total: number;
  /** Its position among those that have one; two with the same points share it. */
  position?: number;
}
export const isOpen = (centre: Centre) => centre.precedents.some(({ stage }) => stage === 'open');
function withService(centre: Centre): Shown {
  const service = serviceBySlug(centre.slug);
  if (!service) throw new Error(`No service for the centre ${centre.slug}`);
  return { ...centre, service };
}

export function ranked(centres: Centre[]): Listed[] {
  const listed = centres
    .map((centre) => {
      const points = pointsOf(centre);
      const penalty = penaltyOf(centre);
      const sum = criteria.reduce((so, key) => so + points[key], 0);
      return { ...withService(centre), points, penalty, total: Math.max(sum - penalty, 0) };
    })
    .sort((a, b) => b.total - a.total || a.service.name.localeCompare(b.service.name, 'es'));
  const placed = listed.filter((centre) => !isOpen(centre));
  // The first card reads as the first of the order, so whoever has no position goes after those that do.
  return [
    ...placed.map((centre) => ({ ...centre, position: placed.findIndex(({ total }) => total === centre.total) + 1 })),
    ...listed.filter(isOpen),
  ];
}
export const LISTED = ranked(CENTRES.filter(({ halfway, publicOf }) => !halfway && !publicOf));
export const PUBLIC = CENTRES.filter(({ publicOf }) => publicOf).map(withService);
export const HALFWAY = CENTRES.filter(({ halfway }) => halfway).map(withService);
export const centreBySlug = (slug: string): Listed | Shown | undefined =>
  [...LISTED, ...PUBLIC, ...HALFWAY].find((centre) => centre.slug === slug);
export const hasPoints = (centre: Listed | Shown): centre is Listed => 'points' in centre;

const byName = (a: string, b: string) => a.localeCompare(b, 'es');
export const PROVIDERS = [...new Set(LISTED.flatMap(providersOf))].sort(byName);
export const PLACES = [...new Set([...LISTED, ...PUBLIC].flatMap(({ service }) => departmentsOf(service)))].sort(byName);

export interface Filters {
  convenio?: Several;
  para?: Several<Person>;
  donde?: Several;
}
export const filtersFrom = ({ convenio, para, donde }: Record<string, string | string[] | undefined>): Filters =>
  given({ convenio: chosenFrom(convenio, PROVIDERS), para: chosenFrom(para, personKeys), donde: chosenFrom(donde, PLACES) });
export const addressOf = (filters: Filters) => withFilters('/internacion', filters);

/** An adult of any age is an adult: whoever looks for an older person sees those that take adults too. */
const fitsAge = (para: Filters['para'], { people }: Service) =>
  fits(para, people) || (listOf(para).includes('mayores') && people.includes('adultos'));
/** It names no age, or not all of them (`unknowns` of its service). */
export const isSilent = ({ people, unknowns }: Service) =>
  people.every((person) => person === 'familias') || unknowns.some((line) => /edades recibe/.test(line));
/** Somewhere to ask about an age it does not name. No public ward takes a child: they start at 15 (`content/services/wards.ts`). */
const isWorthAsking = (para: Filters['para'], { closed, publicOf, service }: Shown) =>
  !closed && isSilent(service) && (!publicOf || listOf(para).some((person) => person !== 'ninos'));
/**
 * `unsure`: nothing says which ages it takes. `mayTake`: it does not name the provider somebody chose, but says that it
 * works with many. Hiding either would read as "not for you".
 */
export function findAmong<One extends Shown>(from: One[], { convenio, para, donde }: Filters) {
  const near = from.filter((centre) => fits(donde, departmentsOf(centre.service)));
  const rest = near.filter((centre) => fits(convenio, providersOf(centre)));
  return {
    found: rest.filter(({ service }) => fitsAge(para, service)),
    unsure: listOf(para).length ? rest.filter((centre) => !fitsAge(para, centre.service) && isWorthAsking(para, centre)) : [],
    mayTake: near.filter(
      (centre) => centre.claims && !rest.includes(centre) && (fitsAge(para, centre.service) || isSilent(centre.service)),
    ),
  };
}
export const findCentres = (filters: Filters) => findAmong(LISTED, filters);
/** The ages that at least one centre names. */
export const AGES = Object.fromEntries(
  personKeys
    .filter((person) => person !== 'familias' && [...LISTED, ...PUBLIC].some(({ service }) => service.people.includes(person)))
    .map((person) => [person, PEOPLE[person]]),
);
