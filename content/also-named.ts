/**
 * Other names for what a page is about, in the words of whoever looks for it. The index from A to Z lists each one with
 * the page that answers it: a name goes here only when that page speaks of it.
 */
export const ALSO_NAMED: Record<string, readonly string[]> = {
  '/ayuda': ['Suicidio', 'Líneas de ayuda', 'Crisis'],
  '/guia#persona': ['Historia clínica', 'Libreta de conducir', 'Rechazar un tratamiento'],
  '/guia#familia': ['Internación involuntaria', 'Internación por orden de un juez'],
  '/guia#profesional': ['Receta de psicofármacos', 'Efectos adversos: cómo avisar'],
  '/trastornos/ansiedad': ['Fobias', 'Timidez y ansiedad social'],
  '/trastornos/estres-postraumatico': ['Trauma'],
  '/trastornos/toc': ['TOC'],
  '/trastornos/insomnio': ['Dormir mal', 'Apnea del sueño'],
  '/trastornos/estres-laboral-y-burnout': ['Burnout'],
  '/trastornos/esquizofrenia-y-psicosis': ['Psicosis', 'Oír voces'],
  '/trastornos/trastorno-limite-de-la-personalidad': ['TLP'],
  '/trastornos/trastornos-de-la-conducta-alimentaria': ['Anorexia', 'Bulimia', 'Atracones'],
  '/trastornos/autismo': ['TEA'],
  '/trastornos/tdah': ['Déficit de atención'],
  '/trastornos/dificultades-de-aprendizaje': ['Dislexia'],
  '/trastornos/embarazo-y-posparto': ['Depresión posparto', 'Posparto'],
  '/trastornos/personas-mayores-y-soledad': ['Personas mayores', 'Soledad'],
  '/trastornos/demencias-y-alzheimer': ['Alzheimer'],
  '/trastornos/infancia-y-adolescencia': ['Adolescencia', 'Infancia'],
  '/adicciones/juego-y-apuestas': ['Apuestas', 'Casinos y tragamonedas', 'Ludopatía'],
  '/adicciones/celular-redes-e-internet': ['Redes sociales'],
  '/adicciones/sexo-y-pornografia': ['Pornografía'],
  '/adicciones/alcohol': ['Alcoholismo'],
  '/adicciones/tabaco-y-vapeo': ['Cigarrillo', 'Vapeo'],
  '/adicciones/cannabis': ['Marihuana'],
  '/adicciones/cocaina-y-pasta-base': ['Pasta base'],
  '/adicciones/tranquilizantes': ['Benzodiacepinas', 'Pastillas para dormir'],
  '/adicciones/drogas-sinteticas-y-opioides': ['Éxtasis', 'Fentanilo'],
  '/beneficios/luz-mas-barata-bono-social-ute': ['UTE'],
  '/beneficios/agua-mas-barata-ose': ['OSE'],
  '/beneficios/subsidio-por-enfermedad': ['Licencia médica'],
  '/beneficios/atencion-gratuita-asse': ['ASSE'],
  '/beneficios/ayuda-extraordinaria-ayex': ['AYEX'],
};

/** What the index calls the pages with a fixed address: shorter than their title. */
export const PAGE_NAMES = {
  '/adicciones': 'Adicciones',
  '/apps': 'Apps de salud mental',
  '/ayuda': 'Cómo pedir ayuda',
  '/consulta': 'Preparar la consulta con el psiquiatra',
  '/familias': 'Familiares: cómo acompañar',
  '/guia': 'Derechos y trámites',
  '/internacion': 'Internación en clínicas y hospitales',
  '/ley-de-salud-mental': 'Ley de Salud Mental',
  '/psiquiatras': 'Psiquiatras',
  '/servicios': 'Servicios de salud mental',
  '/tratamientos': 'Tratamientos aprobados',
} as const;
