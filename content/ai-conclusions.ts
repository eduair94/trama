import type { Conclusion } from './conclusions';
import {
  accuracyByTruth,
  howTested,
  latinIn,
  MAP,
  percentOf,
  rangeOf,
  READINGS,
  sizeAndAccuracy,
  standingPhotos,
  STUDIES,
  TRIED,
  withFairness,
} from '@/lib/ai-studies';
import { outcomeOf } from '@/lib/screening';
import { decimal, thousands } from '@/lib/text';

/*
 * What shows up when the map of studies and the sources of the hub are read together. Same rules as `conclusions.ts`:
 * figures of ours are worked out, never typed; `known` says what was already published; an AI wrote them and no specialist
 * has reviewed them. `from` are the sources whose figures the text repeats.
 */
export type AiConclusion = Omit<Conclusion, 'gap' | 'sources' | 'known' | 'study'> & {
  from: string[];
  known: { text: string; from: string[] };
  study: Omit<Conclusion['study'], 'topic' | 'access'>;
};

const whole = (part: number, all: number) => String(Math.round(percentOf(part, all)));
const { faces } = MAP;
const [low, high] = rangeOf(faces.retracted.length, faces.works).map(Math.round) as [number, number];
const each = (key: string) => decimal(MAP.retracted[`${key} 2005:2026`]![2], 1);
const clinical = accuracyByTruth.find(({ truth }) => truth === 'clinica')!;
const photos = accuracyByTruth.find(({ truth }) => truth === 'fotos-publicas')!;
/** One in 44 children, the frequency that the study itself uses. */
const SCREENED = outcomeOf({ sensitivity: 87.8, specificity: 80.8 }, 100 / 44);
const outside = howTested.externa + howTested.prospectiva;
const shownRandom = TRIED.shown.filter(({ random }) => random).length;
const shownAi = TRIED.shown.filter(({ ai }) => ai).length;

export const AI_CONCLUSIONS: AiConclusion[] = [
  {
    id: 'fotos-de-autismo',
    title: `Casi uno de cada tres trabajos sobre autismo y fotos de la cara está retirado`,
    finding: [
      `En PubMed encontramos ${faces.works} trabajos que usan fotos de la cara para detectar autismo. Las revistas retiraron ${faces.retracted.length}: el ${whole(faces.retracted.length, faces.works)} %.`,
      `En salud mental, las revistas retiran ${each('mente')} de cada 10.000 trabajos. En salud mental con IA retiran ${each('menteIA')}.`,
      'Leímos varios avisos. Se repiten dos motivos: nadie comprobó el diagnóstico de los niños y nadie probó el permiso de las familias.',
      'El problema también llegó a las síntesis: una revista retiró un metaanálisis que incluía tres trabajos retirados y cinco con esas fotos.',
    ],
    from: ['plos-retraction-2025', 'bmc-retraction-2025', 'transmitter-2025'],
    known: {
      text: 'La prensa científica ya contó el retiro de 38 trabajos de una editorial. Una revisión de 171 estudios ya dijo que los de fotos dependen de pocas bases públicas. No encontramos publicada la proporción ni la comparación con otros temas.',
      from: ['transmitter-2025', 'bekele-2027'],
    },
    limits: [
      `Son ${faces.works} trabajos: el valor real puede estar entre ${low} y ${high} %.`,
      'PubMed tarda en marcar los retiros y no incluye muchos congresos de ingeniería.',
      'Las revistas buscaron estos trabajos uno por uno. En otros temas puede haber errores que nadie buscó.',
    ],
    study: {
      question: '¿Cuántas revisiones y guías citan todavía trabajos retirados sobre autismo y fotos?',
      design: 'Seguir las citas de cada trabajo retirado y leer en qué síntesis entró y qué cambia sin él.',
      data: 'PubMed, OpenAlex, Crossref y Retraction Watch, que son públicos.',
      size: 'Trabajo final de grado',
    },
  },
  {
    id: 'valor-de-un-aviso',
    title: 'La cifra del resumen no es la que vería un pediatra',
    finding: [
      'Un estudio de una app para detectar autismo informa en su resumen que 40,6 % de los avisos son correctos.',
      'Su propia tabla da otra cifra para la población general, donde tiene autismo 1 de cada 44 niños: 8,8 %.',
      `Hicimos la cuenta con sus datos. De 1.000 niños, la app avisa en ${Math.round(SCREENED.found + SCREENED.alarmed)}. Tienen autismo ${Math.round(SCREENED.found)} de ellos: ${decimal(SCREENED.positive!, 1)} %.`,
      'La tabla da un poco menos. El artículo usa dos frecuencias, 2 % y 1 de cada 44, y eso puede explicar la diferencia.',
      'El artículo compara su 40,6 % con el 14,6 % de un cuestionario medido en consultorios. Son dos frecuencias distintas, así que la comparación favorece a la app.',
    ],
    from: ['perochon-2023'],
    known: {
      text: 'La cifra de 8,8 % está en la tabla del propio estudio. Que el valor de un aviso cambia con la frecuencia se sabe hace décadas. En PubMed y Europe PMC no encontramos un comentario que señale esta comparación.',
      from: ['perochon-2023'],
    },
    limits: [
      'Estas cifras comparan con niños de desarrollo típico. Con todos los niños sin autismo, la tabla da 32,5 % y 8,2 %.',
      'La cuenta supone que la app acierta igual en la población general. Puede acertar más o menos.',
      'Un aviso sin autismo no es siempre inútil: el niño puede tener otro retraso que necesita ayuda.',
      'Con el cuestionario y la app juntos, la misma tabla da 19,7 % en la población.',
    ],
    study: {
      question: '¿Cuántos resúmenes sobre IA diagnóstica en salud mental dan un valor predictivo sin decir con qué frecuencia se calculó?',
      design: 'Leer los resúmenes de nuestro mapa que dan sensibilidad y especificidad, y rehacer la cuenta con la frecuencia real.',
      data: 'Nuestro archivo de estudios, que es público.',
      size: 'Trabajo final de grado o de especialización',
    },
  },
  {
    id: 'mirar-y-mostrar',
    title: 'La IA que mira tiene programas y casi no tiene ensayos. La realidad aumentada, al revés',
    finding: [
      `Encontramos ${READINGS.length} trabajos que prueban un programa que mira a la persona. El resumen de ${outside} cuenta una prueba en otro lugar, en la atención o con personas nuevas.`,
      `Encontramos ${TRIED.shown.length} pruebas de realidad aumentada con personas. ${shownRandom} tienen grupos sorteados y ${shownAi} usan IA.`,
      'Ningún trabajo del mapa une las tres cosas: realidad aumentada, IA y sorteo.',
      'A mano encontramos uno que une las tres, con gafas que reconocen gestos y 71 niños con autismo.',
      'La visión aumentada que cura, con una cámara que entiende a la persona y una imagen que se adapta, es todavía una idea por probar.',
    ],
    from: ['voss-2019'],
    known: {
      text: 'Una revisión ya contó 13 estudios de realidad aumentada para tratar la ansiedad, 6 con sorteo. Otra, sobre IA y realidad virtual, ya pidió ensayos que comparen usarla con no usarla. No encontramos la comparación entre los dos campos.',
      from: ['grimaldos-ar-revision-2025', 'bergsnev-ia-exposicion-vr-2026'],
    },
    limits: [
      'La búsqueda dejó afuera por lo menos un ensayo. Puede haber otros.',
      'Leímos resúmenes: un estudio puede haber hecho una prueba externa y no contarlo ahí.',
    ],
    study: {
      question: '¿Una exposición que se adapta con IA ayuda más que la misma exposición con pasos fijos?',
      design:
        'Ensayo con sorteo. Los dos grupos usan el mismo teléfono y la misma cantidad de sesiones. Sólo cambia quién decide el paso siguiente.',
      data: 'Personas con fobia a un animal pequeño, con aprobación de un comité de ética.',
      size: 'Tesis de maestría para un piloto, doctorado para el ensayo',
    },
  },
  {
    id: 'de-donde-sale-la-etiqueta',
    title: 'El acierto más alto aparece donde nadie comprobó el diagnóstico',
    finding: [
      `En ${clinical.works} trabajos hechos con personas diagnosticadas por profesionales, el acierto del medio es ${decimal(clinical.median, 1)} %.`,
      `En ${photos.works} trabajos hechos con fotos de internet, el acierto del medio es ${decimal(photos.median, 1)} %.`,
      `Las revistas retiraron ${photos.retracted} de esos ${photos.works}. Sin los retirados quedan ${standingPhotos.works}, con un acierto del medio de ${decimal(standingPhotos.median, 1)} %.`,
      'Una explicación posible: el programa aprende de la foto y no de la persona. En las fotos de autismo, un programa entrenado con la cara tapada acertó 0,776.',
    ],
    from: ['molchanova-2026'],
    known: {
      text: 'En neuroimagen ya se sabe que los estudios chicos dan aciertos más altos: con muestras de 20 personas aparecieron aciertos de hasta 95 %, y con 1.868 personas fue 61 %. En los programas que miran a la persona no encontramos ninguna de las dos cuentas.',
      from: ['flint-tamano-muestra-2021'],
    },
    limits: [
      `Son sólo ${photos.works} trabajos con fotos de internet, y ${photos.retracted} están retirados. Sus resultados no son confiables.`,
      `Ninguno de ellos dice en el resumen cuántas personas estudió. No sabemos si el tamaño explica una parte. En los ${sizeAndAccuracy.works} trabajos que dicen las dos cifras, la correlación entre tamaño y acierto es ${decimal(sizeAndAccuracy.correlation)}.`,
      'Los estudios tratan condiciones distintas. Separar autismo de desarrollo típico puede ser más fácil que medir depresión.',
      'El acierto sale del resumen, donde los autores suelen poner su mejor cifra.',
    ],
    study: {
      question: '¿Cuánto acierta un modelo que sólo ve datos de la grabación, como la luz, el tamaño del archivo o el fondo?',
      design: 'Entrenar ese modelo simple en las bases públicas y compararlo con las cifras publicadas.',
      data: 'Bases públicas de video de depresión y de autismo que tengan permiso de uso.',
      size: 'Tesis de maestría en ingeniería o en datos',
    },
  },
  {
    id: 'la-grabacion-y-no-la-persona',
    title: 'En varias señales aparece el mismo error: el programa reconoce la grabación',
    finding: [
      'En resonancias de 5.365 personas, el acierto para depresión bajó de cerca de 62 % a cerca de 52 % al quitar la diferencia entre equipos.',
      'En un archivo público de ondas cerebrales, el tamaño del archivo solo acertó 0,9046. El modelo que miraba el cerebro acertó 0,9158.',
      'En video, un programa daba mucho peso a los auriculares y al micrófono, no sólo a la cara.',
      'Proponemos un control simple para toda señal: un modelo que sólo vea datos de la grabación. Si acierta casi igual, el resultado no prueba nada sobre el trastorno.',
    ],
    from: ['belov-enigma-depresion-2024', 'yuen-eeg-formato-2026', 'expresso-ai-shortcut-2026'],
    known: {
      text: 'Cada caso está publicado por separado, y el estudio de ondas cerebrales ya pide revisar el formato de los archivos. No encontramos la misma regla propuesta para imagen, voz y video a la vez. Otro estudio, con resonancias de esquizofrenia, mantuvo un acierto alto en una base que no había visto.',
      from: ['yuen-eeg-formato-2026', 'zhang-esquizofrenia-3d-2023'],
    },
    limits: [
      'Elegimos casos que muestran el error. No sabemos cuántos estudios lo tienen.',
      'El caso del micrófono es una observación de los autores, sin un experimento que lo pruebe.',
    ],
    study: {
      question: '¿En cuántas bases públicas de salud mental acierta un modelo que no ve a la persona?',
      design: 'Aplicar el mismo control a todas las bases con permiso de uso y publicar una tabla.',
      data: 'Bases públicas de voz, video, ondas cerebrales e imagen.',
      size: 'Tesis de maestría',
    },
  },
  {
    id: 'el-efecto-se-apaga',
    title: 'En la psicosis, parte del efecto de las terapias con visor o avatar se pierde en pocos meses',
    finding: [
      'Visor para la evitación: había diferencia a las 6 semanas y ya no a las 26.',
      'Terapia con avatar para las voces: la diferencia en el malestar estaba a las 16 semanas y ya no a las 28.',
      'Visor para la paranoia: la ventaja al terminar no seguía a los 3 meses.',
      'Tres equipos distintos vieron lo mismo. Entonces la próxima pregunta no es si funciona al terminar. Es qué lo mantiene.',
    ],
    from: ['freeman-gamechange-2022', 'garety-avatar2-2024', 'van-der-stouwe-vr-tcc-2025'],
    known: {
      text: 'Un metaanálisis de la terapia con avatar ya muestra que el efecto baja de -0,40 a -0,25. La guía inglesa de un visor dice que falta evidencia sobre cuánto dura. No encontramos los tres ensayos leídos juntos por su duración.',
      from: ['opper-avatar-metaanalisis-2026', 'nice-htg701-gamechange-2023'],
    },
    limits: [
      'Algunas mejoras duraron. La versión larga del avatar bajó la frecuencia de las voces también a las 28 semanas. Con el visor, quienes evitaban más mantuvieron la mejora a las 26 semanas.',
      'Que una diferencia deje de ser significativa no prueba que el efecto sea cero.',
      'El otro grupo también puede mejorar con el tiempo y acercarse.',
      'Elegimos tres ensayos entre los que leímos. No hicimos una revisión sistemática.',
    ],
    study: {
      question: '¿Una sesión de refuerzo cada mes mantiene la mejora?',
      design: 'Ensayo con sorteo después de una terapia con visor: refuerzo contra seguimiento habitual, con medidas hasta el año.',
      data: 'Un servicio de salud mental, con aprobación de un comité de ética.',
      size: 'Tesis de doctorado',
    },
  },
  {
    id: 'elegir-o-avisar',
    title: 'El cálculo tiene mejores pruebas cuando elige un tratamiento que cuando avisa de un riesgo',
    finding: [
      'Dos ensayos en que un cálculo ayudó a elegir el tratamiento de la depresión dieron un beneficio en su medida principal.',
      'Un programa que avisa del riesgo de suicidio se asoció con menos intentos registrados. No hubo sorteo y no se vio una diferencia en las muertes.',
      'El seguimiento con el teléfono en el trastorno bipolar no bajó las reinternaciones.',
      'Una explicación posible: elegir un tratamiento cambia lo que recibe toda persona. Un aviso sólo sirve si alguien responde.',
    ],
    from: ['cipriani-petrushka-2026', 'delgadillo-atencion-estratificada-2022', 'mccarthy-reach-vet-2021', 'faurholt-radmis-2021'],
    known: {
      text: 'Cada resultado está publicado. Una revisión de 53 estudios ya concluyó que los avisos de riesgo no alcanzan para decidir a quién atender primero. No encontramos una comparación entre elegir y avisar.',
      from: ['spittal-suicidio-algoritmos-2025'],
    },
    limits: [
      'El programa de avisos se asoció con menos intentos. Ese dato va en contra de nuestra idea.',
      'Comparamos estudios con preguntas, medidas y tamaños distintos. Es sólo una hipótesis.',
      'Un tercer ensayo que elegía tratamiento no encontró diferencia en su medida principal.',
      'La muerte es un hecho poco frecuente: hacen falta muchísimas personas para ver un cambio.',
    ],
    study: {
      question: '¿Qué gana un servicio uruguayo con un cálculo que ayude a elegir el tratamiento de la depresión?',
      design: 'Primero, ver si el cálculo acierta con datos locales. Después, un ensayo con sorteo.',
      data: 'Historias clínicas de un prestador, con permiso y sin datos que identifiquen.',
      size: 'Tesis de maestría para la primera parte',
    },
  },
  {
    id: 'quien-falta',
    title: 'Casi nadie mira si acierta igual con todos, y América Latina casi no está',
    finding: [
      `De ${READINGS.length} trabajos que prueban un programa, ${withFairness} dicen en el resumen si acierta igual en distintos grupos: el ${decimal(percentOf(withFairness, READINGS.length), 1)} %.`,
      `De ${thousands(STUDIES.length)} trabajos del mapa, ${latinIn(STUDIES)} tienen una firma de América Latina: el ${decimal(percentOf(latinIn(STUDIES), STUDIES.length), 1)} %.`,
      'ClinicalTrials.gov es un registro de Estados Unidos con estudios de muchos países. No encontramos ahí ninguno en Uruguay de IA que mira, realidad aumentada, realidad virtual o chatbots en salud mental.',
      'Un programa de afuera llega entonces sin una prueba con personas de acá.',
    ],
    from: [],
    known: {
      text: 'Una revisión de bases de datos clínicas ya dijo que América del Sur casi no aparece. Otra, sobre caras de personas mayores, no encontró ningún estudio de América Latina. La cuenta para los programas que miran es nuestra.',
      from: ['mandal-datasets-clinicos-2025', 'runzer-caras-mayores-2025'],
    },
    limits: [
      'PubMed incluye pocas revistas de América Latina.',
      'El resumen puede callar un análisis por grupos que está en el texto.',
      'Un ensayo uruguayo puede estar en otro registro.',
    ],
    study: {
      question: '¿Acierta en Uruguay una herramienta que ya se vende en otro país?',
      design: 'Usar la herramienta y la evaluación de un especialista en las mismas personas, sin que uno vea el resultado del otro.',
      data: 'Un servicio de salud, con consentimiento escrito y comité de ética.',
      size: 'Tesis de maestría o de especialidad',
    },
  },
];
