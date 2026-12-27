import { CONCERNS } from '@/content/concerns';
import type { Source } from './processes';
import { serviceBySlug, type Service } from './services';

/** The two sections, each at the address of its key. `shelves` are the parts of its list, in order. */
export const SECTIONS = {
  adicciones: {
    label: 'Adicciones',
    shelves: {
      conductas: 'Juego, videojuegos, pantallas y otras conductas',
      sustancias: 'Alcohol, tabaco y otras drogas',
      familia: 'Si es alguien de tu familia',
    },
  },
  trastornos: {
    label: 'Trastornos',
    shelves: {
      animo: 'Ansiedad, ánimo, sueño y alimentación',
      graves: 'Trastorno bipolar, psicosis y personalidad',
      desarrollo: 'Infancia, aprendizaje y neurodesarrollo',
      momentos: 'Embarazo, duelo, vejez y cuidados',
    },
  },
} as const;
export type SectionKey = keyof typeof SECTIONS;
export type Shelf = { [Key in SectionKey]: keyof (typeof SECTIONS)[Key]['shelves'] }[SectionKey];

export interface Resource {
  title: string;
  /** What it is, and whether it comes from another country or is in English. */
  detail: string;
  url: string;
  from: string;
}
/** Something a person worries about, for them or for somebody close: an addiction, a disorder, a hard time. */
export interface Concern {
  slug: string;
  section: SectionKey;
  shelf: Shelf;
  name: string;
  /** For search engines: the words people look for. */
  title: string;
  summary: string;
  /** What is good to know before anything else: that it is not a diagnosis, or that stopping suddenly is dangerous. */
  notice?: string;
  /** What to do first in Uruguay, in order. */
  start: string[];
  /** Signs that need an emergency service now. */
  urgent?: string[];
  signs: string[];
  helps: string[];
  near?: string[];
  /** What a rule in Uruguay allows, forbids or orders about it. */
  law?: string[];
  /** Entries of the directory of services, the closest first. */
  services: string[];
  resources: Resource[];
  /** What we looked for in Uruguay and did not find. */
  unknowns: string[];
  checkedOn: string;
  sources: Source[];
}

export const concernsIn = (section: SectionKey, shelf?: Shelf, from = CONCERNS) =>
  from.filter((concern) => concern.section === section && (!shelf || concern.shelf === shelf));
export const concernAt = (section: SectionKey, slug: string) =>
  CONCERNS.find((concern) => concern.section === section && concern.slug === slug);
export const pathOf = ({ section, slug }: Pick<Concern, 'section' | 'slug'>) => `/${section}/${slug}`;
/** Where each of the two readers of a page begins: the person, and somebody close (`READERS` in lib/situations.ts). */
export function waysInto(concern: Concern): { cerca?: string; mi?: string } {
  const path = pathOf(concern);
  // The page for families is about nobody else.
  if (concern.shelf === 'familia') return { cerca: path };
  const near = concern.near?.length ? `${path}#acompanar` : concern.section === 'adicciones' ? '/adicciones/familiares' : undefined;
  return { mi: `${path}#empezar`, cerca: near };
}
/** A service that asked to leave the directory leaves these lists too. */
export const servicesFor = (concern: Concern) =>
  concern.services.map(serviceBySlug).filter((service): service is Service => service !== undefined);
