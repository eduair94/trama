/*
 * How the catalog of research is sorted. The `research` job gives these words to the model and refuses any other, and
 * the pages show them: a name changed here changes both.
 */

export interface Theme {
  label: string;
  /** What counts, for the model that sorts and for the reader. */
  covers: string;
}

export const THEMES = {
  suicidio: { label: 'Suicidio y autolesiones', covers: 'Muertes, intentos, ideación, prevención y posvención.' },
  'depresion-ansiedad': { label: 'Depresión y ansiedad', covers: 'Trastornos depresivos, de ansiedad y obsesivo compulsivo.' },
  psicosis: { label: 'Esquizofrenia y psicosis', covers: 'Esquizofrenia, primer episodio y otras psicosis.' },
  bipolar: { label: 'Trastorno bipolar', covers: 'Trastorno bipolar en cualquier edad.' },
  consumo: {
    label: 'Alcohol y otras drogas',
    covers: 'Uso y tratamiento de alcohol, cannabis, cocaína, tabaco y otras sustancias, y juego.',
  },
  neurodesarrollo: {
    label: 'Autismo, TDAH y desarrollo',
    covers: 'Autismo, déficit atencional, desarrollo infantil y discapacidad intelectual.',
  },
  demencias: { label: 'Demencias', covers: 'Alzheimer, otras demencias y deterioro cognitivo.' },
  alimentaria: { label: 'Conducta alimentaria', covers: 'Anorexia, bulimia, atracones e imagen corporal.' },
  personalidad: { label: 'Trastornos de la personalidad', covers: 'Trastorno límite y otros trastornos de la personalidad.' },
  trauma: { label: 'Trauma y violencia', covers: 'Estrés postraumático, duelo, maltrato, abuso y violencia de género.' },
  perinatal: { label: 'Embarazo, parto y crianza', covers: 'Salud mental en el embarazo y después del parto, y vínculo temprano.' },
  trabajo: {
    label: 'Trabajo y desgaste',
    covers: 'Estrés laboral, desgaste profesional y salud mental del personal de salud y de la educación.',
  },
  servicios: { label: 'Servicios, leyes y derechos', covers: 'Atención, internación, desinstitucionalización, políticas, leyes y costos.' },
  medicacion: { label: 'Medicación', covers: 'Psicofármacos: uso, efectos, indicación y acceso.' },
  psicoterapia: { label: 'Psicoterapia', covers: 'Psicoterapia de cualquier orientación: resultados, proceso y acceso.' },
  'otros-tratamientos': {
    label: 'Otros tratamientos',
    covers: 'Electroconvulsoterapia, estimulación cerebral, rehabilitación, arte, ejercicio y terapias asistidas.',
  },
  digital: { label: 'Pantallas y tecnología', covers: 'Uso de internet, redes y videojuegos, y atención por medios digitales.' },
  pandemia: { label: 'Pandemia de covid-19', covers: 'Efectos de la pandemia en la salud mental o en su atención.' },
  bienestar: { label: 'Bienestar y estigma', covers: 'Malestar psicológico, bienestar, soledad, estigma y promoción en la población.' },
  historia: {
    label: 'Historia e ideas',
    covers: 'Historia de la psiquiatría, del psicoanálisis y de las instituciones, y debates conceptuales.',
  },
} as const satisfies Record<string, Theme>;
export type ThemeKey = keyof typeof THEMES;
export const themeKeys = Object.keys(THEMES) as [ThemeKey, ...ThemeKey[]];

export const AGES = {
  infancia: 'Niñez (hasta 11 años)',
  adolescencia: 'Adolescencia (12 a 17)',
  jovenes: 'Jóvenes (18 a 29)',
  adultos: 'Personas adultas (30 a 64)',
  mayores: 'Personas mayores (65 o más)',
} as const;
export type AgeKey = keyof typeof AGES;
export const ageKeys = Object.keys(AGES) as [AgeKey, ...AgeKey[]];

export const GROUPS = {
  mujeres: 'Mujeres',
  varones: 'Varones',
  'embarazo-posparto': 'Embarazo y posparto',
  'diversidad-sexual': 'Personas LGBTIQ+',
  afrodescendientes: 'Afrodescendientes',
  migrantes: 'Migrantes',
  carcel: 'Personas privadas de libertad',
  calle: 'Personas en situación de calle',
  rural: 'Población rural',
  estudiantes: 'Estudiantes',
  'personal-de-salud': 'Personal de salud',
  familiares: 'Familiares y cuidadores',
  internacion: 'Personas internadas',
} as const;
export type GroupKey = keyof typeof GROUPS;
export const groupKeys = Object.keys(GROUPS) as [GroupKey, ...GroupKey[]];

export const METHODS = {
  'ensayo-clinico': 'Ensayo clínico o prueba con grupo de comparación',
  seguimiento: 'Seguimiento en el tiempo (cohorte)',
  encuesta: 'Encuesta o medición en un momento',
  registros: 'Análisis de registros, historias clínicas o estadísticas',
  evaluacion: 'Evaluación de un programa o servicio',
  cualitativo: 'Entrevistas, grupos u observación',
  instrumento: 'Validación de una escala o prueba',
  caso: 'Caso o serie de casos',
  revision: 'Revisión de bibliografía',
  documental: 'Análisis histórico, legal o de documentos',
  teorico: 'Ensayo teórico u opinión',
  laboratorio: 'Laboratorio, genética o imágenes',
} as const;
export type MethodKey = keyof typeof METHODS;
export const methodKeys = Object.keys(METHODS) as [MethodKey, ...MethodKey[]];

/** What a work adds to mental health. The model chooses among these, and the page of the work draws each one. */
export const CONTRIBUTIONS = {
  medir: { label: 'Pone un número', covers: 'Dice cuánto pasa algo o en cuántas personas.' },
  entender: { label: 'Ayuda a entender', covers: 'Muestra cómo se vive algo o con qué se relaciona.' },
  tratar: { label: 'Prueba algo que puede ayudar', covers: 'Mide qué cambia con un tratamiento, un programa o una intervención.' },
  atender: { label: 'Mira cómo se atiende', covers: 'Muestra cómo funcionan los servicios, el acceso o los cuidados.' },
  prevenir: { label: 'Sirve para prevenir', covers: 'Señala qué conviene detectar o cuidar antes.' },
  herramienta: { label: 'Deja una herramienta', covers: 'Una escala probada acá, un protocolo o un método que otros pueden usar.' },
  derechos: { label: 'Toca leyes y derechos', covers: 'Compara lo que dicen las leyes o las políticas con lo que pasa.' },
  memoria: { label: 'Guarda la historia', covers: 'Cuenta de dónde vienen las ideas, las instituciones o las prácticas.' },
} as const satisfies Record<string, Theme>;
export type ContributionKey = keyof typeof CONTRIBUTIONS;
export const contributionKeys = Object.keys(CONTRIBUTIONS) as [ContributionKey, ...ContributionKey[]];

/** Who can use what a work found. */
export const AUDIENCES = {
  personas: 'Personas y familias',
  equipos: 'Equipos de salud',
  ensenanza: 'Centros de enseñanza',
  trabajo: 'Lugares de trabajo',
  decisiones: 'Quienes deciden políticas y servicios',
  investigacion: 'Quienes investigan',
} as const;
export type AudienceKey = keyof typeof AUDIENCES;
export const audienceKeys = Object.keys(AUDIENCES) as [AudienceKey, ...AudienceKey[]];

/** What each kind of study cannot say, whatever it found. Written by hand: it depends on the method and not on the work. */
export const CANNOT_SAY: Record<MethodKey, string> = {
  'ensayo-clinico': 'Compara grupos, y eso ayuda a saber si algo funciona. Vale para personas parecidas a las que participaron.',
  seguimiento: 'Muestra qué pasó con el tiempo. Que una cosa venga después de otra no prueba que la haya causado.',
  encuesta: 'Es la foto de un momento. Muestra qué cosas aparecen juntas, no cuál causa la otra.',
  registros: 'Cuenta sólo lo que alguien anotó. Lo que no llegó a un servicio o a una planilla queda afuera.',
  evaluacion: 'Evalúa un programa en un lugar. En otro lugar puede dar distinto.',
  cualitativo: 'Explica cómo viven algo las personas que hablaron. No dice a cuántas más les pasa.',
  instrumento: 'Prueba si un cuestionario mide bien. No dice cuántas personas tienen el problema.',
  caso: 'Cuenta lo que pasó con una o pocas personas. No se puede trasladar a las demás.',
  revision: 'Depende de los estudios que reunió: si eran pocos o débiles, su conclusión también lo es.',
  documental: 'Trabaja con documentos. No mide cómo están hoy las personas.',
  teorico: 'Propone ideas y argumentos. No las pone a prueba con datos.',
  laboratorio: 'Se hizo en un laboratorio. Falta saber qué cambia para las personas.',
};

export const FORMATS = {
  articulo: 'Artículo',
  doctorado: 'Tesis de doctorado',
  maestria: 'Tesis de maestría',
  tesis: 'Tesis',
  libro: 'Libro o capítulo',
  informe: 'Informe',
  poster: 'Póster o presentación en un congreso',
  datos: 'Base de datos',
} as const;
export type FormatKey = keyof typeof FORMATS;
export const formatKeys = Object.keys(FORMATS) as [FormatKey, ...FormatKey[]];

/** Each department with the places that stand for it in a text. Names that are also something else need "departamento de" or a neighbour. */
export const PLACES: Record<string, RegExp> = {
  Artigas: /\b(?:departamento|ciudad|hospital|dpto) de artigas\b|\bbella union\b|\bartigas, uruguay\b/,
  Canelones: /\bcanelones\b|\bciudad de la costa\b|\blas piedras\b|\bsanta lucia\b/,
  'Cerro Largo': /\bcerro largo\b|\bmelo\b/,
  Colonia: /\bcolonia del sacramento\b|\bdepartamento de colonia\b|\bnueva helvecia\b|\bjuan lacaze\b/,
  Durazno: /\bdurazno\b/,
  Flores: /\bdepartamento de flores\b|\btrinidad, (?:flores|uruguay)\b/,
  Florida: /\bdepartamento de florida\b|\bflorida, uruguay\b/,
  Lavalleja: /\blavalleja\b|\bminas, uruguay\b/,
  Maldonado: /\bmaldonado\b|\bpunta del este\b|\bsan carlos\b/,
  Montevideo: /\bmontevideo\b/,
  Paysandú: /\bpaysandu\b/,
  'Río Negro': /\brio negro\b|\bfray bentos\b|\byoung, uruguay\b/,
  Rivera: /\brivera\b/,
  Rocha: /\brocha\b/,
  Salto: /\bsalto, uruguay\b|\b(?:departamento|ciudad|hospital) de salto\b|\ben salto\b/,
  'San José': /\bsan jose\b|\bciudad del plata\b|\bcolonias? (?:bernardo )?etchepare\b/,
  Soriano: /\bsoriano\b|\bmercedes, uruguay\b/,
  Tacuarembó: /\btacuarembo\b/,
  'Treinta y Tres': /\btreinta y tres\b/,
};
export const departments = Object.keys(PLACES) as [string, ...string[]];
