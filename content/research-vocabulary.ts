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
