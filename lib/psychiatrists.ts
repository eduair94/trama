import { createHash } from 'node:crypto';
import people from '@/content/psychiatrists.json';
import { institution, INSTITUTIONS, type InstitutionKey } from '@/content/institutions';
import { PRIVATE_PRACTICE, type PrivatePractice } from '@/content/private-practice';
import { REMOVED } from '@/content/removed-psychiatrists';
import {
  CARES,
  KINDS,
  addressOf,
  PAGE_SIZE,
  TITLES,
  type Care,
  type Filters,
  type Kind,
  type Listing,
  type PersonCard,
  type Where,
} from './directory';
import { chosenFrom, fits, given, listOf, lone, wordsFrom, type Choice } from './filters';
import type { Source } from './processes';
import { plain } from './text';

export * from './directory';

export interface Place {
  name: string;
  address?: string;
  department: string;
  /** What the visit is limited to: "Sólo para repetir medicación". */
  note?: string;
  /** "Lunes 09:00 a 11:40", as the institution writes them. */
  hours?: string[];
}
/** What an institution publishes about one person. */
export interface Practice {
  institution: InstitutionKey;
  care: Care[];
  places: Place[];
  /** Post held, for the university: a teaching post says nothing about patients, so `care` and `places` are empty. */
  role?: string;
}
/** An entry of `content/psychiatrists.json`, written by the `psychiatrists` job. */
export interface Listed {
  slug: string;
  name: string;
  /** Full name in the register of the Ministry: it tells two people with similar names apart. */
  register: string;
  titles: Care[];
  practices: Practice[];
}
/** Has the title, and no page we read says where they work. They may not practise any more: the register does not tell. */
export type OnlyRegistered = Omit<Listed, 'practices'>;
export interface Psychiatrist extends Listed {
  own: PrivatePractice[];
}
interface Directory {
  /** Day the register was closed. */
  registerOn: string;
  /** People with the title in the register, and names that could be two people: only the job uses them. */
  registered: number;
  doubtful: string[];
  /** Day each institution was last read. One that does not answer keeps what it said and its older day. */
  readOn: Record<InstitutionKey, string>;
  people: Listed[];
  others: OnlyRegistered[];
}

export const DIRECTORY = people as Directory;
export const REGISTER: Source = {
  name: 'MSP, registro de títulos (Infotítulos)',
  url: 'https://www.gub.uy/ministerio-salud-publica/datos-y-estadisticas/microdatos/infotitulos-base-datos',
};
export const fingerprint = (register: string) => createHash('sha256').update(plain(register)).digest('hex').slice(0, 24);
/** Whoever asked to leave is out of every page as soon as this is deployed, with no need to run the job. */
export const withoutRemoved = (listed: Listed[], removed = REMOVED) =>
  listed.filter((person) => !removed.includes(fingerprint(person.register)));
/** Some page says where they work or teach. */
export const hasWork = (person: Psychiatrist) => person.practices.length + person.own.length > 0;
/** The only thing we read about their work is a teaching post. */
export const onlyTeaches = (person: Psychiatrist) =>
  hasWork(person) && !person.own.length && person.practices.every((practice) => practice.role);
/** Who can be found comes first; whoever is only in the register, last. In each part, by name. */
const partOf = (person: Psychiatrist) => (hasWork(person) ? Number(onlyTeaches(person)) : 2);
export const PSYCHIATRISTS: Psychiatrist[] = withoutRemoved([
  ...DIRECTORY.people,
  ...DIRECTORY.others.map((person) => ({ ...person, practices: [] })),
])
  .map((person) => ({ ...person, own: PRIVATE_PRACTICE.filter((practice) => practice.slug === person.slug) }))
  .sort((a, b) => partOf(a) - partOf(b));

/** Only what the pages say; empty when none does. */
export const caresOf = (person: Psychiatrist) => {
  const found = new Set([...person.practices, ...person.own].flatMap((place) => place.care));
  return (Object.keys(CARES) as Care[]).filter((care) => found.has(care));
};
/** One job of a person as a search sees it. */
interface Job {
  where: Where[];
  care: Care[];
  places: Place[];
}
/** When a private practice does not say who it sees, the title is the best clue. */
const jobsOf = (person: Psychiatrist): Job[] =>
  hasWork(person)
    ? [
        ...person.practices.map(({ institution, care, places }) => ({
          where: [INSTITUTIONS[institution].kind, institution],
          care,
          places,
        })),
        ...person.own.map(({ care, places }) => ({ where: ['particular' as const], care: care.length ? care : person.titles, places })),
      ]
    : [{ where: ['registro'], care: [], places: [] }];
const byName = (a: string, b: string) => a.localeCompare(b, 'es');
const placesOf = (person: Psychiatrist) => [...person.practices, ...person.own].flatMap((job) => job.places);
export const departmentsOf = (person: Psychiatrist) => [...new Set(placesOf(person).map((place) => place.department))].sort(byName);
export const DEPARTMENTS = [...new Set(PSYCHIATRISTS.flatMap(departmentsOf))].sort(byName);
/** The town of a place, as people say it: "Sede Las Piedras" is "Las Piedras", and "Ciudad de Maldonado", "Maldonado". */
const townOf = ({ name, department }: Place) => {
  const town = name.replace(/^(Sede |Policlínica |Consultorio( o domicilio)?( en |$))/, '');
  return town === `Ciudad de ${department}` ? department : town;
};
/** Where somebody sees patients outside the capital. In Montevideo the name of a place is a branch or a clinic. */
export const TOWNS = [
  ...new Set(
    PSYCHIATRISTS.flatMap(placesOf)
      .filter(({ department }) => department !== 'Montevideo')
      .map(townOf),
  ),
]
  .filter((town) => town && !DEPARTMENTS.includes(town))
  .sort(byName);

const BY_INSTITUTION = (Object.keys(INSTITUTIONS) as InstitutionKey[])
  .map((key): [InstitutionKey, string] => [key, institution(key).name])
  .sort(([, a], [, b]) => byName(a, b));
/** In the order the page offers them. */
const WHERES: Where[] = [...(Object.keys(KINDS) as Kind[]), ...BY_INSTITUTION.map(([key]) => key), 'registro'];
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const filtersFrom = ({ donde, depto, edad, q }: Record<string, string | string[] | undefined>): Filters =>
  given({
    donde: chosenFrom(donde, WHERES),
    depto: chosenFrom(depto, DEPARTMENTS),
    edad: chosenFrom(edad, Object.keys(CARES) as Care[]),
    q: wordsFrom(q),
  });

const seesOf = ({ care }: Job): Care[] => (care.includes('ninos') ? [...new Set<Care>([...care, 'adolescentes'])] : care);
/** One job has to meet every filter, with any of the values chosen in it: an insurer in Montevideo and a mutualista in Colonia are not an insurer in Colonia. */
const meets = (job: Job, { donde, depto, edad }: Filters) =>
  fits(donde, job.where) &&
  fits(
    depto,
    job.places.map((place) => place.department),
  ) &&
  fits(edad, seesOf(job));
const wordsOf = (text: string) =>
  plain(text)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
/** Who answers a search, each with the jobs that count for it. */
type Answer = { person: Psychiatrist; jobs: Job[] };
/** First those with that name, with all their jobs; then those who work in that town or department, with their jobs there. */
function answersTo(q = '', from: Psychiatrist[]): Answer[] {
  const told = wordsOf(q).filter((word) => !/^(dra?|psiquiatras?)$/.test(word));
  const words = told.some((word) => word !== 'en') ? told.filter((word) => word !== 'en') : told;
  const place = words.join(' ');
  const isDepartment = DEPARTMENTS.some((name) => wordsOf(name).join(' ') === place);
  /** From the start of its name, or "Costa" would bring a whole city; a department whole, or "Colonia" would bring Colonia Nicolich. */
  const isPlace = (name: string) => {
    const found = wordsOf(name).join(' ');
    return isDepartment ? found === place : place.length > 3 && found.startsWith(place);
  };
  const isCalled = ({ name, register }: Psychiatrist) => words.every((word) => plain(`${name} ${register}`).includes(word));
  const isThere = ({ places }: Job) => places.some((one) => isPlace(townOf(one)) || isPlace(one.department));
  return [
    ...from.filter(isCalled).map((person) => ({ person, jobs: jobsOf(person) })),
    ...from.filter((person) => !isCalled(person)).map((person) => ({ person, jobs: jobsOf(person).filter(isThere) })),
  ];
}
const thatMeet = (answers: Answer[], filters: Filters) =>
  answers.filter(({ jobs }) => jobs.some((job) => meets(job, filters))).map(({ person }) => person);
export const findPsychiatrists = (filters: Filters, from = PSYCHIATRISTS) => thatMeet(answersTo(filters.q, from), filters);
/** Whoever publishes that they also see patients by video call. */
export const seesOnline = (person: Psychiatrist) => person.own.some(({ online }) => online);

/** How many people each value of a filter leaves by itself, with the other filters as they are. */
function countsOf(name: 'donde' | 'edad' | 'depto', filters: Filters, answers: Answer[]) {
  const others = { ...filters, [name]: undefined };
  const valuesOf = (job: Job): string[] =>
    name === 'donde' ? job.where : name === 'edad' ? seesOf(job) : job.places.map((place) => place.department);
  const counts = new Map<string, number>();
  for (const { jobs } of answers) {
    const left = jobs.filter((job) => meets(job, others));
    for (const value of new Set(left.flatMap(valuesOf))) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  /** What would leave nobody is not offered, unless it is what the reader chose. */
  return (options: [string, string][]): Choice[] =>
    options
      .map(([value, label]) => ({ value, label, count: counts.get(value) ?? 0 }))
      .filter(({ value, count }) => count > 0 || listOf<string>(filters[name]).includes(value));
}

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
/** "Lunes y martes", "CASMU e Instituto". */
const joined = (words: string[]) =>
  words.length > 1
    ? `${words.slice(0, -1).join(', ')} ${/^h?i(?![ae])/i.test(plain(words.at(-1)!)) ? 'e' : 'y'} ${words.at(-1)}`
    : (words[0] ?? '');
function cardOf(person: Psychiatrist): PersonCard {
  const works = [
    ...person.practices.map((practice) => institution(practice.institution).name),
    ...person.own.map((own) => own.clinic ?? 'Consulta particular'),
  ];
  const hours = person.practices.flatMap((practice) => practice.places.flatMap((place) => place.hours ?? []));
  const days = DAYS.filter((day) => hours.some((line) => line.startsWith(day)));
  return {
    slug: person.slug,
    name: person.name,
    works,
    detail: detailOf(person),
    ...(days.length && { days: joined(days.map((day, n) => (n ? day.toLowerCase() : day))) }),
  };
}
/** "Psiquiatría y psiquiatría pediátrica" */
export const titlesOf = (person: Psychiatrist) =>
  joined(person.titles.map((title, n) => (n ? TITLES[title].toLowerCase() : TITLES[title])));
/** Who they see, as it goes after "Atiende a". */
const SEES: Record<Care, string> = { adultos: 'personas adultas', ninos: 'niños', adolescentes: 'adolescentes' };
/** Room for a description in a search result. */
const RESULT_ROOM = 160;
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
/**
 * The description of a page for search engines. Most readers arrive looking for a name, so it says where that person
 * works and what else the page has. Only what it really has.
 */
export function resultOf(person: Psychiatrist) {
  const care = person.practices.filter((practice) => !practice.role);
  const works = [
    ...new Set([
      ...care.map((practice) => institution(practice.institution).name),
      ...person.own.map((own) => own.clinic ?? 'consulta particular'),
    ]),
  ];
  const who = `${person.name}, psiquiatra.`;
  if (!works.length) return `${who} ${detailOf(person)} Título registrado en el MSP y fuentes.`;
  const places = [...care, ...person.own].flatMap((job) => job.places);
  const has = [
    places.some((place) => place.hours?.length) ? 'horarios' : places.some((place) => place.address) && 'dirección',
    person.own.some((own) => own.phone) && 'teléfono',
    care.some((practice) => institution(practice.institution).ceiling) && 'precio máximo de la consulta',
  ].filter((part) => part !== false);
  const tail = capital(joined(has.length ? has : ['fuentes y fecha de cada dato']));
  const departments = departmentsOf(person);
  // Said only when it is the same everywhere: beside the first place, the ages of another would be false. Most see adults
  // only, and the room is for the places.
  const ages = new Set([...care, ...person.own].map((job) => job.care.toSorted().join()));
  const cares = ages.size === 1 && !ages.has('adultos') ? caresOf(person) : [];
  const sees = cares.length ? `a ${joined(cares.map((one) => SEES[one]))} ` : '';
  const textWith = (shown: number, where: string) => {
    const more = works.length - shown;
    const rest = more ? [more === 1 ? 'otro lugar' : `otros ${more} lugares`] : [];
    return `${who} Atiende ${sees}en ${joined([...works.slice(0, shown), ...rest])}${where}. ${tail}.`;
  };
  // Fewer names until it fits, and last without the departments: the page has them all.
  const where = departments.length ? ` (${departments.join(', ')})` : '';
  const texts = [...works.map((_, n) => textWith(works.length - n, where)), textWith(1, '')];
  return texts.find((text) => text.length <= RESULT_ROOM) ?? texts.at(-1)!;
}
/** Department and who they see, or what the pages leave unsaid. */
function detailOf(person: Psychiatrist) {
  if (!hasWork(person)) return `${titlesOf(person)}. Sólo figura en el registro del MSP: no sabemos dónde atiende.`;
  if (onlyTeaches(person)) return 'Docencia. No sabemos dónde atiende.';
  const where = departmentsOf(person).join(', ') || (seesOnline(person) ? 'En línea' : 'Lugar sin publicar');
  const sees = caresOf(person);
  const cares = sees
    .filter((care) => care !== 'adolescentes' || !sees.includes('ninos'))
    .map((care, n) => (n ? CARES[care].toLowerCase() : CARES[care]));
  return `${where}.${cares.length ? ` ${cares.join(', ')}.` : ''}`;
}

/**
 * What the page and `/api/psiquiatras` show for an address. The page brings every open page of cards; whoever already
 * has some asks only for the ones after them (`from`).
 */
export function listingOf(search: Record<string, string | string[] | undefined>, from = 1): Listing {
  const filters = filtersFrom(search);
  const answers = answersTo(filters.q, PSYCHIATRISTS);
  const found = thatMeet(answers, filters);
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(search.pagina)) || 1));
  const [where, ages, departments] = (['donde', 'edad', 'depto'] as const).map((name) => countsOf(name, filters, answers));
  return {
    filters,
    total: found.length,
    page,
    pages,
    people: found.slice((from - 1) * PAGE_SIZE, page * PAGE_SIZE).map(cardOf),
    choices: {
      donde: [
        { label: 'Por tipo', options: where!(Object.entries(KINDS)) },
        { label: 'Por institución', options: where!(BY_INSTITUTION) },
        { label: 'Sin lugar conocido', options: where!([['registro', 'Sólo en el registro del MSP']]) },
      ].filter((group) => group.options.length),
      edad: ages!(Object.entries(CARES)),
      depto: departments!(DEPARTMENTS.map((name) => [name, name])),
    },
  };
}

/** People look for a psychiatrist by department and by town. With fewer than three, the filter works but is not a page for search engines. */
const ENOUGH = 3;
export const DEPARTMENT_PAGES = DEPARTMENTS.filter((depto) => findPsychiatrists({ depto }).length >= ENOUGH);
/** Not `findPsychiatrists({ q })`: that one also brings whoever has the town as a surname. */
const worksIn = (town: string) => PSYCHIATRISTS.filter((person) => placesOf(person).some((place) => townOf(place) === town));
export const TOWN_PAGES = TOWNS.filter((town) => worksIn(town).length >= ENOUGH);

/** The place that an address is about, when that is all it asks for: its page has its own name in a search engine. */
export function placeOf(filters: Filters): { name: string; people: number; href: string; index: boolean } | undefined {
  if (Object.keys(filters).length !== 1) return undefined;
  const depto = lone(filters.depto);
  if (depto)
    return {
      name: depto,
      people: findPsychiatrists({ depto }).length,
      href: addressOf({ depto }),
      index: DEPARTMENT_PAGES.includes(depto),
    };
  const town = TOWN_PAGES.find((name) => plain(name) === plain(filters.q ?? ''));
  return town ? { name: town, people: worksIn(town).length, href: addressOf({ q: town }), index: true } : undefined;
}
