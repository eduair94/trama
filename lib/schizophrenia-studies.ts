import data from '@/content/schizophrenia-studies.json';
import { signalKeys, SIGNALS, type Signal } from '@/content/schizophrenia';
import type { Cited } from './ai-references';
import { latinNames, sourceOf, UNSAID, VALIDATIONS, type Latin, type Validation } from './ai-studies';
import { chosenFrom, fits, given, withFilters, wordsFrom, type Several, type Word } from './filters';
import { plain } from './text';

/*
 * What PubMed had on `checkedOn` about programs that read a person with psychosis, or at risk of it, from an image, the
 * sound of the voice or the words. A model read the abstracts, and a program dropped each figure and each sentence whose
 * words were not there. The sums of the pages come from here; none of them is typed by hand.
 */
export const WORK_KINDS = {
  modelo: 'Prueba un programa que clasifica o calcula',
  medida: 'Compara medidas',
  dataset: 'Arma un banco de datos',
  revision: 'Revisa otros trabajos',
  protocolo: 'Plan de un estudio',
  otro: 'Otro',
} as const;
export const GOALS = {
  distinguir: 'Distinguir quién tiene el trastorno',
  anticipar: 'Anticipar una psicosis o una recaída',
  medir: 'Medir los síntomas',
  entender: 'Entender el trastorno',
} as const;
export const STAGES = {
  riesgo: 'Riesgo de psicosis',
  'primer-episodio': 'Primer episodio',
  cronica: 'Muchos años de trastorno',
} as const;
export const DEVICES = {
  camara: 'cámara',
  telefono: 'teléfono',
  'equipo-de-mirada': 'equipo que sigue la mirada',
  microfono: 'micrófono',
  sensores: 'sensores',
} as const;

type Key<Words> = keyof Words & string;
export interface PatternStudy {
  /** Its number in PubMed. */
  id: string;
  title: string;
  /** "Apellido, Nombre", or the name of a group. */
  authors: string[];
  year: number;
  journal: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  /** Its number in PubMed Central, where anybody can read it whole. */
  pmc?: string;
  signal: Signal[];
  kind: Key<typeof WORK_KINDS>;
  goal: Key<typeof GOALS>;
  stage?: Key<typeof STAGES>[];
  patients?: number;
  controls?: number;
  people?: number;
  /** In percent, as the abstract calls it. */
  accuracy?: number;
  sens?: number;
  spec?: number;
  /** From 0 to 1. */
  auc?: number;
  /** Only of a program. Without one, the abstract does not say it. */
  validation?: Validation;
  /** What was spoken in the recordings, when the abstract says it. */
  language?: string[];
  device?: Key<typeof DEVICES>;
  /** Its abstract speaks of the medicines that people took. */
  medication?: true;
  /** What it found, in one sentence of ours. */
  found?: string;
  latin?: Latin[];
  /** We opened its whole text to check a figure or how it was tested. */
  opened?: true;
  retracted?: true;
}
interface Agreement {
  read: number;
  /** Percent of the same answers. */
  same: number;
  /** 1 is the same in all of them, 0 is by chance. */
  kappa: number;
}
interface Catalogue {
  checkedOn: string;
  queries: { illness: string; program: string; signals: Record<Signal, string> };
  found: number;
  read: number;
  /** A second model answered the same about a sample, without seeing the first answers. */
  agreed: Record<'in' | 'signal' | 'kind' | 'goal' | 'validation', Agreement>;
  studies: PatternStudy[];
}
export const CATALOGUE = data as unknown as Catalogue;
export const PATTERN_STUDIES = CATALOGUE.studies;

/* Sums */

const IMAGE: readonly Signal[] = ['cara', 'mirada', 'cuerpo'];
const isSeen = ({ signal }: PatternStudy) => signal.some((key) => IMAGE.includes(key));
const isHeard = ({ signal }: PatternStudy) => signal.some((key) => !IMAGE.includes(key));
export const isOfProgram = ({ kind }: PatternStudy) => kind === 'modelo';
const sumsOf = (studies: PatternStudy[]) => {
  const programs = studies.filter(isOfProgram);
  const tested = (way: Validation) => programs.filter(({ validation }) => validation === way).length;
  return { works: studies.length, programs: programs.length, elsewhere: tested('externa'), atWork: tested('prospectiva') };
};
export const ALL = sumsOf(PATTERN_STUDIES);
export const WITH_IMAGE = sumsOf(PATTERN_STUDIES.filter(isSeen));
export const BY_SIGNAL = signalKeys.map((signal) => ({
  signal,
  ...sumsOf(PATTERN_STUDIES.filter((study) => study.signal.includes(signal))),
}));
/** Image together with voice or words. */
export const TOGETHER_COUNT = PATTERN_STUDIES.filter((study) => isSeen(study) && isHeard(study)).length;
export const LATIN_COUNT = PATTERN_STUDIES.filter(({ latin }) => latin?.length).length;

/* The list */

export const GUIDE_PATH = '/investigacion/ia/esquizofrenia';
export const PATTERNS_PATH = `${GUIDE_PATH}/estudios` as const;
export const PATTERN_FILES = {
  csv: `${GUIDE_PATH}/estudios.csv`,
  bib: `${GUIDE_PATH}/estudios.bib`,
  ris: `${GUIDE_PATH}/estudios.ris`,
} as const;
export const TRIALS = { ...VALIDATIONS, [UNSAID]: 'El resumen no lo dice' } as const;
export const PATTERN_MARKS = {
  juntas: 'Junta imagen con voz o palabras',
  telefono: 'Usa un teléfono',
  medicacion: 'Habla de los remedios',
  espanol: 'Con habla en español',
  'america-latina': 'Firmado desde América Latina',
  abierto: 'Se puede leer entero sin pagar',
} as const;
export const patternMarksOf = (study: PatternStudy): Key<typeof PATTERN_MARKS>[] => [
  ...(isSeen(study) && isHeard(study) ? (['juntas'] as const) : []),
  ...(study.device === 'telefono' ? (['telefono'] as const) : []),
  ...(study.medication ? (['medicacion'] as const) : []),
  ...(study.language?.includes('es') ? (['espanol'] as const) : []),
  ...(study.latin ? (['america-latina'] as const) : []),
  ...(study.pmc ? (['abierto'] as const) : []),
];

const OPTIONS = { senal: SIGNALS, objetivo: GOALS, tipo: WORK_KINDS, etapa: STAGES, prueba: TRIALS, marca: PATTERN_MARKS } as const;
export type PatternFilters = { [Name in keyof typeof OPTIONS]?: Several<Key<(typeof OPTIONS)[Name]>> } & { q?: string };
/** Reads the address of the page; a value that does not exist counts as no filter. */
export const patternFilters = (search: Record<string, Word>): PatternFilters =>
  given({
    ...(Object.fromEntries(
      Object.entries(OPTIONS).map(([key, options]) => [key, chosenFrom(search[key], Object.keys(options))]),
    ) as PatternFilters),
    q: wordsFrom(search.q),
  });
export const patternsAddress = (filters: PatternFilters, page = 1) => withFilters(PATTERNS_PATH, filters, page);
const textOf = ({ title, authors, journal, year, found = '' }: PatternStudy) =>
  plain(`${title} ${authors.join(' ')} ${journal} ${year} ${found}`);
export const findPatterns = ({ senal, objetivo, tipo, etapa, prueba, marca, q = '' }: PatternFilters) => {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return PATTERN_STUDIES.filter((study) => {
    const text = words.length ? textOf(study) : '';
    return (
      fits(senal, study.signal) &&
      fits(objetivo, [study.goal]) &&
      fits(tipo, [study.kind]) &&
      fits(etapa, study.stage ?? []) &&
      // Only a program is tested this way.
      fits(prueba, isOfProgram(study) ? [study.validation ?? UNSAID] : []) &&
      fits(marca, patternMarksOf(study)) &&
      words.every((word) => text.includes(word))
    );
  });
};

/** How a program asks for them (`lib/tools.ts`): the page says it too. */
export const PATTERNS_TOOL = {
  name: 'find_schizophrenia_ai_studies',
  path: 'schizophrenia-ai-studies',
  /** A question that has an answer, for the page to show. */
  example: 'signal=gaze&validation=external',
} as const;
const WARNED: Record<keyof typeof TRIALS, string> = {
  externa: 'Se probó con personas de otro lugar. Eso todavía no prueba que ayude en la atención.',
  prospectiva: 'Se probó en la atención o con personas nuevas. Eso todavía no prueba que ayude.',
  interna: 'Se probó sólo con una parte de los mismos datos. Con otras personas puede acertar menos.',
  [UNSAID]: 'El resumen no dice cómo se probó.',
};
/** What its abstract does not prove, by how it was made: for whoever reads the result without the rest. */
export const limitsOfPattern = (study: PatternStudy) => [
  study.opened ? 'Del texto completo revisamos sólo una cifra o la prueba.' : 'Leímos el resumen, no el texto completo.',
  ...(study.retracted ? ['La revista lo retiró. No lo uses como prueba.'] : []),
  ...(isOfProgram(study) ? [WARNED[study.validation ?? UNSAID]] : []),
  ...(study.medication ? [] : ['El resumen no habla de los remedios, que pueden cambiar la mirada y el habla.']),
];
export const wholeText = ({ pmc }: PatternStudy) => pmc && `https://pmc.ncbi.nlm.nih.gov/articles/${pmc}/`;
const SPOKEN = new Intl.DisplayNames('es', { type: 'language' });
export const languagesOf = ({ language = [] }: PatternStudy) => language.map((code) => SPOKEN.of(code) ?? code);
export { latinNames, sourceOf };

/** All of them, ready to be cited. */
export const citedPatterns = (): Cited[] =>
  PATTERN_STUDIES.map((study) => {
    const { id, title, year, journal, volume, issue, pages, doi } = study;
    return [
      `pubmed${id}`,
      {
        title,
        authors: study.authors.map((name) => {
          const [family, given] = name.split(', ');
          return given ? { family, given } : { name };
        }),
        year,
        venue: journal,
        volume,
        issue,
        pages,
        doi,
        url: sourceOf(study),
        kind: 'articulo',
        lang: 'en',
        read: 'resumen',
      },
    ];
  });
