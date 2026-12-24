import people from '@/content/psychiatrists.json';
import { INSTITUTIONS, type InstitutionKey } from '@/content/institutions';
import { PRIVATE_PRACTICE, type PrivatePractice } from '@/content/private-practice';
import type { Source } from './processes';
import { plain } from './text';

/** Who a psychiatrist sees. The register has two titles: psychiatry, and child psychiatry under several names. */
export type Care = 'adultos' | 'ninos';
export const CARES: Record<Care, string> = { adultos: 'Personas adultas', ninos: 'Niñez y adolescencia' };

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
  /** "Lunes 09:00 a 11:40", as the institution writes them. */
  hours?: string[];
}
/** What an institution publishes about one person. */
export interface Practice {
  institution: InstitutionKey;
  care: Care[];
  places: Place[];
  /** Post held, for the university. */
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
  /** Day the register was closed, and day the pages of the institutions were read. */
  registerOn: string;
  checkedOn: string;
  people: Listed[];
}

export const DIRECTORY = people as Directory;
export const REGISTER: Source = {
  name: 'MSP, registro de títulos (Infotítulos)',
  url: 'https://www.gub.uy/ministerio-salud-publica/datos-y-estadisticas/microdatos/infotitulos-base-datos',
};
export const PSYCHIATRISTS: Psychiatrist[] = DIRECTORY.people.map((person) => ({
  ...person,
  own: PRIVATE_PRACTICE.filter((practice) => practice.slug === person.slug),
}));

export const kindsOf = (person: Psychiatrist) => {
  const found = new Set<Kind>(person.practices.map((practice) => INSTITUTIONS[practice.institution].kind));
  if (person.own.length) found.add('particular');
  return (Object.keys(KINDS) as Kind[]).filter((kind) => found.has(kind));
};
export const caresOf = (person: Psychiatrist) => {
  const found = new Set([...person.titles, ...person.practices.flatMap((practice) => practice.care)]);
  return (Object.keys(CARES) as Care[]).filter((care) => found.has(care));
};
const byName = (a: string, b: string) => a.localeCompare(b, 'es');
export const departmentsOf = (person: Psychiatrist) =>
  [
    ...new Set(
      [...person.practices.flatMap((practice) => practice.places), ...person.own.flatMap((own) => own.places)].map((p) => p.department),
    ),
  ].sort(byName);
export const isOnline = (person: Psychiatrist) => person.own.some((own) => own.online);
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
    .filter(Boolean);
  return from.filter(
    (person) =>
      (!donde || kindsOf(person).includes(donde)) &&
      (!depto || departmentsOf(person).includes(depto)) &&
      (!edad || caresOf(person).includes(edad)) &&
      words.every((word) => plain(`${person.name} ${person.register}`).includes(word)),
  );
}
