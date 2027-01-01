import type { Test } from '@/lib/screening';

/** Published tests to try in the calculator, with the figures of their own study. `from`: `content/ai-sources.json`. */
export interface PublishedTest extends Test {
  name: string;
  from: string;
}
export const PUBLISHED_TESTS: PublishedTest[] = [
  { name: 'Autismo: app de tableta en el consultorio', sensitivity: 81.6, specificity: 80.5, from: 'perochon-2023' },
  { name: 'Autismo: la misma app en casa', sensitivity: 83, specificity: 93.3, from: 'krishnappa-babu-2024' },
  { name: 'Autismo: aparato que sigue la mirada', sensitivity: 71, specificity: 80.7, from: 'jones-2023' },
  { name: 'Depresión: video de la cara, seis estudios', sensitivity: 83, specificity: 75, from: 'wang-multimodal-screening-meta-2025' },
  { name: 'Depresión: voz, mejor cifra de cada estudio', sensitivity: 84, specificity: 83, from: 'maran-voz-depresion-2025' },
  { name: 'Depresión: voz, peor cifra de cada estudio', sensitivity: 63, specificity: 60, from: 'maran-voz-depresion-2025' },
  { name: 'Discinesia tardía: video de los movimientos', sensitivity: 72.7, specificity: 92.9, from: 'trosch-tdtect-external-2026' },
];
/** Of 100 people, how many have it: from a school to a specialist's clinic. */
export const FREQUENCIES = [2, 10, 30] as const;
