import type { Source } from '@/lib/processes';

/* The pages that `content/families.ts` and `content/visit.ts` summarise. */

/** The day every page below, and the laws of `content/guide.ts` the two guides quote, was read. */
export const CHECKED_ON = '2026-12-25';
/** The day the pages behind `REPORT` and `ASK_REPORT` of `content/visit.ts` were read. */
export const REPORT_CHECKED_ON = '2026-12-31';

export const ETHICS_LAW: Source = {
  name: 'IMPO, Ley 19.286, Código de Ética Médica',
  url: 'https://www.impo.com.uy/bases/leyes/19286-2014',
};
export const MINORS_DECREE: Source = {
  name: 'IMPO, Decreto 274/010, derechos de pacientes',
  url: 'https://www.impo.com.uy/bases/decretos/274-2010',
};
export const MEDLINE_ANAPHYLAXIS: Source = {
  name: 'MedlinePlus (Estados Unidos), anafilaxia',
  url: 'https://medlineplus.gov/spanish/ency/article/000844.htm',
};
export const NIMH_TALK: Source = {
  name: 'NIMH (Estados Unidos), consejos para hablar con el profesional',
  url: 'https://www.nimh.nih.gov/health/publications/espanol/consejos-para-hablar-con-su-proveedor',
};
export const NIMH_SCHIZOPHRENIA: Source = {
  name: 'NIMH (Estados Unidos), la esquizofrenia',
  url: 'https://www.nimh.nih.gov/health/publications/espanol/la-esquizofrenia',
};
export const NIMH_BIPOLAR: Source = {
  name: 'NIMH (Estados Unidos), trastorno bipolar',
  url: 'https://www.nimh.nih.gov/health/publications/espanol/trastorno-bipolar',
};
export const NIMH_MEDICATION: Source = {
  name: 'NIMH (Estados Unidos), medicación en salud mental (en inglés)',
  url: 'https://www.nimh.nih.gov/health/topics/mental-health-medications',
};
export const MEDLINE_TALK: Source = {
  name: 'MedlinePlus (Estados Unidos), hablar con el médico',
  url: 'https://medlineplus.gov/spanish/talkingwithyourdoctor.html',
};
export const MEDLINE_VISIT: Source = {
  name: 'MedlinePlus (Estados Unidos), aprovechar la visita al médico',
  url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000860.htm',
};
export const MEDLINE_EVALUATION: Source = {
  name: 'MedlinePlus (Estados Unidos), evaluación de salud mental',
  url: 'https://medlineplus.gov/spanish/pruebas-de-laboratorio/evaluacion-de-salud-mental/',
};
export const MEDLINE_COGNITIVE: Source = {
  name: 'MedlinePlus (Estados Unidos), pruebas cognitivas',
  url: 'https://medlineplus.gov/spanish/pruebas-de-laboratorio/pruebas-cognitivas/',
};
export const MEDLINE_MEMORY: Source = {
  name: 'MedlinePlus (Estados Unidos), pérdida de memoria',
  url: 'https://medlineplus.gov/spanish/ency/article/003257.htm',
};
export const MEDLINE_CONFUSION: Source = {
  name: 'MedlinePlus (Estados Unidos), confusión',
  url: 'https://medlineplus.gov/spanish/ency/article/003205.htm',
};
export const CLEVELAND_NEUROPSYCHOLOGY: Source = {
  name: 'Cleveland Clinic (Estados Unidos), evaluación neuropsicológica (en inglés)',
  url: 'https://my.clevelandclinic.org/health/diagnostics/4893-neuropsychological-testing-and-assessment',
};
export const NAVARRA_ANAMNESIS: Source = {
  name: 'Clínica Universidad de Navarra (España), anamnesis',
  url: 'https://www.cun.es/diccionario-medico/terminos/anamnesis',
};
export const MEDLINE_ANTIDEPRESSANTS: Source = {
  name: 'MedlinePlus (Estados Unidos), antidepresivos',
  url: 'https://medlineplus.gov/spanish/antidepressants.html',
};
export const MEDLINE_CARERS: Source = {
  name: 'MedlinePlus (Estados Unidos), salud de quien cuida',
  url: 'https://medlineplus.gov/spanish/caregiverhealth.html',
};
export const RCPSYCH_CARERS: Source = {
  name: 'Colegio de Psiquiatras del Reino Unido, para quienes cuidan (en inglés)',
  url: 'https://www.rcpsych.ac.uk/patients-and-carers/treatments-and-wellbeing/caring-for-someone-with-a-mental-illness',
};
export const RCPSYCH_STOPPING: Source = {
  name: 'Colegio de Psiquiatras del Reino Unido, dejar un antidepresivo (en inglés)',
  url: 'https://www.rcpsych.ac.uk/mental-health/treatments-and-wellbeing/stopping-antidepressants',
};
export const CARERS_MENU: Source = {
  name: 'Carers Trust Scotland, menú de preguntas para quienes cuidan (PDF, en inglés)',
  url: 'https://carers.quarriers.org.uk/wp-content/uploads/sites/2/2021/06/menu-of-questions-for-carers-supporting-people-with-mental-health-problems.pdf',
};

/** Things to say or to ask about one subject, as the person would say them. */
export interface TalkList {
  title: string;
  items: string[];
  sources: Source[];
}
