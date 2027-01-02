import type { Source } from '@/lib/processes';

/** The line shown on every page of the site. */
export const NATIONAL_LINE = {
  number: '0800 0767',
  mobile: '*0767',
  terms: 'Gratis, las 24 horas, todos los días.',
} as const;

/** The day every number, deadline and address below was read on its official page. No number was called. */
export const CHECKED_ON = '2026-12-24';

export interface HelpLine {
  name: string;
  numbers: string[];
  hours: string;
  detail: string;
  source: Source;
}
export interface Step {
  title: string;
  detail: string;
  /** An address to write to, shown as a link. */
  mail?: string;
  source: Source;
  /** The page that says the rest, when one does not say it all. */
  also?: Source;
  /** A page of the site that tells it in full. */
  more?: { href: string; label: string };
}

export const MSP_HELP: Source = {
  name: 'MSP, recursos de ayuda',
  url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/publicaciones/normativa-sobre-prevencion-del-suicidio',
};
/** Deadlines and rules of psychotherapy in the health system. Not every one is on the page above. Read on 2026-12-28. */
export const MSP_PLAN: Source = {
  name: 'MSP, plan de prestaciones en salud mental (PDF, 2011)',
  url: 'https://www.gub.uy/sites/gubuy/files/documentos/publicaciones/Plan%20de%20Prestaciones%20en%20Salud%20Mental%20%281%29.pdf',
};
const MSP_TERMS: Source = {
  name: 'MSP, modalidad y plazos',
  url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
};
const MSP_SERVICES: Source = { name: 'MSP, prestaciones en salud mental', url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental' };
const PAHO: Source = { name: 'OPS/OMS Uruguay, salud mental', url: 'https://www.paho.org/es/uruguay/salud-mental' };
const DECREE_2024: Source = { name: 'IMPO, Decreto 114/024', url: 'https://www.impo.com.uy/bases/decretos/114-2024' };
/** Its page also names the two emergency numbers, 911 and 105. */
export const INAU: Source = { name: 'INAU, Línea Azul', url: 'https://inau.gub.uy/linea-azul' };
export const EMERGENCY_APP = {
  checkedOn: '2026-12-31',
  title: 'Si no podés hablar, ¿cómo avisás al 911?',
  steps: [
    'Si ya tenés la app Emergencia 9-1-1, podés enviar una alerta a la Policía. También la pueden usar las personas sordas.',
    'Necesitás registrarte, tener conexión a internet y activar el GPS del teléfono. Si sos menor de edad, tu registro debe estar vinculado al de tu madre, padre o tutor.',
    'Solo el operador puede iniciar un chat de texto después de la alerta. Puede que no lo abra. Si te escribe, respondé solo si es seguro para vos.',
  ],
  sources: [
    {
      name: 'Ministerio del Interior, cómo usar la app',
      url: 'https://www.gub.uy/ministerio-interior/tramites-y-servicios/servicios/emergencia-9-1-1',
    },
    {
      name: 'Registro de menores y uso del chat',
      url: 'https://www.gub.uy/ministerio-interior/politicas-y-gestion/terminos-condiciones-del-uso-aplicacion-911',
    },
  ],
};
/** ASSE describes the line today. The accounts from 2018 describe the team when it opened. */
export const THE_CALL = {
  checkedOn: '2027-01-01',
  title: `¿Qué pasa cuando llamás al ${NATIONAL_LINE.number}?`,
  steps: [
    'Según ASSE, la línea es confidencial.',
    'Te atiende un profesional capacitado. Cuando la línea abrió, en 2018, la mayoría del equipo eran psicólogos.',
    'Te escucha, te acompaña y te da información. Al abrir la línea, el Estado dijo que también coordina lo necesario en una emergencia.',
    'Podés llamar si estás sufriendo, si necesitás orientación o si pensás en el suicidio. También si le pasa a alguien cercano.',
    'Es para todo el país. No importa en qué mutualista te atendés, ni si te atendés en ASSE.',
  ],
  sources: [
    {
      name: 'ASSE, líneas de interés',
      url: 'https://www.asse.com.uy/home',
    },
    {
      name: 'MSP, quién atiende la línea (2018)',
      url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/linea-de-prevencion-del-suicidio-0800-0767',
    },
    {
      name: 'Presidencia, para qué es la línea (2018)',
      url: 'https://www.gub.uy/presidencia/comunicacion/noticias/estado-uruguayo-brinda-atencion-telefonica-especializada-para-prevencion-del',
    },
    MSP_HELP,
  ],
};
const WOMEN: Source = {
  name: 'MIDES, orientación a mujeres en situación de violencia doméstica',
  url: 'https://www.gub.uy/ministerio-desarrollo-social/tramites-y-servicios/servicios/servicio-orientacion-telefonica-mujeres-situacion-violencia',
};

export const LINES: HelpLine[] = [
  {
    name: 'Línea de Prevención del Suicidio',
    numbers: [NATIONAL_LINE.number, NATIONAL_LINE.mobile],
    hours: 'Las 24 horas, todos los días. Gratis.',
    detail:
      'La atienden profesionales. Es para cualquier persona, sin importar su prestador de salud. También podés llamar por alguien que te preocupa.',
    source: MSP_HELP,
  },
  {
    name: 'Apoyo emocional',
    numbers: ['0800 1920'],
    hours: 'Las 24 horas, todos los días. Gratis.',
    detail: 'Para hablar cuando la estás pasando mal, sin importar tu prestador de salud.',
    source: MSP_HELP,
  },
  {
    name: 'Drogas: información y apoyo',
    numbers: ['*1020', '2309 1020'],
    hours: 'Las 24 horas. Gratis desde el celular.',
    detail: 'Para personas con consumo problemático, sus familias y cualquiera que tenga dudas.',
    source: {
      name: 'Junta Nacional de Drogas',
      url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
    },
  },
  {
    name: 'Violencia doméstica hacia mujeres',
    numbers: ['0800 4141', '*4141'],
    hours: 'Las 24 horas, todos los días. Gratis.',
    detail: 'También puede llamar alguien cercano. Mujeres sordas: videollamada al 092 626 928, de lunes a viernes de 9 a 14.',
    source: WOMEN,
  },
  {
    name: 'Niñas, niños y adolescentes: Línea Azul',
    numbers: ['0800 5050', '*5050'],
    hours: 'Lunes a viernes de 8 a 20; sábados y domingos de 9 a 19; feriados laborables de 10 a 16. Gratis.',
    detail: 'Si sabés o sospechás que alguien menor de 18 está siendo maltratado, abusado o descuidado. Podés llamar sin dar tu nombre.',
    source: INAU,
  },
  {
    name: 'Personas mayores: abuso o maltrato',
    numbers: ['098 846 943', '2400 0302'],
    hours: 'Lunes a viernes de 9 a 15. En el 2400 0302, internos 7551 y 7552.',
    detail: 'Para personas mayores de 65 años o alguien cercano. No es una línea de crisis.',
    source: {
      name: 'MIDES, maltrato en la vejez',
      url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/campanas/campana-toma-conciencia-del-abuso-maltrato-vejez',
    },
  },
];

/** From asking for care to starting it, with the longest wait each step allows. */
export const CARE_STEPS: Step[] = [
  {
    title: 'Pedí una entrevista con el comité de recepción en salud mental',
    detail:
      'Se pide en la administración de tu mutualista o de ASSE. No hace falta que te derive un profesional. Te tienen que recibir en 15 días como máximo.',
    source: MSP_TERMS,
  },
  {
    title: 'El comité indica qué tratamiento corresponde',
    detail: 'Desde esa indicación, el tratamiento tiene que empezar en 15 días como máximo.',
    source: MSP_TERMS,
  },
  {
    title: 'En dos situaciones el plazo es más corto',
    detail:
      'Después de un intento de suicidio, la primera consulta es en 7 días como máximo, con seguimiento por al menos 6 meses. Por consumo problemático de drogas, cada espera es de hasta 7 días.',
    source: MSP_TERMS,
  },
  {
    title: 'Después de un intento, el comité recibe antes',
    detail:
      'El plan del Ministerio dice que el comité de recepción te tiene que recibir antes de las 48 horas y que, si indica el tratamiento, empieza sin espera.',
    source: MSP_PLAN,
  },
  {
    title: 'Si te derivan a un especialista',
    detail:
      'La fecha no puede pasar de 30 días corridos desde que la pedís. El decreto habla de especialidades médicas en general y no nombra a la psiquiatría: entendemos que la incluye.',
    source: { name: 'IMPO, Decreto 44/026', url: 'https://www.impo.com.uy/bases/decretos/44-2026' },
  },
];

export const COVERAGE: Step[] = [
  {
    title: 'Si tenés entre 15 y 30 años',
    detail:
      'Te corresponde psicoterapia aunque no tengas un diagnóstico: hasta 48 sesiones individuales o 16 grupales por año, según indique el comité.',
    source: MSP_SERVICES,
  },
  {
    title: 'A cualquier edad, si tuviste un intento de suicidio',
    detail: 'Te corresponde psicoterapia y pagás el copago más bajo.',
    source: DECREE_2024,
  },
  {
    title: 'Docentes y personal de la salud',
    detail:
      'La psicoterapia también está incluida para docentes de inicial, CAIF, primaria, secundaria y técnica, y para quienes trabajan en la salud.',
    source: MSP_SERVICES,
  },
  {
    title: 'Niñas, niños y adolescentes',
    detail:
      'Está cubierta por dificultades de aprendizaje, violencia, pérdidas, separación de los padres, problemas con pares y otras situaciones: 24 sesiones individuales por año.',
    source: MSP_SERVICES,
  },
  {
    title: 'Tratamientos más largos',
    detail:
      'Personas adultas con esquizofrenia, trastorno bipolar o consumo problemático de cocaína o pasta base: 48 sesiones por año, que se pueden renovar.',
    source: MSP_SERVICES,
  },
  {
    title: 'Grupos gratis y sin lista de espera',
    detail:
      'Entre otros, para adolescentes, embarazadas, quienes perdieron a un familiar de forma inesperada, quienes tienen un vínculo cercano con alguien que tuvo un intento en el último año y personas en situación de violencia.',
    source: MSP_SERVICES,
  },
  {
    title: 'Si tenés más de 30 años y no estás en ningún grupo',
    detail:
      'Las listas oficiales no garantizan psicoterapia. Igual podés pedir consulta en salud mental y preguntar qué ofrece tu prestador. Es una lectura nuestra de las listas: ninguna fuente lo dice con estas palabras.',
    source: DECREE_2024,
  },
  {
    title: 'Cuánto cuesta en ASSE',
    detail: 'No se pagan órdenes ni tickets por la atención.',
    source: { name: 'ASSE, afiliación', url: 'https://www.gub.uy/tramites/afiliacion-asse' },
  },
  {
    title: 'Cuánto cuesta en una mutualista',
    detail: 'Los grupos son gratis. La psicoterapia tiene un copago por consulta, distinto en cada una: preguntá cuánto es en la tuya.',
    source: MSP_SERVICES,
  },
];

export const YOUTH_CENTRES: Step = {
  title: 'Si tenés entre 14 y 24 años: Centros Ni Silencio Ni Tabú',
  detail:
    'Son espacios de escucha y talleres con profesionales. Se entra sin turno y sin avisar, de 8 a 20. Hay en Montevideo (dos), Las Piedras, Cerro Largo, Florida, Río Negro y Rocha. No son un servicio de emergencia.',
  source: {
    name: 'gub.uy, centros de promoción del bienestar',
    url: 'https://www.gub.uy/salud-mental-adolescente/programa/centros-de-promocion-del-bienestar-psicoemocional-de-adolescentes',
  },
};

export const COMPANY: Step[] = [
  {
    title: 'Buscá un momento tranquilo',
    detail: 'Elegí un lugar privado y sin apuro. Decile que te importa y que querés saber cómo está.',
    source: PAHO,
  },
  {
    title: 'Escuchá sin juzgar y preguntá con calma',
    detail:
      'No le quites importancia a lo que cuenta. Podés preguntarle en forma directa si pensó en el suicidio: eso no aumenta el riesgo y le da lugar para hablar.',
    source: PAHO,
  },
  {
    title: 'Ofrecete a acompañar',
    detail: 'Animala a hablar con un profesional y ofrecete a ir con ella. También podés llamar vos al 0800 0767 para orientarte.',
    source: PAHO,
  },
  {
    title: 'Si hay peligro ahora, no la dejes sola',
    detail: 'Quedate con la persona y pedí ayuda: la emergencia de su prestador, el 911 o la puerta de emergencia más cercana.',
    source: PAHO,
  },
  {
    title: 'Seguí en contacto, y cuidate vos también',
    detail: 'Escribile o visitala en los días siguientes. Si te afecta, vos también podés pedir ayuda.',
    source: PAHO,
  },
];

export const COMPLAINTS: Step[] = [
  {
    title: 'Primero, en tu prestador',
    detail: 'Hacé el reclamo en la oficina de atención al usuario y pedí una constancia escrita.',
    source: { name: 'MIDES, Guía Nacional de Recursos', url: 'https://guiaderecursos.mides.gub.uy/32272/crc32' },
  },
  {
    title: 'Después, en el Ministerio de Salud Pública',
    detail:
      'En línea, por correo, por teléfono al 1934 (internos 5023 y 5026) o en persona en 18 de Julio 1892, Montevideo, de lunes a viernes de 9 a 15. En el resto del país, en la Dirección Departamental de Salud.',
    mail: 'atencionalusuario@msp.gub.uy',
    source: {
      name: 'MSP, denuncias a instituciones de salud',
      url: 'https://www.gub.uy/tramites/sistema-unico-denuncias-instituciones-salud',
    },
  },
  {
    title: 'Por internaciones, residenciales o derechos',
    detail:
      'La Comisión Nacional de Contralor de la Atención en Salud Mental recibe denuncias de cualquier persona que conozca la situación en forma directa.',
    mail: 'comisioncontralorsaludmental@msp.gub.uy',
    source: { name: 'MSP, denuncia sobre atención en salud mental', url: 'https://www.gub.uy/tramites/denuncia-atencion-salud-mental' },
  },
];
