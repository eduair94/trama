import type { Page } from './medicine-pages';
import { NOVELTIES } from '@/content/novelties';
import { addDays, shortDate } from './dates';
import { chosenFrom, fits, given, withFilters, type Several } from './filters';
import { medicineBySlug } from './medicines';
import type { Source } from './processes';

export const NOVELTY_KINDS = {
  medicamento: 'Medicamentos',
  tecnologia: 'Tecnología',
  norma: 'Normas',
  investigacion: 'En investigación',
} as const;
export type NoveltyKind = keyof typeof NOVELTY_KINDS;
export const noveltyKinds = Object.keys(NOVELTY_KINDS) as NoveltyKind[];

export const WHERE = { uruguay: 'Uruguay', exterior: 'Estados Unidos y Europa' } as const;
export type Where = keyof typeof WHERE;
export const whereKeys = Object.keys(WHERE) as Where[];

/** One entry of `content/novelties.ts`: something decided or begun, with the official page that says it. */
export interface Novelty {
  slug: string;
  /** The day of the decision, not the day we read it. */
  date: string;
  /** The day it came into the list: the professional issue of that week tells it. */
  addedOn: string;
  kind: NoveltyKind;
  where: Where;
  title: string;
  /** What was decided, for whom. */
  what: string;
  /** Its limits: who is left out, the warnings, what the study could not show. */
  care?: string;
  /** How it is in Uruguay, when its medicine is in the ministry's list in another form. */
  here?: string;
  /** Its medicine in `content/medicines.ts`. */
  medicine?: string;
  /** Its page in MedlinePlus, when it is not the one of its medicine: an injection has its own. */
  medline?: Page;
  sources: Source[];
}

export interface Filters {
  tipo?: Several<NoveltyKind>;
  donde?: Several<Where>;
}
export const NOVELTIES_PATH = '/profesionales/novedades';
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const filtersFrom = ({ tipo, donde }: Record<string, string | string[] | undefined>): Filters =>
  given({ tipo: chosenFrom(tipo, noveltyKinds), donde: chosenFrom(donde, whereKeys) });
export const addressOf = (filters: Filters) => withFilters(NOVELTIES_PATH, filters);
export const noveltyPath = ({ slug }: Novelty) => `${NOVELTIES_PATH}#${slug}`;

const byDate = (a: Novelty, b: Novelty) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'es');
export const findNovelties = ({ tipo, donde }: Filters, from = NOVELTIES) =>
  from.filter(({ kind, where }) => fits(tipo, [kind]) && fits(donde, [where])).sort(byDate);

/** How a novelty from abroad is in Uruguay, as far as what we read lets anybody say. */
export function inUruguay({ where, kind, here, medicine }: Novelty): string | undefined {
  if (where === 'uruguay' || here) return here;
  if (kind === 'tecnologia') return 'No encontramos un registro público del MSP que diga si este equipo o programa está autorizado.';
  return medicine && medicineBySlug(medicine)?.registers === 0 ? 'No figura en la lista del MSP de diciembre de 2025.' : undefined;
}

/** What is new about a medicine, newest first. */
export const newsOf = (slug: string, from = NOVELTIES) => from.filter(({ medicine }) => medicine === slug).sort(byDate);

const EACH = 3;
/** What nobody was told in this time waits no longer. */
const WAITS_DAYS = 90;
/**
 * What an issue tells: what came into the list before its day and no issue has told (`told`, by address), what changed
 * here first, because whoever reads it treats people here. What does not fit goes in the next one.
 */
export function noveltiesToTell(day: string, told: ReadonlySet<string>, from = NOVELTIES) {
  const waiting = from
    .filter((one) => one.addedOn < day && one.addedOn >= addDays(day, -WAITS_DAYS) && !told.has(noveltyPath(one)))
    .sort(byDate);
  return whereKeys.flatMap((place) => waiting.filter(({ where }) => where === place).slice(0, EACH));
}
/** A novelty in a mail, where nothing else says when and where it was decided, its limits and how it is here. */
export const inShort = (novelty: Novelty) =>
  [`${WHERE[novelty.where]}, ${shortDate(novelty.date)}.`, novelty.what, novelty.care, inUruguay(novelty)].filter(Boolean).join(' ');
