import data from '@/content/ai-studies.json';
import { chosenFrom, fits, given, withFilters, wordsFrom, type Several, type Word } from './filters';
import { plain } from './text';

/*
 * The map of what was published about programs that look at people, and about augmented reality, in mental health. The file is
 * a picture of PubMed on `checkedOn`: two readers went through the abstracts, and every figure has its sentence there. The
 * sums of the pages come from here; none of them is typed by hand.
 */

export const ABOUT = {
  vista: 'Un programa mira a la persona',
  aumentada: 'Realidad aumentada o mixta',
} as const;
export const KINDS = {
  modelo: 'Prueba una lectura automática',
  intervencion: 'Prueba algo con personas',
  dataset: 'Arma un banco de datos',
  revision: 'Revisa otros trabajos',
  protocolo: 'Plan de un estudio',
  opinion: 'Opinión',
  otro: 'Otro',
} as const;
export const LOOKS = {
  cara: 'La cara',
  mirada: 'La mirada',
  cuerpo: 'El cuerpo y el movimiento',
  habitacion: 'Una habitación',
  retina: 'El fondo del ojo',
  otra: 'Otra cosa',
} as const;
export const CONDITIONS = {
  ansiedad: 'Ansiedad',
  autismo: 'Autismo',
  bipolar: 'Trastorno bipolar',
  consumo: 'Consumo',
  alimentacion: 'Conducta alimentaria',
  demencia: 'Demencia',
  depresion: 'Depresión',
  'emocion-general': 'Emociones en general',
  estres: 'Estrés',
  'estres-postraumatico': 'Estrés postraumático',
  fobias: 'Fobias',
  personal: 'Personal de salud',
  psicosis: 'Psicosis',
  suicidio: 'Suicidio',
  tdah: 'TDAH',
  otra: 'Otra',
} as const;
/** How a program was tested. Without one, the abstract does not say it. */
export const VALIDATIONS = {
  externa: 'Con personas de otro lugar',
  prospectiva: 'En la atención o con personas nuevas',
  interna: 'Con una parte de los mismos datos',
} as const;
/** Where the label that the program learns comes from. */
export const TRUTHS = {
  clinica: 'Personas con diagnóstico',
  'dataset-publico': 'Banco público de investigación',
  cuestionario: 'Cuestionario',
  'fotos-publicas': 'Fotos de internet',
  voluntarios: 'Voluntarios',
} as const;
const COUNTRIES = {
  UY: 'Uruguay',
  AR: 'Argentina',
  BR: 'Brasil',
  CL: 'Chile',
  CO: 'Colombia',
  EC: 'Ecuador',
  MX: 'México',
  PE: 'Perú',
} as const;

export type About = keyof typeof ABOUT;
export type Latin = keyof typeof COUNTRIES;
export type Validation = keyof typeof VALIDATIONS;
export type Truth = keyof typeof TRUTHS;
export interface Study {
  /** Its number in PubMed. */
  id: string;
  title: string;
  first: string;
  authors: number;
  year: number;
  journal: string;
  doi?: string;
  about: About;
  kind: keyof typeof KINDS;
  looks?: (keyof typeof LOOKS)[];
  condition: (keyof typeof CONDITIONS)[];
  purpose: string;
  people?: number;
  truth?: Truth;
  /** In percent, as the abstract calls it. */
  accuracy?: number;
  /** From 0 to 1. */
  auc?: number;
  sens?: number;
  spec?: number;
  validation?: Validation;
  /** It tells results by sex, age, skin colour or culture, or looks for bias. */
  fairness?: true;
  /** Lots were drawn for who got what. */
  random?: true;
  compare?: string;
  /** Of augmented reality: some part of it learns or decides with AI. */
  ai?: true;
  retracted?: true;
  /** Countries of Latin America where somebody who signs it works. */
  latin?: Latin[];
}
type Sampled = Pick<Study, 'id' | 'about' | 'kind' | 'truth' | 'validation' | 'accuracy' | 'people'>;
interface StudyMap {
  checkedOn: string;
  queries: Record<'mind' | 'ai' | 'seen' | 'shown', string>;
  found: number;
  read: number;
  years: Record<'mind' | 'ai', Record<string, number>>;
  /** Registered in ClinicalTrials.gov. */
  trials: Record<'vistas' | 'aumentada' | 'virtual' | 'chatbots', { all: number; latin: number; uruguay: number }>;
  /** How many of them are retracted, of how many, and how many of every 10,000. */
  retracted: Record<string, [retracted: number, all: number, each: number]>;
  /** A second reader went through some of them without seeing the first answers. Kappa: 1 is the same in all, 0 is by chance. */
  agreed: Record<'tema' | 'kind' | 'purpose' | 'validation' | 'truth', { read: number; kappa: number }>;
  /** Works of OpenAlex whose country is known, and how many are signed from Latin America. */
  signed: { works: number; latin: number; uruguay: number; top: [country: string, works: number][] };
  /** Works of PubMed that look for autism in pictures of the face. */
  faces: { works: number; retracted: string[] };
  /** What OpenAlex has and PubMed does not: how many, and a sample drawn by lot. */
  elsewhere: { found: number; asked: number; sample: Sampled[] };
  studies: Study[];
}

export const MAP = data as unknown as StudyMap;
export const STUDIES = MAP.studies;

/* Sums */

export const median = (values: number[]) => {
  const sorted = values.toSorted((a, b) => a - b);
  const middle = sorted.length / 2;
  return Number.isInteger(middle) ? (sorted[middle - 1]! + sorted[middle]!) / 2 : sorted[Math.floor(middle)]!;
};
export const numbers = (values: (number | undefined)[]) => values.filter((value) => value !== undefined);
export const percentOf = (part: number, whole: number) => (part / whole) * 100;
/** How often each answer comes up, the most frequent first. */
export function tally<Key extends string>(lists: (readonly Key[] | undefined)[]): [Key, number][] {
  const counts = new Map<Key, number>();
  for (const key of lists.flatMap((list) => list ?? [])) counts.set(key, (counts.get(key) ?? 0) + 1);
  return [...counts].sort(([, a], [, b]) => b - a);
}
/** Spearman: whether two figures go up together, from -1 to 1, by their order only. */
export function rankCorrelation(pairs: (readonly [number, number])[]) {
  const ranks = (values: number[]) =>
    values.map((value) => values.filter((v) => v < value).length + (values.filter((v) => v === value).length + 1) / 2);
  const [a, b] = [ranks(pairs.map(([x]) => x)), ranks(pairs.map(([, y]) => y))];
  const mean = (pairs.length + 1) / 2;
  const sum = (one: number[], other: number[]) => one.reduce((total, value, index) => total + (value - mean) * (other[index]! - mean), 0);
  return sum(a, b) / Math.sqrt(sum(a, a) * sum(b, b));
}

export const SEEN = STUDIES.filter(({ about }) => about === 'vista');
export const SHOWN = STUDIES.filter(({ about }) => about === 'aumentada');
/** The original studies that build or test a program that reads people. */
export const READINGS = SEEN.filter(({ kind }) => kind === 'modelo');
export const TRIED = {
  seen: SEEN.filter(({ kind }) => kind === 'intervencion'),
  shown: SHOWN.filter(({ kind }) => kind === 'intervencion'),
};

export const howTested = {
  externa: READINGS.filter(({ validation }) => validation === 'externa').length,
  prospectiva: READINGS.filter(({ validation }) => validation === 'prospectiva').length,
  interna: READINGS.filter(({ validation }) => validation === 'interna').length,
  unsaid: READINGS.filter(({ validation }) => !validation).length,
};
export const withFairness = READINGS.filter(({ fairness }) => fairness).length;
const middleOf = (told: Study[]) => (told.length ? median(numbers(told.map(({ accuracy }) => accuracy))) : 0);
/** The headline accuracy by where the labels come from, the lowest first. */
export const accuracyByTruth = (Object.keys(TRUTHS) as Truth[])
  .map((truth) => {
    const told = READINGS.filter((study) => study.truth === truth && study.accuracy !== undefined);
    return { truth, works: told.length, median: middleOf(told), retracted: told.filter(({ retracted }) => retracted).length };
  })
  // Of very few works the middle one says nothing.
  .filter(({ works }) => works >= 8)
  .sort((a, b) => a.median - b.median);
/** The same for the pictures of the internet without the works that their journal retracted: half of the group. */
export const standingPhotos = (() => {
  const told = READINGS.filter(({ truth, accuracy, retracted }) => truth === 'fotos-publicas' && accuracy !== undefined && !retracted);
  return { works: told.length, median: middleOf(told) };
})();
const sized = READINGS.flatMap(({ people, accuracy }) => (people && accuracy !== undefined ? [[people, accuracy] as const] : []));
export const sizeAndAccuracy = { works: sized.length, correlation: rankCorrelation(sized) };
export const peopleIn = (studies: Study[]) => {
  const values = numbers(studies.map(({ people }) => people));
  return { works: values.length, median: median(values) };
};
export const latinIn = (studies: Study[]) => studies.filter(({ latin }) => latin?.length).length;
export const elsewhere = (() => {
  const readings = MAP.elsewhere.sample.filter(({ about, kind }) => about === 'vista' && kind === 'modelo');
  return {
    readings: readings.length,
    clinical: readings.filter(({ truth }) => truth === 'clinica').length,
    tested: readings.filter(({ validation }) => validation === 'externa' || validation === 'prospectiva').length,
    unsaid: readings.filter(({ validation }) => !validation).length,
  };
})();
/** The years with the whole count; the one that has just begun is left out. */
export const LAST_YEAR = Number(MAP.checkedOn.slice(0, 4)) - 1;
export const byYear = (studies: Study[], from: number): [number, number][] =>
  Array.from({ length: LAST_YEAR - from + 1 }, (_, index) => [from + index, studies.filter(({ year }) => year === from + index).length]);

/* The list */

export const STUDIES_PATH = '/investigacion/ia/estudios';
export const sourceOf = ({ id }: Pick<Study, 'id'>) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
/** What was not said is an answer too: it is the most frequent one. */
export const UNSAID = 'no-dice';
export const TESTED = { ...VALIDATIONS, [UNSAID]: 'El resumen no lo dice' } as const;
export const MARKS = {
  azar: 'Con grupos sorteados',
  equidad: 'Mira diferencias entre grupos de personas',
  ia: 'Realidad aumentada con IA',
  'america-latina': 'Firmado desde América Latina',
  retirado: 'Retirado por la revista',
} as const;
export const marksOf = (study: Study): (keyof typeof MARKS)[] => [
  ...(study.random ? (['azar'] as const) : []),
  ...(study.fairness ? (['equidad'] as const) : []),
  ...(study.ai ? (['ia'] as const) : []),
  ...(study.latin ? (['america-latina'] as const) : []),
  ...(study.retracted ? (['retirado'] as const) : []),
];

export interface StudyFilters {
  que?: Several<About>;
  mira?: Several<keyof typeof LOOKS>;
  condicion?: Several<keyof typeof CONDITIONS>;
  tipo?: Several<keyof typeof KINDS>;
  prueba?: Several<keyof typeof TESTED>;
  marca?: Several<keyof typeof MARKS>;
  q?: string;
}
const OPTIONS = { que: ABOUT, mira: LOOKS, condicion: CONDITIONS, tipo: KINDS, prueba: TESTED, marca: MARKS } as const;
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const studyFilters = (search: Record<string, Word>): StudyFilters =>
  given({
    ...(Object.fromEntries(
      Object.entries(OPTIONS).map(([key, options]) => [key, chosenFrom(search[key], Object.keys(options))]),
    ) as StudyFilters),
    q: wordsFrom(search.q),
  });
export const studiesAddress = (filters: StudyFilters, page = 1) => withFilters(STUDIES_PATH, filters, page);
export const findStudies = ({ que, mira, condicion, tipo, prueba, marca, q = '' }: StudyFilters) => {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return STUDIES.filter((study) => {
    const text = words.length ? plain(`${study.title} ${study.first} ${study.journal} ${study.year}`) : '';
    return (
      fits(que, [study.about]) &&
      fits(mira, study.looks ?? []) &&
      fits(condicion, study.condition) &&
      fits(tipo, [study.kind]) &&
      // Only a program that reads people is tested this way.
      fits(prueba, study.about === 'vista' && study.kind === 'modelo' ? [study.validation ?? UNSAID] : []) &&
      fits(marca, marksOf(study)) &&
      words.every((word) => text.includes(word))
    );
  });
};
export const latinNames = ({ latin = [] }: { latin?: Latin[] }) => latin.map((code) => COUNTRIES[code]);

/** Wilson: between which percentages the real share may be, 95 times of 100, when only some were counted. */
export function rangeOf(part: number, whole: number): [number, number] {
  const z = 1.96;
  const share = part / whole;
  const middle = share + z ** 2 / (2 * whole);
  const side = z * Math.sqrt((share * (1 - share)) / whole + z ** 2 / (4 * whole ** 2));
  return [middle - side, middle + side].map((value) => (value / (1 + z ** 2 / whole)) * 100) as [number, number];
}
