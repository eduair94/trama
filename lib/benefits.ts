import { BENEFITS } from '@/content/benefits';
import { chosenFrom, fits, given, withFilters, type Several } from './filters';
import type { Source } from './processes';
import type { ServicePhone } from './services';

/** What a benefit helps with, in the order of the page. */
export const AREAS = {
  transporte: 'Boletos y transporte',
  dinero: 'Subsidios, pensiones y apoyos',
  trabajo: 'Trabajo',
  salud: 'Atención y medicación',
  cuidados: 'Cuidados',
  vivienda: 'Vivienda',
  estudio: 'Estudio',
  cuentas: 'Impuestos y cuentas',
  cultura: 'Cultura y paseos',
  derechos: 'Abogados y reclamos',
} as const;
export type Area = keyof typeof AREAS;
export const areaKeys = Object.keys(AREAS) as Area[];

/** One benefit. Whatever its official pages do not say stays out, or goes in `unknowns`. */
export interface Benefit {
  slug: string;
  name: string;
  /** For search results, when the name is longer than they show. */
  searchTitle?: string;
  area: Area;
  /** Departments where it is given; none named means the whole country. */
  where: string[];
  /** One sentence: what it gives and to whom. */
  summary: string;
  /** How it applies to a mental health condition: a diagnosis alone is almost never enough, and the page says so first. */
  mental: string;
  gives: string[];
  who: string[];
  papers: string[];
  steps: string[];
  time?: string;
  cost?: string;
  ifDenied?: string;
  phones: ServicePhone[];
  mail?: string;
  link?: string;
  unknowns: string[];
  caveat?: string;
  /** Day a person or an agent read the pages in `sources`. */
  checkedOn: string;
  sources: Source[];
}

const byName = (a: string, b: string) => a.localeCompare(b, 'es');
/** Departments that have something of their own. */
export const PLACES = [...new Set(BENEFITS.flatMap((benefit) => benefit.where))].sort(byName);

export interface Filters {
  tema?: Several<Area>;
  donde?: Several;
}
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const filtersFrom = ({ tema, donde }: Record<string, string | string[] | undefined>): Filters =>
  given({ tema: chosenFrom(tema, areaKeys), donde: chosenFrom(donde, PLACES) });
export const addressOf = (filters: Filters) => withFilters('/beneficios', filters);
/** Whoever picks a department also gets what the whole country has, after its own. Without one, the whole country goes first. */
export const findBenefits = ({ tema, donde }: Filters, from = BENEFITS) => {
  const rank = ({ where }: Benefit) => Number((where.length === 0) === Boolean(donde));
  return from
    .filter((benefit) => fits(tema, [benefit.area]) && (!benefit.where.length || fits(donde, benefit.where)))
    .sort((a, b) => rank(a) - rank(b));
};
export const whereOf = ({ where }: Pick<Benefit, 'where'>) =>
  where.length ? where.join(', ').replace(/, ([^,]+)$/, ' y $1') : 'Todo el país';
export const benefitBySlug = (slug: string) => BENEFITS.find((benefit) => benefit.slug === slug);
/** One area is a page of its own for search engines. */
export const isOwnPage = (filters: Filters) => Object.keys(filters).join() === 'tema' && typeof filters.tema === 'string';
export const FILTER_PAGES: Filters[] = areaKeys.filter((tema) => findBenefits({ tema }).length > 0).map((tema) => ({ tema }));
