import { APPS } from '@/content/apps';
import type { Source } from './processes';
import { chosenFrom, fits, given, withFilters, type Several } from './filters';

/** What a person looks for an app for. It names the use, not who the reader is. */
export const NEEDS = {
  ansiedad: 'Ansiedad',
  animo: 'Bipolaridad y ánimo',
  toc: 'TOC',
  trauma: 'Estrés postraumático',
  sueno: 'Insomnio',
  alimentacion: 'Trastornos alimentarios',
  autismo: 'Autismo y comunicación',
  medicacion: 'Recordar la medicación',
  tabaco: 'Dejar de fumar',
  estres: 'Estrés y meditación',
  crisis: 'Plan para una crisis',
  familias: 'Familias',
} as const;
export type Need = keyof typeof NEEDS;
export const needKeys = Object.keys(NEEDS) as Need[];

/**
 * What the published studies of that very app allow to say. A study of a similar app does not count. `improved` asks for a
 * trial with a comparison group, in people like those the app is listed for: one done in people with another problem, or
 * without the diagnosis, leaves it in `unclear` even when they improved.
 */
export const EVIDENCE = {
  improved: 'Un ensayo encontró mejoras',
  unclear: 'Estudiada, sin pruebas claras de que funcione',
  none: 'No encontramos estudios de esta app',
} as const;
export type Evidence = keyof typeof EVIDENCE;

export const evidenceKeys = Object.keys(EVIDENCE) as Evidence[];

/** `updated`: the day of the last version, by the page of that store. */
interface StoreEntry {
  id: string;
  updated: string;
}
/** One entry of `content/apps.ts`. Whatever its maker does not say stays out or is said as missing. */
export interface App {
  slug: string;
  name: string;
  needs: Need[];
  /** One sentence: what it does. */
  summary: string;
  /** How somebody who treats patients can use it. */
  inTreatment: string;
  maker: string;
  cost: string;
  /** It can be used in Spanish. */
  spanish?: true;
  languages: string;
  evidence: { level: Evidence; text?: string; studies: Source[] };
  privacy: string;
  /** What to know before installing: who should ask first, what does not work in Uruguay. */
  careful: string[];
  /** Ids in the stores of Uruguay. A store where it cannot be installed stays out. */
  android?: StoreEntry;
  iphone?: StoreEntry;
  web?: string;
  /** The pages of its maker: what it does and what it does with the data. */
  sources: Source[];
}

export const storesOf = ({ android, iphone, web }: App): { name: string; url: string; updated?: string }[] => [
  ...(android
    ? [{ name: 'para Android', url: `https://play.google.com/store/apps/details?id=${android.id}&gl=UY`, updated: android.updated }]
    : []),
  ...(iphone ? [{ name: 'para iPhone', url: `https://apps.apple.com/uy/app/id${iphone.id}`, updated: iphone.updated }] : []),
  ...(web ? [{ name: 'en el navegador', url: web }] : []),
];

export interface Filters {
  para?: Several<Need>;
  idioma?: 'es';
}
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const filtersFrom = ({ para, idioma }: Record<string, string | string[] | undefined>): Filters =>
  given({ para: chosenFrom(para, needKeys), idioma: idioma === 'es' ? idioma : undefined });
export const addressOf = (filters: Filters) => withFilters('/apps', filters);

export const findApps = ({ para, idioma }: Filters, from = APPS) =>
  from.filter((app) => fits(para, app.needs) && (!idioma || app.spanish)).sort((a, b) => a.name.localeCompare(b.name, 'es'));

export const withEvidence = (level: Evidence, from = APPS) =>
  from.filter((app) => app.evidence.level === level).sort((a, b) => a.name.localeCompare(b.name, 'es'));
