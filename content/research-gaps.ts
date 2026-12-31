import type { Source } from '@/lib/processes';
import type { WorkFilters } from '@/lib/research';
import { STRATEGY } from './processes';
import type { ThemeKey } from './research-vocabulary';
import { ATTEMPTS, PSYCHIATRY_HOURS } from './series';

/*
 * What is missing, written by hand from the catalog and the linked documents, each one read on `GAPS_CHECKED_ON`.
 * `counts` are searches of the catalog: the page counts them on each build and links to the list. When a count passes
 * `atMost`, a test fails: somebody must read the new works and say again what is missing. Say "we did not find", never
 * "there is none". `question`, `design` and `data` are proposals of ours, and the page says so.
 */
export const GAPS_CHECKED_ON = '2026-12-29';

export interface Fact {
  text: string;
  source: Source;
}
export interface Gap {
  id: string;
  title: string;
  themes: ThemeKey[];
  /** Processes in `processes.ts` that this answer would help decide. */
  processes: string[];
  why: Fact[];
  counts: { label: string; filters: WorkFilters; atMost: number }[];
  /** What the closest works answer, and `works`, their ids. */
  found: string;
  works: string[];
  missing: string;
  /** What the State has said it will decide or measure, and the last year it gave. */
  decision?: Fact & { by: number };
  question: string;
  design: string;
  data: string;
}

const strategy = (page: number): Source => ({ name: `Estrategia Nacional de Salud Mental 2025-2030, pág. ${page}`, url: STRATEGY });
const MSP = 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files';
const JND = 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files';
const INDDHH =
  'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones';
const REPLY_867 = (page: number): Source => ({
  name: `MSP, respuesta 867/2024, pág. ${page}`,
  url: `${MSP}/2024-05/Respuesta%20y%20resoluci%C3%B3n%20867_removed.pdf`,
});
const DRUGS_2024: Source = {
  name: 'Junta Nacional de Drogas, VIII Encuesta Nacional, 2024, hoja de datos',
  url: `${JND}/2024-10/VIII%20Encuesta%20Nacional%20sobre%20Consumo%20de%20Drogas%20en%20Poblaci%C3%B3n%20General%20-%20hoja%20de%20datos.pdf`,
};

/** Those with a date first, the closest date before. */
export const GAPS: Gap[] = [
  {
    id: 'psicoterapia',
    title: 'Si la psicoterapia que cubre el sistema de salud da resultado',
    themes: ['psicoterapia', 'servicios'],
    processes: ['psicoterapia', 'estrategia-2025-2030'],
    why: [
      {
        text: 'La Estrategia manda analizar cómo se aplicaron las prestaciones de psicoterapia vigentes y extender la cobertura, con prácticas basadas en evidencia.',
        source: { ...strategy(34), name: 'Estrategia Nacional de Salud Mental 2025-2030, págs. 34 y 35' },
      },
    ],
    counts: [
      { label: 'sobre psicoterapia', filters: { tema: 'psicoterapia' }, atMost: 101 },
      { label: 'con grupo de comparación', filters: { tema: 'psicoterapia', metodo: 'ensayo-clinico' }, atMost: 7 },
      { label: 'que siguen a las personas en el tiempo', filters: { tema: 'psicoterapia', metodo: 'seguimiento' }, atMost: 6 },
    ],
    found:
      'Hay mucha reflexión clínica y pocos resultados medidos. Los estudios con comparación son de grupos puntuales, como sobrevivientes de cáncer. Dos midieron antes y después en servicios de salud y encontraron mejoras, sin grupo de comparación: uno en el primer nivel de ASSE, donde empezaron 49 usuarios y 45 se midieron otra vez a los tres meses, con mejoras pequeñas, y otro con jóvenes de cuatro servicios, donde muchos abandonaron. Un programa del Hospital de Clínicas volvió a ver a sus pacientes después del alta, y la mayoría dijo que mantenía sus logros, al menos en parte. Se publicó en 2005 y tampoco comparó.',
    works: [
      'openalex:W4296192922',
      'UY_eeae974c07e716bbc2c4225ed4e103ce',
      'openalex:W7216675848',
      'UY_d8b8323fea49b53aa904c018e5921bdb',
      'openalex:W155824981',
    ],
    missing: 'Cuántas personas empiezan, cuántas abandonan y cuántas mejoran, por prestador, modalidad y problema de consulta.',
    decision: {
      by: 2026,
      text: 'Adecuar las prestaciones de psicoterapia del sistema de salud (línea 3.3).',
      source: { ...strategy(61) },
    },
    question: '¿Qué cambia entre la primera y la última sesión en quienes usan la psicoterapia cubierta, y quiénes la dejan antes?',
    design:
      'Medir síntomas y funcionamiento con la misma escala breve al inicio, a la mitad y al final, en todos los que empiezan. Comparar modalidades ajustando por gravedad.',
    data: 'Los prestadores, por el registro de las sesiones, y la Junta Nacional de Salud.',
  },
  {
    id: 'suicidio-varones-y-mayores',
    title: 'Suicidio en varones y en personas mayores',
    themes: ['suicidio'],
    processes: ['prevencion-suicidio'],
    why: [
      {
        text: 'De 2021 a 2025 murieron por suicidio 3.783 personas: 2.951 eran varones y 828 tenían 65 años o más.',
        source: { name: 'MSP, Estadísticas Vitales, 1992-2025', url: 'https://uins.msp.gub.uy/EstVitales/defunciones.html' },
      },
      {
        text: 'Un estudio miró a 20 pacientes del Hospital Vilardebó que murieron por suicidio en 2001 y 2002: 16 habían consultado en el último año y 10 en los últimos tres meses. No encontramos uno que lo mida en todo el sistema de salud.',
        // The index and not the file: its title is one the catalog does not repeat, and the text gives methods.
        source: { name: 'Revista de Psiquiatría del Uruguay, diciembre de 2004, pág. 157', url: 'https://www.spu.org.uy/2004-2010' },
      },
    ],
    counts: [
      { label: 'sobre suicidio que se enfocan en varones', filters: { tema: 'suicidio', grupo: 'varones' }, atMost: 5 },
      { label: 'sobre suicidio que incluyen a personas mayores', filters: { tema: 'suicidio', edad: 'mayores' }, atMost: 11 },
      { label: 'sobre suicidio que incluyen a adolescentes', filters: { tema: 'suicidio', edad: 'adolescencia' }, atMost: 100 },
    ],
    found:
      'La edad más estudiada es la adolescencia. La mayoría de los que incluyen a personas mayores son comparaciones entre países hechas con estadísticas. En una, de 2002 a 2019 la tasa de las personas de 65 años o más bajó en Argentina, Chile, España y Portugal, y en Uruguay no. Dicen cuántos mueren, no qué atención tuvieron antes. El trabajo local que encontramos sobre intentos e ideación estudió a personas que vivían en una institución pública de Montevideo.',
    works: ['pubmed:40239422', 'openalex:W3132168443', 'pubmed:26060947'],
    missing:
      'Qué contacto con los servicios de salud tuvieron antes unos y otros, si se detectó depresión, dolor, duelo o aislamiento, y qué respuesta recibieron.',
    decision: {
      by: 2026,
      text: 'Evaluar la estrategia de prevención anterior y diseñar la de 2026-2030 (línea 7.1).',
      source: { ...strategy(65) },
    },
    question:
      '¿Cuántos varones y cuántas personas mayores que murieron por suicidio consultaron en los meses previos, dónde y por qué motivo?',
    design:
      'Cruzar certificados de defunción con historias clínicas, con comité de ética y sin datos que identifiquen, y comparar con personas del mismo sexo, edad y prestador.',
    data: 'El MSP, por las estadísticas vitales, y los prestadores, por las historias clínicas.',
  },
  {
    id: 'egreso-asilos',
    title: 'Qué pasa con las personas que salen de los asilos y del Vilardebó',
    themes: ['servicios', 'psicosis'],
    processes: ['vilardebo', 'estrategia-2025-2030'],
    why: [
      {
        text: 'En 2024 el MSP contestó que no contaba con el número de personas internadas en centros de salud mental del país.',
        source: REPLY_867(2),
      },
      {
        text: 'ASSE informó en junio de 2024 que CEREMOS tenía 478 usuarios, 437 de ellos viviendo en las Colonias.',
        source: {
          name: 'ASSE, 06/06/2024',
          url: 'https://www.asse.com.uy/contenido/ASSE-reafirma-que-no-cerrara-el-Centro-de-Rehabilitacion-Medico--Ocupacional-y-Psicosocial-CEREMOS-e-informo-sobre-las-inversiones-realizadas-14821',
        },
      },
    ],
    counts: [
      { label: 'sobre personas internadas', filters: { grupo: 'internacion' }, atMost: 100 },
      { label: 'que siguen en el tiempo a personas internadas', filters: { grupo: 'internacion', metodo: 'seguimiento' }, atMost: 5 },
      { label: 'que hablan de externación', filters: { q: 'externación' }, atMost: 5 },
    ],
    found:
      'Hay un análisis de quiénes estaban en internación prolongada en el Vilardebó y por qué, y varios trabajos sobre cómo debería ser el egreso. Un póster de 2023 miró cuánto duró la internación según el diagnóstico en una sala de ese hospital. Un centro de día evaluó a quienes pasaron por él en un período de diez años. Un trabajo de 2024 entrevistó a quienes trabajan en las viviendas que sustituyen al asilo, sobre cómo cuidan. En 2026, la comisión que controla la ley señaló que esos lugares se crean lentamente. No encontramos un estudio que siga a quienes ya egresaron de un asilo.',
    works: [
      'spu:2020-analisis-de-la-poblacion-ingresada-con-internacion',
      'UY_674de5701d2184e6b1f37bdd305bbd37',
      'spu:2026-puntos-criticos-en-la-implementacion-de-la-ley-19529-la',
      'researchgate:377398132',
      'spu:2014-evaluacion-de-resultados-de-un-programa-de-rehabilitacion',
      'UY_1be15d57e6600c5bc3b62173ba97d08a',
    ],
    missing:
      'Dónde viven a los seis meses, al año y a los dos años, si volvieron a internarse, cómo está su salud física y qué dicen ellas de su vida.',
    decision: {
      by: 2027,
      text: 'Tener el plan de desinstitucionalización, con un relevamiento de las necesidades de cada persona (línea 3.1). La ley pone 2029 como límite para el cierre.',
      source: { ...strategy(33), name: 'Estrategia Nacional de Salud Mental 2025-2030, págs. 33 y 61' },
    },
    question: '¿Qué apoyos hacen que una persona que vivió años internada siga afuera y esté mejor dos años después del egreso?',
    design:
      'Registrar a cada persona antes de que egrese y seguirla al menos dos años: vivienda, reinternación, salud física, calidad de vida contada por ella y mortalidad. Conviene empezar antes de que se mude la primera.',
    data: 'ASSE, por CEREMOS y el Hospital Vilardebó, y el MIDES, por los dispositivos de vivienda.',
  },
  {
    id: 'perinatal',
    title: 'Salud mental en el embarazo y después del parto',
    themes: ['perinatal', 'depresion-ansiedad'],
    processes: ['estrategia-2025-2030'],
    why: [
      {
        text: 'La medición más amplia que encontramos es de 2010 y sólo de Montevideo: 16,5 % de las madres de bebés de entre seis semanas y un año tenía síntomas de depresión.',
        source: { name: 'MSP, Depresiones maternas, 2010, pág. 9', url: `${MSP}/documentos/publicaciones/Depresiones%20Maternas.pdf` },
      },
    ],
    counts: [
      { label: 'sobre embarazo, parto y crianza', filters: { tema: 'perinatal' }, atMost: 50 },
      { label: 'sobre esa etapa que nombran la depresión', filters: { tema: 'perinatal', q: 'depre' }, atMost: 7 },
    ],
    found:
      'Los trabajos se concentran en el consumo de sustancias durante el embarazo, el vínculo temprano y la crianza. Entre 99 madres de bajos ingresos de Montevideo, 31,3 % tenía síntomas de depresión de moderados a graves. Una encuesta nacional de primera infancia también preguntó por la depresión de las madres, pero el resumen la usa para explicar la conducta de los niños y no dice cuántas la tenían. Fray Bentos contó cómo atiende esta etapa en su hospital público.',
    works: ['pubmed:24351109', 'pubmed:32537665', 'openalex:W7202147382', 'openalex:W438267475'],
    missing: 'Cuántas mujeres tienen depresión, ansiedad o psicosis perinatal en el país, cuántas se detectan y cuántas llegan a tratarse.',
    decision: {
      by: 2027,
      text: 'Tener protocolos de salud mental para el embarazo, el parto y el puerperio (línea 3.5).',
      source: { ...strategy(36), name: 'Estrategia Nacional de Salud Mental 2025-2030, págs. 36 y 61' },
    },
    question: '¿Cuántas mujeres tienen un tamizaje positivo en los controles, y cuántas de ellas tienen una consulta en el mes siguiente?',
    design:
      'Aplicar la escala de Edimburgo en un control del embarazo y en uno del bebé, en una muestra de todo el país, y seguir a quienes dan positivo hasta el tratamiento.',
    data: 'Los prestadores, por los controles del embarazo y del bebé.',
  },
  {
    id: 'despues-del-intento',
    title: 'Qué pasa después de un intento de suicidio',
    themes: ['suicidio'],
    processes: ['prevencion-suicidio'],
    why: [
      {
        text: 'En 2025 se registraron 6.140 intentos, que corresponden a 5.144 personas.',
        source: ATTEMPTS.at(-1)!.source,
      },
      {
        text: 'En 2024, en 51,46 % de los registros se informó al menos un intento anterior.',
        source: { ...ATTEMPTS.at(-2)!.source, name: 'MSP, 17/07/2025, pág. 25' },
      },
      {
        text: 'Los prestadores informan un cumplimiento promedio de más de 90 % en la meta de seguimiento. El propio informe aclara que esa cifra no se puede leer como desempeño asistencial.',
        source: {
          name: 'JUNASA, Rendición de Cuentas 2025, págs. 35 y 44',
          url: `${MSP}/documentos/publicaciones/Rendici%C3%B3n%20de%20Cuentas%20JUNASA%202025.pdf`,
        },
      },
    ],
    counts: [
      { label: 'sobre suicidio', filters: { tema: 'suicidio' }, atMost: 120 },
      { label: 'que siguen a las personas en el tiempo', filters: { tema: 'suicidio', metodo: 'seguimiento' }, atMost: 0 },
    ],
    found:
      'Hay dos trabajos recientes sobre el sistema que registra los intentos en tiempo real, y descripciones de quienes consultan en una emergencia. El más cercano es de un hospital pediátrico de Montevideo, con datos de 2012 y 2013: de 102 niños y adolescentes atendidos en nueve meses, 90 seguían en tratamiento y 12 % había reingresado. En otro, con menores de 15 años internados en el Hospital Pereira Rossell a comienzos de 2024, 81,2 % tuvo después control con psiquiatra infantil y 15,6 % volvió a internarse por otro intento. Los autores consideran alta esa repetición, a pesar del seguimiento. No encontramos ninguno que siga a las personas durante un año o más, ni uno así con personas adultas.',
    works: [
      'openalex:W7223294521',
      'openalex:W3196308149',
      'openalex:W4408343797',
      'pubmed:40238570',
      'UY_ba84ae0dd0c4698922f01f0374e8ae44',
    ],
    missing:
      'Cuántas personas repiten el intento a los tres meses, al año y a los cinco años, y si el seguimiento que marca el protocolo cambia eso.',
    decision: {
      by: 2028,
      text: 'Tener un plan para prevenir la reiteración, medido con la tasa de recurrencia (línea 7.5). No encontramos publicado de qué tasa se parte.',
      source: { ...strategy(55), name: 'Estrategia Nacional de Salud Mental 2025-2030, págs. 55 y 65' },
    },
    question: '¿Repiten menos el intento quienes recibieron la llamada a los dos días y la consulta a los siete?',
    design:
      'Seguir durante un año a todas las personas registradas en un período, y comparar según el seguimiento que recibieron, ajustando por edad, sexo, intentos previos y prestador.',
    data: 'El MSP, por el registro de intentos, y los prestadores, por la meta de seguimiento.',
  },
  {
    id: 'cuanta-gente',
    title: 'Cuántas personas tienen cada trastorno',
    themes: ['depresion-ansiedad', 'bienestar', 'bipolar', 'psicosis', 'neurodesarrollo', 'demencias'],
    processes: ['estrategia-2025-2030'],
    why: [
      {
        text: 'El MSP contestó en 2024: «No contamos con estudios de prevalencia de problemas de salud mental a nivel nacional. En los últimos años se ha trabajado en un proyecto orientado a este fin». No encontramos ese proyecto publicado.',
        source: REPLY_867(1),
      },
      {
        text: 'Para demencia, una revisión regional cita un solo estudio uruguayo, publicado en 1997 y hecho en dos barrios de Montevideo.',
        source: { name: 'Nitrini y otros, 2009, tablas 1 y 2', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8324310/' },
      },
    ],
    counts: [{ label: 'que nombran la prevalencia en el título o en su descripción', filters: { q: 'prevalencia' }, atMost: 20 }],
    found:
      'Las mediciones que encontramos son de un grupo, como estudiantes de medicina, personal de salud o pacientes de un servicio, o usan cuestionarios que detectan riesgo y no diagnostican. La niñez es la edad mejor medida: una muestra de Montevideo, donde 20,1 % tenía problemas emocionales y de conducta, una nacional de escolares, publicada en 2011, y otra nacional de primera infancia, de 2020. Las tres usan cuestionarios que contestan los adultos.',
    works: [
      'pubmed:21424940',
      'pubmed:32537665',
      'spu:2008-caracteristicas-epidemiologicas-de-la-salud-mental-de-los',
      'openalex:W4366082420',
    ],
    missing:
      'Una medición nacional con entrevista diagnóstica, que diga cuántas personas tienen cada trastorno y cuántas de ellas reciben tratamiento.',
    decision: {
      by: 2029,
      text: 'Tener un sistema nacional de información en salud mental que además fomente la investigación (línea 6.2).',
      source: { ...strategy(51), name: 'Estrategia Nacional de Salud Mental 2025-2030, págs. 51 y 64' },
    },
    question: '¿Qué parte de la población tuvo cada trastorno en el último año, y qué parte de esas personas recibió algún tratamiento?',
    design:
      'Encuesta de hogares de todo el país con una entrevista diagnóstica estandarizada, que permita comparar con otros países. Si no alcanza el dinero, un tamizaje nacional con entrevista a una submuestra.',
    data: 'No los encontramos: hay que producirlos con una encuesta. En 2024 el MSP dijo que se había trabajado en un proyecto para eso.',
  },
  {
    id: 'tiempos-de-espera',
    title: 'Cuánto se espera por un psiquiatra o un psicólogo',
    themes: ['servicios'],
    processes: ['estrategia-2025-2030', 'psicoterapia'],
    why: [
      {
        text: 'El MSP contestó que no dispone de bases actualizadas con los tiempos de espera de 2024 y 2025, y que la ley no lo obliga a generarlas.',
        source: { ...PSYCHIATRY_HOURS.source, name: 'MSP, respuesta 6709/2025, pág. 8' },
      },
    ],
    counts: [
      { label: 'que evalúan un servicio', filters: { tema: 'servicios', metodo: 'evaluacion' }, atMost: 40 },
      { label: 'que nombran la espera en su título o descripción', filters: { q: 'espera' }, atMost: 5 },
    ],
    found:
      'No encontramos un trabajo que mida, con los datos de una agenda, cuánto demora una consulta de salud mental. El acceso se estudió con entrevistas: en un servicio público de Montevideo, entre 2011 y 2012, contaron que la espera podía pasar los dos meses, y la norma fija 30 días para un especialista. Lo más cercano a una medida son las demoras hasta un diagnóstico. El de demencia tardó 35 meses, en promedio, desde los primeros síntomas, en ocho departamentos. El de autismo tardó unos dos años desde las primeras señales, en un estudio de seis países.',
    works: ['researchgate:269875483', 'pubmed:36602228', 'pubmed:40528284', 'UY_d2344ad825b52bf5f4640ffbe953d01f'],
    missing: 'Los días entre el pedido y la primera consulta, y entre la primera y la segunda, por departamento, edad y prestador.',
    decision: {
      by: 2030,
      text: 'Fiscalizar las prestaciones con un indicador de tiempo de espera promedio (línea 1.4). No encontramos publicado de qué tiempo se parte.',
      source: { ...strategy(24), name: 'Estrategia Nacional de Salud Mental 2025-2030, págs. 24 y 59' },
    },
    question: '¿Cuántos días pasan hasta la primera consulta, y qué les pasa a las personas mientras esperan?',
    design:
      'Con los datos de agenda de unos pocos prestadores ya se puede calcular la mediana y el diez por ciento que más espera, y cruzarla con consultas en emergencia durante la espera.',
    data: 'Los prestadores, por sus agendas.',
  },
  {
    id: 'psicofarmacos',
    title: 'Uso prolongado de tranquilizantes y cómo dejarlos',
    themes: ['medicacion', 'depresion-ansiedad'],
    processes: ['estrategia-2025-2030'],
    why: [
      {
        text: 'En 2024, 10,5 % de las personas de 15 a 65 años había usado tranquilizantes en el último año, y 22 %, alguna vez en la vida. De quienes los usaron alguna vez, dos de cada diez lo hicieron sin receta. Cuando la hubo, la hizo un psiquiatra en 47 % de los casos.',
        source: DRUGS_2024,
      },
    ],
    counts: [
      { label: 'sobre medicación', filters: { tema: 'medicacion' }, atMost: 95 },
      { label: 'que analizan registros o historias clínicas', filters: { tema: 'medicacion', metodo: 'registros' }, atMost: 35 },
      { label: 'que siguen a las personas en el tiempo', filters: { tema: 'medicacion', metodo: 'seguimiento' }, atMost: 6 },
    ],
    found:
      'Es uno de los temas con más datos locales: qué se receta al alta en el Vilardebó, qué reciben las personas mayores, qué se entrega en las farmacias. Dos estudios usaron datos de farmacias de instituciones que atienden a más de seis de cada diez habitantes. Uno midió de 2010 a 2012 y otro, de 2014 a 2018. Los dos muestran un consumo alto de benzodiacepinas. En ese segundo período subió 7 %, y sin el clonazepam quedó casi igual. El dato del clonazepam no es parejo: vino de tres instituciones y, en los dos últimos años, de una más. Cuentan dosis entregadas, no cuántas personas las toman ni desde cuándo. Sobre el uso sostenido encontramos dos, de la policlínica del Vilardebó. De 2009 a 2010, 47 % siguió con las mismas benzodiacepinas todo el período. De 398 personas con esquizofrenia que seguían en tratamiento después de diez años, casi la mitad mantenía una o zolpidem. Ninguno prueba cómo dejarlas.',
    works: [
      'spu:2012-estudio-de-consumo-de-benzodiacepinas-en-la-policlinica',
      'spu:2021-estudio-de-utilizacion-de-psicofarmacos-en-usuarios-de-la',
      'spu:2026-uso-ambulatorio-de-psicofarmacos-potencialmente-inadecuados',
      'spu:2024-prescripcion-de-psicofarmacos-al-egreso-hospitalario-durante',
      'UY_a3d7a0385be959539a6353d95f08d4b4',
      'openalex:W4293175816',
    ],
    missing:
      'Cuántas personas llevan años con benzodiacepinas, quién les renueva la receta y qué forma de retirarlas funciona en una policlínica de acá.',
    decision: {
      by: 2030,
      text: 'Bajar el uso sin receta, medido con estadísticas de consumo (línea 1.7).',
      source: { ...strategy(26), name: 'Estrategia Nacional de Salud Mental 2025-2030, págs. 26 y 59' },
    },
    question:
      '¿Una carta del médico y un plan de reducción gradual logran que más personas dejen las benzodiacepinas que la atención habitual?',
    design:
      'Repartir policlínicas al azar entre el plan y la atención habitual, y medir a los seis y doce meses. Antes, contar con los datos de farmacia cuántas personas las usan hace más de seis meses.',
    data: 'Los prestadores, por lo que entregan sus farmacias.',
  },
  {
    id: 'interior',
    title: 'Qué pasa fuera de Montevideo',
    themes: ['servicios', 'suicidio'],
    processes: ['estrategia-2025-2030', 'prevencion-suicidio'],
    why: [
      {
        text: 'Las horas de psiquiatra contratadas por cada mil usuarios cambian varias veces de un departamento a otro. En siete no figura ninguna hora de psiquiatría pediátrica de ASSE, y de Artigas no se sabe, porque la tabla publicada está cortada.',
        source: PSYCHIATRY_HOURS.source,
      },
    ],
    counts: [
      { label: 'que nombran Montevideo', filters: { depto: 'Montevideo' }, atMost: 250 },
      { label: 'que nombran Rocha', filters: { depto: 'Rocha' }, atMost: 5 },
      { label: 'que nombran Treinta y Tres', filters: { depto: 'Treinta y Tres' }, atMost: 2 },
    ],
    found:
      'Hay un estudio del suicidio con mirada territorial y uno de equipos de salud del norte. Otro calculó que, entre 2012 y 2017, la tasa de suicidio fue de 40,6 cada 100.000 habitantes en zonas rurales y de 15,6 en las urbanas, contada por dónde ocurrieron las muertes y no por dónde vivía cada persona. Otro miró en Maldonado el programa para adolescentes «Ni Silencio ni Tabú» y encontró distancia entre lo planeado y lo que se hace. En las entrevistas sobre autismo, quienes viven fuera de la capital contaron dificultades de más para llegar a un diagnóstico. La mayoría de los trabajos que dicen dónde se hicieron son de Montevideo.',
    works: [
      'openalex:W3014432920',
      'openalex:W4200277153',
      'UY_7f978912a160a15f75de443f91e4ef7d',
      'openalex:W7225289983',
      'pubmed:40528284',
      'openalex:W7202147382',
    ],
    missing:
      'Cómo se atiende una crisis donde no hay psiquiatra de guardia, cuánto se viaja para una consulta y qué resuelve la atención a distancia.',
    question:
      '¿Qué camino recorre una persona con un cuadro grave desde que pide ayuda hasta que la ve un psiquiatra, en departamentos con pocas horas y con muchas?',
    design:
      'Elegir cuatro departamentos con tasas parecidas y distinta cantidad de horas. Reconstruir el recorrido de los casos de un año con historias clínicas y entrevistas.',
    data: 'Los prestadores de cada departamento. El MSP tiene las horas contratadas.',
  },
  {
    id: 'curso-psicosis',
    title: 'Cómo les va con los años a las personas con esquizofrenia',
    themes: ['psicosis', 'medicacion'],
    processes: ['vilardebo'],
    why: [
      {
        text: 'Un proyecto uruguayo sobre clozapina aclara que no hay datos de prevalencia de esquizofrenia en el país. Estimó más de 30.000 personas a partir de cifras mundiales.',
        source: {
          name: 'ANII, informe final del proyecto FMV 162251, pág. 2',
          url: 'https://redi.anii.org.uy/jspui/bitstream/20.500.12381/3601/1/Informe_final_publicable_FMV_3_2020_1_162251.pdf',
        },
      },
    ],
    counts: [
      { label: 'sobre esquizofrenia y otras psicosis', filters: { tema: 'psicosis' }, atMost: 50 },
      { label: 'que siguen a las personas en el tiempo', filters: { tema: 'psicosis', metodo: 'seguimiento' }, atMost: 8 },
      { label: 'que nombran la mortalidad', filters: { tema: 'psicosis', q: 'mortalidad' }, atMost: 1 },
    ],
    found:
      'La línea más firme es la de clozapina: niveles en sangre, genética, cambio de marca y, en 81 personas que la empezaron en el Vilardebó, cuántas tuvieron una baja de glóbulos blancos. Hay estudios de qué medicación se usa en el Vilardebó: de 621 personas con esquizofrenia que atendía su policlínica en 2006, 398 seguían en tratamiento en 2016. De las demás, algunas habían muerto, y de la mayoría no se supo cómo seguían. El trabajo compara esas muertes según la medicación, pero no dice de qué murieron ni las compara con el resto de la población. Un centro de día y un programa de trabajo con apoyo siguieron a quienes participaron, sin grupo de comparación.',
    works: [
      'pubmed:39714785',
      'researchgate:381468359',
      'spu:2021-estudio-de-utilizacion-de-psicofarmacos-en-usuarios-de-la',
      'spu:2014-evaluacion-de-resultados-de-un-programa-de-rehabilitacion',
      'spu:2005-descripcion-y-evaluacion-de-un-programa-de-rehabilitacion',
    ],
    missing:
      'Cuánto tarda en tratarse un primer episodio, cuántas personas vuelven a internarse, cuántas trabajan o estudian, y a qué edad y de qué mueren.',
    question: '¿Cuánto viven las personas con esquizofrenia frente al resto de la población, y de qué causas mueren?',
    design:
      'Para la mortalidad alcanza con cruzar los egresos hospitalarios de los últimos años con los certificados de defunción. Para el curso, una cohorte de primeros episodios en varios centros.',
    data: 'El MSP, por egresos y defunciones, y ASSE.',
  },
  {
    id: 'alcohol',
    title: 'Quién llega a tratarse por alcohol y con qué resultado',
    themes: ['consumo'],
    processes: ['estrategia-2025-2030'],
    why: [
      {
        text: 'La Junta Nacional de Drogas estimó en 2024 que 106.000 personas tienen un uso nocivo de alcohol que requiere intervención.',
        source: {
          name: 'Junta Nacional de Drogas, VIII Encuesta Nacional, 2024, resultados preliminares, pág. 7',
          url: `${JND}/2024-10/Resultados%20preliminares%20VIII%20Encuesta%20Nacional%20sobre%20Consumo%20de%20Drogas%20en%20Poblaci%C3%B3n%20General%202024%20._removed.pdf`,
        },
      },
      {
        text: 'En la encuesta de 2018, 3,83 % de las personas con uso problemático de alcohol había pedido atención en el último año.',
        source: {
          name: 'Junta Nacional de Drogas, VII Encuesta Nacional, 2018, tabla 49',
          url: `${JND}/documentos/publicaciones/VII_ENCUESTA_NACIONAL_DROGAS_POBLACIoN_GENERAL_2019.pdf`,
        },
      },
    ],
    counts: [
      { label: 'sobre alcohol y otras drogas', filters: { tema: 'consumo' }, atMost: 310 },
      { label: 'con grupo de comparación', filters: { tema: 'consumo', metodo: 'ensayo-clinico' }, atMost: 5 },
      { label: 'que siguen a las personas en el tiempo', filters: { tema: 'consumo', metodo: 'seguimiento' }, atMost: 7 },
    ],
    found:
      'El consumo es de lo más estudiado, sobre todo cuánta gente consume y qué cambió con la regulación del cannabis. De los trabajos con grupo de comparación, cuatro tratan de prevenir en escuelas y liceos. Tres de esos cuatro evalúan el mismo programa y pueden contar los mismos estudios. Otro prueba un taller de teatro con adolescentes privados de libertad. De los tratamientos hay descripciones y muy pocos resultados: encontramos uno ambulatorio que empezó con 22 participantes por varias sustancias y volvió a ver a 18 al año, y tres para dejar de fumar. En el Vilardebó, veintidós de cuarenta personas internadas por consumo de alcohol, solo o con otras sustancias, estaban disconformes con la atención, y dieciséis pedían que las escucharan más.',
    works: [
      'UY_d2af9661ea68448741cf80c4b90a4acb',
      'spu:2022-abordar-a-la-persona-entre-trayectorias-alcoholicas-y',
      'openalex:W7124470093',
      'UY_2b8ecd7209c7633a06c91a08257e18f7',
      'pubmed:41284177',
      'es-9b0e465939c7189c26032d9764465fba',
      'rmu:632',
    ],
    missing: 'Cuántas personas con dependencia del alcohol reciben tratamiento, qué medicación se usa, y cuántas siguen bien al año.',
    question: '¿Cuántas personas atendidas por alcohol siguen en tratamiento a los tres meses y cómo están al año?',
    design:
      'Seguimiento de todas las que ingresan en un semestre a varios dispositivos, públicos y privados, con las mismas medidas al inicio y al año.',
    data: 'La Junta Nacional de Drogas, por la red de tratamiento, y los prestadores.',
  },
  {
    id: 'electroconvulsoterapia',
    title: 'Electroconvulsoterapia: a cuántas personas, por qué y con qué resultado',
    themes: ['otros-tratamientos', 'servicios'],
    processes: ['vilardebo'],
    why: [
      {
        text: 'En 2023 el MSP contestó que no tenía cuántas veces se aplicó ni por qué, y que los prestadores no están obligados a informarlo de forma rutinaria.',
        source: {
          name: 'MSP, respuesta 5304/2023, págs. 7 y 28',
          url: `${MSP}/2023-10/respuesta%20y%20resoluci%C3%B3n%205304_removed%20%281%29.pdf`,
        },
      },
      {
        text: 'ASSE informó que en 2022 la recibieron 328 adultos y 4 adolescentes de 15 a 17 años. No tenía el dato de cuántos consentimientos firmó el paciente y cuántos la familia.',
        source: {
          name: 'ASSE, respuesta a un pedido de informes, noviembre de 2023',
          url: 'https://documentos.diputados.gub.uy/docs/L49/Original/11488.pdf',
        },
      },
      {
        text: 'La Institución Nacional de Derechos Humanos no encontró en 2021 una guía clínica del MSP. Recomendó hacer una y generar datos nacionales sobre cuánto se usa y con qué resultado. Cita una estimación de 10.000 sesiones por año en el área metropolitana, de 2015.',
        source: {
          name: 'INDDHH, Terapia electroconvulsiva en Uruguay, págs. 34, 73 y 74',
          url: `${INDDHH}/Terapia%20electroconvulsiva%20en%20Uruguay_0.pdf`,
        },
      },
      {
        text: 'En los pabellones del Ceremos que visitó en 2025, el consentimiento para este tratamiento lo daba un familiar, un referente o un curador, nunca la persona usuaria.',
        source: {
          name: 'INDDHH, Informe Anual 2025, págs. 164 y 165',
          url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/2026-04/INFORME%20ANUAL%202025_INDDHH.pdf',
        },
      },
    ],
    counts: [{ label: 'que nombran la electroconvulsoterapia', filters: { q: 'electroconvulsoterapia' }, atMost: 6 }],
    found:
      'Hay revisiones de historias clínicas en dos hospitales, un estudio sobre el tiempo hasta la reinternación en el primer episodio de esquizofrenia, que no llegó a un resultado concluyente, y otro con pacientes, familiares y psiquiatras. En la del Vilardebó respondió bien la mayoría, pero no hubo grupo de comparación y todos tomaban también medicación.',
    works: [
      'spu:2016-electroconvulsoterapia-en-el-primer-episodio-de',
      'spu:2009-estudio-de-los-pacientes-que-recibieron-ect-en-el-hospital',
      'spu:2015-electroconvulsoterapia-en-adultos-mayores-en-el-hospital',
      'UY_fd586387136d59e7574c2bef641f13bd',
    ],
    missing:
      'Cuántas personas la reciben en las mutualistas y, después de 2022, en ASSE; por qué indicación, quién dio el consentimiento, qué efectos tuvo en la memoria y cómo estaban meses después.',
    question: '¿Cómo están, a los seis meses, las personas que recibieron electroconvulsoterapia, en síntomas, memoria y reinternaciones?',
    design:
      'Registro nacional de cada serie, público y privado, con indicación, quién consintió, efectos adversos y resultado. Sobre ese registro, seguimiento a seis meses con las mismas medidas de memoria antes y después, y comparación con personas de cuadros parecidos que no la recibieron. Con usuarios en el equipo que lo diseña.',
    data: 'Los servicios de ASSE que la aplican y los equipos que contratan las mutualistas. El Vilardebó tenía en 2020 un registro informatizado.',
  },
  {
    id: 'internacion-involuntaria',
    title: 'Internación involuntaria: cuántas, cuánto duran y cómo terminan',
    themes: ['servicios'],
    processes: ['vilardebo'],
    why: [
      {
        text: 'La Institución Nacional de Derechos Humanos recibió 695 notificaciones de internación involuntaria en el primer semestre de 2025, y advierte que no reflejan el total.',
        source: {
          name: 'INDDHH, informe sobre notificaciones de internaciones, págs. 8 y 22',
          url: `${INDDHH}/Informe%20web%20notificaciones%20internaciones%20salud%20mental.pdf`,
        },
      },
    ],
    counts: [{ label: 'que nombran la internación involuntaria', filters: { q: 'internación involuntaria' }, atMost: 4 }],
    found:
      'Hay un análisis del proceso judicial, una experiencia para mejorar las notificaciones en el norte y dos recuentos de lo que se notificó. A la INDDHH le llegaron 323 avisos en 2019 y 147 en 2021, y los formularios que analizaron venían de 6 departamentos. La comisión que controla la ley contó 224 entre agosto y diciembre de 2022, casi todas de Montevideo. Miden qué se avisa y no cuántas internaciones hubo. De las que ordena un juez hay dos trabajos en el Vilardebó: en 2010 fueron más de la cuarta parte de los ingresos, y en 2018, la mayoría de las internaciones de más de 6 meses.',
    works: [
      'openalex:W7152991294',
      'spu:2024-puntos-criticos-en-la-implementacion-de-la-ley-19529-la',
      'openalex:W7225289983',
      'openalex:W7250355303',
      'spu:2011-pacientes-judiciales-en-el-hospital-vilardebo-en-el-ano-2010',
      'spu:2020-analisis-de-la-poblacion-ingresada-con-internacion',
    ],
    missing: 'Cuántas internaciones son involuntarias, cuánto duran y cómo terminan.',
    question: '¿En qué se diferencian la duración, el alta y la reinternación cuando el ingreso es involuntario?',
    design: 'Registro único por episodio en los servicios que internan, con criterios acordados, y seguimiento a seis meses.',
    data: 'Los hospitales y sanatorios que internan, y la INDDHH, por las notificaciones.',
  },
  {
    id: 'diagnosticos-sin-estudios',
    title: 'Bipolar, personalidad y conducta alimentaria: casi sin estudios locales',
    themes: ['bipolar', 'personalidad', 'alimentaria'],
    processes: [],
    why: [
      {
        text: 'El MSP contestó en 2024 que no tiene datos de cuántas personas están diagnosticadas con una patología mental en el país. Para estos tres diagnósticos tampoco los aporta la investigación.',
        source: REPLY_867(1),
      },
    ],
    counts: [
      { label: 'sobre trastorno bipolar', filters: { tema: 'bipolar' }, atMost: 5 },
      { label: 'sobre trastornos de la personalidad', filters: { tema: 'personalidad' }, atMost: 14 },
      { label: 'sobre conducta alimentaria', filters: { tema: 'alimentaria' }, atMost: 13 },
    ],
    found:
      'De trastorno bipolar encontramos una serie de casos de inicio precoz, de 2004, un caso clínico y un análisis de laboratorio en personas que toman ácido valproico. De personalidad, sobre todo validaciones de escalas y casos clínicos. De conducta alimentaria, pocos trabajos con pacientes, y el resto mide imagen corporal o adicción a la comida.',
    works: [
      'spu:2004-experiencia-de-asistencia-a-treinta-y-seis-pacientes-con',
      'UY_95f620c6308c3769843bc828c3ed1a69',
      'UY_e03e996307b330df4bb9ccef62f57337',
    ],
    missing: 'Cuánto se demora en llegar al diagnóstico, qué tratamiento se recibe y cuántas personas dejan de atenderse.',
    question: '¿Cuántos años pasan entre los primeros síntomas y el diagnóstico, y qué tratamientos hubo en el medio?',
    design:
      'Revisar historias clínicas de varios centros con la misma planilla. Es un proyecto posible para un posgrado, y deja armada la lista para un seguimiento.',
    data: 'Los servicios de cada prestador y las policlínicas universitarias.',
  },
  {
    id: 'grupos-ausentes',
    title: 'Los grupos que casi no aparecen',
    themes: ['bienestar', 'servicios'],
    processes: [],
    why: [
      {
        text: 'La Estrategia prevé programas para poblaciones en situación de vulnerabilidad social hasta 2030 (línea 3.8).',
        source: strategy(61),
      },
    ],
    counts: [
      { label: 'sobre personas LGBTIQ+', filters: { grupo: 'diversidad-sexual' }, atMost: 12 },
      { label: 'sobre personas afrodescendientes', filters: { grupo: 'afrodescendientes' }, atMost: 3 },
      { label: 'sobre migrantes', filters: { grupo: 'migrantes' }, atMost: 7 },
      { label: 'sobre población rural', filters: { grupo: 'rural' }, atMost: 8 },
    ],
    found:
      'De personas LGBTIQ+, la mayoría trata del acoso y la exclusión en los centros de enseñanza. Una encuesta de 2018 abarcó 18 países, con Uruguay entre ellos. Preguntó a hombres que tienen sexo con hombres por el consumo de drogas y por síntomas de ansiedad y depresión. Una tesis de 2025 propone cómo trabajar las desigualdades de género en dos alojamientos para personas con discapacidad psicosocial, y todavía no la probó. De los demás grupos hay aspectos puntuales: leyes, embarazo, retorno al país. Dos cuentan el sufrimiento de niños y adolescentes migrantes a partir de casos que atendieron psicoanalistas. No encontramos cuántas personas de estos grupos tienen un trastorno ni cómo las atienden los servicios de salud mental.',
    works: [
      'openalex:W4403104550',
      'researchgate:387244776',
      'openalex:W2980277764',
      'pubmed:38570200',
      'openalex:W4413323149',
      'UY_d4ecab9c9ccf997157e3e4dbb87879f0',
      'EC_2d5965a3912db6a5878429957c8deba3',
    ],
    missing: 'Si tienen más problemas de salud mental que el resto, si consultan menos y qué encuentran cuando consultan.',
    question:
      '¿Hay diferencias en el acceso y en los diagnósticos según ascendencia, identidad de género, orientación sexual, país de nacimiento y zona donde se vive?',
    design:
      'Lo más barato es agregar esas preguntas, con respuesta voluntaria, a cualquier estudio que ya se vaya a hacer, y publicar los resultados separados cuando la muestra alcance.',
    data: 'Los equipos que hacen encuestas y los prestadores.',
  },
];
