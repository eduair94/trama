import type { Source } from '@/lib/processes';
import type { Step } from './help';

/** Day the pages below were read. */
export const CHECKED_ON = '2027-01-01';

const MIDES_ORIENTATION: Source = {
  name: 'MIDES, entrevista de orientación laboral',
  url: 'https://www.gub.uy/tramites/solicitud-entrevista-orientacion-laboral',
};

export const PORTALS: Step[] = [
  {
    title: 'Incluyeme: empleo para personas con discapacidad',
    detail:
      'No pide estar en el registro del MIDES. El formulario tiene la opción «discapacidad psicosocial», que es la de salud mental. Las empresas ven el tipo que marcás. El 31 de diciembre de 2026 mostraba 70 vacantes en Uruguay, no todas sólo para personas con discapacidad.',
    source: { name: 'Incluyeme, registro', url: 'https://www.incluyeme.com.uy/registro' },
  },
  {
    title: 'BuscoJobs: búsqueda para personas con discapacidad',
    detail:
      'El 1 de enero de 2027 esa búsqueda mostraba 156 ofertas. No comprobamos que todas sean para personas con discapacidad: leé cada aviso.',
    source: {
      name: 'BuscoJobs, trabajo para personas con discapacidad',
      url: 'https://www.buscojobs.com.uy/ofertas/ma/trabajo-personas-discapacidad',
    },
  },
  {
    title: 'Uruguay Concursa: empleos del Estado con cupo',
    detail:
      'El buscador tiene el filtro «Personas con discapacidad (Art. 49 Ley N° 18.651)». Algunos llamados son sólo para personas con discapacidad y otros les guardan lugares. Piden estar en el registro del MIDES: mirá en las bases para qué fecha.',
    source: { name: 'Uruguay Concursa', url: 'https://www.uruguayconcursa.gub.uy/' },
    more: { href: '/beneficios/cupo-en-empleos-publicos', label: 'Cómo funciona el cupo' },
  },
  {
    title: 'Integra Empleo: la bolsa de trabajo del Ministerio de Trabajo',
    detail:
      'No es sólo para personas con discapacidad. Te registrás, cargás tu perfil y te acercan a empleos, orientación y cursos. Teléfono: 1928, interno 1326, de lunes a viernes de 8 a 17.',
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
    also: { name: 'Centro Martínez Visca, a quién recibe', url: 'https://www.cnasm.org.uy/index.php/centro-martinez-visca/' },
    more: { href: '/servicios/centro-martinez-visca', label: 'El centro y cómo se entra' },
  },
  {
    title: 'Sur Palermo: pasantías y un emprendimiento propio',
    detail:
      'Da orientación para buscar empleo, pasantías en empresas y un emprendimiento, Destapate. Es para personas con un trastorno mental severo y persistente que ya pasaron por una rehabilitación. El centro publica que su tarifa cambia según la capacidad económica. Teléfono: 2902 4350.',
    source: { name: 'Sur Palermo, inserción laboral', url: 'https://surpalermo.com.uy/programa-de-insercion-laboral/' },
    also: { name: 'Sur Palermo, quiénes somos', url: 'https://surpalermo.com.uy/quienes-somos/' },
    more: { href: '/servicios/centro-psicosocial-sur-palermo', label: 'El centro y cómo se entra' },
  },
  {
    title: 'Sámaras, del MIDES',
    detail:
      'Da capacitación y trabajo en una tienda y una cafetería. Se entra por el Programa de Salud Mental, para mayores de 18 años muy vulnerables que se atienden en ASSE. Funciona en Montevideo y Canelones.',
    mail: 'saludmentaldnps@mides.gub.uy',
    source: {
      name: 'MIDES, nuevo espacio de Sámaras, diciembre de 2026',
      url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/samaras-inauguro-nuevo-espacio-integra-tienda-emprendedores-cafeteria-casa',
    },
    also: {
      name: 'MIDES, Programa de Salud Mental',
      url: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental',
    },
    more: { href: '/servicios/samaras-mides', label: 'Qué es Sámaras' },
  },
  {
    title: 'Orientación laboral del MIDES',
    detail:
      'Arma tu perfil y te conecta con cursos y empresas. No es sólo para salud mental: hay que estar en el registro de discapacidad. Es gratis y llega a todo el país. Hoy se pide sólo por correo.',
    mail: 'empleodiscapacidad@mides.gub.uy',
    source: MIDES_ORIENTATION,
    also: { name: 'MIDES, Guía Nacional de Recursos, orientación laboral', url: 'https://guiaderecursos.mides.gub.uy/56977/' },
    more: { href: '/beneficios/orientacion-laboral-del-mides', label: 'Papeles y pasos' },
  },
  {
    title: 'Centros Públicos de Empleo',
    detail:
      'Dan orientación laboral y te acercan a los puestos que hay. Son para toda la población, desde los 15 años. Llevá la cédula, y el currículum si tenés.',
    source: { name: 'Ministerio de Trabajo, servicio público de empleo', url: 'https://www.gub.uy/tramites/servicio-publico-apoyo-empleo' },
  },
];

/** What changes for who works: what to say, and the pension. */
export const RIGHTS: Step[] = [
  {
    title: '¿Tengo que contar mi diagnóstico?',
    detail:
      'Ninguna norma que leímos te obliga. La ley de datos personales dice que nadie puede ser obligado a dar datos sensibles, y los de salud lo son. La Ley de Salud Mental da el derecho a no ser discriminado por un diagnóstico, actual o pasado. No encontramos una norma que diga qué pasa si te lo preguntan en una entrevista.',
    source: { name: 'IMPO, Ley 18.331, artículo 18', url: 'https://www.impo.com.uy/bases/leyes/18331-2008' },
    also: { name: 'IMPO, Ley 19.529 de Salud Mental, artículo 6', url: 'https://www.impo.com.uy/bases/leyes/19529-2017' },
  },
  {
    title: 'Si usás un cupo o pedís un apoyo',
    detail:
      'Con un cupo, la empresa sabe que tenés una discapacidad. El dictamen de discapacidad puede decir la causa principal. Antes de entregar un papel, mirá qué dice y preguntá si alcanza con la constancia del registro. Si necesitás una adaptación, podés pedirla sin contar más de lo necesario.',
    source: { name: 'IMPO, Ley 19.691, empleo privado y discapacidad', url: 'https://www.impo.com.uy/bases/leyes/19691-2018' },
    also: { name: 'IMPO, Decreto 73/019, qué dice el dictamen', url: 'https://www.impo.com.uy/bases/decretos/73-2019' },
    more: { href: '/beneficios/cupo-en-empresas-privadas', label: 'Cupo y apoyos en empresas' },
  },
  {
    title: '¿Pierdo la pensión por invalidez si trabajo?',
    detail:
      'No por trabajar. Si tu incapacidad es severa, el BPS no mira ingresos. Si es común, descuenta el 33 % de lo que pase de tres pensiones de sueldo. También cuentan otros ingresos y los de tu familia. La jubilación por incapacidad tiene otras reglas.',
    source: { name: 'BPS, pensión por invalidez e ingresos', url: 'https://www.bps.gub.uy/20545/' },
    more: { href: '/beneficios/pension-por-invalidez', label: 'La pensión por invalidez' },
  },
  {
    title: 'La empresa puede recibir una ayuda por contratarte',
    detail:
      'El Estado paga hasta el 80 % del sueldo, con un tope, si tenés una discapacidad y estás sin trabajo. La empresa lo pide en Integra Empleo, y vos también tenés que registrarte ahí. Durante el contrato conservás la pensión.',
    source: { name: 'IMPO, Ley 20.506, promoción del empleo', url: 'https://www.impo.com.uy/bases/leyes/20506-2026' },
    also: { name: 'IMPO, Decreto 276/026, artículo 7', url: 'https://www.impo.com.uy/bases/decretos/276-2026' },
    more: { href: '/beneficios/subsidio-para-empresas-que-contratan', label: 'Qué decirle a la empresa' },
  },
];

/** What we looked for and did not find, or cannot tell. */
export const UNKNOWN = [
  'No encontramos en Uruguay un portal de empleo sólo para personas con un trastorno psiquiátrico.',
  'En la portada de Computrabajo y de Gallito no vimos un filtro por discapacidad. En LinkedIn no lo pudimos comprobar.',
  'No encontramos un curso de INEFOP de 2026 al que se anoten personas con discapacidad.',
  'No revisamos las reglas del carné de salud ni de los trabajos con requisitos médicos propios, como manejar.',
];
