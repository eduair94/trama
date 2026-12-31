import type { SymbolName } from '@/components/symbols';

/** Who can do it: each one has a page of its own. `topics` are its parts, in the order of the page. `search`: for search engines. */
export const PLACES = {
  casa: {
    label: 'En casa',
    search: {
      title: 'Salud mental en casa: qué se puede hacer',
      description:
        'Qué puede hacer una familia por la salud mental, según trabajos hechos en Uruguay: con adolescentes, al cuidar a alguien y con personas mayores.',
    },
    detail: 'Para vos, tu familia y tus amigos.',
    title: 'Qué se puede hacer en casa, según lo que se investigó',
    symbol: 'casa',
    topics: {
      suicidio: 'Si preocupa un suicidio',
      crianza: 'Con adolescentes',
      cuidar: 'Al acompañar a alguien',
      vejez: 'Con personas mayores',
    },
  },
  ensenanza: {
    label: 'En la enseñanza',
    search: {
      title: 'Salud mental en la escuela y el liceo: qué hacer',
      description:
        'Qué pueden hacer escuelas, liceos y universidades por la salud mental, según trabajos hechos en Uruguay: acoso, malestar, drogas y docentes.',
    },
    detail: 'Escuelas, liceos, UTU y universidades.',
    title: 'Qué se puede hacer en los centros de enseñanza, según lo que se investigó',
    symbol: 'libro',
    topics: { estudiantes: 'En la escuela y el liceo', universidad: 'En la universidad', docentes: 'Con quienes enseñan' },
  },
  trabajo: {
    label: 'En el trabajo',
    search: {
      title: 'Salud mental en el trabajo: qué se puede hacer',
      description:
        'Qué puede hacer un lugar de trabajo por la salud mental, según trabajos hechos en Uruguay: horarios, carga, desgaste, acoso y apoyo.',
    },
    detail: 'Para quienes organizan un lugar de trabajo y para quienes trabajan ahí.',
    title: 'Qué se puede hacer en el trabajo, según lo que se investigó',
    symbol: 'reloj',
    topics: { organizacion: 'Cómo se organiza la tarea', personas: 'Cómo se cuida a las personas' },
  },
  servicios: {
    label: 'En los servicios de salud',
    search: {
      title: 'Qué pueden hacer los servicios de salud mental',
      description:
        'Acciones para policlínicas, emergencias y salas que salen de trabajos hechos en Uruguay: suicidio, consumo, medicación, niñez, vejez y trato.',
    },
    detail: 'Policlínicas, emergencias, salas y equipos comunitarios.',
    title: 'Qué se puede hacer en los servicios de salud, según lo que se investigó',
    symbol: 'persona',
    topics: {
      suicidio: 'Suicidio',
      atender: 'Cómo se atiende',
      medicacion: 'Medicación',
      consumo: 'Alcohol, tabaco y otras drogas',
      ninez: 'Embarazo, niñez y familia',
      vejez: 'Vejez y cuidados',
    },
  },
  decisiones: {
    label: 'Quienes deciden',
    search: {
      title: 'Políticas de salud mental: qué se puede hacer',
      description:
        'Qué pueden hacer quienes deciden leyes y presupuesto en salud mental, según trabajos hechos en Uruguay, con los límites de cada propuesta.',
    },
    detail: 'Leyes, presupuesto y organización de los servicios.',
    title: 'Qué pueden hacer quienes deciden, según lo que se investigó',
    symbol: 'ley',
    topics: {
      suicidio: 'Suicidio',
      servicios: 'Dónde y cómo se atiende',
      control: 'Presupuesto, datos y control',
      ninez: 'Niñez y adolescencia',
      consumo: 'Alcohol, tabaco y otras drogas',
    },
  },
} as const satisfies Record<
  string,
  {
    label: string;
    search: { title: string; description: string };
    detail: string;
    title: string;
    symbol: SymbolName;
    topics: Record<string, string>;
  }
>;
export type PlaceKey = keyof typeof PLACES;
export const placeKeys = Object.keys(PLACES) as PlaceKey[];

/** How much stands behind an action. Of the same thing, tried in Uruguay. */
export const FIRMNESS = {
  comparado: {
    label: 'Se probó acá, con comparación',
    means: 'Alguien lo hizo en Uruguay y lo comparó con un grupo que no lo recibió. Dio bien. Es lo más firme de esta lista.',
  },
  probado: {
    label: 'Se hizo acá, sin comparar',
    means: 'Alguien lo hizo en Uruguay y contó qué pasó. Sin un grupo de comparación no se sabe cuánto del cambio viene de eso.',
  },
  sugerido: {
    label: 'Los estudios lo sugieren',
    means: 'Sale de lo que encontraron los trabajos. No encontramos quién lo haya probado acá.',
  },
} as const;
export type Firmness = keyof typeof FIRMNESS;
export const firmnessKeys = Object.keys(FIRMNESS) as Firmness[];

/** Why a work leads to none of the actions. */
export const NO_ACTION = {
  propia: {
    label: 'Deja una idea propia',
    means: 'Propone o encontró algo que no coincide con ninguna de estas acciones. Está en su página.',
  },
  'sin-resultados': { label: 'No cuenta resultados', means: 'Lo que pudimos leer dice qué estudió, pero no qué encontró.' },
  historia: { label: 'Mira la historia o las ideas', means: 'Ayuda a entender de dónde viene lo que tenemos. No dice qué hacer hoy.' },
  teoria: { label: 'Discute ideas', means: 'Propone una forma de pensar un problema, sin ponerla a prueba.' },
  caso: { label: 'Cuenta un caso', means: 'Lo que pasó con una o pocas personas no alcanza para decir qué hacer con las demás.' },
  instrumento: {
    label: 'Prueba un cuestionario o un método',
    means: 'Le sirve a quien investiga o mide. No dice qué hacer con lo que mide.',
  },
  laboratorio: { label: 'Se hizo en un laboratorio', means: 'Falta saber qué cambia para las personas.' },
} as const;
export type NoActionKey = keyof typeof NO_ACTION;
export const noActionKeys = Object.keys(NO_ACTION) as [NoActionKey, ...NoActionKey[]];

/** Something that somebody can do, that comes from reading several works together. */
export interface Action {
  id: string;
  /** A key of the `topics` of its place. */
  topic: string;
  /** What to do, with a verb. */
  title: string;
  firm: Firmness;
  steps: string[];
  /** What the works found, each sentence with the ones that say it. */
  why: { text: string; works: string[] }[];
  /** What is not known, what went wrong, what to be careful with. */
  limits: string[];
  /** Pages of ours that say how, with an official source. */
  read?: [href: string, name: string][];
}
