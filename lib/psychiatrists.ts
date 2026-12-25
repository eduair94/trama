import { createHash } from 'node:crypto';
import people from '@/content/psychiatrists.json';
import { INSTITUTIONS, type InstitutionKey } from '@/content/institutions';
import { PRIVATE_PRACTICE, type PrivatePractice } from '@/content/private-practice';
import { REMOVED } from '@/content/removed-psychiatrists';
import type { Source } from './processes';
import { plain } from './text';

/**
 * Who a psychiatrist sees, as the page of each place says. The register only tells psychiatry (`adultos`) from child
 * psychiatry (`ninos`), which includes adolescents; `adolescentes` is for whoever sees them and no younger children.
 */
export type Care = 'adultos' | 'ninos' | 'adolescentes';
export const CARES: Record<Care, string> = { adultos: 'Personas adultas', ninos: 'Niñez y adolescencia', adolescentes: 'Adolescentes' };

export type Kind = 'particular' | 'mutualista' | 'seguro' | 'publica';
export const KINDS: Record<Kind, string> = {
  particular: 'Particulares',
  mutualista: 'Mutualistas',
  seguro: 'Seguros privados',
  publica: 'Universidad pública',
};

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
export const PSYCHIATRISTS: Psychiatrist[] = withoutRemoved(DIRECTORY.people).map((person) => ({
  ...person,
  own: PRIVATE_PRACTICE.filter((practice) => practice.slug === person.slug),
}));
/** Nothing we read says where they see patients. */
export const onlyTeaches = (person: Psychiatrist) => !person.own.length && person.practices.every((practice) => practice.role);

/** Only what the pages say; empty when none does. */
export const caresOf = (person: Psychiatrist) => {
  const found = new Set([...person.practices, ...person.own].flatMap((place) => place.care));
  return (Object.keys(CARES) as Care[]).filter((care) => found.has(care));
};
/** One job of a person as a search sees it. When a practice does not say who it sees, the title is the best clue. */
const jobsOf = (person: Psychiatrist) => [
  ...person.practices.map(({ institution, care, places }) => ({ kind: INSTITUTIONS[institution].kind as Kind, care, places })),
  ...person.own.map(({ care, places }) => ({ kind: 'particular' as Kind, care: care.length ? care : person.titles, places })),
];
const byName = (a: string, b: string) => a.localeCompare(b, 'es');
export const departmentsOf = (person: Psychiatrist) =>
  [
    ...new Set(
      [...person.practices.flatMap((practice) => practice.places), ...person.own.flatMap((own) => own.places)].map((p) => p.department),
    ),
  ].sort(byName);
export const DEPARTMENTS = [...new Set(PSYCHIATRISTS.flatMap(departmentsOf))].sort(byName);

export interface Filters {
  donde?: Kind;
  depto?: string;
  edad?: Care;
  q?: string;
}
/** Reads the address of the page; a value that does not exist counts as no filter. */
export function filtersFrom(search: Record<string, string | string[] | undefined>): Filters {
  const one = (key: string) => (typeof search[key] === 'string' ? search[key].trim().slice(0, 80) : '');
  const [donde, depto, edad, q] = [one('donde'), one('depto'), one('edad'), one('q')];
  return {
    ...(Object.hasOwn(KINDS, donde) && { donde: donde as Kind }),
    ...(DEPARTMENTS.includes(depto) && { depto }),
    ...(Object.hasOwn(CARES, edad) && { edad: edad as Care }),
    ...(q && { q }),
  };
}
export const addressOf = (filters: Filters) => {
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value) as [string, string][]).toString();
  return `/psiquiatras${query && `?${query}`}`;
};
export function findPsychiatrists({ donde, depto, edad, q }: Filters, from = PSYCHIATRISTS) {
  const words = plain(q ?? '')
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !/^dra?$/.test(word));
  // One job has to meet every filter: an insurer in Montevideo and a mutualista in Colonia are not an insurer in Colonia.
  return from.filter(
    (person) =>
      jobsOf(person).some(
        ({ kind, care, places }) =>
          (!donde || kind === donde) &&
          (!depto || places.some((place) => place.department === depto)) &&
          (!edad || care.includes(edad) || (edad === 'adolescentes' && care.includes('ninos'))),
      ) && words.every((word) => plain(`${person.name} ${person.register}`).includes(word)),
  );
}

/** People look for a psychiatrist by department. With fewer than three, the filter works but is not a page for search engines. */
export const DEPARTMENT_PAGES = DEPARTMENTS.filter((depto) => findPsychiatrists({ depto }).length >= 3);
