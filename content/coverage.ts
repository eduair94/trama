import type { Source } from '@/lib/processes';

/* How many psychiatrists there are and what is known about it. Read on the linked pages on `CHECKED_ON`. */

export const CHECKED_ON = '2026-12-24';

/** The only count of working psychiatrists by region we found: an editorial of the society of psychiatry. */
export const SURVEY: Source & { year: number } = {
  name: 'Sociedad de Psiquiatría del Uruguay, editorial de su revista (Romano, 2022)',
  url: 'https://www.spu.org.uy/_files/ugd/6910d8_e2bb48b2d4ee47bb8433d37043fe34bf.pdf',
  year: 2022,
};
/** From its first page. `several` is the least number of people who work in more than one department. */
export const COUNTED = { registered: 770, allowed: 373, active: 361, inTraining: 50, several: 47 };

/** Psychiatrists who work in each region, whoever lives there or not. The regions are the ones the editorial uses. */
export const REGIONS: { name: string; working: number; departments: string[] }[] = [
  { name: 'Montevideo', working: 256, departments: ['Montevideo'] },
  { name: 'Litoral oeste', working: 16, departments: ['Colonia', 'Soriano', 'Río Negro'] },
  { name: 'Centro sur', working: 51, departments: ['Canelones', 'Durazno', 'Flores', 'Florida', 'San José'] },
  { name: 'Este', working: 21, departments: ['Treinta y Tres', 'Rocha', 'Cerro Largo', 'Lavalleja', 'Maldonado'] },
  { name: 'Norte', working: 22, departments: ['Artigas', 'Salto', 'Paysandú', 'Tacuarembó', 'Rivera'] },
];

/** Psychiatrists for every 100,000 people, as the same editorial cites them. */
export const ABROAD = [
  { label: 'La mayoría de los países de Eurostat', value: 20 },
  { label: 'Europa, según la OMS', value: 9.7 },
  { label: 'Las Américas, según la OMS', value: 1.9 },
];
