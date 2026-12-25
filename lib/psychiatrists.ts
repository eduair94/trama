import { createHash } from 'node:crypto';
import people from '@/content/psychiatrists.json';
import { institution, INSTITUTIONS, type InstitutionKey } from '@/content/institutions';
import { PRIVATE_PRACTICE, type PrivatePractice } from '@/content/private-practice';
import { REMOVED } from '@/content/removed-psychiatrists';
import {
  CARES,
  KINDS,
  PAGE_SIZE,
  TITLES,
  type Care,
  type Choice,
  type Filters,
  type Kind,
  type Listing,
  type PersonCard,
  type Where,
} from './directory';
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
export const departmentsOf = (person: Psychiatrist) =>
  [
    ...new Set(
      [...person.practices.flatMap((practice) => practice.places), ...person.own.flatMap((own) => own.places)].map((p) => p.department),
    ),
  ].sort(byName);
export const DEPARTMENTS = [...new Set(PSYCHIATRISTS.flatMap(departmentsOf))].sort(byName);

const isWhere = (value: string): value is Where =>
  value === 'registro' || Object.hasOwn(KINDS, value) || Object.hasOwn(INSTITUTIONS, value);
/** Reads the address of the page; a value that does not exist counts as no filter. */
export function filtersFrom(search: Record<string, string | string[] | undefined>): Filters {
  const one = (key: string) => (typeof search[key] === 'string' ? search[key].trim().slice(0, 80) : '');
  const [donde, depto, edad, q] = [one('donde'), one('depto'), one('edad'), one('q')];
  return {
    ...(isWhere(donde) && { donde }),
    ...(DEPARTMENTS.includes(depto) && { depto }),
    ...(Object.hasOwn(CARES, edad) && { edad: edad as Care }),
    ...(q && { q }),
  };
}

const seesOf = ({ care }: Job): Care[] => (care.includes('ninos') ? [...new Set<Care>([...care, 'adolescentes'])] : care);
/** One job has to meet every filter: an insurer in Montevideo and a mutualista in Colonia are not an insurer in Colonia. */
const meets = (job: Job, { donde, depto, edad }: Filters) =>
  (!donde || job.where.includes(donde)) &&
  (!depto || job.places.some((place) => place.department === depto)) &&
  (!edad || seesOf(job).includes(edad));
function named(q: string | undefined, from: Psychiatrist[]) {
  const words = plain(q ?? '')
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !/^dra?$/.test(word));
  if (!words.length) return from;
  return from.filter((person) => {
    const name = plain(`${person.name} ${person.register}`);
    return words.every((word) => name.includes(word));
  });
}
export const findPsychiatrists = (filters: Filters, from = PSYCHIATRISTS) =>
  named(filters.q, from).filter((person) => jobsOf(person).some((job) => meets(job, filters)));

/** How many people each value of a filter leaves, with the other filters as they are. */
function countsOf(name: 'donde' | 'edad' | 'depto', filters: Filters, people: Psychiatrist[]) {
  const others = { ...filters, [name]: undefined };
  const valuesOf = (job: Job): string[] =>
    name === 'donde' ? job.where : name === 'edad' ? seesOf(job) : job.places.map((place) => place.department);
  const counts = new Map<string, number>();
  for (const person of people) {
    const jobs = jobsOf(person).filter((job) => meets(job, others));
    for (const value of new Set(jobs.flatMap(valuesOf))) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  /** What would leave nobody is not offered, unless it is what the reader chose. */
  return (options: [string, string][]): Choice[] =>
    options
      .map(([value, label]) => ({ value, label, count: counts.get(value) ?? 0 }))
      .filter(({ value, count }) => count > 0 || filters[name] === value);
}
const BY_INSTITUTION = (Object.keys(INSTITUTIONS) as InstitutionKey[])
  .map((key): [string, string] => [key, institution(key).name])
  .sort(([, a], [, b]) => byName(a, b));

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const joined = (words: string[]) => (words.length > 1 ? `${words.slice(0, -1).join(', ')} y ${words.at(-1)}` : (words[0] ?? ''));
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
/** Department and who they see, or what the pages leave unsaid. */
function detailOf(person: Psychiatrist) {
  if (!hasWork(person)) return `${titlesOf(person)}. Sólo figura en el registro del MSP: no sabemos dónde atiende.`;
  if (onlyTeaches(person)) return 'Docencia. No sabemos dónde atiende.';
  const online = person.own.some((own) => own.online);
  const where = departmentsOf(person).join(', ') || (online ? 'En línea' : 'Lugar sin publicar');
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
  const people = named(filters.q, PSYCHIATRISTS);
  const found = findPsychiatrists(filters, people);
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(search.pagina)) || 1));
  const [where, ages, departments] = (['donde', 'edad', 'depto'] as const).map((name) => countsOf(name, filters, people));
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

/** People look for a psychiatrist by department. With fewer than three, the filter works but is not a page for search engines. */
export const DEPARTMENT_PAGES = DEPARTMENTS.filter((depto) => findPsychiatrists({ depto }).length >= 3);
