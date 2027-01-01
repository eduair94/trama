import type { Source } from '@/lib/processes';
import type { Step } from './help';

/** Day the pages below were read. */
export const CHECKED_ON = '2026-12-31';

const MIDES_ORIENTATION: Source = {
  name: 'MIDES, entrevista de orientación laboral',
  url: 'https://www.gub.uy/tramites/solicitud-entrevista-orientacion-laboral',
};

export const PORTALS: Step[] = [
  {
    title: 'Incluyeme: empleo para personas con discapacidad',
    detail:
      'Es gratis y no pide estar en el registro del MIDES. El formulario tiene la opción «discapacidad psicosocial», que es la de salud mental. Las empresas ven el tipo que marcás. El 31 de diciembre de 2026 mostraba 70 vacantes en Uruguay, no todas sólo para personas con discapacidad.',
    source: { name: 'Incluyeme, registro', url: 'https://www.incluyeme.com.uy/registro' },
  },
  {
    title: 'Uruguay Concursa: empleos del Estado con cupo',
    detail:
      'El buscador tiene el filtro «Personas con discapacidad (Art. 49 Ley N° 18.651)». Algunos llamados son sólo para personas con discapacidad. Otros guardan una parte de los lugares. Tenés que estar en el registro del MIDES cuando cierra la inscripción.',
    source: { name: 'Uruguay Concursa', url: 'https://www.uruguayconcursa.gub.uy/' },
    more: { href: '/beneficios/cupo-en-empleos-publicos', label: 'Cómo funciona el cupo' },
  },
  {
    title: 'Integra Empleo: la bolsa de trabajo del Ministerio de Trabajo',
    detail: 'Es gratis y es para toda la población. Teléfono: 1928, interno 1326, de lunes a viernes de 8 a 17.',
    mail: 'integraempleo@mtss.gub.uy',
    source: { name: 'Integra Empleo', url: 'https://www.integraempleo.gub.uy/home' },
  },
];

/** Somebody goes with the person before and during the job. */
export const SUPPORTED: Step[] = [
  {
    title: 'Programa Ceibo, del Centro Martínez Visca',
    detail:
      'Un técnico te acompaña a buscar un empleo común y a mantenerlo. Es gratis y recibe a personas de ASSE y de mutualistas. Queda en Cubo del Norte 3717, Montevideo. Teléfono: 2336 3275.',
    mail: 'info@centromartinezvisca.org.uy',
    source: { name: 'Centro Martínez Visca, Programa Ceibo', url: 'https://www.cnasm.org.uy/index.php/programa-ceibo/' },
    more: { href: '/servicios/centro-martinez-visca', label: 'El centro y cómo se entra' },
  },
  {
    title: 'Sur Palermo: pasantías y un emprendimiento propio',
    detail:
      'Da orientación para buscar empleo, pasantías en empresas y un emprendimiento, Destapate. Es para quien ya pasó por un proceso de rehabilitación. Se paga según lo que cada persona puede. Teléfono: 2902 4350.',
    source: { name: 'Sur Palermo, inserción laboral', url: 'https://surpalermo.com.uy/programa-de-insercion-laboral/' },
    more: { href: '/servicios/centro-psicosocial-sur-palermo', label: 'El centro y cómo se entra' },
  },
  {
    title: 'Sámaras, del MIDES',
    detail:
      'Da capacitación y trabajo en una tienda y una cafetería. Se entra por el Programa de Salud Mental, para mayores de 18 años muy vulnerables que se atienden en ASSE.',
    mail: 'saludmentaldnps@mides.gub.uy',
    source: {
      name: 'MIDES, nuevo espacio de Sámaras, diciembre de 2026',
      url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/samaras-inauguro-nuevo-espacio-integra-tienda-emprendedores-cafeteria-casa',
    },
    more: { href: '/servicios/samaras-mides', label: 'Qué es Sámaras' },
  },
  {
    title: 'Orientación laboral del MIDES',
    detail:
      'Arma tu perfil y te conecta con cursos y empresas. No es sólo para salud mental: hay que estar en el registro de discapacidad. Es gratis y llega a todo el país. Hoy se pide sólo por correo.',
    mail: 'empleodiscapacidad@mides.gub.uy',
    source: MIDES_ORIENTATION,
    more: { href: '/beneficios/orientacion-laboral-del-mides', label: 'Papeles y pasos' },
  },
  {
    title: 'Centros Públicos de Empleo',
    detail: 'Ayudan con el currículum y derivan a cursos. Son gratis, desde los 15 años, y no piden un diagnóstico.',
    source: { name: 'Ministerio de Trabajo, servicio público de empleo', url: 'https://www.gub.uy/tramites/servicio-publico-apoyo-empleo' },
  },
];

/** What changes for who works: what to say, and the pension. */
export const RIGHTS: Step[] = [
  {
    title: '¿Tengo que contar mi diagnóstico?',
    detail:
      'Ninguna norma que leímos te obliga. La ley de datos personales dice que nadie puede ser obligado a dar datos sensibles, y los de salud lo son. No encontramos una norma que diga qué pasa si te lo preguntan en una entrevista.',
    source: { name: 'IMPO, Ley 18.331, artículo 18', url: 'https://www.impo.com.uy/bases/leyes/18331-2008' },
  },
  {
    title: 'Si usás un cupo o pedís un apoyo',
    detail:
      'Con un cupo, la empresa sabe que tenés una discapacidad. La constancia no es un diagnóstico. Si necesitás un apoyo, podés pedir lo que te hace falta, por ejemplo un horario o una pausa.',
    source: { name: 'IMPO, Ley 19.691, empleo privado y discapacidad', url: 'https://www.impo.com.uy/bases/leyes/19691-2018' },
    more: { href: '/beneficios/cupo-en-empresas-privadas', label: 'Cupo y apoyos en empresas' },
  },
  {
    title: '¿Pierdo la pensión por invalidez si trabajo?',
    detail:
      'No por trabajar. La cobrás entera mientras tu sueldo no pase de tres pensiones. Si pasa, el BPS descuenta el 33 % de lo que sobra. Otros ingresos tienen un tope más bajo. La jubilación por incapacidad tiene otras reglas.',
    source: { name: 'BPS, pensión por invalidez e ingresos', url: 'https://www.bps.gub.uy/20545/' },
    more: { href: '/beneficios/pension-por-invalidez', label: 'La pensión por invalidez' },
  },
  {
    title: 'La empresa puede recibir una ayuda por contratarte',
    detail:
      'El Estado paga hasta el 80 % del sueldo, con un tope, si tenés una discapacidad y estás sin trabajo. La empresa lo pide en Integra Empleo. Durante el contrato conservás la pensión.',
    source: { name: 'IMPO, Ley 20.506, promoción del empleo', url: 'https://www.impo.com.uy/bases/leyes/20506-2026' },
    more: { href: '/beneficios/subsidio-para-empresas-que-contratan', label: 'Qué decirle a la empresa' },
  },
];

/** What we looked for and did not find, or cannot tell. */
export const UNKNOWN = [
  'No encontramos en Uruguay un portal de empleo sólo para personas con un trastorno psiquiátrico.',
  'Computrabajo y Gallito no muestran un filtro por discapacidad. En BuscoJobs y LinkedIn no lo pudimos comprobar.',
  'No encontramos un llamado de INEFOP de 2026 para personas con discapacidad.',
  'No revisamos las reglas del carné de salud ni de los trabajos con requisitos médicos propios, como manejar.',
];
