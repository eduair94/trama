import type { Said } from './ai-uses';

/*
 * What a thesis about this needs in Uruguay: permissions, money, places, data and tools. Everything was read on the page it
 * links on `AI_CHECKED_ON`. Calls for funds open and close: the table says when the last one was, and never that one is open.
 */
export interface Permit {
  title: string;
  steps: string[];
  from: string[];
}
export const PERMITS: Permit[] = [
  {
    title: 'Elegí el comité de ética',
    steps: [
      'Ningún estudio con personas empieza sin la aprobación de un comité acreditado.',
      'Usá el de tu institución. Si no tiene, pedí el de otra.',
      'La lista que publica el Ministerio es de 2020. Confirmá que la acreditación siga vigente.',
    ],
    from: ['decreto-158-2019-requisitos', 'msp-ceii-acreditados-2020'],
  },
  {
    title: 'Registrá el proyecto en el Ministerio de Salud Pública',
    steps: [
      'El trámite no tiene costo. Registrar no es aprobar.',
      'El instructivo del Ministerio dice que los comités piden la constancia de registro.',
      'Preguntale al tuyo cuándo hacerlo. Medicina de la Udelar la pide al presentar. La Universidad Católica registra después de aprobar.',
    ],
    from: [
      'msp-tramite-registro-investigacion-2024',
      'msp-instructivo-registro-2020',
      'fmed-udelar-requisitos-comite',
      'ucu-comite-etica-2026',
    ],
  },
  {
    title: 'Preguntá si tu programa necesita una autorización más',
    steps: [
      'El Ministerio autoriza aparte algunos estudios, como los de un dispositivo o un test diagnóstico nuevo.',
      'Un programa que detecta un trastorno podría entrar ahí. No encontramos una respuesta escrita: consultalo.',
    ],
    from: ['msp-instructivo-registro-2020', 'ucu-comite-etica-2026'],
  },
  {
    title: 'Evaluá el impacto y registrá la base de datos',
    steps: [
      'Hacé la evaluación de impacto antes de juntar datos. Hay una guía por pasos.',
      'Inscribí la base por internet, sin costo. Preguntá si la inscribís vos o tu institución.',
      'No des por anónimo un video: una cara identifica a la persona.',
    ],
    from: ['decreto-64-2020-eipd', 'urcdp-aaip-guia-eipd-2020', 'urcdp-inscripcion-bases', 'urcdp-criterios-disociacion-2017'],
  },
  {
    title: 'Si participan menores de edad',
    steps: [
      'Firman sus representantes legales. El protocolo explica por qué hacen falta menores.',
      'Pedí también el acuerdo del niño o adolescente. Los comités lo piden. Medicina de la Udelar lo pide en mayores de 12 años.',
    ],
    from: ['decreto-158-2019-requisitos', 'fmed-udelar-consentimiento-menores', 'ucu-comite-etica-2026'],
  },
];

export interface Fund {
  name: string;
  who: string;
  last: string;
  gives: string;
  from: string;
  /** The page with the dates, when it is not the same one. */
  call?: string;
}
export const FUNDS: Fund[] = [
  {
    name: 'PAIE, Udelar',
    who: 'Equipos de estudiantes de grado',
    last: '8 de julio al 10 de agosto de 2026',
    gives: 'Hasta $\u00a050.000',
    from: 'csic-paie-bases-2026',
    call: 'csic-paie-2026',
  },
  {
    name: 'Becas de posgrado nacional, ANII',
    who: 'Maestría y doctorado',
    last: '18 de agosto al 30 de setiembre de 2026',
    gives: '$\u00a036.319 o $\u00a059.486 por mes',
    from: 'anii-posgrado-nacional-bases-2026',
    call: 'anii-posgrado-nacional-2026',
  },
  {
    name: 'Finalización de posgrado, Udelar',
    who: 'Quien está por terminar',
    last: 'No encontramos la fecha',
    gives: 'Una beca de 9 meses o un año',
    from: 'cap-becas-finalizacion',
  },
  {
    name: 'Becas a docentes, Udelar',
    who: 'Docentes que hacen un posgrado',
    last: 'No encontramos la fecha',
    gives: 'Una beca de posgrado',
    from: 'cap-becas-docentes',
  },
  {
    name: 'Proyectos de I+D, Udelar',
    who: 'Un equipo con docentes',
    last: '2 de marzo al 27 de abril de 2026',
    gives: 'Depende de las bases',
    from: 'csic-proyectos-id-2026',
  },
];
/** What to know before counting on any of them. */
export const FUND_NOTES: Said[] = [
  { text: 'Iniciación a la Investigación, de la Udelar, no abre en 2027. Vuelve en 2028.', from: ['csic-iniciacion-pausa-2027'] },
  { text: 'PAIE apoyó 80 de 127 propuestas en 2026.', from: ['csic-paie-resultados-2026'] },
];

export const PLACES_TO_STUDY: Said[] = [
  {
    text: 'Facultad de Ingeniería, Udelar: maestría en ciencia de datos. Su plan nombra la visión artificial, el audio y el video.',
    from: ['fing-maestria-ciencia-datos-plan'],
  },
  {
    text: 'PEDECIBA Informática: maestría y doctorado. Una comisión designa a quien dirige la tesis.',
    from: ['pedeciba-informatica-reglamento-2005'],
  },
  {
    text: 'Universidad ORT: la maestría por investigación pide que un docente acepte guiarte antes de entrar.',
    from: ['ort-master-ingenieria-investigacion'],
  },
  {
    text: 'Universidad Católica: la maestría en ciencia de datos admite un trabajo final de investigación de 250 horas.',
    from: ['ucu-maestria-ciencia-datos'],
  },
];

export interface Dataset {
  name: string;
  has: string;
  access: string;
  flaw: string;
  from: string;
}
export const DATASETS: Dataset[] = [
  {
    name: 'DAIC-WOZ',
    has: 'Depresión: 189 entrevistas en inglés',
    access: 'Con formulario, sólo para uso académico',
    flaw: 'Otra base muy usada repite a las mismas personas',
    from: 'daic-woz-pagina-oficial',
  },
  {
    name: 'D3TEC',
    has: 'Depresión: voz de 62 personas de México',
    access: 'Con suscripción paga',
    flaw: 'El diagnóstico sale de un cuestionario',
    from: 'brenes-d3tec-2025',
  },
  {
    name: 'MODMA',
    has: 'Depresión: ondas cerebrales de 53 personas y voz de 52, en China',
    access: 'No lo pudimos confirmar',
    flaw: 'Pocas personas',
    from: 'cai-modma-2022',
  },
  {
    name: 'MESD',
    has: 'Emociones: voces de 3 mujeres, 2 varones y 6 niños de México',
    access: 'Abierto',
    flaw: 'Las emociones son actuadas',
    from: 'mesd-voz-emocional-mexico',
  },
  {
    name: 'Saliency4ASD',
    has: 'Autismo: mirada de 14 niños con autismo y 14 sin autismo',
    access: 'Abierto',
    flaw: 'Muy pocos niños',
    from: 'duan-saliency4asd-2019',
  },
  {
    name: 'DREAM',
    has: 'Autismo: movimiento de 61 niños en terapia',
    access: 'Abierto, sin fin comercial',
    flaw: 'No tiene grupo de comparación',
    from: 'billing-dream-2020',
  },
];

export interface Tool {
  name: string;
  does: string;
  terms: string;
  from: string;
}
export const TOOLS: Tool[] = [
  {
    name: 'OpenFace',
    does: 'Mide la cara y la mirada en un video',
    terms: 'Sólo para investigar, sin fin comercial',
    from: 'openface-licencia',
  },
  { name: 'MediaPipe', does: 'Ubica cara, manos y cuerpo', terms: 'Libre, también con fin comercial', from: 'mediapipe-licencia' },
  { name: 'openSMILE', does: 'Mide la voz', terms: 'No se puede usar en un producto, ni siquiera gratuito', from: 'opensmile-licencia' },
  {
    name: 'Py-Feat',
    does: 'Mide la expresión de la cara',
    terms: 'Libre. Cada modelo que trae tiene sus condiciones',
    from: 'py-feat-licencia',
  },
  {
    name: 'OSF',
    does: 'Registra tu plan con una fecha',
    terms: 'Sin costo. El plan puede quedar privado hasta 4 años',
    from: 'osf-prerregistro',
  },
  { name: 'Zotero', does: 'Ordena la bibliografía', terms: 'Libre', from: 'zotero-licencia' },
];

/** What we looked for and did not find. */
export const NOT_FOUND = [
  'Los requisitos de los comités de ASSE y del Hospital de Clínicas.',
  'Los planes de posgrado de Psicología y de Medicina de la Udelar: sus páginas no nos respondieron.',
  'Una base de datos de Uruguay sobre este tema.',
  'Un criterio oficial para volver anónima una cara o una voz.',
];
