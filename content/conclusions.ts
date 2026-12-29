import type { Source } from '@/lib/processes';
import { attemptsPerDeath, departmentsNoise, drop, repeats, rise, schoolAndRegister, unclear } from '@/lib/conclusions';
import { decimal, thousands } from '@/lib/text';
import {
  ATTEMPT_RATES_2024,
  ATTEMPTS,
  ATTEMPTS_AND_PEOPLE,
  DEATHS_WITHOUT_AGE_1997_2001,
  POPULATION,
  SCHOOL_SURVEY,
  SUICIDE_BY_DEPARTMENT,
  UNCLEAR_DEATHS,
  VITAL_STATISTICS,
} from './series';

/*
 * What shows up when sources that nobody had put side by side are read together. The figures are worked out in
 * `lib/conclusions.ts`; the texts are ours, written by an AI, and no specialist has reviewed them. `known` says what was already
 * published, after reading it: when somebody publishes one of these, it goes there and the entry stops being ours.
 * Never a cause, and never "nobody has studied it": "we did not find it".
 */
export const CONCLUSIONS_CHECKED_ON = '2026-12-25';

export const ACCESS = {
  abiertos: 'Con datos que ya son públicos',
  permiso: 'Con un pedido de datos al MSP',
  pacientes: 'Con pacientes y un comité de ética',
} as const;
export type Access = keyof typeof ACCESS;

export interface Conclusion {
  id: string;
  title: string;
  /** What the crossing shows. */
  finding: string[];
  sources: Source[];
  known: { text: string; sources: Source[] };
  limits: string[];
  study: {
    /** Name for a list of topics. */
    topic: string;
    question: string;
    design: string;
    data: string;
    access: Access;
    /** Our guess of the size of the work. */
    size: string;
  };
  /** An entry of `research-gaps.ts` about the same problem. */
  gap?: string;
}

const percent = (value: number) => String(Math.abs(Math.round(value * 100)));
const whole = (value: number) => thousands(Math.round(value));
const one = (value: number) => value.toFixed(1).replace('.', ',');
const [, young] = rise.bands;
const older = rise.bands.at(-1)!;
const ratioOf = (sex: 'men' | 'women', age: string) => attemptsPerDeath.find((row) => row.sex === sex && row.age === age)!;
const olderMen = ratioOf('men', '65 o más');
const girls = ratioOf('women', '10 a 19');
const allRecords = attemptsPerDeath.reduce((total, row) => total + row.records, 0);
const [firstYear, lastYear] = [repeats[0]!, repeats.at(-1)!];
const [rocha, montevideo] = [departmentsNoise.rows[0]!, departmentsNoise.rows.at(-1)!];
const intentIn = (year: number) => UNCLEAR_DEATHS.find((row) => row.year === year)!.intent;

const REGISTER_ARTICLE = ATTEMPTS_AND_PEOPLE[0]!.source;
const MSP_2025: Source = { ...ATTEMPTS[1]!.source };
const YOUTH_ARTICLE: Source = {
  name: 'Leveau, Hein y Santurtún, 2026',
  url: 'https://www.cambridge.org/core/journals/epidemiology-and-psychiatric-sciences/article/comparative-geographies-of-suicide-among-youth-between-argentina-chile-spain-and-uruguay/B08EF066E562B5232AA0B7AD763B37F4',
};

/** Studies made here that measured depression in one group. `any`: from the lowest cut-off; `strict`: from a higher one. */
export const DEPRESSION_STUDIES: {
  who: string;
  year: number;
  people: number;
  scale: string;
  any: number | null;
  strict: number | null;
  source: Source;
}[] = [
  {
    who: 'Estudiantes de medicina, por formulario web',
    year: 2022,
    people: 2147,
    scale: 'Beck II',
    any: 64.2,
    strict: 43.9,
    source: {
      name: 'Moreira y otros, 2024',
      url: 'https://www.spu.org.uy/_files/ugd/e4175e_e8bbeb8291a3484ab5476c67e65b96ce.pdf',
    },
  },
  {
    who: 'Policlínicas de medicina, Hospital de Clínicas',
    year: 2014,
    people: 99,
    scale: 'Beck I',
    any: 48.5,
    strict: 22.2,
    source: {
      name: 'Almada y otros, 2014',
      url: 'https://www.spu.org.uy/_files/ugd/6910d8_d676e60de8004683becdea16417f3a64.pdf',
    },
  },
  {
    who: 'Policlínica de diabetes, Hospital Pasteur',
    year: 2020,
    people: 142,
    scale: 'Beck II',
    any: 36.7,
    strict: 23.9,
    source: { name: 'Di Lorenzi, 2023', url: 'https://doi.org/10.26445/08.01.2' },
  },
  {
    who: 'Policlínica de insuficiencia cardíaca',
    year: 2013,
    people: 151,
    scale: 'PHQ-9',
    any: null,
    strict: 29.8,
    source: {
      name: 'Muñiz y otros, 2013',
      url: 'https://www.scielo.edu.uy/scielo.php?script=sci_arttext&pid=S1688-03902013000300006',
    },
  },
  {
    who: 'Personas internadas, Hospital de Clínicas',
    year: 2024,
    people: 143,
    scale: 'HADS',
    any: 23.8,
    strict: null,
    source: { name: 'Zurbruck y otros, 2026', url: 'https://doi.org/10.29193/rmu.42.2.7' },
  },
];
const INPATIENTS_2015: Source = { name: 'Moreira y otros, 2018', url: 'https://doi.org/10.4067/s0717-92272018000400219' };

export const CONCLUSIONS: Conclusion[] = [
  {
    id: 'encuesta-y-registro',
    title: 'En la adolescencia, el registro ve una parte chica de los intentos',
    finding: [
      `En la encuesta escolar de ${SCHOOL_SURVEY.year}, ${one(SCHOOL_SURVEY.women.share)} de cada 100 alumnas de 13 a 17 años dijeron que habían intentado suicidarse en el último año. El registro oficial anotó en 2024 menos de 1 intento cada 100 mujeres de 15 a 19, y todavía menos en varones.`,
      `Comparada con esa tasa de 15 a 19 años, la encuesta da unas ${whole(schoolAndRegister.women.times)} veces más en mujeres y unas ${whole(schoolAndRegister.men.times)} en varones. Con el extremo más bajo de su margen de error, la diferencia sigue siendo de ${whole(schoolAndRegister.women.atLeast)} y ${whole(schoolAndRegister.men.atLeast)} veces. La distancia es mayor en los varones.`,
    ],
    sources: [SCHOOL_SURVEY.source, ATTEMPT_RATES_2024.source],
    known: {
      text: 'El MSP ya avisa que el registro cuenta sólo lo que llega a una emergencia. Quienes lo crearon suponen además que faltan casos, porque algunos hospitales todavía no anotan todos los que atienden. Otro trabajo analizó la misma encuesta para ver qué se asocia con los intentos, sin compararla con el registro. No encontramos que alguien lo haya comparado con la encuesta escolar para saber cuánto falta.',
      sources: [
        MSP_2025,
        REGISTER_ARTICLE,
        { name: 'Rando y otros, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40238570/' },
        { name: 'Santillán y otros, 2025', url: 'https://doi.org/10.18004/rspp.2025.abr.03' },
      ],
    },
    limits: [
      'Son años distintos: 2019 y 2024.',
      'En la encuesta, cada persona decide qué llama intento. Puede incluir situaciones que no necesitaron atención médica.',
      'La encuesta sólo alcanza a quienes van al liceo o a la UTU, y respondió el 64 % de lo previsto. El registro cuenta a toda la población.',
    ],
    study: {
      topic: 'Cuántos adolescentes que intentan suicidarse reciben atención',
      question: '¿Qué parte de quienes dicen haberlo intentado contó con ayuda de un adulto o de un servicio de salud, y qué los frenó?',
      design:
        'Sumar dos preguntas a la próxima encuesta escolar: si alguien se enteró y si hubo atención. Con eso se estima qué parte ve el registro por edad y sexo.',
      data: 'El MSP, que hace la encuesta y lleva el registro. La base de 2019 se puede pedir en el catálogo de microdatos de la OMS.',
      access: 'permiso',
      size: 'Maestría',
    },
    gap: 'despues-del-intento',
  },
  {
    id: 'varones-mayores',
    title: 'En los varones mayores hay menos intentos registrados que muertes',
    finding: [
      `En varones de 65 años o más hay ${decimal(olderMen.ratio)} intentos registrados por cada muerte. En mujeres de 10 a 19 hay unos ${whole(girls.ratio)}.`,
      `Una prevención que empieza cuando alguien llega a la emergencia por un intento casi no los alcanza: son ${percent(olderMen.records / allRecords)} de cada 100 registros. Para ellos tendría que empezar antes, en otra consulta.`,
    ],
    sources: [ATTEMPT_RATES_2024.source, VITAL_STATISTICS, POPULATION],
    known: {
      text: 'Está publicada la relación para todo el país (unos 6 intentos registrados por muerte en 2023) y que los intentos son más en mujeres y las muertes más en varones. No encontramos la relación por edad y sexo a la vez.',
      sources: [REGISTER_ARTICLE],
    },
    limits: [
      'Los intentos son una estimación: la tasa oficial de 2024 por la población del INE. Las muertes son el promedio anual de 2021 a 2025.',
      'No dice por qué. Puede que haya menos intentos, que muchos no lleguen a una emergencia o que nadie los anote.',
    ],
    study: {
      topic: 'Última consulta de los varones mayores que murieron por suicidio',
      question: '¿Dónde consultaron en el último año, por qué motivo, y había algo en la historia clínica que permitiera actuar?',
      design:
        'Revisar historias clínicas de un prestador grande y comparar con varones de la misma edad que consultaron en esas fechas, sin datos que identifiquen.',
      data: 'Los prestadores, por las historias clínicas, y el MSP, por las defunciones.',
      access: 'pacientes',
      size: 'Maestría o doctorado',
    },
    gap: 'suicidio-varones-y-mayores',
  },
  {
    id: 'quien-explica-la-suba',
    title: 'La suba desde fines de los 90 no es de todas las edades',
    finding: [
      `Entre 1997-2001 y 2021-2025, la tasa de 20 a 34 años se duplicó: de ${one(young!.before)} a ${one(young!.now)} cada 100.000. La de 65 o más no subió: pasó de ${one(older.before)} a ${one(older.now)}.`,
      `Si cada edad hubiera mantenido la tasa de antes, en los últimos cinco años habrían muerto unas ${whole(rise.extra)} personas menos. La suba está en las personas menores de 65. De las muertes que agregó, ${percent(young!.share)} de cada 100 fueron de personas de 20 a 34. Que la población envejeciera explica poco: sola, habría llevado la tasa de ${one(rise.before)} a ${one(rise.byAgeing)}, y es de ${one(rise.now)}.`,
      `Los varones mayores siguen teniendo la tasa más alta: ${one(rise.olderMen.now)}.`,
    ],
    sources: [VITAL_STATISTICS, POPULATION],
    known: {
      text: 'La suba entre los 10 y los 29 años está publicada hasta 2021. También, que entre 2005 y 2015 la tasa de los varones mayores de Uruguay estaba entre las más altas de ocho países, y que entre 2002 y 2019 la tasa de 65 o más no bajó. Un estudio de 1887 a 2010 encontró subas tanto de 15 a 34 años como en mayores de 65, sobre todo en 2002 y 2010. Otro, que mira las últimas cuatro décadas, dice que subieron todas las edades, los adultos jóvenes más que nadie y los mayores apenas en los últimos años. En los mayores no coincide con lo nuestro. Puede deberse a los años que toma cada cuenta, porque ese trabajo llega a 2018, pero no lo pudimos comprobar. No encontramos la comparación de todas las edades hasta 2025 ni cuánto aporta cada una a la diferencia.',
      sources: [
        YOUTH_ARTICLE,
        { name: 'Cárdenas, 2021', url: 'https://doi.org/10.31406/relap2021.v15.i2.n29.1' },
        { name: 'Rojas Cabrera y otros, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40239422/' },
        { name: 'Vignolo y otros, 2013', url: 'https://doaj.org/article/0023c957c92d4acda8a12938a8d3734d' },
        { name: 'González y Hein, 2021', url: 'https://doi.org/10.18764/2236-9473.v18n3p511-540' },
      ],
    },
    limits: [
      'Compara dos períodos y no lo que pasó en el medio. Dejamos afuera 2002, que tuvo una tasa mucho más alta que los años de al lado.',
      'Muestra quiénes, y no por qué. El suicidio no tiene una sola causa.',
      `Quedaron afuera ${DEATHS_WITHOUT_AGE_1997_2001.men + DEATHS_WITHOUT_AGE_1997_2001.women} muertes de 1997 a 2001 sin edad registrada. Si se repartieran como las demás, las ${whole(rise.extra)} serían unas ${whole(rise.withoutAge)} menos.`,
      'Las tasas son sobre la población de 10 años o más, por eso no coinciden con las que publica el MSP.',
    ],
    study: {
      topic: 'Si el riesgo cambió con la edad o con la generación',
      question:
        '¿Las personas nacidas desde fines de los 80 llevan un riesgo más alto a medida que cumplen años, o cada edad subió por su cuenta?',
      design:
        'Análisis de edad, período y cohorte con las muertes de 1997 a 2025 por sexo. Importa para prever: si es la generación, el grupo de más riesgo va a tener 40 y 50 años en la próxima década.',
      data: 'Las estadísticas vitales y la población del INE. Las dos se bajan sin pedir permiso.',
      access: 'abiertos',
      size: 'Monografía de posgrado o maestría',
    },
  },
  {
    id: 'baja-2025',
    title: 'La tasa de 2025 bajó más en las personas mayores',
    finding: [
      `En las personas de 65 años o más, la tasa de 2025 fue ${percent(drop.over65.change)} % más baja que la de 2021 a 2024. En las menores de 65, ${percent(drop.under65.change)} %. En cantidad de muertes la baja se reparte: unas ${whole(drop.over65.fewer)} menos en las mayores y ${whole(drop.under65.fewer)} en el resto.`,
      `De 20 a 34 años, donde se concentra la suba de las últimas décadas, bajó ${percent(drop.bands[1]!.change)} %: una diferencia que puede ser azar.`,
    ],
    sources: [VITAL_STATISTICS, POPULATION],
    known: {
      text: 'El MSP informó la baja total y pidió interpretarla con cautela. No encontramos la comparación por edades con los años anteriores.',
      sources: [ATTEMPTS.at(-1)!.source],
    },
    limits: [
      'Es un solo año, y la tasa del país sube y baja de un año a otro.',
      'Miramos los grupos después de conocer los datos: es una pista para seguir y no una prueba.',
      `No parece que las muertes hayan pasado a otra categoría: las de intención no determinada fueron ${intentIn(2024)} en 2024 y ${intentIn(2025)} en 2025.`,
    ],
    study: {
      topic: 'Qué cambió en 2025 para las personas mayores',
      question: '¿La baja sigue en 2026 y 2027, y es igual en todos los departamentos y prestadores?',
      design:
        'Dejar escrito desde ahora qué se va a medir, y repetir la cuenta cuando salgan los datos de cada año. Recién ahí tiene sentido buscar qué cambió.',
      data: 'Las estadísticas vitales de cada año. Por prestador hay que pedirlas al MSP.',
      access: 'abiertos',
      size: 'Monografía de posgrado',
    },
  },
  {
    id: 'ranking-de-departamentos',
    title: 'El puesto de un departamento en un año dice muy poco',
    finding: [
      `Entre 2019 y 2024, las tasas de cada departamento se movieron de un año a otro lo mismo que se moverían por azar: la suma de las diferencias da ${whole(departmentsNoise.observed)} y el azar daría cerca de ${departmentsNoise.byChance}. En seis años, ${departmentsNoise.everInTopThree} departamentos distintos estuvieron entre los tres primeros.`,
      `El promedio de los seis años sí separa: ${rocha.name} tiene ${one(rocha.average)} cada 100.000 y ${montevideo.name}, ${one(montevideo.average)}. Para decidir dónde poner recursos conviene mirar ese promedio, y no el último año.`,
    ],
    sources: [SUICIDE_BY_DEPARTMENT.source, POPULATION],
    known: {
      text: 'El MSP advierte que las tasas de los departamentos chicos oscilan mucho. También está publicado que los departamentos se diferencian entre sí: de 2001 a 2010, Rocha ya tenía la tasa más alta. Una tesis buscó zonas con más muertes que las esperadas entre 2016 y 2018. Otro trabajo da el promedio de cada departamento de 2012 a 2017, y avisa que con pocos casos la tasa cambia mucho. No encontramos que alguien haya medido cuánto del cambio de un año a otro es azar.',
      sources: [
        { ...SUICIDE_BY_DEPARTMENT.source, name: 'MSP, 17/07/2025, pág. 15' },
        { name: 'Vignolo y otros, 2015', url: 'https://doaj.org/article/a444652beae24d4cb7b56f17ad736de2' },
        { name: 'Méndez Pizzo, 2021', url: 'https://arca.fiocruz.br/handle/icict/47595' },
        { name: 'González y Hein, 2021', url: 'https://doi.org/10.18764/2236-9473.v18n3p511-540' },
      ],
    },
    limits: [
      'Reconstruimos las muertes a partir de las tasas publicadas y la población del INE: es una aproximación.',
      'Que no se distinga del azar no prueba que nada haya cambiado. En un departamento chico, un cambio real tarda años en notarse.',
    ],
    study: {
      topic: 'Un mapa del suicidio que separe lo persistente del azar',
      question: '¿Qué departamentos tienen una tasa más alta de manera sostenida, una vez descontados el azar y la edad de su población?',
      design:
        'Modelo de áreas pequeñas con varios años juntos, ajustado por edad y sexo. Después, sumar aislamiento, ruralidad y acceso a servicios. Sirve de base para los planes departamentales.',
      data: 'Las defunciones por departamento y la población del INE.',
      access: 'abiertos',
      size: 'Maestría',
    },
    gap: 'interior',
  },
  {
    id: 'repeticiones',
    title: 'En dos años se duplicaron los intentos repetidos en el registro',
    finding: [
      `En ${firstYear.year} hubo ${thousands(firstYear.records)} registros de ${thousands(firstYear.people)} personas: ${firstYear.repeated} eran de alguien que ya tenía otro ese año. En ${lastYear.year} fueron ${thousands(lastYear.records)} de ${thousands(lastYear.people)}: los repetidos llegaron a ${lastYear.repeated}.`,
      `Las personas aumentaron ${percent(lastYear.people / firstYear.people - 1)} %. Los registros repetidos, ${percent(lastYear.repeated / firstYear.repeated - 1)} %. O se anota mejor a quien vuelve, o vuelve más gente. Son dos cosas muy distintas y con lo publicado no se puede saber cuál es.`,
    ],
    sources: [REGISTER_ARTICLE, ATTEMPTS_AND_PEOPLE[1]!.source],
    known: {
      text: 'De 2023 está publicado que 8 de cada 100 personas repitieron en el año y que la mitad de esas veces fue antes de los 54 días. No encontramos la comparación con los años siguientes.',
      sources: [REGISTER_ARTICLE],
    },
    limits: [
      'Es el mismo año de calendario: quien repite en enero después de un intento en diciembre no se cuenta.',
      'El registro digital empezó en octubre de 2022. Quienes analizaron 2023 avisan que algunos prestadores registraban de menos.',
    ],
    study: {
      topic: 'Si repiten más personas o si se registra mejor',
      question: '¿Cambió el riesgo de repetir a los 30, 90 y 365 días entre quienes entraron al registro en 2023, 2024 y 2025?',
      design:
        'Seguir a cada persona desde su primer registro, y repetir la cuenta sólo con las emergencias que ya registraban bien en 2023. Si ahí también sube, no es sólo mejor registro.',
      data: 'El MSP, por el registro digital, sin datos que identifiquen. Ya tiene más de cuatro años.',
      access: 'permiso',
      size: 'Maestría o doctorado',
    },
    gap: 'despues-del-intento',
  },
  {
    id: 'intencion-no-determinada',
    title: 'Hay seis veces más muertes en las que no se sabe si hubo intención',
    finding: [
      `Las muertes de intención no determinada pasaron de unas ${whole(unclear.before)} por año entre 2010 y 2018 a unas ${whole(unclear.now)} entre 2021 y 2025. Son ${whole(unclear.perHundredSuicides)} por cada 100 suicidios registrados.`,
      `También creció la parte de todas las muertes con una causa mal definida: de ${one(unclear.causeShare(2010) * 100)} % en 2010 a ${one(unclear.causeShare(2025) * 100)} % en 2025. Una parte de las muertes de los dos grupos podría ser suicidio, y no encontramos que se publique cuántas. La cifra oficial podría quedar corta.`,
    ],
    sources: [VITAL_STATISTICS],
    known: {
      text: 'El aumento de las muertes sin causa clara ya se discute, y el MSP inició una auditoría. En 2008, un trabajo comparó 18 países de América Latina para buscar suicidios ocultos entre las muertes de intención no determinada: Uruguay era de los que menos tenían, con datos de 1998 a 2000. No encontramos que se haya vuelto a mirar desde que aumentaron.',
      sources: [
        { name: 'Pritchard y Hean, 2008', url: 'https://eprints.bournemouth.ac.uk/6070/' },
        {
          name: 'El Observador, 2025',
          url: 'https://www.elobservador.com.uy/nacional/en-uruguay-se-desconoce-que-se-muere-la-quinta-parte-los-mas-adultos-msp-inicio-auditoria-n6007689',
        },
      ],
    },
    limits: [
      'Puede ser un cambio en cómo se codifica, y no en lo que pasa.',
      'Una muerte de intención no determinada también puede ser un accidente o un homicidio.',
    ],
    study: {
      topic: 'Cuántos suicidios hay entre las muertes sin intención determinada',
      question: '¿Cómo quedarían clasificadas esas muertes si dos personas expertas revisaran por separado toda la información del caso?',
      design:
        'Tomar una muestra de 2021 a 2025, juntar certificado, pericia forense e historia clínica, y clasificar a ciegas. Con eso se corrige la serie y se sabe si parte de la suba está escondida.',
      data: 'El MSP, por los certificados, y el Instituto Técnico Forense, por las pericias.',
      access: 'permiso',
      size: 'Doctorado o equipo de investigación',
    },
  },
  {
    id: 'depresion-segun-la-escala',
    title: 'Cuánta depresión se encuentra depende de con qué se mide',
    finding: [
      'En un estudio de 2014, las mismas 99 personas dan 48,5 % con depresión o 22,2 %, según el puntaje desde el que se cuente.',
      'Entre las personas internadas del Hospital de Clínicas, un estudio de 2015 con la escala de Beck encontró más de la mitad con algún grado de depresión. Otro de 2024, con la escala HADS, encontró 23,8 %. No se puede saber si algo mejoró: cambió la regla con la que se midió.',
      'Por eso no sirve poner estos porcentajes en fila para decir qué grupo está peor.',
    ],
    sources: [DEPRESSION_STUDIES[1]!.source, INPATIENTS_2015, DEPRESSION_STUDIES[4]!.source],
    known: {
      text: 'Cada estudio explica su escala y sus límites. No encontramos una comparación entre ellos, ni un trabajo que las compare con una entrevista diagnóstica en Uruguay.',
      sources: DEPRESSION_STUDIES.map((study) => study.source),
    },
    limits: [
      'Son grupos distintos, en años distintos, y casi todos chicos.',
      'Una escala marca síntomas. No es un diagnóstico.',
      'Es una selección de lo que pudimos leer completo, y no una revisión sistemática.',
    ],
    study: {
      topic: 'Qué escala de depresión usar en los hospitales uruguayos, y desde qué puntaje',
      question: '¿Cuánto coinciden Beck, HADS y PHQ-9 con una entrevista diagnóstica en las mismas personas?',
      design:
        'Dar las tres escalas a unas 200 personas de sala y policlínica, y entrevistar a todas sin conocer el puntaje. Deja un puntaje de corte local y permite volver a leer los estudios anteriores.',
      data: 'Hay que producirlos. Se puede hacer en un solo hospital.',
      access: 'pacientes',
      size: 'Monografía de posgrado o maestría',
    },
    gap: 'cuanta-gente',
  },
];
