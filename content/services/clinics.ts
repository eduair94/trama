import type { Service } from '@/lib/services';
import { BEDS_REPORT, PARLIAMENT } from './inpatient';

export const CLINICA: Service[] = [
  {
    slug: 'cenitea',
    name: 'CENITEA',
    kind: 'clinica',
    runBy: 'privado',
    people: ['ninos'],
    summary: 'Centro de tratamiento para niños menores de 12 años con autismo, con dos locales en Montevideo.',
    about: [
      'Trabaja con programas individuales basados en el análisis del comportamiento aplicado (ABA) y otros métodos.',
      'Las sesiones son individuales, en el centro o en la casa del niño.',
      'Incluye capacitación a los padres y coordinación con la escuela y el acompañante terapéutico.',
    ],
    offers: [
      'Tratamiento individual',
      'Intervención temprana',
      'Tratamiento a domicilio',
      'Coordinación con la escuela',
      'Capacitación a padres',
    ],
    access: ['Llamá o escribí para consultar. La página no explica cómo es el ingreso.'],
    professionals: ['Cursos y supervisiones.'],
    places: [
      {
        name: 'La Blanqueada',
        address: 'Ramón y Cajal 2523',
        department: 'Montevideo',
      },
      {
        name: 'Carrasco',
        address: 'Av. Bolivia 1514',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2482 4530',
      },
    ],
    mail: 'info@cenitea.com.uy',
    site: 'https://www.cenitea.com.uy/',
    unknowns: [
      'Precio',
      'Si atiende por Ayudas Extraordinarias de BPS',
      'Horarios',
      'Cuántas horas por semana propone',
      'Si hay lista de espera',
    ],
    caveat:
      'El centro presenta el método ABA como la única intervención recomendada. Esa afirmación es suya: consultá las opciones con el pediatra o el psiquiatra de tu hijo.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'CENITEA, inicio',
        url: 'https://www.cenitea.com.uy/',
      },
      {
        name: 'CENITEA, Tratamiento',
        url: 'https://www.cenitea.com.uy/tratamiento',
      },
      {
        name: 'CENITEA, Tratamiento a domicilio',
        url: 'https://www.cenitea.com.uy/tratamiento-domiciliario',
      },
      {
        name: 'CENITEA, Inclusión educativa',
        url: 'https://www.cenitea.com.uy/coordinacion-inclusion-educativa',
      },
    ],
  },
  {
    slug: 'cepstra',
    name: 'CEPsTRA, Centro de Psicotraumatología',
    kind: 'clinica',
    runBy: 'privado',
    people: [],
    summary: 'Centro para personas afectadas por hechos traumáticos, que trabaja con terapia EMDR.',
    about: [
      'El equipo reúne psiquiatras y psicólogos, con nombre y título.',
      'Según su página, todos sus integrantes tienen formación en EMDR y en psicotraumatología.',
      'También da cursos.',
    ],
    offers: ['Atención clínica de trauma', 'Terapia EMDR'],
    access: ['Llamá o escribí. La página no explica cómo es la primera consulta.'],
    professionals: ['Formación en psicotraumatología y EMDR.'],
    places: [],
    phones: [
      {
        number: '098 522 198',
      },
    ],
    mail: 'mvdpsicotraumatologia@gmail.com',
    site: 'https://centrodepsicotraumatologia.com/',
    unknowns: ['Precio', 'Dirección exacta', 'Qué edades atienden', 'Horarios', 'Si atienden en línea'],
    caveat: 'Buena parte del sitio habla de sus cursos para profesionales: preguntá qué lugar hay para consultas.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'CEPsTRA, inicio',
        url: 'https://centrodepsicotraumatologia.com/',
      },
      {
        name: 'CEPsTRA, Contacto',
        url: 'https://centrodepsicotraumatologia.com/contact/',
      },
      {
        name: 'CEPsTRA, Equipo',
        url: 'https://centrodepsicotraumatologia.com/cepstra-2/nuestro-equipo/',
      },
    ],
  },
  {
    slug: 'clinica-ceepal',
    name: 'Clínica CEEPAL',
    kind: 'clinica',
    runBy: 'privado',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Centro de neurodesarrollo, lenguaje y aprendizaje, con evaluación de autismo y atención por Ayudas Extraordinarias de BPS.',
    about: [
      'El equipo reúne psiquiatría pediátrica, neuropediatría, psicología, psicopedagogía, fonoaudiología, psicomotricidad y terapia ocupacional. La dirección técnica figura con nombre y título.',
      'Hace la evaluación de autismo ADOS-2 desde los 12 meses y también en adultos.',
      'Entrega pautas a la familia y coordina con la escuela.',
    ],
    offers: [
      'Evaluación de autismo (ADOS-2)',
      'Evaluación de TDAH y aprendizaje',
      'Psicología',
      'Psiquiatría pediátrica',
      'Fonoaudiología',
      'Psicomotricidad',
      'Psicopedagogía',
      'Terapia ocupacional',
    ],
    access: [
      'Escribí por WhatsApp o llamá para agendar.',
      'Según su página, atiende por Ayudas Extraordinarias de BPS, Asociación Española, Tutela Social, Tutela Policial y ANDA, y con reintegro de seguros.',
      'Prepara los informes que pide BPS para la ayuda.',
    ],
    cost: 'No publica precios. Dice que hace 10% de descuento a organismos del Estado.',
    places: [
      {
        name: 'Clínica CEEPAL',
        address: 'Marco Bruto 1186, esq. 26 de Marzo',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2622 4311',
      },
      {
        number: '098 445 807',
        note: 'WhatsApp',
      },
    ],
    mail: 'info@ceepal.com.uy',
    site: 'https://ceepal.com.uy/',
    unknowns: ['Precio de la evaluación y de cada tratamiento', 'Horarios', 'Cuánto se espera'],
    caveat:
      'Los convenios y la habilitación de BPS son los que informa la clínica: confirmalos con BPS (1997) o con tu prestador antes de empezar.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Clínica CEEPAL, inicio',
        url: 'https://ceepal.com.uy/',
      },
      {
        name: 'Clínica CEEPAL, Convenios y BPS',
        url: 'https://ceepal.com.uy/bps-ayudas-extraordinarias.html',
      },
      {
        name: 'Clínica CEEPAL, Autismo y ADOS-2',
        url: 'https://ceepal.com.uy/Tea.html',
      },
      {
        name: 'Clínica CEEPAL, Quiénes somos',
        url: 'https://ceepal.com.uy/quienesomos.html',
      },
    ],
  },
  {
    slug: 'clinica-de-los-pocitos',
    name: 'Clínica de los Pocitos',
    kind: 'clinica',
    runBy: 'privado',
    searchTitle: 'Clínica de los Pocitos: opiniones, convenios y teléfono',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Clínica privada de internación psiquiátrica para cuadros agudos, con pocas camas.',
    about: [
      'Tiene un número reducido de camas y enfermería las 24 horas, en cuatro turnos.',
      'La dirección técnica está a cargo de una psiquiatra. El tratamiento lo indica el médico de cada paciente.',
      'En el Parlamento dijo que recibió a personas de 8 a 83 años, y que la internación dura 15 días en promedio.',
      'Los niños están en una habitación aparte, siempre con un acompañante.',
      'Un informe para OPS de 2022 le cuenta 31 camas.',
      'En el Parlamento, el presidente de la cámara que reúne a estas clínicas dijo, con ella presente, que no se dedican a la rehabilitación. La clínica agregó que trabaja en el episodio agudo, y que después el médico tratante puede derivar.',
      'Su página, en cambio, anuncia «Rehabilitación física y mental». Lo que describe ahí son los cuidados, el hospedaje, la comida y la seguridad, y no un programa de rehabilitación.',
    ],
    offers: ['Internación psiquiátrica', 'Actividades dirigidas'],
    access: ['La página invita a agendar una entrevista por teléfono. No explica cómo es el ingreso.'],
    places: [
      {
        name: 'Clínica de los Pocitos',
        address: '14 de Julio 1373',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2623 4700',
      },
    ],
    mail: 'info@clinicadelospocitos.com.uy',
    site: 'https://clinicadelospocitos.com.uy/',
    hours: 'Administración: lunes a viernes de 9 a 18. Enfermería: las 24 horas.',
    cost: 'No publica precios. Como referencia, Sanidad Militar le contrató en marzo de 2026 la internación de menores a $ 19.000 más impuestos por día. No es lo que se le cobra a una persona.',
    unknowns: [
      'Precio',
      'Si hace falta orden de un psiquiatra',
      'Con qué mutualistas y seguros trabaja',
      'Horario de visitas',
      'Si se puede tener el celular u otros aparatos en la habitación',
    ],
    checkedOn: '2026-12-28',
    sources: [
      {
        name: 'Clínica de los Pocitos, inicio',
        url: 'https://clinicadelospocitos.com.uy/',
      },
      {
        name: 'Clínica de los Pocitos, Servicios',
        url: 'https://clinicadelospocitos.com.uy/servicios/',
      },
      PARLIAMENT,
      { name: 'Compras Estatales, Licitación Abreviada 591/2025', url: 'https://www.comprasestatales.gub.uy/consultas/detalle/id/1282545' },
      BEDS_REPORT,
    ],
  },
  {
    slug: 'gestando',
    name: 'Gestando, salud mental perinatal',
    kind: 'clinica',
    runBy: 'privado',
    people: ['familias'],
    summary: 'Equipo de psicología y psiquiatría para el embarazo, el posparto, la crianza y el duelo perinatal.',
    about: [
      'La psicóloga y la psiquiatra trabajan juntas en las primeras consultas para llegar a un diagnóstico. Las integrantes figuran con nombre y especialidad.',
      'Atiende en línea y en persona en Montevideo.',
    ],
    offers: [
      'Psicoterapia individual',
      'Psiquiatría perinatal',
      'Grupos terapéuticos',
      'Acompañamiento en duelo perinatal',
      'Orientación en crianza',
    ],
    access: ['Escribí por WhatsApp o completá el formulario de contacto.'],
    professionals: ['Cursos y supervisión para profesionales de la salud.'],
    places: [],
    phones: [
      {
        number: '096 545 995',
        note: 'WhatsApp',
      },
    ],
    mail: 'hola@gestando.uy',
    site: 'https://gestando.uy/',
    online: true,
    unknowns: ['Precio', 'Dirección', 'Horarios', 'Convenios'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Gestando, Contacto',
        url: 'https://gestando.uy/contacto',
      },
      {
        name: 'Gestando, Nosotras',
        url: 'https://gestando.uy/nosotras',
      },
      {
        name: 'Gestando, Madres',
        url: 'https://gestando.uy/servicios/madres',
      },
    ],
  },
  {
    slug: 'sanatorio-villa-carmen',
    name: 'Sanatorio Villa Carmen',
    kind: 'clinica',
    runBy: 'privado',
    searchTitle: 'Sanatorio Villa Carmen: fotos, opiniones y convenios',
    people: ['adolescentes', 'adultos'],
    summary: 'Sanatorio psiquiátrico privado para cuadros agudos, con internación completa, de día o de noche.',
    about: [
      'Funciona desde 1943 y se dedica a pacientes agudos o que se agudizaron.',
      'La internación de día es de lunes a viernes, de mañana o hasta las 17. La de noche es para quien puede hacer su vida durante el día y necesita contención para dormir.',
      'Tiene sectores separados para mujeres y varones, y un centro de rehabilitación.',
      'En el Parlamento dijo que recibe desde los 15 años, y que hasta los 18 hace falta un acompañante permanente.',
      'Tiene 65 camas y unos 55 pacientes en promedio. La internación dura 15 días en promedio, según la clínica.',
    ],
    offers: [
      'Internación por cuadros agudos',
      'Unidad de corta estadía',
      'Internación de día',
      'Internación de noche',
      'Ingreso en observación',
      'Rehabilitación',
    ],
    access: [
      'Hace falta un pase a internación.',
      'Si vas en forma particular, alcanza con el pase de un médico psiquiatra y reservar el lugar en administración.',
      'Si vas por una mutualista o seguro, necesitás además su autorización y la orden de internación.',
      'Reciben pacientes de mutualistas de todo el país y menores de edad según la reglamentación.',
    ],
    cost: 'No publica precios. Las actividades están incluidas en el precio de la internación.',
    places: [
      {
        name: 'Sanatorio Villa Carmen',
        address: 'Av. Gral. José Garibaldi 2680',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2487 7000',
      },
      {
        number: '2487 3202',
      },
    ],
    mail: 'info@sanatoriovillacarmen.com.uy',
    site: 'https://www.sanatoriovillacarmen.com.uy/',
    hours:
      'Enfermería: las 24 horas. Administración: lunes a viernes de 9 a 19 y sábados de 9 a 12 (otra página dice lunes a viernes de 9 a 12)',
    unknowns: ['Precio', 'Con qué mutualistas y seguros trabaja', 'Horario de visitas', 'Qué profesionales forman el equipo'],
    caveat:
      'El sitio parece no actualizarse seguido (pie de página de 2018) y da dos horarios distintos de administración: llamá antes de ir.',
    checkedOn: '2026-12-25',
    sources: [
      PARLIAMENT,
      {
        name: 'Sanatorio Villa Carmen, Servicios',
        url: 'https://www.sanatoriovillacarmen.com.uy/servicios',
      },
      {
        name: 'Sanatorio Villa Carmen, Preguntas frecuentes',
        url: 'https://www.sanatoriovillacarmen.com.uy/preguntas_frecuentes',
      },
      {
        name: 'Sanatorio Villa Carmen, Reservas',
        url: 'https://www.sanatoriovillacarmen.com.uy/servicios/reservas',
      },
      {
        name: 'Sanatorio Villa Carmen, Nuestra historia',
        url: 'https://www.sanatoriovillacarmen.com.uy/nosotros/nuestra_historia',
      },
    ],
  },
  {
    slug: 'vitalis',
    name: 'Vitalis, Clínica de Trastornos Alimentarios',
    kind: 'clinica',
    runBy: 'privado',
    people: [],
    summary: 'Clínica ambulatoria para trastornos alimentarios, con psicología, psiquiatría y nutrición.',
    about: [
      'El equipo reúne psicología, psiquiatría de adultos y pediátrica, medicina y nutrición. Figura con nombre y títulos.',
      'Tiene un comedor terapéutico, donde las personas comen acompañadas.',
      'Trabaja también con la familia y la pareja. Si alguien necesita internarse en otro lugar, asesora al equipo que lo trata.',
    ],
    offers: [
      'Psicoterapia individual y en grupo',
      'Grupos DBT',
      'Comedor terapéutico',
      'Plan de alimentación',
      'Psiquiatría',
      'Terapia familiar y de pareja',
      'Espacio para padres y madres',
    ],
    access: ['Llamá o escribí para coordinar. La página no explica cómo es la primera consulta.'],
    places: [
      {
        name: 'Vitalis',
        address: '18 de Julio 1296, apto. 301',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2903 2636',
      },
      {
        number: '099 495 814',
        note: 'celular',
      },
    ],
    mail: 'info@vitalis.com.uy',
    site: 'https://vitalis.com.uy/',
    unknowns: ['Precio', 'Convenios vigentes', 'Desde qué edad atienden', 'Horarios', 'Si atienden en línea'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Vitalis, inicio',
        url: 'https://vitalis.com.uy/',
      },
      {
        name: 'Vitalis, Contacto',
        url: 'https://vitalis.com.uy/contacto-con-vitalis',
      },
    ],
  },
  {
    slug: 'cedam',
    name: 'CEDAM',
    kind: 'clinica',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes', 'adultos'],
    summary:
      'Centro diurno de Montevideo para niños y jóvenes de 6 a 22 años con dificultades de aprendizaje, discapacidad intelectual o problemas emocionales.',
    about: [
      'Existe desde 1995 y no tiene fines de lucro. También es una escuela especial habilitada.',
      'Tiene convenios con BPS (AYEX), INAU, ASSE, Tutela Policial y el servicio social de las Fuerzas Armadas.',
      'Da desayuno, almuerzo y merienda, según su ficha de 2020.',
    ],
    offers: [
      'Atención por dislexia, discalculia y problemas de atención, entre otros',
      'Psicología, psicopedagogía, psicomotricidad y fonoaudiología',
      'Maestra especializada y apoyo para el liceo',
      'Asistente social para orientar a la familia',
      'Comedor',
    ],
    access: ['Llamar para pedir una entrevista y preguntar por los convenios.'],
    places: [
      {
        address: 'Av. Garibaldi 1929 esq. José L. Terra',
        city: 'Montevideo',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2203 4147',
      },
    ],
    mail: 'cedam@adinet.com.uy',
    site: 'https://www.cedam.edu.uy/',
    unknowns: ['Precio sin convenio', 'Horario', 'Cupos'],
    caveat:
      'Las edades y el comedor salen de una ficha de mayo de 2020 que cargó la organización. El teléfono, la dirección y los convenios están en su página, que no dice cuándo se actualizó.',
    checkedOn: '2026-12-25',
    sources: [
      {
        name: 'CEDAM',
        url: 'https://www.cedam.edu.uy/',
      },
      {
        name: 'CEDAM, convenios',
        url: 'https://www.cedam.edu.uy/convenios/',
      },
      {
        name: 'CEDAM, atenciones',
        url: 'https://www.cedam.edu.uy/nuestras-atenciones/',
      },
      {
        name: 'Mapeo de la Sociedad Civil: CEDAM',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/centro-especializado-diurno-de-atencion-al-menor/',
      },
    ],
  },
  {
    slug: 'cirel-rocha',
    name: 'CIREL: rehabilitación y educación en Lascano y Chuy',
    kind: 'clinica',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes'],
    summary: 'Dos centros de Rocha que trabajan con niños y jóvenes con dificultades de aprendizaje y con personas con discapacidad.',
    about: ['El de Lascano existe desde 1994 y el de Chuy desde 2019.'],
    offers: ['Diagnóstico y orientación', 'Pedagogía, psicología, fonoaudiología, fisioterapia y psicomotricidad'],
    access: [
      'Por Ayuda Extraordinaria del BPS.',
      'En Chuy, también por la atención integral de ASSE y por Sanidad Policial, entre otros.',
      'También se puede consultar a cada técnico de forma particular.',
    ],
    places: [
      {
        address: 'Colonos Valdenses s/n, entre Dr. Nicolás Corbo y Dr. Víctor Fonseca',
        city: 'Lascano',
        department: 'Rocha',
        phones: [
          {
            number: '4456 7064',
          },
        ],
      },
      {
        address: 'Laguna de Rocha 817 esquina José Rodríguez',
        city: 'Chuy',
        department: 'Rocha',
        phones: [
          {
            number: '4474 2892',
          },
        ],
      },
    ],
    phones: [],
    mail: 'centrocirel@yahoo.com',
    unknowns: ['Precio de la consulta particular', 'Horario'],
    caveat:
      'Los datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha de Lascano es de junio de 2024 y la de Chuy de agosto de 2022.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: CIREL Lascano',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/centro-integral-de-rehabilitacion-y-educacion-de-lascano/',
      },
      {
        name: 'Mapeo de la Sociedad Civil: CIREL Chuy',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/cirel-chuy/',
      },
    ],
  },
  {
    slug: 'ciam-minas',
    name: 'CIAM: Centro Interdisciplinario de Asistencia Minas',
    kind: 'clinica',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes', 'familias'],
    summary: 'Centro de Minas para niños, adolescentes y familias, dedicado al neurodesarrollo y al aprendizaje.',
    about: ['Atiende en Minas a niños, adolescentes y sus familias.'],
    offers: [
      'Psicología y psicopedagogía',
      'Fonoaudiología, psicomotricidad, fisioterapia y terapia ocupacional',
      'Apoyo escolar y liceal',
    ],
    access: ['Llamar o escribir.'],
    places: [
      {
        address: 'Treinta y Tres 897',
        city: 'Minas',
        department: 'Lavalleja',
      },
    ],
    phones: [
      {
        number: '4444 3448',
      },
    ],
    mail: 'ciam@vera.com.uy',
    unknowns: ['Precio y convenios', 'Horario'],
    caveat:
      'Los datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha es de julio de 2024.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: CIAM',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/centro-interdisciplinario-de-asistencia-minas/',
      },
    ],
  },
];
