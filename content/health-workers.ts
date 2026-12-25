import type { Source } from '@/lib/processes';

/*
 * What published studies say about the mental health of people who work in health care. Every figure was read in the
 * linked study or its abstract. They are answers to questionnaires, never diagnoses, and no study names anybody.
 */
export const CHECKED_ON = '2026-12-25';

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
export const SURVEY_2026: Source = {
  name: 'Colegio Médico, encuesta nacional 2026',
  url: 'https://www.colegiomedico.org.uy/encuesta-nacional-sobre-bienestar-integral-medico-2026/',
};
const BIENPRO: Source = { name: 'Colegio Médico del Uruguay, BienPro', url: 'https://www.colegiomedico.org.uy/bienpro-blog/' };

/** Shown before any figure: what this page is not, and what nobody can conclude from it. */
export const DISCLAIMERS: { title: string; text: string }[] = [
  {
    title: 'Ningún profesional de la salud la revisó.',
    text: 'Una inteligencia artificial buscó los estudios, leyó las cifras y escribió el texto. Puede haber errores: cada dato lleva a su fuente para que lo compruebes.',
  },
  {
    title: 'No es un estudio propio.',
    text: 'No encuestamos ni evaluamos a nadie. Juntamos estudios ya publicados, sin hacer una revisión sistemática, y puede faltar alguno.',
  },
  {
    title: 'Son cuestionarios, no diagnósticos.',
    text: 'Muestran cómo se sentía quien respondió. En general respondió quien quiso, así que las cifras no representan a todo el personal de salud.',
  },
  {
    title: 'No habla de ninguna persona.',
    text: 'Ningún porcentaje dice cómo está ni cómo trabaja quien te atiende. No sirve para diagnosticar, acusar ni descalificar a alguien.',
  },
  {
    title: 'No reemplaza una consulta.',
    text: 'Es información general. No es un motivo para dejar un tratamiento ni para dejar de atenderte.',
  },
];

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
  {
    group: 'Psiquiatras y posgrados de psiquiatría',
    when: 'encuesta de 2019',
    share: 7.4,
    answers: 121,
    source: {
      name: 'Revista de Psiquiatría del Uruguay (2022)',
      url: 'https://www.spu.org.uy/_files/ugd/6910d8_dc9edb226822409da9acacbf24be36da.pdf',
    },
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

/** Shown next to the table: the study with most answers does not agree with itself. */
export const DOCTORS_CAVEAT: Finding = {
  text: 'La cifra de los médicos colegiados tiene una contradicción que no pudimos resolver. El estudio dice que cuenta un caso cuando hay agotamiento emocional alto, distanciamiento alto y baja realización personal a la vez. Pero informa agotamiento alto en el 13,6% y desgaste en el 32,1%. Tomala con cautela.',
  sources: [DOCTORS_2023],
};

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
    text: 'De los residentes que respondieron, la mitad trabajaba 52 horas semanales o más sólo en ese cargo. Entre residentes y posgrados, el desgaste fue más frecuente en quienes tenían menos de dos días libres por semana.',
    sources: [RESIDENTS_2024],
  },
  {
    text: 'El 58,6% de esos residentes y el 46,8% de los posgrados dijo haber vivido violencia en el trabajo. El desgaste también fue más frecuente entre quienes la vivieron.',
    sources: [RESIDENTS_2024],
  },
];

export const DISTRESS: Finding[] = [
  {
    text: 'En Uruguay, el 71,6% de los residentes y posgrados y el 50,4% de los intensivistas que respondieron llegaron al puntaje que indica malestar en un cuestionario de salud general. Es un filtro que también cuenta síntomas físicos, no un diagnóstico.',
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
    text: 'En el mundo, una revisión que juntó 72 análisis hechos durante la pandemia estimó síntomas de ansiedad en el 31,8% del personal de salud y de depresión en el 29,4%. Es apenas más que lo estimado para la población general en esos años, 26% y 28%, y los resultados variaron mucho entre un análisis y otro.',
    sources: [{ name: 'PLOS ONE (2024)', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0302597' }],
  },
  {
    text: 'Una encuesta de 2022 a 149 profesionales que ya usaban psicofármacos encontró que el 75% tomaba benzodiazepinas, en su mayoría desde hacía más de un año. Como sólo respondió gente que los usaba, no dice cuántos profesionales los toman.',
    sources: [MEDICINES_2022],
  },
];

export const NARCISSISM: Finding[] = [
  {
    text: 'Encontramos dos estudios que comparan. El primero es de un hospital británico: midió con un cuestionario a 248 profesionales de la salud y a 159 personas de la población general. El personal de salud tuvo menos rasgos narcisistas: 12,0 puntos de promedio contra 15,9, en una escala de 0 a 40. Los cirujanos tuvieron 15,0: más que otros médicos, pero no más que la población general.',
    sources: [TRAITS_UK],
  },
  {
    text: 'Ese estudio tiene límites. Cada persona se evaluó a sí misma, y el artículo está escrito en tono de humor. El grupo de comparación se reclutó por redes sociales, no representa a toda la población y era más joven: 26,6 años de promedio contra 40. Otra encuesta, a 1.390 personas que trabajan o se forman en cirugía, encontró menos de estos rasgos en las de más edad, así que la edad puede explicar una parte de la diferencia.',
    sources: [TRAITS_UK, { name: 'Scientific Reports (2024)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11111449/' }],
  },
  {
    text: 'El segundo se hizo en una ciudad de Irán, con 130 trabajadores de la salud y 130 personas de edad parecida. El promedio del personal fue menor, 16,8 contra 18,2, pero otro cálculo del mismo estudio no encontró una diferencia clara. Los cirujanos (19,3), otros especialistas (18,8) y los médicos generales (18,5) tuvieron promedios algo más altos que la población general. Son grupos chicos y el estudio no probó si esa diferencia es real. Tampoco explica bien su escala, y dejó afuera a quienes habían usado psicofármacos.',
    sources: [
      { name: 'Iranian Journal of Psychiatry and Behavioral Sciences', url: 'https://brieflands.com/journals/ijpbs/articles/158654' },
    ],
  },
  {
    text: 'También circula que un tercio de los cirujanos es narcisista. Sale de un estudio en dos hospitales de Londres que los ordenó por puntaje, los partió en tres grupos iguales y tomó el de arriba. Hecho así, el resultado siempre es un tercio.',
    sources: [{ name: "Langenbeck's Archives of Surgery (2023)", url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10477229/' }],
  },
  {
    text: 'En la población general de 21 países, cerca de 8 de cada 100 personas tienen algún trastorno de la personalidad. Es la suma de todos, no sólo el narcisista, y varía mucho entre estudios. Es esperable que también haya quienes lo tengan entre los que trabajan en salud. Eso solo no dice cómo atienden.',
    sources: [
      {
        name: 'The British Journal of Psychiatry (2020)',
        url: 'https://www.cambridge.org/core/journals/the-british-journal-of-psychiatry/article/prevalence-of-personality-disorders-in-the-community-a-global-systematic-review-and-metaanalysis/360C242E0AE8E6010D43AC2941964DE4',
      },
    ],
  },
];

export const SUPPORT: Finding & { mails: { who: string; address: string }[] } = {
  text: 'El Colegio Médico tiene un programa, BienPro, que orienta y acompaña a colegas con problemas psicosociales, como el consumo problemático de sustancias.',
  // The programme's page gives the first; the notice of the 2026 survey, the second, which is the College's own office.
  mails: [
    { who: 'BienPro', address: 'recepcion_bienpro@colegiomedico.org.uy' },
    { who: 'Secretaría general del Colegio', address: 'secretaria@colegiomedico.org.uy' },
  ],
  sources: [BIENPRO, SURVEY_2026],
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
