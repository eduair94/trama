import type { Source } from '@/lib/processes';

/*
 * What published studies say about the mental health of people who work in health care. Every figure was read in the
 * linked study or its abstract. They are answers to questionnaires, never diagnoses, and no study names anybody.
 */
export const CHECKED_ON = '2026-12-24';

export interface Finding {
  text: string;
  sources: Source[];
}

const DOCTORS_2023: Source = {
  name: 'Anales de la Facultad de Medicina, médicos del Uruguay (2025)',
  url: 'https://www.scielo.edu.uy/scielo.php?pid=S2301-12542025000101202&script=sci_arttext',
};
const RESIDENTS_2024: Source = {
  name: 'Anales de la Facultad de Medicina, residentes y posgrados (2025)',
  url: 'https://www.scielo.edu.uy/scielo.php?pid=S2301-12542025000201206&script=sci_arttext',
};
const INTENSIVE_2023: Source = {
  name: 'Revista Médica del Uruguay, médicos intensivistas (2025)',
  url: 'https://revistamedicadeluruguay.com/article/condiciones-de-trabajo-y-burnout-en-medicos-intensivistas-uruguay-2023',
};
const MEDICINES_2022: Source = {
  name: 'Anales de la Facultad de Medicina, uso de psicofármacos (2026)',
  url: 'https://revistas.udelar.edu.uy/OJS/index.php/anfamed/article/view/2699',
};
const TRAITS_UK: Source = {
  name: 'Canadian Medical Association Journal (2015)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4674404/',
};
const BIENPRO: Source = { name: 'Colegio Médico del Uruguay, BienPro', url: 'https://www.colegiomedico.org.uy/bienpro-blog/' };

/** Burnout in Uruguay, from the study with most answers to the one with fewest. `share` is a percentage. */
export const BURNOUT: { group: string; when: string; share: number; answers: number; source: Source }[] = [
  { group: 'Médicos colegiados', when: 'encuesta de 2023', share: 32.1, answers: 1083, source: DOCTORS_2023 },
  { group: 'Residentes y posgrados de medicina', when: 'encuesta de 2024', share: 20.7, answers: 454, source: RESIDENTS_2024 },
  {
    group: 'Trabajadores del primer nivel de Sanidad Militar',
    when: 'publicado en 2023',
    share: 6,
    answers: 213,
    source: { name: 'Salud Militar (2023)', url: 'https://revistasaludmilitar.uy/ojs/index.php/Rsm/article/view/386' },
  },
  { group: 'Médicos intensivistas', when: 'encuesta de 2023', share: 14.2, answers: 113, source: INTENSIVE_2023 },
  {
    group: 'Enfermería de un CTI público de Montevideo',
    when: 'publicado en 2014',
    share: 24,
    answers: 69,
    source: { name: 'Enfermería: Cuidados Humanizados (2014)', url: 'https://dialnet.unirioja.es/servlet/articulo?codigo=9046650' },
  },
];

export const BURNOUT_IS: Finding = {
  text: 'El desgaste laboral, o burnout, es la respuesta a un estrés crónico en el trabajo que no se pudo manejar. La Organización Mundial de la Salud lo clasifica como un fenómeno del trabajo, no como una enfermedad.',
  sources: [
    {
      name: 'Organización Mundial de la Salud',
      url: 'https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases',
    },
  ],
};

export const LINKED_TO: Finding[] = [
  {
    text: 'Entre los médicos colegiados, el desgaste fue más frecuente en los más jóvenes, en quienes cursaban la residencia y en quienes trabajaban más horas por semana.',
    sources: [DOCTORS_2023],
  },
  {
    text: 'La mitad de los residentes trabajaba 52 horas semanales o más sólo en ese cargo. Uno de cada cinco no tenía ningún día libre en la semana.',
    sources: [RESIDENTS_2024],
  },
  {
    text: 'El 58,6% de los residentes y el 46,8% de los posgrados dijo haber vivido violencia en el trabajo.',
    sources: [RESIDENTS_2024],
  },
];

export const DISTRESS: Finding[] = [
  {
    text: 'En Uruguay, el 71,6% de los residentes y posgrados y el 50,4% de los intensivistas que respondieron llegaron al puntaje que indica malestar en un cuestionario de salud general. Ese puntaje avisa que conviene consultar. No es un diagnóstico.',
    sources: [RESIDENTS_2024, INTENSIVE_2023],
  },
  {
    text: 'En 2020, en plena pandemia, entre el 14,7% y el 22% del personal de salud entrevistado en 11 países de la región, Uruguay incluido, tuvo síntomas que hacían sospechar una depresión. El resumen oficial no da la cifra de Uruguay.',
    sources: [
      {
        name: 'OPS/OMS, estudio HEROES',
        url: 'https://www.paho.org/es/noticias/13-1-2022-estudio-advierte-sobre-elevados-niveles-depresion-pensamientos-suicidas-personal',
      },
    ],
  },
  {
    text: 'En el mundo, una revisión que juntó 72 análisis hechos durante la pandemia estimó síntomas de ansiedad en el 31,8% del personal de salud y de depresión en el 29,4%.',
    sources: [{ name: 'PLOS ONE (2024)', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0302597' }],
  },
  {
    text: 'Una encuesta de 2022 a 149 profesionales que ya usaban psicofármacos encontró que el 75% tomaba benzodiazepinas, en su mayoría desde hacía más de un año. Como sólo respondió gente que los usaba, no dice cuántos profesionales los toman.',
    sources: [MEDICINES_2022],
  },
];

export const NARCISSISM: Finding[] = [
  {
    text: 'Lo más cercano que encontramos es un estudio de un hospital británico. Comparó con un cuestionario a 248 profesionales de la salud y a 159 personas de la población general. El personal de salud tuvo menos rasgos narcisistas: 12,0 puntos de promedio contra 15,9, en una escala de 0 a 40. Los cirujanos tuvieron 15,0: más que otros médicos, pero no más que la población general.',
    sources: [TRAITS_UK],
  },
  {
    text: 'Ese estudio tiene límites. Cada persona se evaluó a sí misma, fue un solo hospital y el grupo de comparación era más joven: 26,6 años de promedio contra 40. Otra encuesta, a 1.390 participantes de la cirugía, encontró que estos rasgos bajan con la edad, así que la edad puede explicar una parte de la diferencia.',
    sources: [TRAITS_UK, { name: 'Scientific Reports (2024)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11111449/' }],
  },
  {
    text: 'También circula que un tercio de los cirujanos es narcisista. Sale de un estudio en dos hospitales de Londres que los ordenó por puntaje, los partió en tres grupos iguales y tomó el de arriba. Hecho así, el resultado siempre es un tercio.',
    sources: [{ name: "Langenbeck's Archives of Surgery (2023)", url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10477229/' }],
  },
  {
    text: 'En la población general de 21 países, cerca de 8 de cada 100 personas tienen algún trastorno de la personalidad. Es esperable que también haya quienes lo tengan entre los que trabajan en salud. Eso solo no dice cómo atienden.',
    sources: [
      {
        name: 'The British Journal of Psychiatry (2020)',
        url: 'https://www.cambridge.org/core/journals/the-british-journal-of-psychiatry/article/prevalence-of-personality-disorders-in-the-community-a-global-systematic-review-and-metaanalysis/360C242E0AE8E6010D43AC2941964DE4',
      },
    ],
  },
];

export const SUPPORT: Finding & { mail: string } = {
  text: 'El Colegio Médico tiene un programa, BienPro, que orienta y acompaña a colegas con problemas psicosociales, como el consumo problemático de sustancias.',
  mail: 'recepcion_bienpro@colegiomedico.org.uy',
  sources: [BIENPRO],
};

/** Too few people for a percentage to mean much: they are named, not listed with the rest. */
export const SMALL_STUDIES: Source[] = [
  {
    name: 'Neonatología, 22 personas (Revista Médica del Uruguay, 2023)',
    url: 'https://www.scielo.edu.uy/scielo.php?script=sci_arttext&pid=S1688-03902023000301206',
  },
  {
    name: 'Enfermería del Instituto Nacional del Cáncer, 18 personas (Revista Uruguaya de Enfermería)',
    url: 'https://rue.fenf.edu.uy/index.php/rue/article/view/167',
  },
];

export const SURVEY_2026: Source = {
  name: 'Colegio Médico, encuesta nacional 2026',
  url: 'https://www.colegiomedico.org.uy/encuesta-nacional-sobre-bienestar-integral-medico-2026/',
};
export const PSYCHIATRISTS_2019: Source = {
  name: 'estudio de 2019 sobre psiquiatras',
  url: 'https://www.spu.org.uy/revista-2022-vol-2',
};
