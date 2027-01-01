import type { Service } from '@/lib/services';
import { MINISTRY_LIST } from './inpatient';

/** The one of March 2023, which says how the permit of each place was going. */
const MINISTRY_2023 = {
  name: 'MSP, listado de establecimientos psiquiátricos habilitados y en trámite',
  url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2023-03/Res%20238%202023_removed%20(1).pdf',
};
/** Where the extraordinary help of the BPS can be used, December 2026. */
const AYEX_LIST = { name: 'BPS, institutos para la ayuda extraordinaria, diciembre de 2026', url: 'https://www.bps.gub.uy/15568/' };

export const REHABILITACION: Service[] = [
  {
    slug: 'mides-alojamientos-con-apoyos',
    name: 'Alojamientos con Apoyos (MIDES)',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: ['adultos'],
    summary:
      'Alojamiento público las 24 horas, por un tiempo o permanente, para personas con discapacidad de 18 a 64 años que no tienen dónde vivir con los apoyos que necesitan.',
    about: [
      'No es solo para salud mental: recibe a personas con distintos tipos de discapacidad, y algunos lugares no trabajan con discapacidad psicosocial.',
      'Arma con cada persona un plan de apoyos para ganar autonomía.',
      'Acompaña la búsqueda de trabajo, el estudio y los trámites sociales.',
      'La guía dice que llega a todo el país.',
    ],
    offers: ['Alojamiento transitorio', 'Alojamiento permanente', 'Plan individual de apoyos', 'Acompañamiento para trabajar o estudiar'],
    access: [
      'Se escribe a alojamientoconapoyos@mides.gub.uy y se pide el formulario y el modelo de informe social.',
      'El formulario lo completa un médico o profesional de la salud, y el informe social lo hace el profesional que deriva.',
      'Después hay una entrevista y una evaluación. El ingreso es voluntario.',
      'Piden documentación vigente, estar afiliado a ASSE y llevar medicación para 30 días.',
    ],
    professionals: [
      'El profesional que deriva hace el informe social con el modelo que manda el programa. Conviene agregar documentos y recibo del BPS.',
    ],
    places: [],
    phones: [
      {
        number: '2400 0302',
        note: 'interno 6141 - 6142',
      },
    ],
    mail: 'alojamientoconapoyos@mides.gub.uy',
    site: 'https://guiaderecursos.mides.gub.uy/171757/trees',
    unknowns: [
      'Qué casas reciben a personas con un trastorno mental severo',
      'Cuántos cupos hay y cuánto se espera',
      'Si se paga algo con la pensión',
    ],
    caveat: 'La ficha del MIDES no muestra fecha.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, Guía Nacional de Recursos, Alojamientos con apoyos',
        url: 'https://guiaderecursos.mides.gub.uy/171757/trees',
      },
    ],
  },
  {
    slug: 'casa-medio-camino-san-carlos',
    name: 'Casa de Medio Camino de San Carlos (ASSE)',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: [],
    summary:
      'Casa pública en Maldonado para personas con trastornos mentales graves que salen de una internación y todavía no pueden vivir solas o volver con su familia.',
    about: [
      'Tiene lugar para diez personas. Abrió en noviembre de 2016.',
      'La estadía va de tres meses a dos años.',
      'Trabajan cuidadores, enfermería, asistente social y médico psiquiatra.',
    ],
    offers: ['Vivienda transitoria con apoyo', 'Seguimiento de un equipo de salud'],
    access: [
      'Es para personas que estuvieron internadas por un cuadro agudo y siguen con dificultades para la vida autónoma.',
      'No encontramos publicado cómo se pide el lugar. Podés preguntar en el equipo de salud mental de San Carlos.',
    ],
    places: [
      {
        name: 'Equipo de Salud Mental San Carlos',
        address: 'Dr. Andrés Ceberio 519, esquina 4 de Octubre',
        city: 'San Carlos',
        department: 'Maldonado',
      },
    ],
    phones: [
      {
        number: '4266 8162',
        note: 'interno 138, Equipo de Salud Mental San Carlos, administración',
        other: true,
      },
      {
        number: '4266 8162',
        note: 'interno 139, Equipo de Salud Mental San Carlos, policlínica y coordinación',
        other: true,
      },
    ],
    mail: 'psiquiatria.sancarlos@asse.com.uy',
    site: 'https://www.asse.com.uy/contenido/San-Carlos-ASSE-inauguro-Casa-de-Medio-Camino-y-avanza-en-la-implementacion-del-nuevo-modelo-de-abordaje-a-la-Salud-Mental-9331',
    unknowns: ['Cómo se pide el ingreso', 'Si hay lugar o lista de espera', 'Si solo es para personas que se atienden en ASSE', 'Edades'],
    caveat:
      'La descripción es de 2016. Una nota de prensa de octubre de 2025 muestra que la casa seguía funcionando. El teléfono, el mail y la dirección son del equipo de salud mental, no de la casa.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'ASSE, inauguración de la Casa de Medio Camino de San Carlos',
        url: 'https://www.asse.com.uy/contenido/San-Carlos-ASSE-inauguro-Casa-de-Medio-Camino-y-avanza-en-la-implementacion-del-nuevo-modelo-de-abordaje-a-la-Salud-Mental-9331',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Equipo Salud Mental San Carlos',
        url: 'https://guiaderecursos.mides.gub.uy/97917/trees',
      },
      {
        name: 'FM Gente, jornada por el Día Mundial de la Salud Mental',
        url: 'https://www.fmgente.com.uy/noticias/silencio-tabu-maldonado-marco-mundial-77825.html',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Casa Medio Camino',
        url: 'https://guiaderecursos.mides.gub.uy/126833/trees',
      },
    ],
  },
  {
    slug: 'centro-benito-menni',
    name: 'Centro de Rehabilitación Psicosocial Benito Menni (Hermanas Hospitalarias)',
    searchTitle: 'Centro Benito Menni: teléfono y dirección',
    kind: 'rehabilitacion',
    runBy: 'sociedad-civil',
    people: [],
    summary:
      'Hogar con atención las 24 horas y residencias con apoyo, en Montevideo, para personas con trastornos mentales severos y persistentes.',
    about: [
      'Tiene tres programas: el Hogar Protegido, las Residencias Asistidas y la Casa de Medio Camino Los Olivos. Suman 74 lugares en cinco sedes.',
      'El Hogar Protegido tiene lugar para 36 personas y equipo las 24 horas. Abrió en 2002.',
      'Las tres Residencias Asistidas son para quienes ya hicieron su proceso en el hogar: viven en grupo, con más autonomía y un mínimo de apoyo.',
      'Los Olivos abrió en 2024 por un convenio con el MIDES, con fondos públicos. Tiene 20 lugares, para personas en situación de calle con problemas de salud mental. La estadía va de seis meses a dos años.',
      'Lo lleva adelante una congregación religiosa católica.',
    ],
    offers: ['Hogar de medio camino las 24 horas', 'Residencias con apoyo', 'Enfermería y seguimiento profesional', 'Comidas'],
    access: [
      'Reciben a personas del sistema público y del privado.',
      'A las Residencias Asistidas se llega después de pasar por el Hogar Protegido.',
      'Se empieza por teléfono o por WhatsApp, y ahí coordinan una entrevista. Según su página, no piden requisitos previos.',
      'A Los Olivos no se entra por tu cuenta: deriva un equipo del MIDES junto con Trabajo Social del Hospital Vilardebó.',
    ],
    places: [
      {
        name: 'Hogar Protegido',
        address: 'Solís Grande 946, barrio Capurro',
        department: 'Montevideo',
      },
      {
        name: 'Casa de Medio Camino Los Olivos',
        address: 'Larrobla 977',
        department: 'Montevideo',
        note: 'Sólo con una derivación del MIDES y del Hospital Vilardebó.',
      },
    ],
    phones: [
      {
        number: '2308 6823',
      },
    ],
    mail: 'coordinadora@hospitalarias.uy',
    site: 'https://hospitalarias.uy/centro/inicio/',
    unknowns: ['Cuánto cuesta y quién lo paga', 'Cuánto tiempo se puede estar', 'Si hay lista de espera', 'Edades'],
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'Hermanas Hospitalarias, sedes en Uruguay',
        url: 'https://www.hospitalariasamerica.org/uruguay',
      },
      {
        name: 'MIDES, tercera casa de medio camino, 2024',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/se-inauguro-tercer-centro-24-hs-para-personas-problemas-salud-mental',
      },
      {
        name: 'Hermanas Hospitalarias, Centro Benito Menni',
        url: 'https://hospitalarias.uy/centro/inicio/',
      },
    ],
  },
  {
    slug: 'centro-el-taller-paysandu',
    name: 'Centro de Rehabilitación Psicosocial El Taller (ASSE), Paysandú',
    searchTitle: 'Centro El Taller, Paysandú: teléfono y dirección',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: [],
    summary:
      'Centro público de rehabilitación en Paysandú para personas con trastornos mentales graves y persistentes que se atienden en ASSE.',
    about: [
      'Pertenece al servicio comunitario de salud mental de ASSE.',
      'Según la prensa local, en diciembre de 2026 iban unas 60 personas.',
      'Cada persona tiene un plan propio, y el equipo trabaja también con la familia y con otras instituciones.',
      'Todos los años, en diciembre, hace una feria abierta con lo que se produce en los talleres.',
    ],
    offers: [
      'Cerámica y artes plásticas',
      'Huerta y jardinería',
      'Música y musicoterapia',
      'Educación física',
      'Apoyo para la inclusión laboral, educativa y social',
    ],
    access: ['Se entra por derivación del psiquiatra tratante.'],
    places: [
      {
        name: 'El Taller',
        address: 'Uruguay 1011, esquina Treinta y Tres Orientales',
        department: 'Paysandú',
      },
    ],
    phones: [
      {
        number: '4725 1579',
      },
    ],
    site: 'https://guiaderecursos.mides.gub.uy/126408/trees',
    unknowns: ['Días y horarios', 'Edades', 'Si reciben a personas que no se atienden en ASSE'],
    caveat:
      'La guía del MIDES lo llama Taller Gamundi y no tiene fecha. Cómo se entra y qué talleres hay sale de notas de El Telégrafo de 2024 y 2026, no de una página de ASSE.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Taller Gamundi',
        url: 'https://guiaderecursos.mides.gub.uy/126408/trees',
      },
      {
        name: 'El Telégrafo, feria navideña en el centro',
        url: 'https://www.eltelegrafo.com/2026/12/feria-navidena-en-el-centro-de-rehabilitacion-psicosocial/',
      },
      {
        name: 'El Telégrafo, una feria navideña especial',
        url: 'https://www.eltelegrafo.com/2024/12/una-feria-navidena-especial/',
      },
      {
        name: 'ASSE, actividades por la nueva Ley de Salud Mental',
        url: 'https://www.asse.com.uy/auc.aspx?10185',
      },
    ],
  },
  {
    slug: 'centro-nelida-giacoya-florida',
    name: 'Centro de Salud Mental Dra. Nélida Giacoya, Florida',
    kind: 'rehabilitacion',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Centro de rehabilitación psicosocial en la ciudad de Florida, con talleres y actividades sociales y educativas.',
    about: [
      'Hace talleres laborales, de manualidades, expresión corporal, teatro y música.',
      'Tiene actividades sociales y educativas por un convenio con el BPS.',
      'La guía del MIDES lo registra como centro de rehabilitación de ASSE, y el Mapeo de la Sociedad Civil como organización social.',
    ],
    offers: ['Talleres laborales', 'Manualidades', 'Expresión corporal', 'Teatro', 'Música'],
    access: ['No encontramos publicado cómo se entra: preguntá por teléfono.'],
    places: [
      {
        name: 'Centro Dra. Nélida Giacoya',
        address: 'Independencia y Rambla Costanera',
        department: 'Florida',
      },
    ],
    phones: [
      {
        number: '4352 6004',
      },
      {
        number: '099 387 646',
      },
    ],
    site: 'https://www.instagram.com/centronelidagiacoya/',
    unknowns: ['Días y horarios', 'Si se paga', 'Si hace falta derivación o ser de ASSE', 'Edades'],
    caveat:
      'Figura en la lista del BPS de instituciones donde se puede usar la ayuda extraordinaria. Esa lista no tiene fecha: preguntá si sigue vigente.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil, Centro Dra. Nélida Giacoya',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/centro-de-salud-mental-dra-nelida-giacoya/',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Psicosocial Nélida Giacoya',
        url: 'https://guiaderecursos.mides.gub.uy/126834/trees',
      },
      {
        name: 'BPS, instituciones para ayudas extraordinarias',
        url: 'https://www.bps.gub.uy/bps/file/22435/1/instituciones-discapacidad-ayex-en-rni..pdf',
      },
    ],
  },
  {
    slug: 'centro-diurno-sayago',
    name: 'Centro Diurno Sayago (ASSE)',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: [],
    summary: 'Centro diurno público de rehabilitación en salud mental, en el barrio Sayago de Montevideo.',
    about: [
      'Es de ASSE, el prestador público de salud.',
      'En octubre de 2017 cumplió 17 años.',
      'Entre sus actividades figuran un taller de plástica y murales hechos con gente del barrio.',
    ],
    offers: ['Centro diurno', 'Taller de plástica'],
    access: [
      'Una guía oficial lo ubica entre los servicios para personas que se atienden en ASSE.',
      'No encontramos publicados los pasos para entrar: preguntá por teléfono o en tu equipo de salud mental de ASSE.',
    ],
    places: [
      {
        name: 'Centro Diurno Sayago',
        address: 'Av. Sayago 1125, entre Elías Regules y Bvar. José Batlle y Ordóñez',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2355 5242',
      },
    ],
    mail: 'cdsayago@gmail.com',
    site: 'https://guiaderecursos.mides.gub.uy/97880/trees',
    unknowns: ['Días y horarios', 'Si hace falta derivación', 'Edades', 'Qué talleres hay hoy', 'Cuánto se espera para entrar'],
    caveat:
      'Las fichas oficiales con el teléfono y la dirección no tienen fecha, y la última noticia de ASSE que encontramos es de 2017. Llamá antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro Diurno Sayago',
        url: 'https://guiaderecursos.mides.gub.uy/97880/trees',
      },
      {
        name: 'Junta Nacional de Drogas, guía de servicios, Montevideo',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/guia-servicios-atencion-tratamiento-para-personas-uso-problematico-9',
      },
      {
        name: 'ASSE, 17º aniversario del Centro Diurno de Sayago',
        url: 'https://www.asse.com.uy/auc.aspx?10189',
      },
    ],
  },
  {
    slug: 'centro-martinez-visca',
    name: 'Centro Nacional de Rehabilitación Psíquica Dr. Alberto Martínez Visca',
    searchTitle: 'Centro Martínez Visca: teléfonos y dirección',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: ['adultos', 'mayores', 'familias'],
    summary:
      'Centro público y gratuito de rehabilitación en Montevideo para personas con trastornos de salud mental, con centro diurno, apoyo para trabajar y viviendas transitorias.',
    about: [
      'Depende de la Comisión Nacional de Apoyo a la Salud Mental, el organismo que antes se llamaba Patronato del Psicópata.',
      'El centro diurno se organiza en grupos: de 18 a 25 años, de 25 a 60, desde los 60, y uno para quienes ya hicieron un proceso de rehabilitación.',
      'Cada persona trabaja con objetivos propios, y el centro también apoya a la familia o a la gente cercana.',
      'El programa Ceibo acompaña a buscar, conseguir y mantener un empleo en empresas.',
      'El programa Arrayán ofrece vivienda transitoria: pensión social, apartamentos supervisados y apoyo en la casa de la persona.',
    ],
    offers: [
      'Centro diurno por grupos de edad',
      'Empleo con apoyo (programa Ceibo)',
      'Vivienda transitoria con apoyo (programa Arrayán)',
      'Apoyo a familiares',
    ],
    access: [
      'Se pide el ingreso con un formulario que está en la página del centro. Lleva diagnóstico, resumen clínico y tratamiento, así que conviene completarlo con el psiquiatra tratante.',
      'Se entrega con copia de la cédula en Cubo del Norte 3717, de lunes a viernes de 8 a 16, o se manda escaneado a direcciontecnica@centromartinezvisca.org.uy.',
      'Después hay una entrevista con psiquiatra, psicólogo y trabajador social, junto con la familia o un referente.',
      'Reciben a personas de prestadores públicos y privados.',
    ],
    cost: 'Gratuito, según la página del centro.',
    free: true,
    professionals: [
      'El formulario de ingreso tiene lugar para la institución que deriva, el resumen clínico, el tratamiento y los objetivos de la derivación.',
    ],
    places: [
      {
        name: 'Centro Martínez Visca',
        address: 'Cubo del Norte 3717',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2336 3275',
      },
      {
        number: '2336 3249',
        note: 'interno 203, figura en el formulario de ingreso',
      },
      {
        number: '092 300 455',
        note: 'figura en el formulario de ingreso',
      },
    ],
    mail: 'info@centromartinezvisca.org.uy',
    site: 'https://www.cnasm.org.uy/index.php/centro-martinez-visca/',
    hours: 'Lunes a viernes de 8 a 16.',
    unknowns: [
      'Cuánto se espera para entrar',
      'Cómo participa alguien que vive en el interior',
      'Si dan almuerzo o ayuda con el transporte',
      'Cuántos lugares tiene la vivienda transitoria',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'CONASAM, Centro Martínez Visca',
        url: 'https://www.cnasm.org.uy/index.php/centro-martinez-visca/',
      },
      {
        name: 'CONASAM, Centro Diurno',
        url: 'https://www.cnasm.org.uy/index.php/centro-diurno/',
      },
      {
        name: 'CONASAM, Programa Ceibo',
        url: 'https://www.cnasm.org.uy/index.php/programa-ceibo/',
      },
      {
        name: 'CONASAM, Programa Arrayán',
        url: 'https://www.cnasm.org.uy/index.php/programa-arrayan/',
      },
      {
        name: 'CONASAM, Programa de Ingreso',
        url: 'https://www.cnasm.org.uy/index.php/elementor-1885/',
      },
      {
        name: 'CONASAM, formulario de solicitud de ingreso',
        url: 'https://www.cnasm.org.uy/wp-content/uploads/2024/04/Formulario-solicitud-de-ingreso-a-CMV.pdf',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro Martínez Visca',
        url: 'https://guiaderecursos.mides.gub.uy/88678/trees',
      },
    ],
  },
  {
    slug: 'centro-psicosocial-pando',
    name: 'Centro Psicosocial Pando (ASSE)',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: ['adultos', 'mayores'],
    summary: 'Centro diurno público para mayores de 18 años de todo Canelones con trastornos mentales severos.',
    about: [
      'En octubre de 2025 iban unas 50 personas.',
      'ASSE lo presenta como el único centro de este tipo en el departamento.',
      'Buscan que cada persona vuelva a armar su vida afuera: el centro es una etapa, no un lugar para quedarse.',
      'Parte de los talleres se hace en el hospital, en la plaza de deportes y en el centro cultural de Pando.',
    ],
    offers: ['Pintura', 'Teatro', 'Música', 'Huerta', 'Habilidades sociales', 'Estimulación cognitiva', 'Karate'],
    access: [
      'Se llega por derivación: del equipo de salud mental de la policlínica, o después de una internación.',
      'Reciben a personas de todo Canelones.',
    ],
    places: [
      {
        name: 'Centro Psicosocial Pando',
        city: 'Pando',
        department: 'Canelones',
      },
    ],
    phones: [
      {
        number: '2292 4752',
      },
    ],
    mail: 'rehabilitacion.pando@gmail.com',
    site: 'https://www.asse.com.uy/contenido/Centro-Psicosocial-Pando-Acompanar-un-proyecto-de-vida-15231',
    hours: 'Lunes a viernes, en horario extendido.',
    unknowns: [
      'Dirección exacta: las dos fichas oficiales no coinciden',
      'A qué hora abre y cierra',
      'Si pueden ir personas que no se atienden en ASSE',
      'Si ayudan con el transporte desde otras ciudades',
    ],
    caveat:
      'La guía del MIDES publica dos direcciones distintas: Independencia 1128 y Artigas 1181. Llamá antes de ir. Las fichas no tienen fecha.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'ASSE, Centro Psicosocial Pando',
        url: 'https://www.asse.com.uy/contenido/Centro-Psicosocial-Pando-Acompanar-un-proyecto-de-vida-15231',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Pando, Centro de Rehabilitación',
        url: 'https://guiaderecursos.mides.gub.uy/97904/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Psicosocial Pando',
        url: 'https://guiaderecursos.mides.gub.uy/126835/trees',
      },
    ],
  },
  {
    slug: 'centro-psicosocial-sur-palermo',
    name: 'Centro Psicosocial Sur Palermo (Fundación Mentalis)',
    kind: 'rehabilitacion',
    runBy: 'sociedad-civil',
    people: ['adultos', 'mayores', 'familias'],
    summary:
      'Centro de una fundación sin fines de lucro, en Montevideo, para la rehabilitación de jóvenes y adultos con trastornos mentales severos y persistentes.',
    about: [
      'Funciona como centro diurno, con grupos terapéuticos, talleres y seguimiento individual.',
      'Tiene un grupo de mañana para personas cuyo trastorno empezó en la infancia.',
      'Trabaja la inclusión laboral con emprendimientos propios, como Destapate, y con pasantías en empresas públicas y privadas.',
      'También tiene casas con supervisión, que se pagan con el aporte de las familias.',
      'Trabaja desde 1987.',
    ],
    offers: [
      'Centro diurno',
      'Grupos terapéuticos',
      'Grupo de mañana para trastornos de inicio temprano',
      'Pasantías y emprendimientos laborales',
      'Viviendas supervisadas',
      'Espacio recreativo los sábados de tarde',
      'Psicoterapia individual y familiar',
      'Información y orientación para familiares',
    ],
    access: [
      'Pide tener tratamiento psiquiátrico por fuera del centro y que la familia se comprometa con el proceso.',
      'Se paga un arancel o se entra por un convenio vigente.',
      'El Club del Sur, el espacio recreativo de los sábados, está abierto a cualquier persona con trastornos psíquicos.',
      'Para las propuestas laborales hay que haber pasado antes por un proceso de rehabilitación.',
    ],
    cost: 'Se paga arancel, salvo convenio. Según su página, la tarifa cambia de acuerdo a la capacidad económica de cada persona. No publica montos.',
    places: [
      {
        name: 'Sede',
        address: 'Santiago de Chile 906',
        department: 'Montevideo',
      },
      {
        name: 'Anexo',
        address: 'Gonzalo Ramírez 1374',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2902 4350',
      },
      {
        number: '2908 5147',
      },
    ],
    site: 'https://surpalermo.com.uy/',
    hours: 'Lunes a viernes de 10 a 19.',
    unknowns: [
      'Cuánto sale por mes',
      'Con qué instituciones tiene convenio',
      'Si hay lugar en las viviendas supervisadas',
      'Cuánto se espera para entrar',
    ],
    caveat: 'Está en la lista del BPS de diciembre de 2026 para usar la ayuda extraordinaria. Preguntá si cubre todo el arancel.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'Centro Psicosocial Sur Palermo, inicio',
        url: 'https://surpalermo.com.uy/',
      },
      {
        name: 'Sur Palermo, Quiénes somos',
        url: 'https://surpalermo.com.uy/quienes-somos/',
      },
      {
        name: 'Sur Palermo, Rehabilitación psicosocial integral',
        url: 'https://surpalermo.com.uy/rehabilitacion-psicosocial-integral-del-cpsp/',
      },
      {
        name: 'Sur Palermo, Programa de vivienda supervisada',
        url: 'https://surpalermo.com.uy/programa-de-vivienda-supervisada/',
      },
      {
        name: 'Sur Palermo, Club del Sur',
        url: 'https://surpalermo.com.uy/club-del-sur/',
      },
      {
        name: 'Sur Palermo, Grupo Matinal',
        url: 'https://surpalermo.com.uy/grupo-matinal/',
      },
      {
        name: 'Sur Palermo, Programa de inserción laboral',
        url: 'https://surpalermo.com.uy/programa-de-insercion-laboral/',
      },
      AYEX_LIST,
    ],
  },
  {
    slug: 'centros-de-rehabilitacion-asse-interior',
    name: 'Centros de rehabilitación en salud mental de ASSE en el interior',
    searchTitle: 'Centros de rehabilitación de ASSE en el interior',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: [],
    summary: 'Centros públicos de ASSE en 13 departamentos del interior para la rehabilitación de personas con trastornos mentales.',
    about: [
      'La guía de recursos del MIDES los registra como centros de rehabilitación de ASSE. La persona va a talleres durante el día y no queda internada.',
      'ASSE explica que son para personas con un trastorno mental grave y que no todos funcionan igual.',
      'En algunos departamentos la gente los conoce como el Patronato, por el Patronato del Psicópata. Es una institución que creó una ley de 1948 para atender y proteger a personas con enfermedades mentales.',
      'Cada centro tiene abajo sus actividades y la prueba más nueva que encontramos de que funciona.',
      'Paysandú, Pando y Florida tienen página propia en este sitio.',
    ],
    offers: [
      'Rehabilitación en salud mental',
      'Talleres de arte, música, huerta u oficios, según el centro',
      'Educación física o deportes, en algunos centros',
    ],
    access: [
      'Si te atendés en ASSE, pedile el pase a tu psiquiatra o al equipo de salud mental. En Melo, Salto y Fray Bentos ese es el camino publicado.',
      'Para llegar al equipo de salud mental de ASSE, consultá en tu policlínica. Te deriva el equipo de atención básica o la emergencia.',
      'En Salto, un equipo del centro evalúa después cada pedido. En Melo, un grupo de profesionales evalúa a quienes llegan de otros servicios de salud.',
      'Si te atendés en una mutualista, preguntá antes en el centro. Fray Bentos recibe solo a usuarios de ASSE, según un informe de 2024.',
      'ASSE informó sobre sus centros de todo el país en 2012 y 2013. Al 15 % de los usuarios lo había derivado una mutualista, contando los centros de Montevideo.',
    ],
    cost: 'El Caminante, en Colonia, es gratuito para usuarios de ASSE, según una nota de prensa de 2020. De los otros centros no encontramos el costo publicado. Preguntalo al llamar.',
    places: [
      {
        name: 'Centro de Rehabilitación El Resguardo',
        address: 'Gral. Flores 284, esquina Av. Cnel. Carlos Lecueder',
        department: 'Artigas',
        phones: [
          {
            number: '4772 7911',
          },
        ],
        note: 'Recibe sobre todo a pacientes de ASSE. En octubre de 2025 la prensa local contó que llevaba más de 26 años de trabajo.',
      },
      {
        name: 'Centro de Rehabilitación Psicosocial Cerro Largo',
        address: 'Bartolomé Silva 584',
        city: 'Melo',
        department: 'Cerro Largo',
        phones: [
          {
            number: '4643 0712',
          },
        ],
        hours: 'Desde las 8 de la mañana. La nota no dice los días ni la hora de cierre.',
        note: 'Carpintería, huerta, herrería, pintura, deportes y cocina. El equipo tiene psicólogo, trabajador social, enfermería y talleristas. Cumplió 30 años en 2026 y en noviembre funcionaba.',
      },
      {
        name: 'Centro de Rehabilitación El Caminante',
        address: 'Gral. Flores 528',
        city: 'Colonia del Sacramento',
        department: 'Colonia',
        phones: [
          {
            number: '4522 6960',
          },
        ],
        note: 'Danza, comunicación, radio, huerta, cocina y espacios grupales. No tiene internación. La dirección es la de su propia página, con publicaciones de diciembre de 2026. El registro del MIDES todavía dice Alberto Méndez 162.',
      },
      {
        name: 'Centro de Rehabilitación Hilda Camejo',
        address: 'Luis Batlle Berres 559, esquina Dr. Miguel C. Rubino',
        department: 'Durazno',
        phones: [
          {
            number: '4362 7701',
            note: 'interno 149, Equipo de Salud Mental de Durazno, no es el centro',
            other: true,
          },
        ],
        note: 'En 2016 ASSE contó que el taller abría de lunes a viernes de tarde. Iban unas 13 personas por día. No encontramos datos más nuevos: confirmá antes de ir.',
      },
      {
        name: 'Centro Taller Rehabilitación',
        address: 'Sarandí 741, esquina Treinta y Tres',
        city: 'Trinidad',
        department: 'Flores',
        phones: [
          {
            number: '4364 8164',
          },
          {
            number: '4364 4555',
            note: 'internos 118 y 155, Equipo de Salud Mental de Flores, no es el centro',
            other: true,
          },
        ],
        note: 'En 2024 tuvo clases de educación de adultos de la ANEP, que lo llama Patronato del Psicópata.',
      },
      {
        name: 'Centro de Rehabilitación Psicosocial Casa Taller',
        address: 'Gral. de la Llana 1166, esquina Dr. Juan Carlos Dighiero',
        city: 'Minas',
        department: 'Lavalleja',
        phones: [
          {
            number: '4442 7163',
          },
        ],
        note: 'Depende del Hospital Vidal y Fuentes. Tiene un coro de usuarios, que se presentó en octubre de 2026. La Intendencia donó en 2025 los alimentos para la merienda.',
      },
      {
        name: 'Centro de Rehabilitación Psicosocial Dr. Antolín Páez (Encuentros)',
        address: '25 de Mayo 878',
        department: 'Maldonado',
        phones: [
          {
            number: '4225 0481',
          },
        ],
        note: 'Confirmá la dirección por teléfono. La de 25 de Mayo es de 2019 y el registro del MIDES, sin fecha, dice Colonia esquina Simón del Pino. En 2019 tenía teatro, música y educación física. Un convenio de ese año previó atender ahí a usuarios de AMDM y CRAME. En octubre de 2025 sus usuarios participaron de una jornada.',
      },
      {
        name: 'Centro Diurno Psicosocial Mi Casita',
        address: 'Ituzaingó, esquina 18 de Julio',
        city: 'Fray Bentos',
        department: 'Río Negro',
        phones: [
          {
            number: '4562 3512',
            note: 'es también el teléfono del hospital: pedí por Mi Casita',
          },
        ],
        note: 'Según un informe de 2024, recibe solo a usuarios de ASSE, derivados desde el hospital. Tenía 12 horas de taller por semana. Lo gestiona una asociación de familiares y vecinos, con personal de ASSE. Está en el local del centro de salud.',
      },
      {
        name: 'Centro de Rehabilitación Rivera',
        address: 'Pte. Feliciano Alberto Viera, esquina Ituzaingó',
        department: 'Rivera',
        phones: [
          {
            number: '4622 3307',
          },
        ],
        note: 'En 2024 la ANEP dio clases de educación de adultos en el Patronato del Psicópata de Rivera. No encontramos otras noticias del centro.',
      },
      {
        name: 'Centro de Rehabilitación El Amparo (Patronato)',
        address: 'Av. Líber Seregni 179, esquina 19 de Abril',
        department: 'Salto',
        phones: [
          {
            number: '4734 2480',
          },
        ],
        note: 'La prensa local da la dirección como Viera 179. En 2015 tenía trabajos manuales, trabajo en tela, educación física, psicoeducación y rehabilitación cognitiva. El psiquiatra tratante pide el lugar. En 2024 tuvo clases de la ANEP.',
      },
      {
        name: 'Centro Amanecer',
        address: 'Dr. Alfonso Espínola 325, esquina Cap. Eusebio Vidal',
        city: 'San José de Mayo',
        department: 'San José',
        phones: [
          {
            number: '4342 5100',
          },
        ],
        note: 'En 2024 tuvo clases de educación de adultos de la ANEP.',
      },
      {
        name: 'Taller de Rehabilitación de Mercedes',
        city: 'Mercedes',
        department: 'Soriano',
        phones: [
          {
            number: '4532 9971',
            note: 'Equipo de Salud Mental de Soriano',
            other: true,
          },
          {
            number: '4532 2177',
            note: 'interno 165, Equipo de Salud Mental de Soriano',
            other: true,
          },
        ],
        note: 'No pudimos confirmar la dirección: preguntala al equipo, en Florencio Sánchez 204. Un informe de ASSE de 2013 lo ubica en Sánchez esquina Pedro González. El registro del MIDES lo llama Ciudadela y lo ubica en Eusebio Giménez. En esa calle está el Ciudadela de Soriano, que es un servicio de drogas. El hospital publicó en diciembre de 2026 que acompaña procesos de rehabilitación psicosocial.',
      },
      {
        name: 'Centro de Rehabilitación Tacuarembó',
        address: '18 de Julio, esquina Pbro. Jaime Ros',
        department: 'Tacuarembó',
        phones: [
          {
            number: '4632 3812',
            note: 'interno 128',
          },
          {
            number: '4632 3812',
            note: 'interno 132, Equipo de Salud Mental de Tacuarembó, no es el centro',
            other: true,
          },
        ],
        note: 'Lo nombran el registro del MIDES, que no tiene fecha, y un informe de ASSE de 2013, que lo ubica en 18 de Julio y Jaime Ross. Llamá antes de ir.',
      },
    ],
    phones: [],
    site: 'https://guiaderecursos.mides.gub.uy/',
    unknowns: [
      'Días y horarios actuales de cada centro',
      'Si hay lugar o lista de espera',
      'Cuánto cuesta para quien no se atiende en ASSE',
      'Qué actividades hacen los centros de Artigas, Durazno, Flores, Rivera, San José, Mercedes y Tacuarembó',
      'La dirección actual de los centros de Maldonado y Mercedes',
      'Si siguen abiertos los centros de Rocha y de Treinta y Tres que ASSE contaba en 2013. El registro del MIDES no los tiene.',
    ],
    caveat:
      'Llamá antes de ir. Casi todas las direcciones y los teléfonos salen de un registro del MIDES sin fecha. No encontramos noticias del centro de Tacuarembó, y las de Durazno son de 2016.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación El Resguardo',
        url: 'https://guiaderecursos.mides.gub.uy/126064/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Psicosocial Cerro Largo',
        url: 'https://guiaderecursos.mides.gub.uy/126220/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación El Caminante',
        url: 'https://guiaderecursos.mides.gub.uy/126239/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Hilda Camejo',
        url: 'https://guiaderecursos.mides.gub.uy/126279/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro Taller Rehabilitación',
        url: 'https://guiaderecursos.mides.gub.uy/126314/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Psicosocial Casa Taller',
        url: 'https://guiaderecursos.mides.gub.uy/126359/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Encuentros',
        url: 'https://guiaderecursos.mides.gub.uy/126383/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro Diurno Psicosocial Mi Casita',
        url: 'https://guiaderecursos.mides.gub.uy/126470/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Rivera',
        url: 'https://guiaderecursos.mides.gub.uy/126493/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación El Amparo',
        url: 'https://guiaderecursos.mides.gub.uy/126555/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro Amanecer',
        url: 'https://guiaderecursos.mides.gub.uy/126601/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Psicosocial Ciudadela',
        url: 'https://guiaderecursos.mides.gub.uy/126842/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Centro de Rehabilitación Tacuarembó',
        url: 'https://guiaderecursos.mides.gub.uy/126667/trees',
      },
      {
        name: 'MIDES, listado de centros de atención de Artigas',
        url: 'https://pronadis.mides.gub.uy/mides/guiarecurso/templates/recurso_puertas.jsp?contentid=89518&channel=innova.front&site=1&p=1&departamentos=2',
      },
      {
        name: 'MIDES, listado de centros de atención de Cerro Largo',
        url: 'https://pronadis.mides.gub.uy/mides/guiarecurso/templates/recurso_puertas.jsp?contentid=89518&channel=innova.front&site=1&p=2&departamentos=4',
      },
      {
        name: 'MIDES, listado de centros de atención de Río Negro',
        url: 'https://pronadis.mides.gub.uy/mides/guiarecurso/templates/recurso_puertas.jsp?contentid=89518&channel=innova.front&site=1&p=1&departamentos=12',
      },
      {
        name: 'MIDES, listado de centros de atención de Rivera',
        url: 'https://pronadis.mides.gub.uy/mides/guiarecurso/templates/recurso_puertas.jsp?contentid=89518&channel=innova.front&site=1&p=2&departamentos=13',
      },
      {
        name: 'MIDES, listado de centros de atención de Salto',
        url: 'https://pronadis.mides.gub.uy/mides/guiarecurso/templates/recurso_puertas.jsp?contentid=89518&channel=innova.front&site=1&p=3&departamentos=15',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, datos abiertos',
        url: 'https://guiaderecursos.mides.gub.uy/mides/guiarecurso/templates/expoguiarecurso.jsp?cmdaction=puertas',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Equipos de Salud Mental',
        url: 'https://guiaderecursos.mides.gub.uy/93007/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Equipo Salud Mental Durazno',
        url: 'https://guiaderecursos.mides.gub.uy/97912/crc32',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Equipo Salud Mental Flores',
        url: 'https://guiaderecursos.mides.gub.uy/97913/crc32',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Equipo Salud Mental Soriano',
        url: 'https://guiaderecursos.mides.gub.uy/97925/trees',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Equipo Salud Mental Tacuarembó',
        url: 'https://guiaderecursos.mides.gub.uy/97926/x',
      },
      {
        name: 'ASSE, documento sobre el modelo de atención en salud mental',
        url: 'https://www.asse.com.uy/aucdocumento.aspx?10377,71011',
      },
      {
        name: 'ASSE, actividades por la nueva Ley de Salud Mental',
        url: 'https://www.asse.com.uy/auc.aspx?10185',
      },
      {
        name: 'ASSE, informe de los centros de rehabilitación psicosocial, 2012 y 2013',
        url: 'https://www.asse.com.uy/aucdocumento.aspx?10653,70794',
      },
      {
        name: 'ANEP, Acta 7 de 2025, horas docentes de 2024',
        url: 'https://www.anep.edu.uy/sites/default/files/images/2025/resoluciones/202501/AAA02507682.pdf',
      },
      {
        name: 'Artigas Noticias, Día Mundial de la Salud Mental, 2025',
        url: 'https://artigasnoticias.com.uy/actividad-por-el-dia-mundial-de-la-salud-mental-en-artigas/',
      },
      {
        name: 'Canal 12 Melo, 30 años del centro de Cerro Largo, noviembre de 2026',
        url: 'https://canal12melo.com/el-centro-de-rehabilitacion-de-cerro-largo-cumple-30-anos-y-desarrolla-actividades-de-integracion-en-el-barrio-hipodromo/',
      },
      {
        name: 'El Caminante, página en Facebook',
        url: 'https://www.facebook.com/profile.php?id=100050354449707',
      },
      {
        name: 'El Caminante, cuenta de Instagram',
        url: 'https://www.instagram.com/elcaminantecolonia/',
      },
      {
        name: 'El Caminante, publicación del 26 de noviembre de 2026',
        url: 'https://www.instagram.com/p/DgN5VrIPNpP/',
      },
      {
        name: 'Semanario de Colonia, cómo trabaja El Caminante, 2020',
        url: 'https://semanariocolonia.com/home/index.php/actualidad-interno/354-que-aporta-a-la-comunidad-y-como-trabaja-el-centro-el-caminante',
      },
      {
        name: 'ASSE, Hospital de Durazno, 2016',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Durazno-inauguro-nueva-planta-fisica-de-su-Servicio-de-Policlinicas-de-Salud-Mental-9188',
      },
      {
        name: 'Intendencia de Lavalleja, Resolución 2.895 de 2025',
        url: 'https://www.gub.uy/intendencia-lavalleja/institucional/normativa/resolucion-n-2895025',
      },
      {
        name: 'Diario Serrano, coro de la Casa Taller, octubre de 2026',
        url: 'https://www.instagram.com/p/DeStRuqGyuJ/',
      },
      {
        name: 'Canal 11, actividades en Maldonado, 2019',
        url: 'https://canal11.uy/2019/10/dia-de-la-salud-mental-se-desarrollan-actividades-en-maldonado/',
      },
      {
        name: 'JBC de Piriápolis, Centro Dr. Antolín Páez, 2016',
        url: 'https://www.jbcdepiriapolis.com.uy/2016/06/centro-de-rehabilitacion-psicosocial-dr.html',
      },
      {
        name: 'ASSE, convenio con prestadores privados en Maldonado, 2019',
        url: 'https://www.asse.com.uy/contenido/Maldonado-ASSE-firmo-convenio-de-complementacion-con-prestadores-privados-para-la-atencion-de-Salud-Mental-11802',
      },
      {
        name: 'FM Gente, jornada por el Día Mundial de la Salud Mental, 2025',
        url: 'https://www.fmgente.com.uy/noticias/silencio-tabu-maldonado-marco-mundial-77825.html',
      },
      {
        name: 'OPS y MSP, plan de salud mental de Río Negro, 2024',
        url: 'https://www.paho.org/sites/default/files/2024-10/plan-accion-departamental-salud-mental-rio-ngro.pdf',
      },
      {
        name: 'El Pueblo, cómo funciona El Amparo, 2015',
        url: 'https://elpueblodigital.uy/funcionamiento-del-centro-de-salud-mental-de-salto-el-amparo/',
      },
      {
        name: 'Radio Libertadores, salud mental en Salto, 2021',
        url: 'https://radiolibertadores.com/dr-cabrera-y-la-salud-mental-que-el-paciente-se-inserte-en-la-sociedad-con-los-mismos-derechos-que-cualquier-otra-persona/',
      },
      {
        name: 'ASSE, publicación sobre el Taller de Rehabilitación de Soriano, 2022',
        url: 'https://www.instagram.com/reel/Cj0QACGuSV7/',
      },
      {
        name: 'Hospital de Mercedes, publicación del 13 de diciembre de 2026',
        url: 'https://www.instagram.com/reel/Dg6Jscigy1f/',
      },
    ],
  },
  {
    slug: 'clinica-senderos',
    name: 'Clínica Senderos',
    kind: 'rehabilitacion',
    runBy: 'privado',
    people: ['adolescentes', 'adultos', 'mayores', 'familias'],
    summary:
      'Casa privada de medio camino y centro de día en Montevideo para personas desde los 16 años con un trastorno mental persistente que estén estables.',
    about: [
      'Hay dos formas de ir: vivir en la casa, sin plazo fijo, o pasar el día y volver a dormir a tu casa.',
      'La estadía incluye comidas, lavandería, enfermería las 24 horas, talleres y seguimiento psiquiátrico y psicológico todas las semanas.',
      'El centro de día abre todos los días del año.',
      'No atiende cuadros agudos ni adicciones activas.',
    ],
    offers: [
      'Estadía de medio camino',
      'Centro de día',
      'Seguimiento psiquiátrico y psicológico semanal',
      'Talleres grupales',
      'Orientación a familias',
      'Consulta psiquiátrica particular',
    ],
    access: [
      'La primera conversación es por WhatsApp o por teléfono.',
      'Después hay una entrevista y una visita a la casa.',
      'Evalúan la historia clínica y el director técnico aprueba el ingreso.',
    ],
    cost: 'Es paga. El precio depende de la modalidad y de la habitación, y lo informan en una visita. La medicación va aparte. No tiene convenio con mutualistas; trabaja con el Servicio de Tutela Social de las Fuerzas Armadas.',
    professionals: ['Según su página, coordina con el equipo tratante de cada persona.'],
    places: [
      {
        name: 'Clínica Senderos',
        address: 'Av. 19 de Abril 3526',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '097 901 013',
        note: 'WhatsApp y celular',
      },
      {
        number: '2337 8600',
        note: 'teléfono fijo',
      },
    ],
    mail: 'hola@clinicasenderos.uy',
    site: 'https://clinicasenderos.uy/',
    hours: 'Centro de día: todos los días del año de 8 a 20.',
    unknowns: ['Cuánto sale por mes', 'Cuántos lugares tiene', 'Si se puede ir al centro de día algunos días sueltos'],
    caveat:
      'En marzo de 2023, una lista del Ministerio de Salud Pública la daba con la habilitación pedida, todavía no otorgada. En otra de marzo de 2024 figura entre los centros habilitados. Pedí que te muestren la habilitación. No atiende urgencias. Ante una crisis, la propia clínica indica llamar a la emergencia de tu prestador o al 911.',
    checkedOn: '2026-12-25',
    sources: [
      MINISTRY_LIST,
      {
        name: 'Clínica Senderos, Preguntas frecuentes',
        url: 'https://clinicasenderos.uy/preguntas-frecuentes/',
      },
      {
        name: 'Clínica Senderos, Centro de día',
        url: 'https://clinicasenderos.uy/centro-de-dia/',
      },
      {
        name: 'Clínica Senderos, Estadías',
        url: 'https://clinicasenderos.uy/estadias-salud-mental/',
      },
      {
        name: 'Clínica Senderos, Contacto',
        url: 'https://clinicasenderos.uy/contacto/',
      },
      {
        name: 'MSP, listado de establecimientos psiquiátricos habilitados y en trámite',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2023-03/Res%20238%202023_removed%20(1).pdf',
      },
    ],
  },
  {
    slug: 'brises-sayago',
    name: 'Brises',
    kind: 'rehabilitacion',
    runBy: 'privado',
    people: ['adultos'],
    summary:
      'Residencial privado en Sayago, Montevideo, para vivir de forma permanente, para personas autónomas de 20 a 60 años con esquizofrenia u otra psicosis.',
    about: [
      'Recibe a personas de ambos sexos con un trastorno mental severo y persistente.',
      'Tiene dos niveles. La planta baja es para quien necesita más supervisión. La planta alta es para quien tiene más autonomía.',
      'Dirige la parte técnica una médica psiquiatra, y trabaja también un psicólogo.',
      'Enfermería está las 24 horas y se ocupa de dar y controlar la medicación.',
      'Trabajan con la familia, que puede visitar en el patio.',
    ],
    offers: [
      'Residencia permanente',
      'Plan individual',
      'Talleres dentro y fuera del residencial',
      'Apoyo a familiares',
      'Enfermería las 24 horas',
    ],
    access: [
      'Escribí por WhatsApp o llamá al 098 698 946 y contá la situación.',
      'Después hay una entrevista con la familia, y el equipo evalúa cuál de los dos niveles corresponde.',
      'Podés visitar el lugar antes de decidir.',
    ],
    cost: 'Según su página, cuesta $ 47.000 por mes. La leímos en diciembre de 2026.',
    places: [{ name: 'Brises', address: 'Av. Sayago 878', department: 'Montevideo' }],
    phones: [
      { number: '098 698 946', note: 'ingresos, también por WhatsApp, las 24 horas' },
      { number: '2308 6167', note: 'consultorio' },
      { number: '2359 6820', note: 'enfermería' },
      { number: '092 260 400', note: 'enfermería' },
    ],
    site: 'https://brises.com.uy/',
    unknowns: [
      'Qué incluye el precio: medicación, traslados o consultas',
      'Si tiene convenio con prestadores o con el BPS',
      'Si hay lugares más baratos o gratis',
      'Cuántas personas viven ahí y si hay lista de espera',
      'Si recibe a personas solo por el día',
    ],
    caveat:
      'Las listas del Ministerio de Salud Pública no nombran a Brises. En Sayago 878, la de marzo de 2024 pone un «Residencial Serena». En la de 2023, ese residencial tenía la habilitación pedida, todavía no otorgada. Pedí que te muestren la habilitación y a nombre de quién está.',
    checkedOn: '2026-12-31',
    sources: [{ name: 'Brises, residencial psiquiátrico', url: 'https://brises.com.uy/' }, MINISTRY_2023, MINISTRY_LIST],
  },
  {
    slug: 'caminos-uruguay',
    name: 'Caminos Uruguay',
    kind: 'rehabilitacion',
    runBy: 'privado',
    people: [],
    summary:
      'Casa privada de medio camino y larga estadía, en Parque Rodó, Montevideo, para personas con un trastorno mental severo que no están en crisis.',
    about: [
      'Su página nombra esquizofrenia, trastorno bipolar, depresión, trastornos disociativos y discapacidad intelectual.',
      'No recibe a personas con adicciones ni con antecedentes de violencia.',
      'El director técnico es psiquiatra. Cada persona sigue además con sus propios profesionales.',
      'Hay cuidado las 24 horas y cuatro comidas por día.',
      'Hay cámaras de video todo el tiempo.',
    ],
    offers: [
      'Estadía mediana y larga',
      'Habitación individual o compartida',
      'Talleres de pintura y música',
      'Tai chi y piscina',
      'Equinoterapia',
      'Salidas',
    ],
    access: [
      'Se llega por derivación de un psiquiatra, o por decisión de la familia o de quien tenga la tutela.',
      'Llamá o escribí para saber si hay lugar y cómo se paga.',
      'Reciben ingresos las 24 horas y, si hace falta, van a buscar a la persona.',
    ],
    cost: 'Su página publica $ 50.000 por mes en habitación compartida y $ 75.000 en habitación individual. No dice de qué fecha son esos precios: confirmalos antes.',
    places: [
      {
        name: 'Caminos Uruguay',
        address: 'Bulevar Artigas 1311 y 1267',
        department: 'Montevideo',
        hours: 'Visitas: todos los días de 8 a 20',
      },
    ],
    phones: [{ number: '2408 1620' }, { number: '098 740 030', note: 'celular' }],
    mail: 'caminosuruguay@gmail.com',
    site: 'https://caminosuruguay.blogspot.com/',
    unknowns: [
      'De cuándo son los precios y qué incluyen',
      'Si la medicación se paga aparte',
      'Si tiene convenio con prestadores o con el BPS',
      'Qué edades recibe',
      'Cuánto dura una estadía',
      'Si recibe a personas solo por el día',
    ],
    caveat:
      'En marzo de 2023, el Ministerio de Salud Pública tenía al «Hogar Caminos» con la habilitación pedida, todavía no otorgada. En marzo de 2024 lo puso en su tabla de centros, con la dirección Bulevar Artigas 1311. Esa tabla también incluye lugares sin nombre, así que no alcanza como prueba. Pedí que te muestren la habilitación.',
    checkedOn: '2026-12-31',
    sources: [
      { name: 'Caminos Uruguay, inicio', url: 'https://caminosuruguay.blogspot.com/' },
      { name: 'Caminos Uruguay, qué ofrecemos y precios', url: 'https://caminosuruguay.blogspot.com/2018/10/que-ofrecemos.html' },
      MINISTRY_2023,
      MINISTRY_LIST,
    ],
  },
  {
    slug: 'casa-pando-asse',
    name: 'Casa Pando (ASSE)',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: [],
    summary:
      'Residencia pública con apoyo en Pando, Canelones, para diez personas con un trastorno mental severo que estaban internadas en el Hospital Vilardebó.',
    about: [
      'Abrió en febrero de 2022.',
      'Es para quien no puede vivir en una vivienda autónoma y necesita una supervisión moderada en el día a día.',
      'Los residentes participan en las tareas y en la organización de la casa.',
      'La coordina una licenciada en enfermería. Trabajan cuidadores, auxiliar de enfermería y personal de servicio.',
      'La atención de psiquiatría la da el Centro Auxiliar de Pando.',
    ],
    offers: ['Vivienda con apoyo', 'Atención de psiquiatría de ASSE', 'Acompañamiento para ganar autonomía'],
    access: [
      'Según ASSE, los residentes vienen del Hospital Vilardebó.',
      'No encontramos publicado cómo se pide el lugar. Preguntá en el equipo de salud mental de ASSE en Pando.',
    ],
    places: [
      {
        name: 'Equipo de Salud Mental Pando',
        address: 'Solís 1178, esquina 25 de Agosto',
        city: 'Pando',
        department: 'Canelones',
      },
    ],
    phones: [{ number: '2292 8125', note: 'Equipo de Salud Mental Pando', other: true }],
    mail: 'saludmental.pando@asse.com.uy',
    site: 'https://www.asse.com.uy/contenido/ASSE-avanza-en-la-atencion-de-la-Salud-Mental-Quedo-inaugurada-Casa-Pando-y-comenzaron-obras-en-el-Hospital-Pasteur-13559',
    unknowns: [
      'Si hoy tiene lugar y cómo se pide',
      'Si recibe a alguien que no viene del Hospital Vilardebó',
      'Si se paga algo con la pensión',
      'Cuánto dura la estadía',
      'Dirección de la casa',
    ],
    caveat:
      'La descripción es de febrero de 2022, cuando abrió. El teléfono, el mail y la dirección son del equipo de salud mental de Pando, no de la casa.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'ASSE, inauguración de Casa Pando',
        url: 'https://www.asse.com.uy/contenido/ASSE-avanza-en-la-atencion-de-la-Salud-Mental-Quedo-inaugurada-Casa-Pando-y-comenzaron-obras-en-el-Hospital-Pasteur-13559',
      },
      {
        name: 'Presidencia, inauguración de Casa Pando',
        url: 'https://www.gub.uy/presidencia/comunicacion/noticias/asse-inauguro-casa-pando-espacio-para-pacientes-trastornos-severos-salud',
      },
      { name: 'MIDES, Guía Nacional de Recursos, Equipo Salud Mental Pando', url: 'https://guiaderecursos.mides.gub.uy/97903/trees' },
    ],
  },
  {
    slug: 'centro-de-referencia-salud-mental-comunitaria',
    name: 'Centro de Referencia en Salud Mental Comunitaria (MIDES)',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: [],
    summary:
      'Centro del MIDES en Pocitos, Montevideo, que recibe sin cita a personas muy vulnerables con un problema de salud mental o de drogas.',
    about: [
      'Lo gestiona la Fundación Dianova.',
      'El MIDES lo abrió en junio de 2024, sobre todo para personas en situación de calle o que salen de la cárcel.',
      'Busca atender una crisis a tiempo para evitar una internación. No atiende descompensaciones agudas.',
      'Cuando abrió tenía diez camas para estadías cortas, mientras se busca otro lugar.',
      'El MIDES nombró un equipo de psiquiatría, psicología, trabajo social, enfermería, educación social y acompañantes terapéuticos.',
    ],
    offers: [
      'Primera escucha y orientación, individual, familiar o grupal',
      'Atención en psiquiatría',
      'Terapia individual y grupal',
      'Talleres',
      'Residencia de corta estadía',
      'Orientación para familiares',
      'Visitas a domicilio programadas',
    ],
    access: ['Podés ir directamente o pedir día y hora. Reciben de 9 a 17.', 'También te pueden agendar desde otros servicios.'],
    places: [
      {
        name: 'Centro de Referencia en Salud Mental Comunitaria',
        address: 'Gabriel Pereira 2965',
        department: 'Montevideo',
        hours: 'De 8 a 20. Recepción de 9 a 17',
      },
    ],
    phones: [{ number: '098 124 994', note: 'llamada o WhatsApp' }],
    mail: 'smcomunitaria@dianovauruguay.org',
    site: 'https://www.dianovauruguay.org/programas/centro-de-referencia-en-salud-mental-comunitaria/',
    unknowns: [
      'Si la atención es gratis para todos: es un centro público, pero sus páginas no lo escriben',
      'Si atiende a quien tiene mutualista o no está en situación de calle',
      'Qué días abre',
      'Desde qué edad atiende',
      'Cuántas noches se puede quedar una persona y cómo se decide',
    ],
    caveat: 'El MIDES anunció atención las 24 horas en 2024. La página de Dianova dice hoy de 8 a 20.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'Dianova, Centro de Referencia en Salud Mental Comunitaria',
        url: 'https://www.dianovauruguay.org/programas/centro-de-referencia-en-salud-mental-comunitaria/',
      },
      {
        name: 'MIDES, inauguración del centro, 25 de junio de 2024',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/inauguracion-centro-referencia-salud-mental-comunitaria',
      },
    ],
  },
  {
    slug: 'centro-psicosocial-montevideo',
    name: 'Centro Psicosocial Montevideo',
    kind: 'rehabilitacion',
    runBy: 'sociedad-civil',
    people: ['adultos', 'mayores'],
    summary:
      'Centro diurno de una asociación civil sin fines de lucro, en la Aguada, Montevideo, para mayores de 18 años en tratamiento psiquiátrico.',
    about: [
      'Trabaja desde 2012 con personas con trastornos psíquicos, con discapacidad intelectual o en situación de vulnerabilidad.',
      'Trabajan psiquiatra, psicólogos, trabajadores sociales y talleristas.',
      'Casi todo es en grupo.',
      'Tiene dos espacios para empezar a trabajar: la venta de libros y el reparto de volantes, en convenio con la Intendencia de Montevideo.',
    ],
    offers: [
      'Talleres de teatro, música, plástica, informática y yoga',
      'Taller de vida diaria',
      'Estimulación cognitiva',
      'Primeras experiencias de trabajo',
      'Terapia individual, familiar y grupal',
      'Paseos y salidas',
    ],
    access: [
      'Pedí una entrevista con el equipo técnico.',
      'Tenés que ser mayor de 18 años y estar en tratamiento psiquiátrico.',
      'Llevá la cédula vigente y en buen estado.',
      'Podés entrar con la ayuda extraordinaria del BPS o pagar de forma particular.',
    ],
    cost: 'Es pago, pero acepta la ayuda extraordinaria del BPS, que ayuda a pagar el instituto. No publica cuánto cuesta de forma particular.',
    places: [{ name: 'Centro Psicosocial Montevideo', address: 'Entre Ríos 1132', department: 'Montevideo' }],
    phones: [
      { number: '2901 3099', note: 'en la lista del BPS de diciembre de 2026' },
      { number: '099 579 200' },
      { number: '2201 6511', note: 'en su página de 2025' },
    ],
    mail: 'centropsicosocialmontevideo@gmail.com',
    site: 'https://www.mapeosociedadcivil.uy/organizaciones/centro-de-rehabilitacion-psicosocial-montevideo/',
    unknowns: [
      'Cuánto cuesta por mes de forma particular',
      'Si la ayuda del BPS cubre todo o hay que pagar una diferencia',
      'Si tiene otros convenios o becas',
      'Días y horarios',
      'Si se paga por el trabajo en los espacios laborales y cuánto',
    ],
    caveat:
      'Su página no abrió en diciembre de 2026. Los requisitos salen de una copia de marzo de 2025. Ese mismo diciembre estaba en la lista del BPS, con el teléfono 2901 3099. Llamá antes de ir.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'Centro Psicosocial Montevideo, copia de su página de marzo de 2025',
        url: 'https://web.archive.org/web/20250323004929/https://centromontevideo.uy/',
      },
      { name: 'MIDES, Guía Nacional de Recursos, Centro Montevideo', url: 'https://guiaderecursos.mides.gub.uy/106948/trees' },
      {
        name: 'Mapeo de la Sociedad Civil, Centro de Rehabilitación Psicosocial Montevideo',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/centro-de-rehabilitacion-psicosocial-montevideo/',
      },
      AYEX_LIST,
    ],
  },
  {
    slug: 'hogar-terapeutico-carrasco',
    name: 'Hogar Terapéutico',
    kind: 'rehabilitacion',
    runBy: 'privado',
    people: ['adultos', 'mayores'],
    summary:
      'Dos casas privadas en Carrasco, Montevideo, para personas adultas con un trastorno psiquiátrico crónico que no pueden vivir con su familia.',
    about: [
      'Funciona como un hogar, para vivir ahí o para quedarse por un tiempo.',
      'Un médico psiquiatra hace un seguimiento cada semana.',
      'Hay enfermería, cuidado las 24 horas y cuatro comidas por día.',
      'Su página dice que funciona desde hace más de 30 años.',
    ],
    offers: ['Estadía permanente', 'Estadía por un tiempo', 'Seguimiento semanal con psiquiatra', 'Enfermería'],
    access: ['Su página no explica los pasos para entrar. Llamá a la casa que te quede mejor.'],
    places: [
      { name: 'Hogar Arocena', address: 'Av. Alfredo Arocena 2018', department: 'Montevideo', phones: [{ number: '2600 5228' }] },
      {
        name: 'Hogar Blanes Viale',
        address: 'Av. Pedro Blanes Viale 6236',
        department: 'Montevideo',
        phones: [{ number: '2600 1433' }],
      },
    ],
    phones: [],
    site: 'https://hogarterapeutico.com.uy/',
    unknowns: [
      'Cuánto cuesta',
      'Si tiene convenio con prestadores o con el BPS',
      'Qué piden para entrar',
      'Si hay talleres y cuáles',
      'Si se puede salir solo, estudiar o trabajar',
      'Cuántas personas viven en cada casa',
    ],
    caveat:
      'El Ministerio de Salud Pública puso las dos direcciones en su tabla de centros de marzo de 2024. Esa tabla también incluye lugares sin nombre, así que no alcanza como prueba. Pedí que te muestren la habilitación.',
    checkedOn: '2026-12-31',
    sources: [{ name: 'Hogar Terapéutico', url: 'https://hogarterapeutico.com.uy/' }, MINISTRY_LIST],
  },
  {
    slug: 'los-pirineos',
    name: 'Los Pirineos',
    kind: 'rehabilitacion',
    runBy: 'privado',
    people: [],
    summary:
      'Casa privada de medio camino o de permanencia, en Montevideo, para personas con un trastorno mental grave y persistente, con centro de día.',
    about: [
      'Su página nombra esquizofrenia y otras psicosis, trastorno bipolar, trastornos de la personalidad y discapacidad intelectual.',
      'Es una casa de puertas abiertas: la persona puede salir.',
      'El equipo trabaja junto con el psiquiatra y el psicólogo que ya tiene cada persona.',
      'Hay atención las 24 horas, todos los días.',
      'Cuánto se queda cada persona depende de sus avances.',
    ],
    offers: [
      'Casa de medio camino',
      'Residencia permanente',
      'Centro de día',
      'Talleres de arte, música, teatro, yoga y educación física',
      'Reuniones y orientación para familiares',
    ],
    access: [
      'Su página no explica los pasos para entrar. Llamá o escribí por WhatsApp.',
      'Preguntá por el centro de día si la persona vive en su casa.',
    ],
    places: [{ name: 'Los Pirineos', address: 'Mercedes 1743', department: 'Montevideo' }],
    phones: [{ number: '2402 1462' }, { number: '091 443 330', note: 'también WhatsApp' }],
    mail: 'info@lospirineos.com.uy',
    site: 'https://lospirineos.com.uy/',
    unknowns: [
      'Cuánto cuesta la casa y cuánto el centro de día',
      'Si tiene convenio con prestadores o con el BPS',
      'Qué piden para entrar',
      'Qué edades recibe',
      'Días y horarios del centro de día',
      'Si la medicación se paga aparte',
    ],
    caveat:
      'En marzo de 2023, el Ministerio de Salud Pública lo tenía con la habilitación pedida, todavía no otorgada. En marzo de 2024 lo puso en su tabla de centros, que también incluye lugares sin nombre. Pedí que te muestren la habilitación.',
    checkedOn: '2026-12-31',
    sources: [
      { name: 'Los Pirineos, casa de medio camino', url: 'https://lospirineos.com.uy/casa-de-medio-camino/' },
      { name: 'Los Pirineos, actividades', url: 'https://lospirineos.com.uy/actividades/' },
      { name: 'Los Pirineos, quiénes somos', url: 'https://lospirineos.com.uy/quienes-somos/' },
      { name: 'Los Pirineos, contacto', url: 'https://lospirineos.com.uy/contacto/' },
      {
        name: 'Los Pirineos, sus dos programas: residencia y centro de día',
        url: 'https://lospirineos.com.uy/concepcion-de-la-casa-de-medio-camino-y-residencial-los-pirineos-para-usuario-con-trastorno-psiquiatrico-persistente-en-el-contexto-de-la-nueva-ley-de-salud-mental-en-uruguay-ley-n-19-529/',
      },
      MINISTRY_2023,
      MINISTRY_LIST,
    ],
  },
  {
    slug: 'epi-nueva-helvecia',
    name: 'EPI, Instituto de Rehabilitación Psicosocial de Colonia',
    searchTitle: 'EPI Nueva Helvecia, rehabilitación psicosocial',
    kind: 'rehabilitacion',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Talleres de rehabilitación en Nueva Helvecia para personas con enfermedades mentales severas y persistentes.',
    about: [
      'EPI quiere decir Espacio Para la Integración. Es una institución privada sin fines de lucro que funciona desde 2011.',
      'Tiene local propio. Al cerrar 2026 informó que ese año sumó talleres, salidas y paseos.',
      'Construyó una vivienda para usuarios, con dos habitaciones de tres camas y un baño. Espera abrirla en los primeros meses de 2027.',
      'La vivienda es para personas sin discapacidad física, según el Ministerio de Transporte y Obras Públicas, que pagó parte de la obra.',
    ],
    offers: [
      'Expresión plástica, cerámica y tallado en madera',
      'Musicoterapia',
      'Arreglo de muebles',
      'Educación física y psicomotricidad',
      'Talleres de desarrollo emocional y cognitivo',
      'Vida saludable',
    ],
    access: ['No encontramos publicado cómo se entra. Llamá y preguntá qué papeles piden y si hace falta una derivación.'],
    cost: 'Los usuarios no pagan, según dijo la comisión en septiembre de 2023. Confirmalo al llamar. No encontramos si la vivienda va a tener costo.',
    places: [
      {
        name: 'Sede',
        address: 'Nibia Sabalsagaray 1150',
        city: 'Nueva Helvecia',
        department: 'Colonia',
      },
    ],
    phones: [
      {
        number: '4554 5456',
      },
      {
        number: '098 955 141',
        note: 'está en su Instagram, pero el BPS se lo da a otro centro, CEGADU',
      },
    ],
    mail: 'institutorehabilitacionepi@gmail.com',
    site: 'https://www.instagram.com/epi_nueva_helvecia/',
    hours: 'Talleres los lunes, miércoles y viernes, según una nota de abril de 2025. No encontramos el horario.',
    unknowns: [
      'A qué hora son los talleres',
      'Si hace falta una derivación o un diagnóstico escrito',
      'Qué profesionales forman el equipo hoy',
      'Si hay lugar o lista de espera',
      'Quién va a poder vivir en la casa, con qué apoyo y a qué costo',
      'Edades',
    ],
    caveat:
      'Los datos salen de la prensa local, del municipio, de un ministerio y de la cuenta de Instagram de EPI. Ninguna de esas páginas nombra una habilitación. El BPS incluye a la institución en su lista para la ayuda extraordinaria.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'EPI, cuenta de Instagram',
        url: 'https://www.instagram.com/epi_nueva_helvecia/',
      },
      {
        name: 'Municipio de Nueva Helvecia, EPI',
        url: 'https://municipiodenuevahelvecia.com/?page_id=4356',
      },
      {
        name: 'Helvecia, EPI cierra el 2026',
        url: 'https://helvecia.com.uy/2026/12/30/epi-cierra-el-2026-con-agradecimiento-a-la-comunidad-y-proyecta-abrir-la-vivienda-para-usuarios-en-los-primeros-meses-de-2027/',
      },
      {
        name: 'Helvecia, inauguración de instalaciones, diciembre de 2025',
        url: 'https://helvecia.com.uy/2025/12/03/e-p-i-inaugura-instalaciones-en-nueva-helvecia-con-fuerte-apoyo-institucional-y-de-la-comunidad/',
      },
      {
        name: 'Ministerio de Transporte y Obras Públicas, inauguración de obra en Colonia',
        url: 'https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/noticias/inauguracion-obra-convenios-sociales-colonia',
      },
      {
        name: 'Helvecia, visita a EPI, abril de 2025',
        url: 'https://helvecia.com.uy/2025/04/05/epi-espacio-para-la-integracion-un-lugar-donde-las-emociones-y-la-creatividad-cobran-vida/',
      },
      {
        name: 'Helvecia, EPI presentó la residencia, septiembre de 2023',
        url: 'https://helvecia.com.uy/2023/09/20/epi-presento-detalles-de-la-construccion-de-la-residencia-para-sus-usuarios/',
      },
      AYEX_LIST,
    ],
  },
  {
    slug: 'mides-programa-salud-mental',
    name: 'Programa de Salud Mental del MIDES',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: ['adultos', 'mayores'],
    summary:
      'Programa público de vivienda con apoyo, centros diurnos y atención para mayores de 18 años con problemas de salud mental o de drogas, muy vulnerables, que se atienden en ASSE.',
    about: [
      'Ofrece varios tipos de vivienda según la autonomía de cada persona: casas de medio camino, viviendas supervisadas, viviendas con apoyo y hogares asistidos.',
      'También tiene centros diurnos, equipos que van al territorio y actividades para la inclusión social y laboral.',
      'Lo lleva adelante el MIDES junto con ASSE, la Junta Nacional de Drogas y el Ministerio de Vivienda.',
    ],
    offers: [
      'Casas de medio camino',
      'Viviendas con apoyo y supervisadas',
      'Centros diurnos',
      'Atención terapéutica',
      'Bonos para vivienda',
      'Inclusión laboral (Sámaras)',
    ],
    access: [
      'Podés pedirlo vos directamente, o te puede derivar el MIDES, ASSE, la Junta Nacional de Drogas u otra institución.',
      'Hay entrevistas y piden un informe médico y social.',
      'El lugar se asigna según la autonomía de la persona y los cupos que haya.',
      'Tenés que llevar la cédula.',
    ],
    professionals: ['ASSE, la Junta Nacional de Drogas, el MSP y la red Renadro pueden derivar.'],
    places: [
      {
        name: 'MIDES, oficina central',
        address: 'Av. 18 de Julio 1453',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2400 0302',
        note: 'central del MIDES',
      },
    ],
    mail: 'saludmentaldnps@mides.gub.uy',
    site: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental',
    unknowns: ['Cuántos cupos hay y cuánto se espera', 'Días y horarios para consultar', 'Si reciben a personas de otros departamentos'],
    caveat:
      'La guía dice que funciona en Montevideo y Canelones; otra página del MIDES nombra diez departamentos. Preguntá si llega al tuyo.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, Guía Nacional de Recursos, Programa de Salud Mental',
        url: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental',
      },
      {
        name: 'MIDES, Programa de Salud Mental',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/node/12765',
      },
    ],
  },
  {
    slug: 'residencial-casa',
    name: 'Residencial Casa',
    kind: 'rehabilitacion',
    runBy: 'privado',
    people: ['adultos', 'mayores'],
    summary:
      'Residencial privado de medio camino y de permanencia, en el centro de Montevideo, para personas adultas con un trastorno psiquiátrico.',
    about: [
      'Sirve como paso entre una internación y la vuelta a la vida de todos los días, o como lugar para vivir cuando no se puede estar solo ni con la familia.',
      'Tiene 20 habitaciones con baño propio, y enfermería y recepción las 24 horas.',
      'El tratamiento lo sigue indicando el psiquiatra de cada persona. El equipo administra la medicación, que lleva la persona.',
      'Se puede estudiar o trabajar mientras se vive ahí. Las salidas necesitan autorización médica o de la familia.',
      'Funciona desde 2009.',
    ],
    offers: [
      'Estadía de medio camino',
      'Residencia permanente',
      'Estadía de día',
      'Control mensual con psiquiatra',
      'Talleres y paseos',
      'Enfermería las 24 horas',
    ],
    access: [
      'Los contactás, coordinan una entrevista y una visita, y evalúan si es el lugar adecuado.',
      'A veces su psiquiatra habla con el psiquiatra tratante.',
      'Para ingresar piden documento, indicaciones médicas, medicación o recetas, y ropa y artículos personales.',
    ],
    cost: 'Es pago y no publica precios. La atención psicológica, el acompañamiento terapéutico, la lavandería, los mandados y la peluquería se cobran aparte.',
    places: [
      {
        name: 'Residencial Casa',
        address: 'Ejido 1083',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2903 0365',
        note: 'teléfono fijo',
      },
      {
        number: '092 544 289',
        note: 'WhatsApp, para coordinar entrevistas',
      },
      {
        number: '099 229 739',
        note: 'WhatsApp, para coordinar entrevistas',
      },
      {
        number: '098 963 188',
        note: 'WhatsApp, administración',
      },
    ],
    mail: 'info@residencialcasa.com.uy',
    site: 'https://residencialcasa.com.uy/',
    unknowns: ['Cuánto sale por mes', 'Si tiene convenio con prestadores o con el BPS', 'Qué horario tiene la estadía de día'],
    caveat:
      'En marzo de 2023, el Ministerio de Salud Pública tenía un «Centro de medio camino Casa» con la habilitación pedida, todavía no otorgada. En marzo de 2024 puso en su tabla de centros uno con esta dirección. Esa tabla no alcanza como prueba: pedí que te muestren la habilitación.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MSP, listado de establecimientos psiquiátricos habilitados y en trámite',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2023-03/Res%20238%202023_removed%20(1).pdf',
      },
      {
        name: 'Residencial Casa',
        url: 'https://residencialcasa.com.uy/',
      },
    ],
  },
  {
    slug: 'samaras-mides',
    name: 'Sámaras, plataforma laboral del MIDES',
    kind: 'rehabilitacion',
    runBy: 'publico',
    people: ['adultos', 'mayores'],
    summary: 'Plataforma pública de trabajo para personas en atención por salud mental o por problemas con drogas.',
    about: [
      'Es parte de la División de Salud Mental del MIDES.',
      'Reúne emprendimientos colectivos y vende lo que hacen en una tienda en Montevideo.',
      'En diciembre de 2026 el MIDES abrió un local nuevo, con tienda, cafetería y casa comunitaria.',
      'Lo que se recauda con esas ventas vuelve a los proyectos de inclusión laboral.',
    ],
    offers: ['Inclusión laboral', 'Emprendimientos colectivos', 'Tienda social'],
    access: [
      'Es parte del Programa de Salud Mental del MIDES, para mayores de 18 años muy vulnerables que se atienden en ASSE. Se consulta por el teléfono o el mail del programa.',
      'No encontramos publicado cómo se entra directamente a Sámaras.',
    ],
    places: [
      {
        name: 'Tienda Social Sámaras',
        address: 'Rincón 609',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2400 0302',
        note: 'central del MIDES',
        other: true,
      },
    ],
    mail: 'saludmentaldnps@mides.gub.uy',
    site: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/lanzamiento-coleccion-remeras-samaras-sub-200-ciencia-salud-mental',
    unknowns: [
      'La dirección del local nuevo, y si la tienda sigue en Rincón 609',
      'Si se cobra por el trabajo y cuánto',
      'Qué emprendimientos tienen lugar',
      'Horario de la tienda',
    ],
    caveat: 'El teléfono y el mail son del Programa de Salud Mental del MIDES, no de Sámaras.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, nuevo espacio de Sámaras, diciembre de 2026',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/samaras-inauguro-nuevo-espacio-integra-tienda-emprendedores-cafeteria-casa',
      },
      {
        name: 'MIDES, colección de remeras Sámaras Sub 200',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/lanzamiento-coleccion-remeras-samaras-sub-200-ciencia-salud-mental',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, Programa de Salud Mental',
        url: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental',
      },
    ],
  },
];
