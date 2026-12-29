import type { Service } from '@/lib/services';
import { MINISTRY_LIST } from './inpatient';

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
      'Tiene dos programas: el Hogar Protegido y las Residencias Asistidas.',
      'El Hogar Protegido tiene lugar para 35 personas y equipo las 24 horas. Abrió en 2002.',
      'Las tres Residencias Asistidas son para quienes ya hicieron su proceso en el hogar: viven en grupo, con más autonomía y un mínimo de apoyo.',
      'Lo lleva adelante una congregación religiosa católica.',
    ],
    offers: ['Hogar de medio camino las 24 horas', 'Residencias con apoyo', 'Enfermería y seguimiento profesional', 'Comidas'],
    access: [
      'Reciben a personas del sistema público y del privado.',
      'A las Residencias Asistidas se llega después de pasar por el Hogar Protegido.',
      'La página no explica los pasos para entrar: consultá por teléfono o por mail.',
    ],
    places: [
      {
        name: 'Hogar Protegido',
        address: 'Solís Grande 946, barrio Capurro',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2308 6823',
      },
    ],
    mail: 'coordinadora@hospitalarias.uy',
    site: 'https://hospitalarias.uy/centro/inicio/',
    unknowns: [
      'Cuánto cuesta y quién lo paga',
      'Si hace falta derivación',
      'Cuánto tiempo se puede estar',
      'Si hay lista de espera',
      'Edades',
    ],
    caveat: 'La última novedad que muestra la página es de octubre de 2025.',
    checkedOn: '2026-12-24',
    sources: [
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
    caveat:
      'Figura en la lista del BPS de instituciones donde se puede usar la ayuda extraordinaria. Esa lista no tiene fecha: preguntá si sigue vigente.',
    checkedOn: '2026-12-24',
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
      {
        name: 'BPS, instituciones para ayudas extraordinarias',
        url: 'https://www.bps.gub.uy/bps/file/22435/1/instituciones-discapacidad-ayex-en-rni..pdf',
      },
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
      'La guía de recursos del MIDES los registra como centros de rehabilitación de ASSE.',
      'ASSE explica que son para personas con un trastorno mental grave y que no todos funcionan igual.',
      'Paysandú, Pando y Florida tienen página propia en este sitio.',
    ],
    offers: ['Rehabilitación en salud mental'],
    access: [
      'No encontramos publicado cómo se entra a cada uno. El camino para preguntar es el equipo de salud mental de ASSE donde te atendés, o el teléfono del centro cuando figura.',
    ],
    places: [
      {
        name: 'Centro de Rehabilitación El Resguardo',
        address: 'Gral. Flores, esquina Av. Cnel. Carlos Lecueder',
        department: 'Artigas',
        phones: [
          {
            number: '4772 7911',
          },
        ],
      },
      {
        name: 'Centro de Rehabilitación Psicosocial Cerro Largo',
        address: 'Bartolomé Silva (sin número en la guía)',
        department: 'Cerro Largo',
        phones: [
          {
            number: '4643 0712',
          },
        ],
      },
      {
        name: 'Centro de Rehabilitación El Caminante',
        address: 'Alberto Méndez 162, esquina 18 de Julio',
        city: 'Colonia del Sacramento',
        department: 'Colonia',
      },
      {
        name: 'Centro de Rehabilitación Hilda Camejo',
        address: 'Luis Batlle Berres 559, esquina Dr. Miguel C. Rubino',
        department: 'Durazno',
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
        ],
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
      },
      {
        name: 'Centro de Rehabilitación Encuentros',
        address: 'Colonia, esquina Simón del Pino',
        department: 'Maldonado',
        phones: [
          {
            number: '4225 0481',
          },
        ],
      },
      {
        name: 'Centro Diurno Psicosocial Mi Casita',
        address: 'Ituzaingó, esquina 18 de Julio',
        city: 'Fray Bentos',
        department: 'Río Negro',
      },
      {
        name: 'Centro de Rehabilitación Rivera',
        address: 'Pte. Feliciano Alberto Viera, esquina Ituzaingó',
        department: 'Rivera',
      },
      {
        name: 'Centro de Rehabilitación El Amparo',
        address: 'Av. Líber Seregni, esquina 19 de Abril',
        department: 'Salto',
        phones: [
          {
            number: '4734 2480',
          },
        ],
      },
      {
        name: 'Centro Amanecer',
        address: 'Dr. Alfonso Espínola, esquina Cap. Eusebio Vidal',
        city: 'San José de Mayo',
        department: 'San José',
        phones: [
          {
            number: '4342 5100',
          },
        ],
      },
      {
        name: 'Centro de Rehabilitación Psicosocial Ciudadela',
        address: 'Eusebio Giménez, esquina Eduardo Víctor Haedo',
        city: 'Mercedes',
        department: 'Soriano',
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
        ],
      },
    ],
    phones: [],
    site: 'https://guiaderecursos.mides.gub.uy/',
    unknowns: [
      'Días y horarios de cada centro',
      'Qué actividades hace cada uno',
      'Si reciben a personas que no se atienden en ASSE',
      'Teléfono de los centros de Colonia, Durazno, Fray Bentos, Rivera y Mercedes',
    ],
    caveat:
      'Los datos salen de un registro del MIDES sin fecha y algún centro pudo mudarse o cambiar de teléfono. Llamá antes de ir. Solo encontramos otras referencias al de Artigas (2025) y a los de Minas y San José (2017).',
    checkedOn: '2026-12-24',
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
        name: 'ASSE, documento sobre el modelo de atención en salud mental',
        url: 'https://www.asse.com.uy/aucdocumento.aspx?10377,71011',
      },
      {
        name: 'ASSE, actividades por la nueva Ley de Salud Mental',
        url: 'https://www.asse.com.uy/auc.aspx?10185',
      },
      {
        name: 'Artigas Noticias, Día Mundial de la Salud Mental',
        url: 'https://artigasnoticias.com.uy/actividad-por-el-dia-mundial-de-la-salud-mental-en-artigas/',
      },
      {
        name: 'MIDES, Guía Nacional de Recursos, datos abiertos',
        url: 'https://guiaderecursos.mides.gub.uy/mides/guiarecurso/templates/expoguiarecurso.jsp?cmdaction=puertas',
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
      'Una lista del Ministerio de Salud Pública de marzo de 2023 nombra un «Centro de medio camino Casa» con la habilitación pedida, todavía no otorgada. No da la dirección, así que no sabemos si es este lugar: pedí que te muestren la habilitación.',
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
    unknowns: ['Si se cobra por el trabajo y cuánto', 'Qué emprendimientos tienen lugar', 'Horario de la tienda'],
    caveat: 'El teléfono y el mail son del Programa de Salud Mental del MIDES, no de Sámaras.',
    checkedOn: '2026-12-24',
    sources: [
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
