import type { Step } from './help';
import type { Source } from '@/lib/processes';

/** The day every text below was read on its official page. */
export const CHECKED_ON = '2026-12-24';

export const AUDIENCES = {
  persona: 'Si es para vos',
  familia: 'Si es por un familiar o alguien cercano',
  profesional: 'Si trabajás en salud',
} as const;
export type Audience = keyof typeof AUDIENCES;

export const MENTAL_HEALTH_LAW: Source = {
  name: 'IMPO, Ley 19.529 de Salud Mental',
  url: 'https://www.impo.com.uy/bases/leyes/19529-2017',
};
export const PATIENTS_LAW: Source = {
  name: 'IMPO, Ley 18.335 de derechos de pacientes',
  url: 'https://www.impo.com.uy/bases/leyes/18335-2008',
};
const MSP_SERVICES: Source = { name: 'MSP, prestaciones en salud mental', url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental' };

/** Rights and procedures, each with the official text that says it. What `content/help.ts` already tells is not repeated. */
export const GUIDE: Record<Audience, Step[]> = {
  persona: [
    {
      title: 'Qué derechos tenés al atenderte',
      detail:
        'Podés decidir sobre tu tratamiento, recibir información completa, pedir otro profesional o equipo, estar acompañado y ver tu historia clínica. Nadie puede discriminarte por un diagnóstico.',
      source: MENTAL_HEALTH_LAW,
    },
    {
      title: 'Aceptar o rechazar un tratamiento',
      detail:
        'Tu consentimiento queda escrito en la historia clínica y lo podés retirar cuando quieras. También podés negarte y que te expliquen qué puede pasar. Si no estás en condiciones de decidir, puede acordarlo tu representante. Sin ningún acuerdo sólo pueden actuar si una urgencia impide pedirlo, si hay un riesgo grave para tu salud que no permite esperar o si la enfermedad implica un riesgo cierto para la sociedad.',
      source: PATIENTS_LAW,
    },
    {
      title: 'Internación voluntaria',
      detail:
        'Si aceptaste internarte, podés decidir irte en cualquier momento. Sólo te lo pueden impedir si se cumplen las condiciones de la internación involuntaria, y te lo tienen que avisar antes de que firmes.',
      source: MENTAL_HEALTH_LAW,
    },
    {
      title: 'Pedir tu historia clínica',
      detail: 'Podés leerla y pedir una copia. La copia la pagás vos, y es gratis si no tenés recursos.',
      source: PATIENTS_LAW,
    },
    {
      title: 'Retirar medicación psiquiátrica',
      detail:
        'Siempre con receta. Una receta puede cubrir hasta 90 días para benzodiacepinas y otros medicamentos para dormir, y hasta 180 días para el resto. La farmacia entrega cada mes lo de 30 días, y tu prestador no puede poner límites menores. El metilfenidato lleva una receta oficial naranja: hasta 180 días si la hace psiquiatría, psiquiatría infantil o neuropediatría, y hasta 90 si es otra especialidad.',
      source: { name: 'IMPO, Decreto 454/976', url: 'https://www.impo.com.uy/bases/decretos/454-1976' },
    },
    {
      title: 'Licencia médica y subsidio por enfermedad',
      detail:
        'El médico carga la certificación y el pedido llega solo al BPS. No tenés que ir, pero sí avisar en tu trabajo. Paga el 70 % de tus ingresos, con un tope, desde el cuarto día, o desde el primero si hay internación. Puede durar un año, con otro de prórroga. Pide 3 meses de trabajo, o 75 jornales, en el año anterior.',
      source: { name: 'BPS, subsidio por enfermedad', url: 'https://www.bps.gub.uy/4774/subsidio-por-enfermedad.html' },
      more: { href: '/beneficios/subsidio-por-enfermedad', label: 'Requisitos, topes y pasos' },
    },
    {
      title: 'Licencia sin sueldo por discapacidad',
      detail:
        'En las empresas privadas que alcanza la ley de inclusión laboral podés pedir hasta tres meses al año, además de la licencia común y la médica, si el motivo está ligado a tu discapacidad. Se avisa 48 horas antes, con certificado del BPS.',
      source: { name: 'IMPO, Ley 19.691 de inclusión laboral', url: 'https://www.impo.com.uy/bases/leyes/19691-2018' },
      more: { href: '/beneficios/licencia-sin-sueldo-por-discapacidad', label: 'Quién la puede pedir y cómo' },
    },
    {
      title: 'Pensión por invalidez',
      detail:
        'Es para personas con discapacidad, según el dictamen médico del BPS, que no tienen recursos suficientes. Pide 10 años de residencia en los últimos 20, salvo a menores de edad. Si el dictamen es de incapacidad severa, no miran tus ingresos ni los de tu familia.',
      source: { name: 'BPS, pensión por invalidez', url: 'https://www.bps.gub.uy/20545/pension-por-invalidez.html' },
      more: { href: '/beneficios/pension-por-invalidez', label: 'Monto, requisitos y papeles' },
    },
    {
      title: 'Valoración de discapacidad',
      detail:
        'Es gratis y se pide por internet al MIDES. Hay una entrevista, que en el interior es por videollamada. Sirve para el Registro Nacional de Personas con Discapacidad, que se usa en concursos y cupos de trabajo. No cambia tu pensión del BPS.',
      source: {
        name: 'MIDES, preguntas frecuentes sobre la valoración',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/preguntas-frecuentes',
      },
      more: { href: '/beneficios/registro-de-personas-con-discapacidad', label: 'Cómo se pide y para qué sirve' },
    },
    {
      title: 'Libreta de conducir',
      detail:
        'El médico que hace el examen puede dar la libreta por menos tiempo si una afección psiquiátrica, tratada o no, puede cambiar la forma de manejar. Con algunos cuadros graves la puede negar. El texto que leímos es de febrero de 2023: preguntá en tu intendencia.',
      source: {
        name: 'Congreso de Intendentes, permiso único de conducir',
        url: 'https://www.gub.uy/congreso-intendentes/sites/congreso-intendentes/files/documentos/publicaciones/DAV%20-%20%20texto%20ordenado%20PUNC%20(2-2023).pdf',
      },
    },
  ],
  familia: [
    {
      title: 'Cuándo se puede internar a alguien sin su acuerdo',
      detail:
        'Sólo si hay riesgo inminente de vida para la persona o para otros, o si su capacidad de juicio está afectada y no internarla la empeoraría mucho o le impediría un tratamiento que sólo se da internado.',
      source: MENTAL_HEALTH_LAW,
    },
    {
      title: 'Quién firma una internación involuntaria',
      detail:
        'El familiar más cercano, un allegado o el representante legal, y dos médicos del servicio, uno de ellos psiquiatra, sin parentesco, amistad ni vínculo económico con la persona. Si no hay familia o se niega, alcanza con los dos médicos.',
      source: { ...MENTAL_HEALTH_LAW, name: `${MENTAL_HEALTH_LAW.name}, artículo 31` },
    },
    {
      title: 'Quién controla una internación involuntaria',
      detail:
        'El director técnico tiene 24 horas para avisar a un juez, a la Comisión Nacional de Contralor y a la Institución Nacional de Derechos Humanos. El juez puede pedir más información o un peritaje externo.',
      source: { ...MENTAL_HEALTH_LAW, name: `${MENTAL_HEALTH_LAW.name}, artículo 32` },
    },
    {
      title: 'Internación por orden de un juez',
      detail:
        'El juez necesita un informe médico que la justifique. Cuando la persona está para el alta, el hospital le avisa y el juez tiene hasta tres días hábiles para resolver.',
      source: { ...MENTAL_HEALTH_LAW, name: `${MENTAL_HEALTH_LAW.name}, artículo 33` },
    },
    {
      title: 'Si es una niña, un niño o un adolescente',
      detail:
        'Para tratarlo hace falta el consentimiento informado de la madre, el padre o el tutor. También le piden el suyo, según su edad y cómo esté. Si un juez ordena una internación involuntaria, tiene que seguir además las reglas del Código de la Niñez y la Adolescencia.',
      source: { ...MENTAL_HEALTH_LAW, name: `${MENTAL_HEALTH_LAW.name}, artículos 23 y 34` },
    },
    {
      title: 'Cuánto dura una internación',
      detail:
        'Lo más breve posible y con fines de tratamiento. No se puede internar ni alargar una internación por problemas sociales o de vivienda. Tampoco hay un tope de días de cobertura: tu prestador no puede cortarla por haber llegado a un límite.',
      source: { ...MENTAL_HEALTH_LAW, name: `${MENTAL_HEALTH_LAW.name}, artículos 24 y 25` },
    },
    {
      title: 'Grupos gratis para familiares',
      detail:
        'Tu prestador tiene que ofrecer hasta 16 encuentros por año a familiares de personas con esquizofrenia, trastorno bipolar grave o consumo problemático de cocaína o pasta base. Podés ir por iniciativa propia.',
      source: MSP_SERVICES,
    },
    {
      title: 'Si el problema son las drogas',
      detail:
        'Marcá *1020 desde un celular, a cualquier hora, aunque quien llama sea la familia. En persona, la puerta de entrada a la red pública es el centro Ciudadela de tu departamento.',
      source: {
        name: 'Junta Nacional de Drogas, línea *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
    },
    {
      title: 'Ayuda del BPS para un centro de rehabilitación',
      detail:
        'La ayuda extraordinaria aporta para un instituto de rehabilitación habilitado por el BPS, o para el transporte. En personas adultas casi siempre hace falta cobrar la pensión por invalidez. En 2026 son hasta $ 8.575,05 por mes para el instituto. La pide la propia persona o su representante legal, con un formulario que completa el médico.',
      source: { name: 'BPS, ayuda extraordinaria', url: 'https://www.bps.gub.uy/3555/ayuda-extraordinaria.html' },
      more: { href: '/beneficios/ayuda-extraordinaria-ayex', label: 'Papeles y pasos' },
    },
    {
      title: 'Vivienda con apoyo y centros diurnos',
      detail:
        'El MIDES tiene un programa en Montevideo, Canelones y otros departamentos para mayores de 18 años muy vulnerables que se atienden en ASSE. Lo puede pedir la propia persona, y depende de los cupos.',
      mail: 'saludmentaldnps@mides.gub.uy',
      source: { name: 'MIDES, Programa de Salud Mental', url: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental' },
      more: { href: '/beneficios/vivienda-con-apoyo-mides', label: 'Qué ofrece y cómo se entra' },
    },
    {
      title: 'Centro diurno o casa de medio camino por la mutualista',
      detail:
        'No los encontramos en el catálogo de prestaciones obligatorias del Ministerio de Salud Pública. La ley dice que la rehabilitación tiene que ser accesible. Preguntá por escrito a tu prestador qué cubre.',
      source: MENTAL_HEALTH_LAW,
      more: { href: '/rehabilitacion', label: 'Centros, costos y cómo entrar gratis' },
    },
  ],
  profesional: [
    {
      title: 'Qué tiene que decir una receta de psicofármacos',
      detail:
        'Fecha de emisión, paciente, fármaco, concentración, forma farmacéutica, vía, dosis, intervalo, duración total, tu identificación y tu especialidad cuando corresponda. Si falta la dosis, el intervalo o la duración, la farmacia no puede hacer entregas sucesivas.',
      source: {
        name: 'MSP, orientación técnica sobre el Decreto 66/026',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/Documento%20de%20orientaci%C3%B3n%20t%C3%A9cnica%20y%20operativa%20Dto%2066%20026_V03-.pdf',
      },
    },
    {
      title: 'Internación involuntaria: qué documentar',
      detail:
        'La declaración firmada del familiar, allegado o representante, el dictamen de dos médicos sin vínculo con la persona, uno de ellos psiquiatra, y un informe de lo que se intentó antes. Todo se notifica dentro de las 24 horas, con sus fundamentos.',
      source: { ...MENTAL_HEALTH_LAW, name: `${MENTAL_HEALTH_LAW.name}, artículos 31 y 32` },
    },
    {
      title: 'Internaciones de más de 45 días',
      detail:
        'También las voluntarias se comunican a la Comisión Nacional de Contralor y a la Institución Nacional de Derechos Humanos, dentro de las 72 horas de cumplidos los 45 días corridos.',
      source: { ...MENTAL_HEALTH_LAW, name: `${MENTAL_HEALTH_LAW.name}, artículo 29` },
    },
    {
      title: 'Registro obligatorio de intentos de suicidio',
      detail:
        'Cada puerta de emergencia, pública o privada, completa el registro digital del Ministerio dentro de las 24 horas del ingreso. Lo ordena la Ordenanza 1323/022.',
      source: {
        name: 'MSP, guía clínica sobre conducta suicida',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/MSP_GUIA_CLINICA_CONDUCTA_SUICIDA_DIGITAL.pdf',
      },
    },
    {
      title: 'Avisar un efecto adverso',
      detail:
        'La Unidad de Farmacovigilancia recibe los avisos en línea, también los de errores de medicación. La clozapina tiene farmacovigilancia activa, con una declaración jurada del médico tratante.',
      mail: 'farmacovigilancia@msp.gub.uy',
      source: { name: 'MSP, Unidad de Farmacovigilancia', url: 'https://www.gub.uy/ministerio-salud-publica/unidad-farmaco-vigilancia' },
    },
    {
      title: 'Derivar por consumo de drogas',
      detail:
        'Los centros Ciudadela evalúan y derivan a tratamiento ambulatorio, diurno o residencial. Son la puerta de entrada a la red pública en todo el país.',
      source: {
        name: 'Junta Nacional de Drogas, centros de atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
    },
  ],
};
