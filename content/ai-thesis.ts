import type { Said } from './ai-uses';

/*
 * How to carry out a thesis about this in Uruguay. The steps and the proposals are a recommendation of ours, made from
 * what went wrong in the studies we read: each `why` carries the source that shows it. No teacher has reviewed them.
 */
export interface Proposal {
  id: string;
  level: string;
  title: string;
  question: string;
  how: string;
  /** What makes it possible here. */
  suits: string;
  /** What can stop it. */
  risk: string;
}
/** From the one that asks for the least to the one that asks for the most. */
export const PROPOSALS: Proposal[] = [
  {
    id: 'rehacer-la-cuenta',
    level: 'Grado',
    title: 'Rehacer la cuenta de los avisos',
    question: '¿Cuántos resúmenes sobre IA diagnóstica dan un valor predictivo sin decir con qué frecuencia lo calcularon?',
    how: 'Bajá nuestro archivo de estudios. Leé los que dan sensibilidad y especificidad. Rehacé la cuenta con la frecuencia real y compará.',
    suits: 'Usa estudios ya publicados. No necesitás pacientes ni datos personales.',
    risk: 'Otra persona tiene que leer una parte sin ver tu respuesta. Sin eso, no se sabe si clasificaste bien.',
  },
  {
    id: 'escuchar-antes',
    level: 'Grado o especialización',
    title: 'Qué piensan pacientes, familias y equipos',
    question: '¿En qué condiciones aceptarían una cámara, una app o un chatbot en la atención de salud mental?',
    how: 'Hacé entrevistas o grupos con las tres partes por separado. Sumá a una persona usuaria al equipo que escribe las preguntas.',
    suits: 'No depende de un programa ni de un equipo caro. En Uruguay no encontramos un estudio así.',
    risk: 'Si invita quien atiende, la persona puede sentir que no puede decir que no. Que invite otro.',
  },
  {
    id: 'control-de-la-grabacion',
    level: 'Maestría en datos o ingeniería',
    title: 'El modelo que no ve a la persona',
    question: '¿Cuánto acierta un modelo que sólo ve la luz, el fondo, la duración o el tamaño del archivo?',
    how: 'Elegí dos bases públicas con permiso de uso. Entrená un modelo simple con datos de la grabación. Comparalo con lo publicado.',
    suits: 'Los datos ya existen. El resultado sirve tanto si acierta como si no.',
    risk: 'El permiso de una base puede demorar o no llegar. Pedilo antes de inscribir el proyecto.',
  },
  {
    id: 'probar-aca',
    level: 'Maestría o especialidad médica',
    title: 'Probar acá una herramienta de afuera',
    question: '¿Acierta con pacientes de Uruguay una herramienta que ya se publicó en otro país?',
    how: 'Las mismas personas pasan por la herramienta y por la evaluación de un especialista. Ninguno de los dos ve el resultado del otro.',
    suits: 'Es lo que más falta: no encontramos ninguna prueba de este tipo en el país.',
    risk: 'Necesita el acuerdo de un servicio y de quien hizo la herramienta. Conseguí los dos por escrito.',
  },
  {
    id: 'exposicion-con-telefono',
    level: 'Maestría en psicología',
    title: 'Exposición con el teléfono',
    question: '¿Es posible tratar una fobia a un animal pequeño con realidad aumentada en un servicio uruguayo?',
    how: 'Empezá por un piloto: cuántas personas aceptan, cuántas terminan y qué molestias tienen. No midas todavía si funciona.',
    suits: 'Un teléfono alcanza. Hay ensayos de otros países para copiar los pasos.',
    risk: 'Un piloto chico no prueba que el tratamiento sirva. Decilo en el título.',
  },
  {
    id: 'paso-fijo-o-paso-con-ia',
    level: 'Doctorado',
    title: 'Pasos fijos contra pasos que decide la IA',
    question: '¿Ayuda más una exposición que se adapta con IA que la misma exposición con pasos fijos?',
    how: 'Ensayo con sorteo. Los dos grupos usan el mismo equipo y las mismas sesiones. Medí al terminar, a los seis meses y al año.',
    suits: 'Es una pregunta abierta en el mundo entero. Una red de varios países puede sumar personas.',
    risk: 'Con pocas personas, un ensayo así no responde nada. Hacelo sólo si el piloto salió bien.',
  },
];
/** The one we would begin with, and why. */
export const ADVICE = [
  'Si empezás de cero, elegí una pregunta que puedas responder sin juntar datos nuevos de pacientes.',
  'Si trabajás en un servicio, elegí probar acá una herramienta de afuera. Es lo que más falta.',
  'Si tenés que elegir entre un modelo nuevo y una prueba honesta de uno viejo, elegí la prueba.',
];

export interface Step {
  title: string;
  steps: string[];
  why?: Said;
}
export const STEPS: Step[] = [
  {
    title: 'Elegí una decisión antes que una tecnología',
    steps: ['Escribí quién va a decidir algo distinto con tu resultado, y cuándo.', 'Si nadie cambiaría nada, buscá otra pregunta.'],
    why: {
      text: 'De 308 modelos de psiquiatría, casi ninguno tuvo una evaluación formal de su utilidad en la clínica.',
      from: ['meehan-modelos-psiquiatria-2022'],
    },
  },
  {
    title: 'Armá el equipo',
    steps: [
      'Sumá a un clínico, a alguien que sepa de datos y a una persona que haya vivido el problema.',
      'Pedí el apoyo del servicio por escrito antes de terminar el protocolo.',
      'Anotá quién paga y quién tiene interés en el resultado.',
    ],
    why: {
      text: 'De nueve estudios sobre cámaras con un programa que mide a la persona, ocho declararon un conflicto de interés.',
      from: ['griffiths-revision-vigilancia-2024'],
    },
  },
  {
    title: 'Registrá el plan antes de ver los datos',
    steps: [
      'Publicá la pregunta, la medida principal y el análisis en un registro abierto.',
      'Guardá un grupo de personas aparte. Abrilo una sola vez, al final.',
    ],
    why: {
      text: 'Un equipo registró su plan para detectar riesgo de parálisis cerebral en videos. Dejó 186 bebés aparte hasta el final. El AUC en ellos fue 0,77.',
      from: ['segado-2026'],
    },
  },
  {
    title: 'Pedí los permisos',
    steps: [
      'Presentá el proyecto a un comité de ética acreditado. No contactes a nadie antes de la aprobación.',
      'Hacé una evaluación de impacto si usás IA con datos personales.',
      'Escribí un consentimiento que diga qué se graba, quién lo ve y cuándo se borra.',
      'Con niños, pedí también el acuerdo del niño.',
    ],
  },
  {
    title: 'Calculá cuántas personas necesitás',
    steps: ['Usá la tabla de abajo como primera idea.', 'Confirmá el cálculo con alguien de estadística antes de presentar el proyecto.'],
    why: {
      text: 'Con 100 personas, el acierto de un modelo puede moverse unos 10 puntos para cada lado por azar.',
      from: ['varoquaux-validacion-cruzada-2018'],
    },
  },
  {
    title: 'Conseguí un diagnóstico en el que se pueda confiar',
    steps: [
      'Que lo haga un especialista con una entrevista estructurada, sin ver el resultado del programa.',
      'Que otro especialista repita una parte.',
      'No uses fotos ni videos de internet con una etiqueta que nadie comprobó.',
    ],
    why: {
      text: 'Un metaanálisis sobre autismo fue retirado porque usaba imágenes de internet sin un diagnóstico confirmado.',
      from: ['bmc-retraction-2025'],
    },
  },
  {
    title: 'Separá a las personas antes de entrenar',
    steps: [
      'Una misma persona va entera al entrenamiento o entera a la prueba.',
      'Elegí variables y ajustes sólo con el grupo de entrenamiento.',
      'Si juntás dos bases, comprobá que no repitan personas.',
    ],
    why: {
      text: 'En dos bases de depresión se repetían 189 personas. Con la repetición, un modelo llegaba a 0,797. Sin ella, a 0,569.',
      from: ['hattori-participant-leakage-2026'],
    },
  },
  {
    title: 'Sumá un modelo de control',
    steps: [
      'Entrená un modelo que no vea a la persona: sólo la luz, el fondo, la duración o el tamaño del archivo.',
      'Si acierta casi igual, tu programa puede estar mirando la grabación.',
    ],
    why: {
      text: 'En un archivo público de ondas cerebrales, el tamaño del archivo acertó 0,9046. El modelo que miraba el cerebro, 0,9158.',
      from: ['yuen-eeg-formato-2026'],
    },
  },
  {
    title: 'Probalo en otro lugar',
    steps: ['Usá personas de otro centro, otro momento u otro equipo de grabación.', 'Informá esa cifra primero, aunque sea más baja.'],
    why: {
      text: 'Un equipo de Brasil probó su programa con niños y video nuevos. El AUC cayó a 0,56.',
      from: ['franco-2023'],
    },
  },
  {
    title: 'Contá para quién falla',
    steps: [
      'Informá el resultado por sexo, edad, tono de piel y lugar, con la cantidad de personas.',
      'Si un grupo es chico, decilo y no saques una conclusión.',
      'Contá cuántas personas quedaron sin resultado.',
    ],
    why: {
      text: 'Una app tuvo una especificidad de 53,6 % en 28 niños negros y de 82,7 % en niños blancos.',
      from: ['perochon-2023'],
    },
  },
  {
    title: 'Publicá todo',
    steps: [
      'Dejá abierto el código. No publiques caras, voces ni textos de pacientes.',
      'Publicá también si el programa no acertó. Ese resultado evita que otro repita el camino.',
      'Contale el resultado a quienes participaron.',
    ],
    why: {
      text: 'De 66 trabajos hechos con una misma base de depresión, sólo 5 dieron lo mínimo para poder repetirse.',
      from: ['danylenko-daic-pitfalls-2025'],
    },
  },
];

/** What we would not do, after reading what came of it. */
export const AVOID: Said[] = [
  {
    text: 'Detectar autismo con una colección de fotos de internet. Las revistas retiran esos trabajos.',
    from: ['plos-retraction-2025', 'transmitter-2025'],
  },
  {
    text: 'Predecir el riesgo de suicidio de una persona para decidir si se la atiende. La guía inglesa de autolesiones pide no hacerlo.',
    from: ['mughal-guia-nice-2023'],
  },
  {
    text: 'Entrenar un modelo nuevo con pocas personas e informar sólo el acierto. El error de esa cifra es grande.',
    from: ['varoquaux-validacion-cruzada-2018'],
  },
  {
    text: 'Decir que una cara muestra lo que alguien siente. La relación entre gestos y emociones cambia según la persona y la situación.',
    from: ['barrett-emotional-expressions-2019'],
  },
];
