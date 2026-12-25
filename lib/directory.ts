import type { InstitutionKey } from '@/content/institutions';

/* The directory of psychiatrists without its data: what the page in the browser also needs. */

/**
 * Who a psychiatrist sees, as the page of each place says. The register only tells psychiatry (`adultos`) from child
 * psychiatry (`ninos`), which includes adolescents; `adolescentes` is for whoever sees them and no younger children.
 */
export type Care = 'adultos' | 'ninos' | 'adolescentes';
export const CARES: Record<Care, string> = { adultos: 'Personas adultas', ninos: 'Niñez y adolescencia', adolescentes: 'Adolescentes' };

/** The same three as titles of the register. */
export const TITLES: Record<Care, string> = {
  adultos: 'Psiquiatría',
  ninos: 'Psiquiatría pediátrica',
  adolescentes: 'Psiquiatría de adolescentes',
};

export type Kind = 'particular' | 'mutualista' | 'seguro' | 'publica';
export const KINDS: Record<Kind, string> = {
  particular: 'Particulares',
  mutualista: 'Mutualistas',
  seguro: 'Seguros privados',
  publica: 'Universidad pública',
};

/** `registro`: only in the register of the Ministry, so nobody says where they work. */
export type Where = Kind | InstitutionKey | 'registro';
export interface Filters {
  donde?: Where;
  depto?: string;
  edad?: Care;
  q?: string;
}
export const FILTERS = ['donde', 'edad', 'depto', 'q'] as const satisfies (keyof Filters)[];

/** `page` is how many pages of cards are open, one under the other. */
export const addressOf = (filters: Filters, page = 1) => {
  const query = new URLSearchParams(FILTERS.flatMap((name) => (filters[name] ? [[name, filters[name]]] : [])));
  if (page > 1) query.set('pagina', String(page));
  return `/psiquiatras${query.size ? `?${query}` : ''}`;
};

/** Cards that come at a time. */
export const PAGE_SIZE = 24;

export interface PersonCard {
  slug: string;
  name: string;
  /** Names of the places where they work or teach. */
  works: string[];
  /** Departments and who they see, or what nobody says. */
  detail: string;
  /** Days of the week with a published time. */
  days?: string;
}
export interface Choice {
  value: string;
  label: string;
  /** People left when it is chosen and the other filters stay. */
  count: number;
}
export interface Listing {
  /** What was understood of the address. */
  filters: Filters;
  total: number;
  page: number;
  pages: number;
  people: PersonCard[];
  choices: { donde: { label: string; options: Choice[] }[]; edad: Choice[]; depto: Choice[] };
}
