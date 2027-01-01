import { MEDICINES } from '@/content/medicines';
import { chosenFrom, fits, given, withFilters, wordsFrom, type Several } from './filters';
import type { Source } from './processes';
import { plain } from './text';

/** What a group of medicines is used for. The name says the use, not who the reader is. */
export const GROUPS = {
  antidepresivos: 'Antidepresivos',
  antipsicoticos: 'Antipsicóticos',
  animo: 'Estabilizadores del ánimo y antiepilépticos',
  ansioliticos: 'Ansiolíticos e hipnóticos',
  atencion: 'Atención y vigilia',
  demencias: 'Demencias',
  adicciones: 'Adicciones',
  movimiento: 'Efectos sobre el movimiento',
} as const;
export type Group = keyof typeof GROUPS;
export const groupKeys = Object.keys(GROUPS) as Group[];

/** Who can prescribe it, by the therapeutic formulary. */
export const LEVELS = {
  general: 'Medicina general',
  especialista: 'Especialista',
} as const;
export type Level = keyof typeof LEVELS;

/** One entry of `content/medicines.ts`: an active ingredient, never a brand. */
export interface Medicine {
  slug: string;
  name: string;
  group: Group;
  /** Register numbers in the ministry's list, one for each strength. 0: it is not in the list, which does not prove that it is not registered. */
  registers: number;
  /** The level of the formulary, when we found it there. */
  formulary?: Level;
  /** Daily doses for each 1,000 inhabitants that the pharmacies reported in 2018. Absent: we did not find its figure in the ministry's report. */
  used?: number;
  /** An official answer says that it is approved and nobody sells it. */
  unlaunched?: true;
  /** What the columns do not say, with the page that says it. */
  note?: { text: string; source: Source };
}

export const SITUATIONS = {
  formulario: 'En el formulario',
  registrado: 'En la lista del MSP, sin estar en el formulario',
  espera: 'Aprobado, sin salir a la venta en octubre de 2025',
  ausente: 'No figura en la lista del MSP',
} as const;
export type Situation = keyof typeof SITUATIONS;
export const situationKeys = Object.keys(SITUATIONS) as Situation[];

/** One medicine may be in two: covered by the formulary, and out of the list because nobody sells it. */
export const situationsOf = ({ registers, formulary, unlaunched }: Medicine): Situation[] => [
  ...(formulary ? (['formulario'] as const) : []),
  ...(registers && !formulary ? (['registrado'] as const) : []),
  ...(unlaunched ? (['espera'] as const) : []),
  ...(!registers && !unlaunched ? (['ausente'] as const) : []),
];

export interface Filters {
  q?: string;
  grupo?: Several<Group>;
  estado?: Several<Situation>;
}
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const filtersFrom = ({ q, grupo, estado }: Record<string, string | string[] | undefined>): Filters =>
  given({ q: wordsFrom(q), grupo: chosenFrom(grupo, groupKeys), estado: chosenFrom(estado, situationKeys) });
export const MEDICINES_PATH = '/tratamientos/medicamentos';
export const addressOf = (filters: Filters) => withFilters(MEDICINES_PATH, filters);

const byName = (a: Medicine, b: Medicine) => a.name.localeCompare(b.name, 'es');
export const findMedicines = ({ q, grupo, estado }: Filters, from = MEDICINES) =>
  from
    .filter(
      (medicine) =>
        (!q || plain(medicine.name).includes(plain(q))) && fits(grupo, [medicine.group]) && fits(estado, situationsOf(medicine)),
    )
    .sort(byName);

/** Those with a figure of use, from the highest. */
export const mostUsed = (from = MEDICINES) =>
  from.filter((medicine) => medicine.used !== undefined).sort((a, b) => b.used! - a.used! || byName(a, b));
export const medicineBySlug = (slug: string) => MEDICINES.find((medicine) => medicine.slug === slug);
