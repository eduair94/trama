import type { Step } from './help';

/** Day the pages below were read. */
export const CHECKED_ON = '2027-01-01';

const MIDES_PROGRAMME = {
  name: 'MIDES, Programa de Salud Mental',
  url: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental',
};
const ORDINANCE = {
  name: 'MSP, Ordenanza 1488 de 2019, red de atención en salud mental',
  url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2019-11/ord_1488-2019.pdf',
};

/** How to get in without paying, or paying less. The first that fits is the one to try first. */
export const CHEAPER: Step[] = [
  {
    title: 'Centro Martínez Visca: gratis, también si tenés mutualista',
    detail:
      'Es un centro público de Montevideo. Recibe a personas de ASSE y de mutualistas. Tiene centro diurno, apoyo para trabajar y viviendas por un tiempo. El ingreso se pide con un formulario que completa tu psiquiatra.',
    source: { name: 'Centro Martínez Visca', url: 'https://www.cnasm.org.uy/index.php/centro-martinez-visca/' },
    more: { href: '/servicios/centro-martinez-visca', label: 'Cómo se entra' },
  },
  {
    title: 'Centros de ASSE',
    detail:
      'ASSE tiene centros en Montevideo, en Pando y en otros departamentos. Pedile el pase a tu psiquiatra o a tu equipo de salud mental. Casi ninguno publica si recibe a personas de mutualistas: preguntalo antes.',
    source: { name: 'MIDES, equipos de salud mental de ASSE', url: 'https://guiaderecursos.mides.gub.uy/93007/trees' },
    more: { href: '/servicios/centros-de-rehabilitacion-asse-interior', label: 'Centros de ASSE en el interior' },
  },
  {
    title: 'Viviendas y centros diurnos del MIDES',
    detail:
      'Son para mayores de 18 años muy vulnerables que se atienden en ASSE, en Montevideo y Canelones. Lo podés pedir vos. El lugar depende de los cupos. Teléfono: 2400 0302.',
    mail: 'saludmentaldnps@mides.gub.uy',
    source: MIDES_PROGRAMME,
    more: { href: '/servicios/mides-programa-salud-mental', label: 'Qué ofrece y cómo se entra' },
  },
  {
    title: 'EPI, en Nueva Helvecia, Colonia',
    detail: 'Da talleres de rehabilitación. La comisión dijo en 2023 que los usuarios no pagan. Confirmalo al llamar: 4554 5456.',
    source: {
      name: 'Helvecia, EPI presentó la residencia, septiembre de 2023',
      url: 'https://helvecia.com.uy/2023/09/20/epi-presento-detalles-de-la-construccion-de-la-residencia-para-sus-usuarios/',
    },
    more: { href: '/servicios/epi-nueva-helvecia', label: 'Qué ofrece EPI' },
  },
  {
    title: 'Ayuda del BPS para pagar el centro',
    detail:
      'La ayuda extraordinaria aporta $ 8.575,05 por mes para el instituto, valor de enero de 2026. En personas adultas, casi siempre hay que cobrar la pensión por invalidez. El centro tiene que estar en la lista del BPS, y Sur Palermo estaba en la de diciembre de 2026. Puede no cubrir todo el precio: preguntá la diferencia.',
    source: { name: 'BPS, ayuda extraordinaria', url: 'https://www.bps.gub.uy/3555/ayuda-extraordinaria.html' },
    more: { href: '/beneficios/ayuda-extraordinaria-ayex', label: 'Papeles y pasos' },
  },
  {
    title: 'Precio según lo que podés pagar',
    detail:
      'Sur Palermo publica que su tarifa cambia según la capacidad económica de cada persona. No publica montos. En los otros centros pagos, preguntá si hacen lo mismo o si tienen becas.',
    source: { name: 'Sur Palermo, quiénes somos', url: 'https://surpalermo.com.uy/quienes-somos/' },
    more: { href: '/servicios/centro-psicosocial-sur-palermo', label: 'Sur Palermo: cómo se entra' },
  },
  {
    title: 'Por tu prestador: terapia orientada a la rehabilitación',
    detail:
      'Tu prestador tiene que darla si tenés esquizofrenia o trastorno bipolar. Son hasta 48 sesiones por año y se puede renovar hasta 144. El decreto la llama Modo 3. Tiene un copago, menor que el del Modo 2.',
    source: { name: 'IMPO, Decreto 305/011', url: 'https://www.impo.com.uy/bases/decretos-originales/305-2011' },
  },
  {
    title: 'Por tu mutualista: centro diurno o casa de medio camino',
    detail:
      'No los encontramos en la lista de prestaciones obligatorias. Una ordenanza del Ministerio de Salud Pública los nombra como parte de la red de atención, pero no dice quién paga. Pedilo por escrito y nombrá la Ordenanza 1488 de 2019. No asegura el resultado.',
    source: ORDINANCE,
  },
];

/** When a door closes. */
export const DENIED: Step[] = [
  {
    title: 'Primero, en tu prestador',
    detail: 'Presentá el reclamo en la oficina de atención al usuario y pedí la respuesta por escrito.',
    source: {
      name: 'MSP, denuncias sobre instituciones de salud',
      url: 'https://www.gub.uy/tramites/sistema-unico-denuncias-instituciones-salud',
    },
    more: { href: '/ayuda#reclamar', label: 'Cómo reclamar' },
  },
  {
    title: 'Si es un derecho de la Ley de Salud Mental',
    detail:
      'Podés denunciar ante la Comisión Nacional de Contralor de la Atención en Salud Mental. La denuncia se hace en línea, con usuario gub.uy, o en persona. Por dudas, llamá al 1934, interno 6291, de 9:15 a 14:30, o escribí.',
    mail: 'comisioncontralorsaludmental@msp.gub.uy',
    source: { name: 'MSP, denuncia por atención en salud mental', url: 'https://www.gub.uy/tramites/denuncia-atencion-salud-mental' },
  },
];

/** To ask before saying yes, in the words of whoever pays. */
export const ASK_COST = [
  '¿Cuánto cuesta por mes y qué incluye? ¿La medicación va aparte?',
  '¿Tienen convenio con mi prestador o con el BPS?',
  '¿Hay precio según ingresos, o becas?',
  '¿Cuánto hay que esperar y cuánto dura la estadía?',
  '¿Me muestran la habilitación del Ministerio de Salud Pública?',
  '¿Qué pasa si no puedo seguir pagando?',
];
