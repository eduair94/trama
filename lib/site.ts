export const SITE = {
  name: 'Trama',
  url: (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  description: 'Noticias de salud mental en Uruguay y seguimiento de lo que se prometió: quién, qué y para cuándo.',
  responsible: 'Eduardo Airaudo',
  /** Read by a person. Where it arrives is in deploy/box13/README.md, "Mail". */
  mail: 'contacto@tramasalud.uy',
  repo: 'https://github.com/eduair94/trama',
  license: 'https://creativecommons.org/licenses/by/4.0/deed.es',
} as const;

export const absolute = (path: string) => `${SITE.url}${path}`;

/**
 * The three sites of the same author. The repositories of Cambio Uruguay and Con la tuya keep the same list, with the
 * same names and order: a change here goes there too. The one without an address is this site.
 */
export const FAMILY = {
  name: 'Uruguay a la vista',
  page: 'https://cambio-uruguay.com/proyectos',
  sites: [
    { name: 'Cambio Uruguay', href: 'https://cambio-uruguay.com/' },
    { name: 'Con la tuya', href: 'https://conlatuya.checkleaked.cc/' },
    { name: 'Trama', href: null },
  ],
} as const;

/** Main sections, in the order of the header. */
export const NAV = [
  { href: '/noticias', label: 'Noticias' },
  { href: '/seguimiento', label: 'Seguimiento' },
  { href: '/adicciones', label: 'Adicciones' },
  { href: '/trastornos', label: 'Trastornos' },
  { href: '/beneficios', label: 'Beneficios' },
  { href: '/servicios', label: 'Servicios' },
  { href: '/psiquiatras', label: 'Psiquiatras' },
  { href: '/datos', label: 'Datos' },
  { href: '/investigacion', label: 'Investigación' },
] as const;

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
