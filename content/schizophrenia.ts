import type { Dataset } from './ai-thesis-uruguay';
import type { Proposal } from './ai-thesis';
import type { Said } from './ai-uses';

/*
 * What was studied about cameras, microphones and artificial intelligence to notice signs of schizophrenia, for whoever
 * thinks of a thesis about it. Each `Said` names its sources (`content/ai-sources.json`), with the words that prove it. The
 * list of studies is `content/schizophrenia-studies.json`, and no figure of it is typed here. What to do is our advice.
 */
export const SCHIZOPHRENIA_CHECKED_ON = '2027-01-01';

/** What a recording lets a program measure. */
export const SIGNALS = {
  cara: 'La cara',
  mirada: 'La mirada',
  cuerpo: 'El cuerpo',
  voz: 'El sonido de la voz',
  lenguaje: 'Las palabras',
} as const;
export type Signal = keyof typeof SIGNALS;
export const signalKeys = Object.keys(SIGNALS) as Signal[];

export const SIGNAL_FACTS: Record<Signal, { measures: string; said: Said[] }> = {
  cara: {
    measures: 'Cuánto y cuándo se mueven la boca, las mejillas y las cejas.',
    said: [
      {
        text: 'Una revisión reunió 17 estudios de la cara, de 2 a 120 personas cada uno. La mayoría contó mal cómo se hizo.',
        from: ['jiang-cara-revision-2022'],
      },
      {
        text: 'Un programa separó la esquizofrenia del trastorno bipolar con la cara y la voz juntas. El AUC fue 0,73.',
        from: ['birnbaum-cara-voz-2022'],
      },
      {
        text: 'En la vida diaria, 33 personas con esquizofrenia mostraron emociones comparables a las de 31 personas sin el trastorno. Eran pacientes estables, y muchos no tenían síntomas negativos graves.',
        from: ['cowan-blunted-affect-2022'],
      },
    ],
  },
  mirada: {
    measures: 'Cómo los ojos siguen un punto, saltan de un lugar a otro o recorren una imagen.',
    said: [
      {
        text: 'Un estudio grande separó a personas con psicosis de personas sanas por cómo los ojos siguen un punto. En otros grupos acertó entre 58 y 66 %. Al azar se acierta la mitad de las veces.',
        from: ['meyhoefer-mirada-2024'],
      },
      {
        text: 'Otro estudio separó la esquizofrenia de la depresión, del trastorno bipolar y de personas sanas. El AUC fue 0,85.',
        from: ['st-clair-mirada-2022'],
      },
      {
        text: 'Una parte del seguimiento con los ojos empeoró después de empezar un antipsicótico. Otra parte no cambió.',
        from: ['lencer-mirada-remedio-2008'],
      },
    ],
  },
  cuerpo: {
    measures: 'Cuánto se mueven la cabeza y el torso, o cómo camina la persona.',
    said: [
      {
        text: 'Los resultados no coinciden. En jóvenes en riesgo, un estudio vio más movimiento del cuerpo y ninguna diferencia en la cabeza.',
        from: ['dean-cuerpo-2018'],
      },
      {
        text: 'Otro estudio, también con personas en riesgo, vio menos movimiento de la cabeza.',
        from: ['lopes-rocha-cuerpo-2022'],
      },
      {
        text: 'Un teléfono grabó cómo caminaban 100 personas con esquizofrenia y 35 sanas. Sus autores dicen que no prueba que sirva para diagnosticar.',
        from: ['lee-marcha-2026'],
      },
    ],
  },
  voz: {
    measures: 'Las pausas, la velocidad, el tono y la fuerza. No mira qué dice la persona.',
    said: [
      {
        text: 'Un metaanálisis juntó datos de 1254 pacientes. Lo que más cambió fue el tiempo hablado, la velocidad y las pausas.',
        from: ['parola-voz-metaanalisis-2020'],
      },
      {
        text: 'Al comparar cuatro idiomas, sólo dos diferencias aparecieron en general, y fueron chicas. El tono varía menos y cada tramo de habla dura más.',
        from: ['parola-voz-idiomas-2023'],
      },
      {
        text: 'Otro trabajo tuvo en cuenta la tarea y los datos de cada persona. Así no quedaron diferencias importantes entre 309 pacientes y 117 personas sanas.',
        from: ['cohen-voz-2016'],
      },
    ],
  },
  lenguaje: {
    measures: 'Cuánto dice la persona, qué palabras usa y cómo une las ideas. Primero hay que pasar el audio a texto.',
    said: [
      {
        text: 'En 2015, un programa acertó en los 34 jóvenes en riesgo que estudió. Sólo 5 de ellos tuvieron después una psicosis.',
        from: ['bedi-habla-2015'],
      },
      {
        text: 'En 2018 el equipo armó otro programa con 59 jóvenes de otra ciudad. Acertó en 83 % de ellos y en 79 % de los jóvenes del primer estudio.',
        from: ['corcoran-habla-2018'],
      },
      {
        text: 'El programa reconoció a 3 de los 5 que tuvieron una psicosis. Según nuestra cuenta, ese 79 % engaña. Decir siempre que no habría acertado más veces.',
        from: ['corcoran-habla-2018'],
      },
      {
        text: 'Los estudios no coinciden en qué buscar. Uno de 2026 encontró ideas más parecidas entre sí en los pacientes, no menos. Todavía no lo revisaron otros especialistas.',
        from: ['nikzad-similitud-2026'],
      },
    ],
  },
};
/** What happens when a program uses several of them at once. */
export const TOGETHER: Said[] = [
  {
    text: 'Sumar señales no siempre suma acierto. En un estudio, agregar las palabras al sonido de la voz mejoró el resultado sólo un poco.',
    from: ['ben-moshe-voz-texto-2024'],
  },
];

/** What makes a program look right when it is not, and what to do about each one. */
export const TRAPS: { title: string; said: Said; avoid: string }[] = [
  {
    title: 'El remedio',
    said: {
      text: 'Con el habla de 41 pacientes, un análisis distinguió entre dos grupos de antipsicóticos. La sensibilidad fue de 80,0 % y la especificidad de 76,5 %.',
      from: ['de-boer-antipsicoticos-2020'],
    },
    avoid: 'Anotá el remedio y la dosis de cada persona. Después probá si tu programa adivina eso.',
  },
  {
    title: 'Comparar sólo con personas sanas',
    said: {
      text: 'En un metaanálisis del habla, la sensibilidad fue 0,804 contra personas sanas. Contra otros pacientes, o contra grupos mezclados, fue 0,637. Son sólo 3 estudios.',
      from: ['tang-habla-metaanalisis-2026'],
    },
    avoid: 'Sumá personas con depresión o trastorno bipolar. Esa es la duda real en una consulta.',
  },
  {
    title: 'Cámaras o lugares distintos',
    said: {
      text: 'Un estudio tomó las caras de pacientes con teléfonos en un hospital. Las caras de personas sanas salieron de otro archivo.',
      from: ['zhao-cara-privacidad-2026'],
    },
    avoid:
      'Grabá a todos en el mismo lugar, con el mismo equipo y la misma tarea. Si no, el programa puede aprender a reconocer la cámara.',
  },
  {
    title: 'La misma persona dos veces',
    said: {
      text: 'Un estudio cortó cada video en partes. Partes de una misma persona podían quedar en el entrenamiento y en la prueba.',
      from: ['lee-marcha-2026'],
    },
    avoid: 'Cada persona va entera al entrenamiento o entera a la prueba.',
  },
  {
    title: 'El idioma',
    said: {
      text: 'Los programas de voz que aprendieron en un idioma rindieron bastante peor en otro.',
      from: ['parola-voz-modelos-2026'],
    },
    avoid: 'Un resultado en inglés no vale para el español de Uruguay. Hay que volver a probarlo.',
  },
  {
    title: 'La edad',
    said: {
      text: 'En el estudio de la marcha, las personas sanas eran bastante más jóvenes que los pacientes.',
      from: ['lee-marcha-2026'],
    },
    avoid: 'Elegí dos grupos parecidos en edad, sexo y años de estudio.',
  },
  {
    title: 'El tono de piel',
    said: {
      text: 'En un estudio, los videos de personas negras tuvieron menos probabilidad de poder analizarse que los de personas blancas.',
      from: ['cowan-video-ambulatorio-2022'],
    },
    avoid: 'Contá cuántos videos no sirvieron y de quiénes eran.',
  },
  {
    title: 'Pocas personas',
    said: {
      text: 'Con 100 personas, el acierto de un programa puede moverse unos 10 puntos para cada lado por azar.',
      from: ['varoquaux-validacion-cruzada-2018'],
    },
    avoid: 'Calculá el margen antes de empezar. Dalo siempre al lado del acierto.',
  },
];
/** Why a warning about somebody at risk is wrong more often than right. */
export const AT_RISK: Said = {
  text: 'En promedio, el 76 % de las personas que cumplen los criterios de riesgo no tuvo una psicosis durante el seguimiento. Ese seguimiento duró entre 6 y 40 meses.',
  from: ['simon-riesgo-2011'],
};

/** What each question is about: the page gives it a drawing. */
export type AskedAbout = 'grabaciones' | 'diagnostico' | 'comparacion' | 'cantidad' | 'programa' | 'guardado' | 'aviso' | 'empresa';
/** What to ask whoever offers the thesis, before a yes. */
export const BEFORE_YES: { about: AskedAbout; ask: string; why: string }[] = [
  {
    about: 'grabaciones',
    ask: '¿Las grabaciones ya existen?',
    why: 'Pedí ver el consentimiento que firmó cada persona. Tiene que permitir este uso, no sólo la atención.',
  },
  {
    about: 'diagnostico',
    ask: '¿Quién hizo el diagnóstico, y cómo?',
    why: 'Lo mejor es una entrevista estructurada, hecha por alguien que no ve el resultado del programa.',
  },
  {
    about: 'comparacion',
    ask: '¿Con quién se compara?',
    why: 'Si son sólo personas sanas, el trabajo no responde la duda de una consulta.',
  },
  { about: 'cantidad', ask: '¿Cuántas personas hay?', why: 'Preguntá por personas, no por videos ni por minutos.' },
  {
    about: 'programa',
    ask: '¿Quién se ocupa del programa?',
    why: 'Hace falta alguien con experiencia en datos. Que su tiempo esté escrito en el proyecto.',
  },
  {
    about: 'guardado',
    ask: '¿Dónde se guardan los videos y cuándo se borran?',
    why: 'Una cara identifica a la persona. Preguntá también quién puede ver los videos.',
  },
  {
    about: 'aviso',
    ask: '¿Qué pasa si el programa marca a alguien?',
    why: 'Tiene que estar decidido quién se lo dice, cuándo y qué atención recibe.',
  },
  {
    about: 'empresa',
    ask: '¿Hay una empresa o un producto detrás?',
    why: 'Acordá por escrito quién firma y que podés publicar aunque el resultado sea malo.',
  },
];

/** From the one that asks for the least to the one that asks for the most. */
export const SCHIZOPHRENIA_IDEAS: Proposal[] = [
  {
    id: 'poner-al-dia-la-revision',
    level: 'Grado',
    title: 'Poner al día la revisión sobre la cara',
    question: '¿Cómo se probaron desde 2022 los programas que miran la cara, la mirada o el cuerpo?',
    how: 'Partí de nuestra lista. Repetí la búsqueda en otras bases. Leé los textos enteros con otra persona y una guía de calidad.',
    suits: 'La última revisión dedicada a la cara que encontramos llega a 2021. No necesitás pacientes, cámaras ni datos personales.',
    risk: 'Nuestra lista sale sólo de PubMed y de los resúmenes. Falta lo que se publica en congresos de ingeniería.',
  },
  {
    id: 'medir-el-habla-de-aca',
    level: 'Grado o maestría',
    title: 'Medir el habla en español de Uruguay',
    question: '¿Cambian las medidas del habla si el audio lo pasa a texto un programa y no una persona?',
    how: 'Grabá a voluntarios sin diagnóstico. Pasá el audio a texto de las dos formas. Compará pausas, cantidad de palabras y unión entre ideas.',
    suits: 'Un equipo de Chile hizo algo parecido con 16 entrevistas en español. Te sirve de modelo.',
    risk: 'Un resultado con voluntarios no dice nada sobre la esquizofrenia. Es un primer paso para estudiarla después.',
  },
  {
    id: 'se-puede-grabar',
    level: 'Maestría o especialidad médica',
    title: 'Saber si se puede grabar en un servicio',
    question: '¿Cuántas personas aceptan que las graben, y cuántas de esas grabaciones sirven?',
    how: 'Usá el protocolo internacional de esta página. Contá quién acepta, quién abandona, qué molesta y cuántos minutos sirven.',
    suits: 'Alcanza con un solo servicio. Deja listo el camino para un estudio más grande.',
    risk: 'Si invita quien atiende, la persona puede sentir que no puede decir que no. Que invite otro.',
  },
  {
    id: 'remedio-o-trastorno',
    level: 'Maestría o especialidad médica',
    title: 'El remedio o el trastorno',
    question: '¿El programa reconoce la esquizofrenia, o reconoce el efecto del antipsicótico?',
    how: 'Grabá a cada persona con la misma tarea. Anotá remedio, dosis y movimientos involuntarios. Probá si la cámara adivina la dosis.',
    suits: 'Se puede hacer en un servicio que ya atiende a estas personas. El resultado sirve tanto si acierta como si no.',
    risk: 'Nunca se cambia un tratamiento para el estudio. Necesitás un permiso para usar la historia clínica.',
  },
  {
    id: 'separar-diagnosticos',
    level: 'Doctorado',
    title: 'Separar la esquizofrenia de otros diagnósticos',
    question: '¿Distingue el programa entre esquizofrenia, trastorno bipolar y depresión, con personas de otro centro?',
    how: 'Sumá dos servicios o más. Grabá igual en todos. Entrená el programa con uno y probalo con el otro.',
    suits: 'Es la duda de una consulta. Encontramos muy pocos estudios que la prueben con personas de otro centro.',
    risk: 'Pide muchas personas y varios años. Una tesis de grado no alcanza.',
  },
];
export const SCHIZOPHRENIA_ADVICE = [
  'Si empezás de cero, elegí una de las dos primeras. Ninguna graba a pacientes.',
  'Si trabajás en un servicio, empezá por saber si se puede grabar.',
  'No propongas «detectar esquizofrenia» en una tesis corta. Proponé medir una señal, o probar qué puede engañar al programa.',
];

/** How to record. What has a source is what an international project does; the rest is ours. */
export const RECORDING: { title: string; steps: string[]; why?: Said }[] = [
  {
    title: 'Imagen',
    steps: ['Usá la misma cámara, la misma luz y la misma distancia con todos.', 'Que se vea la cara entera de frente.'],
    why: { text: 'El proyecto AMP SCZ graba a 25 cuadros por segundo.', from: ['amp-scz-grabacion-2025'] },
  },
  {
    title: 'Sonido',
    steps: ['Poné un micrófono a cada persona.', 'Guardá un archivo de audio para cada una. Así el programa no mezcla las voces.'],
    why: {
      text: 'AMP SCZ recomienda un micrófono para cada persona. Guarda un archivo por cada voz. Después los pasa a WAV a 44,1 kHz para analizarlos.',
      from: ['amp-scz-grabacion-2025'],
    },
  },
  {
    title: 'Conversación',
    steps: ['Hacé las mismas preguntas abiertas, en el mismo orden.', 'Anotá la hora, el remedio y la dosis.'],
  },
  {
    title: 'Identidad',
    steps: ['No digas el nombre de la persona durante la grabación.', 'Guardá aparte la lista que une cada número con un nombre.'],
    why: { text: 'AMP SCZ usa un número de estudio en lugar del nombre.', from: ['amp-scz-grabacion-2025'] },
  },
  {
    title: 'Control',
    steps: ['Revisá cada archivo el mismo día.', 'Anotá los que no sirven y por qué. Esa cifra también es un resultado.'],
    why: {
      text: 'AMP SCZ revisa la duración, el volumen y cuántas caras se ven en cada video.',
      from: ['amp-scz-grabacion-2025'],
    },
  },
];

export const SCHIZOPHRENIA_DATASETS: Dataset[] = [
  {
    name: 'PsychosisBank',
    has: 'Habla de personas con psicosis en varios idiomas',
    access: 'Sólo para miembros. Hay que pedir el ingreso en su página',
    flaw: 'Su página dice que las transcripciones todavía no se pueden analizar, sólo mirar',
    from: 'psychosisbank-pagina',
  },
  {
    name: 'DISCOURSE in Psychosis',
    has: 'Audio y texto de 109 pacientes con psicosis, 58 de ellos con esquizofrenia, y 60 personas sanas. A los 12 meses volvieron 92 pacientes',
    access: 'Lo aprueba un comité, para investigar y sin fines comerciales',
    flaw: 'Está en inglés y no trae video',
    from: 'discourse-habla-2026',
  },
  {
    name: 'EMS',
    has: 'Movimientos de los ojos de 104 personas con esquizofrenia y 104 sanas al mirar 100 imágenes',
    access: 'Se baja desde la página del proyecto',
    flaw: 'No trae video de la cara. La página no dice con qué permiso se puede usar',
    from: 'ems-pagina',
  },
  {
    name: 'AMP SCZ',
    has: 'Entrevistas grabadas de personas en riesgo de psicosis, en varios idiomas. Uno es el español',
    access: 'Se pide al archivo de datos del NIMH, el instituto de salud mental de Estados Unidos',
    flaw: 'No entregan el video original, salvo con un acuerdo especial. Lo común es recibir medidas de la cara y la voz ya calculadas',
    from: 'amp-scz-grabacion-2025',
  },
];

export const SPEECH_IN_SPANISH: Said = {
  text: 'Entre los grupos de PsychosisBank hay uno que habla español, de Santander, y otro que habla portugués.',
  from: ['psychosisbank-corpus'],
};

/** What was done in Uruguay and close to it. */
export const NEARBY: { id: string; place: string; said: Said[] }[] = [
  {
    id: 'cerca-uruguay',
    place: 'Uruguay',
    said: [
      {
        text: 'Un equipo de la Facultad de Ciencias estudió el desorden del habla en la esquizofrenia con modelos de computadora. Publicó en 2007, 2011 y 2014. Son sobre todo trabajos teóricos. Sus resúmenes no dicen que usen habla de Uruguay.',
        from: ['mizraji-habla-2007', 'cabana-discurso-2011', 'valle-lisboa-lenguaje-2014'],
      },
    ],
  },
  {
    id: 'cerca-chile',
    place: 'Chile',
    said: [
      {
        text: 'Un programa separó a personas con esquizofrenia crónica de personas sanas por su habla en español. El acierto fue de 80,97 %. Las personas sanas tenían más años de estudio, y eso pudo influir.',
        from: ['figueroa-espanol-2022'],
      },
      {
        text: 'El programa Whisper pasó a texto entrevistas psiquiátricas en español, con un error de 7,80 % de las palabras.',
        from: ['garcia-molina-whisper-2025'],
      },
    ],
  },
  {
    id: 'cerca-brasil',
    place: 'Brasil',
    said: [
      {
        text: 'Un programa separó por la cara a 58 personas en riesgo de 70 sanas. El acierto fue de 85 %, promediado entre los dos grupos. Se probó sólo con partes de esas mismas personas.',
        from: ['loch-cara-riesgo-2023'],
      },
      {
        text: 'Un equipo analizó videos de 50 personas en riesgo y las siguió 22,8 meses en promedio. De ellas, 29 tuvieron un trastorno psiquiátrico y sólo 9 una psicosis. La cara anticipó cualquier trastorno con 66 % de sensibilidad y 76 % de especificidad.',
        from: ['loch-cara-seguimiento-2026'],
      },
      {
        text: 'Un programa separó a 8 personas con esquizofrenia de 8 con manía por la forma de unir las palabras. Son muy pocas personas.',
        from: ['mota-grafos-2012'],
      },
    ],
  },
  {
    id: 'cerca-varios-paises',
    place: 'Varios países',
    said: [
      {
        text: 'Diez centros del mundo, uno de ellos en Chile, juntaron la voz de 453 pacientes.',
        from: ['he-habla-diez-centros-2026'],
      },
    ],
  },
];
/** The permissions are in the page of the thesis: here goes what a recording adds to them. */
export const RECORDING_LAW: Said[] = [
  {
    text: 'Un dato sobre la salud es un dato sensible. La ley pide el consentimiento expreso y escrito de la persona.',
    from: ['uy-ley-18331-2008'],
  },
  {
    text: 'La ley también permite usarlo para investigar si se separa de la identidad de la persona. Con una cara a la vista, entendemos que no está separado.',
    from: ['uy-ley-18331-2008'],
  },
  {
    text: 'Si tratás datos de un grupo en situación de especial vulnerabilidad, antes hay que hacer una evaluación de impacto.',
    from: ['decreto-64-2020-eipd'],
  },
];
/** Nothing of this is ready to be used with patients. */
export const NOT_READY: Said = {
  text: 'Una revisión de 2026 no encontró ninguna herramienta de análisis del lenguaje validada para detectar riesgo de psicosis en la atención habitual.',
  from: ['lee-riesgo-lenguaje-2026'],
};
export const SCHIZOPHRENIA_UNKNOWNS = [
  'No encontramos un estudio que grabe en video a personas con esquizofrenia en Uruguay.',
  'No encontramos un banco abierto con videos de la cara de personas con diagnóstico confirmado.',
  'No encontramos un programa probado con el español de Uruguay.',
  'Buscamos en PubMed. Una tesis, un congreso de ingeniería o una revista que PubMed no guarda puede cambiar estas respuestas.',
];
