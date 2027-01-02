export const SITE = {
  name: 'Trama',
  url: (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  description: 'Dónde atenderse, a quién llamar y qué se puede pedir por salud mental en Uruguay. Y las noticias, con sus fuentes.',
  responsible: 'Eduardo Airaudo',
  /** Read by a person. Where it arrives is in deploy/box13/README.md, "Mail". */
  mail: 'contacto@tramasalud.uy',
  repo: 'https://github.com/eduair94/trama',
  license: 'https://creativecommons.org/licenses/by/4.0/deed.es',
} as const;

export const absolute = (path: string) => `${SITE.url}${path}`;

/**
 * The four sites of the same author. The repositories of Cambio Uruguay, Con la tuya and Antojo keep the same list, with
 * the same names and order: a change here goes there too. The one without an address is this site.
 */
export const FAMILY = {
  name: 'Uruguay a la vista',
  page: 'https://cambio-uruguay.com/proyectos',
  sites: [
    { name: 'Cambio Uruguay', href: 'https://cambio-uruguay.com/' },
    { name: 'Con la tuya', href: 'https://conlatuya.checkleaked.cc/' },
    { name: 'Trama', href: null },
    { name: 'Antojo', href: 'https://antojate.uy/' },
  ],
} as const;

/** The pages of the site by what the reader comes for: the header, the menu and the footer list them from here. */
export const SECTIONS = [
  {
    title: 'Atención y apoyo',
    symbol: 'persona',
    links: [
      { href: '/que-hacer', label: 'Qué hacer', about: 'Paso a paso en una crisis, para vos o tu familia' },
      { href: '/servicios', label: 'Servicios', about: 'Centros, clínicas, atención pública y grupos' },
      { href: '/rehabilitacion', label: 'Rehabilitación psicosocial', about: 'Centros de salud mental: costo y cómo entrar gratis' },
      { href: '/internacion', label: 'Internación', about: 'Clínicas y hospitales, fotos y convenios' },
      { href: '/psiquiatras', label: 'Psiquiatras', about: 'Dónde trabajan y cuánto cuesta la consulta' },
      { href: '/adicciones', label: 'Adicciones', about: 'Por dónde empezar, teléfonos y grupos' },
      { href: '/trastornos', label: 'Trastornos', about: 'Por dónde empezar y qué grupos hay' },
      { href: '/temas', label: 'Temas', about: 'Respuestas a lo que más se busca' },
      { href: '/consulta', label: 'Tu consulta', about: 'Qué contar y qué preguntar al psiquiatra' },
      { href: '/familias', label: 'Para familiares', about: 'Cómo acompañar y cómo cuidarte' },
      { href: '/apps', label: 'Apps', about: 'Qué dicen los estudios y cuánto cuestan' },
    ],
  },
  {
    title: 'Derechos y beneficios',
    symbol: 'ley',
    links: [
      { href: '/beneficios', label: 'Beneficios', about: 'Boletos, subsidios, pensiones y cuidados' },
      { href: '/trabajar-con-un-trastorno', label: 'Trabajar con un trastorno', about: 'Portales, cupos y quién te acompaña' },
      { href: '/guia', label: 'Derechos y trámites', about: 'Internación, historia clínica, licencias y recetas' },
      { href: '/ley-de-salud-mental', label: 'Ley de Salud Mental', about: 'Qué dice, en palabras simples' },
    ],
  },
  {
    title: 'Actualidad',
    symbol: 'libro',
    links: [
      { href: '/noticias', label: 'Noticias', about: 'Qué pasó, con todas las fuentes' },
      { href: '/seguimiento', label: 'Seguimiento', about: 'Qué se prometió y para cuándo' },
      { href: '/tratamientos', label: 'Tratamientos', about: 'Qué se autoriza, qué se cubre y quién lo indica' },
      { href: '/tratamientos/medicamentos', label: 'Medicamentos', about: 'Cuáles hay en el país y quién los puede indicar' },
      { href: '/datos', label: 'Datos', about: 'Cifras oficiales y cómo leerlas' },
      { href: '/datos/inversion', label: 'Inversión', about: 'Cuánto destina el Estado y qué medicamentos compra' },
      { href: '/investigacion', label: 'Investigación', about: 'Tesis, artículos y qué falta estudiar' },
      { href: '/recursos', label: 'Webs y recursos', about: 'Páginas oficiales y fuentes confiables' },
      { href: '/profesionales', label: 'Profesionales', about: 'Normativa, llamados y cursos' },
      { href: '/trabajo', label: 'Trabajo', about: 'Ofertas en salud mental, con aviso por correo' },
      { href: '/boletin', label: 'Boletín', about: 'Lo importante de la semana, los viernes' },
    ],
  },
] as const;
export type SectionGroup = (typeof SECTIONS)[number];

export const TOPICS = {
  atencion: { label: 'Atención', symbol: 'casa' },
  normas: { label: 'Normas', symbol: 'ley' },
  prevencion: { label: 'Prevención', symbol: 'sol' },
  comunidad: { label: 'Comunidad', symbol: 'barco' },
  trabajo: { label: 'Trabajo y gremios', symbol: 'persona' },
  investigacion: { label: 'Investigación', symbol: 'libro' },
  llamados: { label: 'Llamados', symbol: 'carta' },
  agenda: { label: 'Cursos y agenda', symbol: 'reloj' },
} as const;

export type Topic = keyof typeof TOPICS;
export const isTopic = (value: unknown): value is Topic => typeof value === 'string' && Object.hasOwn(TOPICS, value);
export const topicKeys = Object.keys(TOPICS) as [Topic, ...Topic[]];
/** What an official decision changes about a treatment. A story has one of these only when it tells such a decision. */
export const TREATMENTS = {
  autorizacion: 'Autorización',
  cobertura: 'Cobertura',
  indicacion: 'Cómo se indica',
} as const;
export type Treatment = keyof typeof TREATMENTS;
export const treatmentKeys = Object.keys(TREATMENTS) as [Treatment, ...Treatment[]];

/** What a health professional comes for; the general front page leaves the last two out. */
export const PROFESSIONAL_TOPICS: Topic[] = ['normas', 'investigacion', 'llamados', 'agenda', 'trabajo'];

/** Letters that a search result shows of a title. */
export const TITLE_ROOM = 60;
