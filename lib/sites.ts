import { SITES } from '@/content/sites';
import type { Source } from './processes';
import { withFilters } from './filters';

/** What a person goes to a site for. */
export const USES = {
  servicios: 'Encontrar servicios',
  temas: 'Entender un tema',
  noticias: 'Seguir noticias y políticas',
  datos: 'Datos y estudios',
  redes: 'Redes de profesionales',
} as const;
export type Use = keyof typeof USES;
export const useKeys = Object.keys(USES) as Use[];

/** The parts of the list, in this order: first what is official and from here. */
export const ORIGINS = {
  oficial: { label: 'Oficiales de Uruguay', about: 'Del Estado o de un organismo internacional con oficina en el país.' },
  uruguay: { label: 'Otras de Uruguay', about: 'De organizaciones, sociedades científicas y medios.' },
  espanol: {
    label: 'De otros países, en español',
    about: 'Sirven para entender un tema o ver qué se hace afuera. Los teléfonos, trámites y leyes que muestran no valen en Uruguay.',
  },
  ingles: { label: 'En inglés', about: 'Los teléfonos, trámites y leyes que muestran no valen en Uruguay.' },
} as const;
export type Origin = keyof typeof ORIGINS;
export const originKeys = Object.keys(ORIGINS) as Origin[];

/** One entry of `content/sites.ts`. */
export interface Site {
  slug: string;
  name: string;
  url: string;
  origin: Origin;
  uses: Use[];
  /** One or two sentences: what somebody finds there. */
  summary: string;
  /** Who answers for it, without the full stop. */
  maker: string;
  /** What to know before relying on it: old data, an account, whom it is written for. */
  note?: string;
  /** Our own page about it. */
  page?: string;
  /** Pages other than `url` that say who makes it or what it has. */
  sources?: Source[];
}

/** What to write in its link: the address a person would recognise. */
export const placeOf = ({ url }: Site) => {
  const { host, pathname } = new URL(url);
  const name = host.replace(/^www\./, '');
  // Everything of the State lives in one host, so there the path says which site it is.
  return name === 'gub.uy' ? `${name}${pathname.replace(/\/$/, '')}` : name;
};

export interface Filters {
  para?: Use;
  cuales?: Origin;
}
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const filtersFrom = ({ para, cuales }: Record<string, string | string[] | undefined>): Filters => ({
  ...(typeof para === 'string' && Object.hasOwn(USES, para) && { para: para as Use }),
  ...(typeof cuales === 'string' && Object.hasOwn(ORIGINS, cuales) && { cuales: cuales as Origin }),
});
export const addressOf = (filters: Filters) => withFilters('/recursos', filters);

/** In the order of the content: the most useful of each part goes first. */
export const findSites = ({ para, cuales }: Filters, from = SITES) =>
  from.filter((site) => (!para || site.uses.includes(para)) && (!cuales || site.origin === cuales));
