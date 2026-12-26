import type { Service } from '@/lib/services';
import { MINISTRY_LIST } from './inpatient';

export const DROGAS: Service[] = [
  {
    slug: 'alcoholicos-anonimos',
    name: 'Alcohólicos Anónimos Uruguay',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Grupos de ayuda mutua gratuitos para quien quiere dejar de beber, con una línea telefónica que atiende las 24 horas.',
    about: [
      'Son personas que dejaron o quieren dejar el alcohol y se acompañan entre ellas. No es un tratamiento médico.',
      'El único requisito es querer dejar de beber.',
      'No es un grupo religioso, aunque su programa habla de valores espirituales.',
      'En su página hay un buscador de reuniones por día y lugar.',
    ],
    offers: ['Reuniones presenciales', 'Atención telefónica'],
    access: ['Podés llamar o ir directamente a una reunión.'],
    cost: 'Gratis. No hay cuotas; se sostiene con aportes voluntarios.',
    free: true,
    places: [
      {
        name: 'Oficina de Servicios Generales',
        address: 'Brandzen 1956, oficina 104',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2400 3501',
        note: '24 horas',
      },
    ],
    mail: 'osg@aa.org.uy',
    site: 'https://aa.org.uy/',
    hours: 'Teléfono las 24 horas; oficina de lunes a viernes de 12 a 18.',
    unknowns: ['Cuántos grupos hay y en qué departamentos'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Alcohólicos Anónimos Uruguay',
        url: 'https://aa.org.uy/',
      },
      {
        name: 'Alcohólicos Anónimos Uruguay, Quiénes somos',
        url: 'https://aa.org.uy/quienes-somos/',
      },
      {
        name: 'Alcohólicos Anónimos Uruguay, Reuniones presenciales',
        url: 'https://aa.org.uy/reuniones/presenciales',
      },
    ],
  },
  {
    slug: 'aleros',
    name: 'Aleros',
    kind: 'drogas',
    runBy: 'publico',
    people: [],
    summary:
      'Equipos que van a los barrios de Montevideo para acercar a la atención a personas con consumo problemático de drogas en situación muy vulnerable.',
    about: [
      'Trabajan en espacios del barrio, como centros comunales, policlínicas y plazas.',
      'Ayudan a llegar a los demás servicios de la red de drogas y de salud.',
      'Hay cuatro equipos: Este, Oeste, Centro y Cerro.',
    ],
    offers: ['Entrevistas en el barrio', 'Actividades grupales', 'Acompañamiento hacia otros servicios'],
    access: ['Está dirigido a todo público.', 'En Cerro, las primeras entrevistas se agendan antes por teléfono.'],
    cost: 'Sin costo.',
    free: true,
    professionals: [
      'Correos por equipo: aleros.este@renadro.uy, aleros.oeste@renadro.uy, aleros.centro@renadro.uy, aleros.cerro@renadro.uy.',
    ],
    places: [
      {
        name: 'Aleros Este, Piedras Blancas',
        address: 'Centro Comunal Zonal 10, Av. José Belloni 4445 esq. Capitán Tula',
        department: 'Montevideo',
        phones: [
          {
            number: '098 010 830',
          },
        ],
        hours: 'Martes de 10 a 17; jueves de 11 a 17',
      },
      {
        name: 'Aleros Este, Casavalle',
        address: 'Complejo Sacude, Los Ángeles 5340 entre Parahiba y Curitiba',
        department: 'Montevideo',
        phones: [
          {
            number: '098 010 830',
          },
        ],
        hours: 'Miércoles de 11 a 17',
      },
      {
        name: 'Aleros Este, Unión',
        address: 'La Casa del Vecino de la Unión, Mateo Cortez s/n esq. Alférez Real',
        department: 'Montevideo',
        phones: [
          {
            number: '098 010 833',
          },
        ],
        hours: 'Martes de 13:30 a 19:30',
      },
      {
        name: 'Aleros Este, oficina del Mides',
        address: 'Av. 8 de Octubre 3436 esq. Bulevar José Batlle y Ordóñez',
        department: 'Montevideo',
        phones: [
          {
            number: '098 010 833',
          },
        ],
        hours: 'Miércoles de 13:30 a 20',
      },
      {
        name: 'Aleros Centro',
        address: 'Dr. Joaquín Requena 1831',
        department: 'Montevideo',
        hours: 'Lunes de 12 a 17; martes y jueves de 14 a 17',
      },
      {
        name: 'Aleros Cerro, CCZ 17',
        address: 'Salón de usuarios de salud, Haití 1606',
        department: 'Montevideo',
        phones: [
          {
            number: '098 010 823',
          },
        ],
        hours: 'Martes cada 15 días de 13 a 15, con agenda previa',
      },
      {
        name: 'Aleros Cerro, Cerro Norte',
        address: 'Plaza de Deportes 10, Pedro Castellino entre Río de Janeiro y Bogotá',
        department: 'Montevideo',
        phones: [
          {
            number: '098 010 823',
          },
        ],
        hours: 'Miércoles y jueves de 14 a 17:30',
      },
    ],
    phones: [
      {
        number: '098 010 830',
        note: 'Aleros Este',
      },
      {
        number: '098 010 833',
        note: 'Aleros Este',
      },
      {
        number: '098 010 835',
        note: 'Aleros Oeste',
      },
      {
        number: '098 010 823',
        note: 'Aleros Cerro',
      },
    ],
    mail: 'aleros.centro@renadro.uy',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/aleros',
    hours: 'Cada equipo tiene sus días.',
    unknowns: ['Dirección de Aleros Oeste', 'Teléfono de Aleros Centro'],
    caveat: 'La página no tiene fecha. Conviene escribir o llamar antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Aleros',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/aleros',
      },
    ],
  },
  {
    slug: 'centro-aconcagua',
    name: 'Centro Aconcagua',
    kind: 'drogas',
    runBy: 'privado',
    people: ['adolescentes', 'adultos', 'mayores', 'familias'],
    summary:
      'Centro privado de Montevideo con internación, tratamiento de día y grupos de orientación para familias por consumo problemático de drogas.',
    about: [
      'Antes de internar hay una entrevista con la persona y su familia.',
      'Hay tratamiento de día y también turnos de 4 horas para quien trabaja o estudia.',
      'El grupo de orientación recibe a la familia aunque la persona todavía no acepte tratarse.',
      'En Punta del Este ofrece atención ambulatoria, en persona y a distancia; no publica la dirección.',
    ],
    offers: [
      'Internación',
      'Tratamiento de día',
      'Turnos de 4 horas',
      'Casa de medio camino',
      'Grupo para familiares',
      'Atención ambulatoria en Punta del Este',
    ],
    access: [
      'El primer paso es una entrevista de evaluación.',
      'Recibe a menores de edad con permiso firmado de los padres.',
      'Tiene convenios con mutualistas; por teléfono te dicen cuáles.',
    ],
    cost: 'No publica precios. Se consultan por teléfono.',
    places: [
      {
        name: 'Joaquín de Salterain',
        address: 'Joaquín de Salterain 1274',
        department: 'Montevideo',
      },
      {
        name: 'Guaná',
        address: 'Guaná 2019',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2409 2928',
        note: 'costos y convenios, lunes a viernes de 9 a 18',
      },
      {
        number: '0800 8760',
        note: 'línea gratuita, 24 horas según su página',
      },
      {
        number: '097 098 635',
        note: 'WhatsApp',
      },
    ],
    site: 'https://www.centroaconcagua.com/',
    hours: 'Tratamiento de día de 8:15 a 18.',
    online: true,
    unknowns: ['Precio', 'Con qué mutualistas tiene convenio', 'Desde qué edad recibe a menores', 'Si la permanencia es voluntaria'],
    caveat:
      'En marzo de 2023, una lista del Ministerio de Salud Pública la daba con la habilitación pedida, todavía no otorgada. En otra de marzo de 2024 figura entre los centros habilitados, en Guaná 2019 y en Joaquín de Salterain 1230 (su página dice 1274). Pedí que te muestren la habilitación. Lo demás sale de la página del propio centro.',
    checkedOn: '2026-12-25',
    sources: [
      MINISTRY_LIST,
      {
        name: 'MSP, listado de establecimientos psiquiátricos habilitados y en trámite',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2023-03/Res%20238%202023_removed%20(1).pdf',
      },
      {
        name: 'Centro Aconcagua, Contacto',
        url: 'https://www.centroaconcagua.com/contacto/',
      },
      {
        name: 'Centro Aconcagua, Preguntas frecuentes',
        url: 'https://www.centroaconcagua.com/preguntas-frecuentes/',
      },
      {
        name: 'Centro Aconcagua, Tratamiento ambulatorio',
        url: 'https://www.centroaconcagua.com/tratamiento/tratamiento-ambulatorio/',
      },
      {
        name: 'Centro Aconcagua, Internación',
        url: 'https://www.centroaconcagua.com/tratamiento/tratamiento-internacion/',
      },
      {
        name: 'Centro Aconcagua, Grupo de orientación para familiares',
        url: 'https://www.centroaconcagua.com/tratamiento/grupo-de-orientacion-para-familiares/',
      },
      {
        name: 'Centro Aconcagua, Punta del Este',
        url: 'https://www.centroaconcagua.com/tratamiento/ambulatorio-en-punta-del-este/',
      },
      {
        name: 'Centro Aconcagua',
        url: 'https://www.centroaconcagua.com/',
      },
    ],
  },
  {
    slug: 'chanaes',
    name: 'Centro Chanaes',
    kind: 'drogas',
    runBy: 'publico',
    people: ['adolescentes', 'adultos'],
    summary:
      'Centro residencial público en San José para varones jóvenes que tienen a la vez consumo problemático de drogas y un trastorno mental severo.',
    about: [
      'A esa combinación se le llama patología dual.',
      'Hay alojamiento las 24 horas, psicoterapia individual, grupal y familiar, y atención médica.',
      'Lo gestiona la Fundación Dianova Uruguay dentro de la red pública de drogas.',
      'Recibe a varones de todo el país.',
    ],
    offers: ['Tratamiento residencial', 'Psicoterapia individual, grupal y familiar', 'Atención médica', 'Talleres'],
    access: [
      'Se entra solo a través del Ciudadela Montevideo.',
      'Recibe desde los 17 años.',
      'Es para varones que vienen de ASSE o de INAU, según la hoja oficial.',
      'Pide haber probado antes un tratamiento ambulatorio y tener voluntad de entrar.',
    ],
    cost: 'Sin costo.',
    free: true,
    professionals: ['Correo de la red para derivaciones: residencial.chanaes@renadro.uy.'],
    places: [
      {
        name: 'Centro Chanaes',
        address: 'Ruta 11 km 46.200, afueras de San José de Mayo',
        city: 'San José de Mayo',
        department: 'San José',
      },
    ],
    phones: [
      {
        number: '4343 1916',
      },
    ],
    mail: 'chanaes@dianovauruguay.org',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-chanaes',
    unknowns: ['Hasta qué edad recibe', 'Régimen de visitas', 'Cuánto se espera'],
    caveat: 'La edad máxima no coincide: la hoja oficial de julio de 2024 dice 28 años y la página de Dianova dice 35.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Centro Chanaes',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-chanaes',
      },
      {
        name: 'Chanaes, hoja de información',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/2024-07/Chanaes%20-%20hoja%20de%20informaci%C3%B3n_0.pdf',
      },
      {
        name: 'Fundación Dianova Uruguay, Dispositivo Chanaes',
        url: 'https://www.dianovauruguay.org/programas/dispositivo-chanaes/',
      },
    ],
  },
  {
    slug: 'centro-mujeres-genero-diverso',
    name: 'Centro de Mujeres y Género Diverso',
    kind: 'drogas',
    runBy: 'publico',
    people: [],
    summary: 'Espacio de la red pública en Las Piedras para mujeres y personas de género diverso con consumo problemático de drogas.',
    about: ['Da orientación, atención y acompañamiento.', 'Las intervenciones se adaptan a lo que necesita cada persona.'],
    offers: ['Orientación', 'Atención', 'Acompañamiento'],
    access: ['La página no menciona requisitos ni derivación. El contacto publicado es el correo o ir en el horario.'],
    places: [
      {
        name: 'Centro de Mujeres y Género Diverso',
        address: 'Tabaré 671',
        city: 'Las Piedras',
        department: 'Canelones',
      },
    ],
    phones: [],
    mail: 'centro.mujeresygenerodiverso@renadro.uy',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-mujeres-genero-diverso',
    hours: 'Lunes a viernes de 14 a 20.',
    unknowns: ['Teléfono', 'Si tiene costo', 'Si se puede ir con hijos', 'Edades'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Centro de Mujeres y Género Diverso',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-mujeres-genero-diverso',
      },
    ],
  },
  {
    slug: 'centro-izcali',
    name: 'Centro Izcalí',
    kind: 'drogas',
    runBy: 'privado',
    people: ['adolescentes', 'adultos', 'mayores', 'familias'],
    summary:
      'Comunidad terapéutica privada en Montevideo, con internación y tratamiento de día para personas con uso problemático de drogas.',
    about: [
      'Funciona desde 1996.',
      'La internación completa dura el primer mes. Después hay salidas de fin de semana y se pasa a venir solo de día. El plan entero lleva unos 10 meses.',
      'Se entra y se permanece por voluntad propia.',
      'La familia participa todas las semanas en grupos.',
    ],
    offers: ['Internación con salidas progresivas', 'Tratamiento de día completo o medio día', 'Grupos para familiares'],
    access: [
      'Internación: varones desde los 15 años y mujeres desde los 18.',
      'Tratamiento de día: desde los 15 años.',
      'Si te atendés en ASSE, el trámite se empieza en salud mental de ASSE o en la red de drogas. Podés llamar antes a Izcalí para que te expliquen.',
      'Tiene convenios con mutualistas, empresas y gremios; por teléfono te dicen cuáles.',
    ],
    cost: 'Gratis para usuarios de ASSE, hasta tres meses de internación, por convenio y con trámite previo. Para el resto depende del convenio o es particular; no publica precios.',
    places: [
      {
        name: 'Centro Izcalí',
        address: 'Juan D. Jackson 901',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2410 5479',
      },
      {
        number: '2410 4957',
      },
    ],
    mail: 'contacto@izcali.com.uy',
    site: 'https://izcali.com.uy/',
    hours: 'Tratamiento de día: lunes a viernes de 8:30 a 18.',
    unknowns: ['Precio particular', 'Con qué mutualistas tiene convenio', 'Qué pasa después de los tres meses si te atendés en ASSE'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Centro Izcalí',
        url: 'https://izcali.com.uy/',
      },
      {
        name: 'Centro Izcalí, Tratamientos',
        url: 'https://izcali.com.uy/tratamientos/',
      },
      {
        name: 'Centro Izcalí, Internación',
        url: 'https://izcali.com.uy/internacion/',
      },
      {
        name: 'Centro Izcalí, Diurno',
        url: 'https://izcali.com.uy/diurno/',
      },
    ],
  },
  {
    slug: 'casabierta',
    name: 'Centro Regional CasAbierta',
    kind: 'drogas',
    runBy: 'publico',
    people: ['adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'Centro residencial de la red pública en Artigas para adolescentes y adultos con uso problemático de drogas.',
    about: [
      'Recibe a varones y mujeres que tienen indicación de tratamiento residencial.',
      'El equipo tiene psiquiatra, psicólogas, asistentes sociales y enfermería.',
      'Hay talleres de huerta, jardinería y equinoterapia.',
    ],
    offers: ['Tratamiento residencial', 'Seguimiento', 'Talleres de huerta, jardinería y equinoterapia', 'Trabajo con familias'],
    access: [
      'Hace falta indicación de tratamiento residencial.',
      'La guía oficial de 2022 lo listaba para usuarios de ASSE y con derivación. Consultá primero en el Ciudadela de tu departamento.',
    ],
    cost: 'Sin costo.',
    free: true,
    places: [
      {
        name: 'CasAbierta',
        address: 'Ruta 30 km 126',
        department: 'Artigas',
      },
    ],
    phones: [
      {
        number: '092 389 100',
      },
    ],
    mail: 'residencial.casabierta@renadro.uy',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-regional-casabierta',
    unknowns: ['Edad mínima y máxima', 'Cuánto dura el tratamiento', 'Régimen de visitas'],
    caveat: 'Damos sólo el celular: el teléfono fijo de su página no coincide con el de la guía oficial de 2022.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Centro Regional CasAbierta',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-regional-casabierta',
      },
      {
        name: 'Observatorio Uruguayo de Drogas, Guía de servicios',
        url: 'https://www.gub.uy/junta-nacional-drogas/book/1094/download',
      },
    ],
  },
  {
    slug: 'el-jaguel',
    name: 'Centro Regional El Jagüel',
    kind: 'drogas',
    runBy: 'publico',
    people: ['adolescentes', 'adultos', 'familias'],
    summary:
      'Centro público regional en Maldonado para el uso problemático de drogas, con internación, centro diurno y atención ambulatoria.',
    about: [
      'Recibe a personas de Rocha, Lavalleja, Treinta y Tres y Cerro Largo, además de Maldonado.',
      'El equipo incluye psiquiatra, médico general, psicología, trabajo social, enfermería y talleristas.',
      'Trabaja con la familia o con una persona de confianza que acompañe el proceso.',
    ],
    offers: ['Tratamiento residencial', 'Centro diurno', 'Atención ambulatoria', 'Psicoterapia individual, grupal y familiar', 'Talleres'],
    access: [
      'Se entra por derivación del equipo que te trata, con pase de psiquiatra.',
      'Tener entre 14 y 29 años y voluntad de empezar el tratamiento.',
      'No recibe internaciones compulsivas ni a personas privadas de libertad. Tampoco cuadros agudos que necesiten un hospital.',
    ],
    cost: 'Sin costo.',
    free: true,
    places: [
      {
        name: 'El Jagüel',
        address: 'Aparicio Saravia s/n, al lado del Vivero Municipal',
        department: 'Maldonado',
      },
    ],
    phones: [
      {
        number: '4249 0134',
      },
    ],
    mail: 'centroeljaguel@gmail.com',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-regional-jaguel',
    unknowns: ['Si alguien que se atiende en una mutualista puede entrar', 'Cuánto dura el tratamiento', 'Cuánto se espera'],
    caveat:
      'El teléfono, las edades y la forma de ingreso salen de una hoja subida en octubre de 2021 y pueden haber cambiado. En 2026 la Intendencia de Maldonado informó que se trabajaba en un nuevo acuerdo entre las instituciones que lo sostienen.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Centro Regional El Jagüel',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centro-regional-jaguel',
      },
      {
        name: 'El Jagüel, hoja de información',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/2021-10/El%20%20Jaguel%20-%20Hoja%20de%20informaci%C3%B3n.pdf',
      },
    ],
  },
  {
    slug: 'ciudadela',
    name: 'Centros Ciudadela',
    kind: 'drogas',
    runBy: 'publico',
    people: ['familias'],
    summary:
      'Puerta de entrada gratuita a la red pública de atención en drogas, con centros en los 19 departamentos, para quien consume y para su familia.',
    about: [
      'Son centros de información, orientación, diagnóstico y derivación.',
      'Es el primer lugar donde contar lo que pasa: evalúan la situación y buscan con vos el tratamiento que corresponde.',
      'También reciben a familiares y personas cercanas.',
      'El de Montevideo atiende a personas de todas las edades, según la guía de la Intendencia de 2022. De los demás no lo encontramos publicado.',
      'Algunos, como los de Salto y Mercedes, suman un centro diurno o talleres.',
      'Parte de los centros los gestionan organizaciones sociales por convenio con la Junta Nacional de Drogas.',
    ],
    offers: [
      'Información y orientación',
      'Diagnóstico',
      'Derivación a tratamiento ambulatorio, diurno o residencial',
      'Orientación a familiares',
      'Centro diurno o talleres en algunos departamentos',
    ],
    access: [
      'Podés llamar o ir al centro de tu departamento en su horario. Las páginas no piden derivación médica.',
      'Un centro de la red explica que atiende sin importar en qué mutualista o servicio de salud te atendés.',
      'La guía oficial de 2022 lista los centros como de acceso universal.',
      'Si el centro está cerrado, la línea *1020 atiende las 24 horas.',
    ],
    cost: 'El acceso es gratuito, según la página de uno de los centros de la red (Treinta y Tres).',
    free: true,
    places: [
      {
        name: 'Ciudadela Artigas',
        address: 'Diego Lamas 421',
        department: 'Artigas',
        phones: [
          {
            number: '098 010 826',
          },
        ],
        mail: 'ciudadela.artigas@renadro.uy',
        hours: 'Lunes a viernes de 14 a 18',
      },
      {
        name: 'Ciudadela Bella Unión',
        address: 'Mercedes 1331 entre Atilio Ferrandis y Gral. Rivera',
        city: 'Bella Unión',
        department: 'Artigas',
        phones: [
          {
            number: '098 010 819',
          },
        ],
        mail: 'ciudadela.bellaunion@renadro.uy',
        hours: 'Lunes a viernes de 14 a 18',
      },
      {
        name: 'Ciudadela Las Piedras',
        address: 'Policlínica Laures, Virgen de Lourdes s/n esq. La Gruta',
        city: 'Las Piedras',
        department: 'Canelones',
        phones: [
          {
            number: '098 010 812',
          },
          {
            number: '098 010 813',
          },
        ],
        mail: 'ciudadela.canelones@renadro.uy',
        hours: 'Lunes de 8 a 12 y de 14 a 16; martes, miércoles y viernes de 8 a 16',
      },
      {
        name: 'Ciudadela Santoral, San Antonio',
        address: 'Policlínica de ASSE, Rogelio P. Martínez manzana 8 solar 3',
        city: 'San Antonio',
        department: 'Canelones',
        phones: [
          {
            number: '092 400 804',
          },
        ],
        mail: 'ciudadela.santoral@renadro.uy',
        hours: 'Segundo y cuarto sábado del mes de 8 a 12',
      },
      {
        name: 'Ciudadela Santoral, Santa Rosa',
        address: 'Policlínica de ASSE, 18 de Julio esq. Batlle y Ordóñez',
        city: 'Santa Rosa',
        department: 'Canelones',
        phones: [
          {
            number: '092 400 804',
          },
        ],
        mail: 'ciudadela.santoral@renadro.uy',
        hours: 'Jueves de 11 a 16',
      },
      {
        name: 'Ciudadela Santoral, San Ramón',
        address: 'Centro de Salud de ASSE, José Enrique Rodó 2649',
        city: 'San Ramón',
        department: 'Canelones',
        phones: [
          {
            number: '092 400 804',
          },
        ],
        mail: 'ciudadela.santoral@renadro.uy',
        hours: 'Miércoles de 8:30 a 16:30; tercer sábado del mes de 8 a 12',
      },
      {
        name: 'Ciudadela Sauce, policlínica',
        address: 'Policlínica de ASSE, Vicente Ponce de León y Av. Artigas',
        city: 'Sauce',
        department: 'Canelones',
        phones: [
          {
            number: '098 010 814',
          },
        ],
        mail: 'ciudadela.santoral@renadro.uy',
        hours: 'Martes y miércoles de 14:30 a 18:30',
      },
      {
        name: 'Ciudadela Sauce, espacio cultural',
        address: 'Espacio Cultural Sauce, Av. Artigas y Vicente Ponce de León',
        city: 'Sauce',
        department: 'Canelones',
        phones: [
          {
            number: '098 010 814',
          },
        ],
        mail: 'ciudadela.santoral@renadro.uy',
        hours: 'Martes y viernes de 9 a 13',
      },
      {
        name: 'Ciudadela Ciudad de la Costa',
        address: 'Anexo de Salud Mental, Av. Giannattasio km 22.200, manzana 966 solar 6, esq. calle 70',
        city: 'Ciudad de la Costa',
        department: 'Canelones',
        phones: [
          {
            number: '092 400 778',
          },
        ],
        mail: 'ciudadela.ciudaddelacosta@renadro.uy',
        hours: 'Lunes, martes, jueves y viernes de 9 a 17',
      },
      {
        name: 'Ciudadela Pando',
        address: 'Av. Artigas 933',
        city: 'Pando',
        department: 'Canelones',
        phones: [
          {
            number: '092 400 780',
          },
        ],
        mail: 'ciudadela.pando@renadro.uy',
        hours: 'Lunes de 14 a 17; martes, miércoles y jueves de 12 a 17',
      },
      {
        name: 'Ciudadela Melo',
        address: 'Remigio Castellanos 840',
        city: 'Melo',
        department: 'Cerro Largo',
        phones: [
          {
            number: '092 665 588',
          },
        ],
        mail: 'ciudadela.melo@renadro.uy',
        hours: 'Lunes a viernes de 9 a 13',
      },
      {
        name: 'Ciudadela Río Branco',
        address: 'Calle 10 de Junio s/n, casa parroquial, a media cuadra de la Casa de la Cultura',
        city: 'Río Branco',
        department: 'Cerro Largo',
        phones: [
          {
            number: '091 809 180',
          },
        ],
        mail: 'ciudadela.riobranco@renadro.uy',
        hours: 'Lunes y jueves de 8 a 16; martes y miércoles de 8 a 12',
      },
      {
        name: 'Ciudadela Colonia',
        address: 'Baltasar Brum 567',
        city: 'Colonia del Sacramento',
        department: 'Colonia',
        phones: [
          {
            number: '092 385 040',
          },
          {
            number: '098 360 158',
          },
        ],
        hours: 'Lunes a viernes de 9 a 15; miércoles de 13:30 a 14:30, grupo de familiares',
      },
      {
        name: 'Ciudadela Carmelo',
        address: 'Centro de Desarrollo Comunitario del Mides, Uruguay 149 esq. Solís',
        city: 'Carmelo',
        department: 'Colonia',
        phones: [
          {
            number: '098 010 817',
          },
        ],
        mail: 'ciudadela.carmelo@renadro.uy',
        hours: 'Lunes, martes y jueves de 14 a 18; miércoles y viernes de 9 a 12 y de 14 a 18',
      },
      {
        name: 'Ciudadela Juan Lacaze',
        address: 'Anexo CAMEC, Dr. Horacio Vachelli 532 esq. Lavalleja',
        city: 'Juan Lacaze',
        department: 'Colonia',
        phones: [
          {
            number: '091 392 786',
          },
        ],
        mail: 'ciudadela.juanlacaze@renadro.uy',
        hours: 'Lunes y martes de 10 a 18; viernes de 9 a 13',
      },
      {
        name: 'Ciudadela Nueva Helvecia',
        address: 'Centro Auxiliar de Nueva Helvecia, 18 de Julio 1592',
        city: 'Nueva Helvecia',
        department: 'Colonia',
        phones: [
          {
            number: '099 231 702',
          },
        ],
        mail: 'ciudadela.juanlacaze@renadro.uy',
        hours: 'Lunes de 8 a 13:30; martes de 12 a 18:30; miércoles de 13:30 a 18:30; jueves y viernes de 17 a 18:30',
      },
      {
        name: 'Ciudadela Nueva Palmira',
        address: 'Policlínica Asencio',
        city: 'Nueva Palmira',
        department: 'Colonia',
        phones: [
          {
            number: '098 801 817',
          },
        ],
        mail: 'ciudadela.juanlacaze@renadro.uy',
        hours: 'Miércoles de 8:30 a 12',
      },
      {
        name: 'Ciudadela Durazno',
        address: 'Galarza 895 esq. San Martín',
        department: 'Durazno',
        phones: [
          {
            number: '098 010 832',
          },
          {
            number: '4362 1875',
          },
        ],
        mail: 'ciudadela.durazno@renadro.uy',
        hours: 'Verano: lunes a viernes de 9 a 15. Invierno: lunes a viernes de 12 a 18',
      },
      {
        name: 'Ciudadela Flores',
        address: 'Florencio Sánchez 572',
        city: 'Trinidad',
        department: 'Flores',
        phones: [
          {
            number: '098 010 831',
          },
        ],
        mail: 'ciudadela.flores@renadro.uy',
        hours: 'Lunes a viernes de 16 a 20',
      },
      {
        name: 'Ciudadela Florida',
        address: 'Lazaeta 1230',
        department: 'Florida',
        phones: [
          {
            number: '098 010 822',
          },
        ],
        mail: 'ciudadela.florida@renadro.uy',
        hours: 'Lunes a viernes de 12 a 18',
      },
      {
        name: 'Ciudadela Sarandí Grande',
        address: 'Policlínico del Parque (ASSE), Machado Rivas 814 esq. 12 de Octubre',
        city: 'Sarandí Grande',
        department: 'Florida',
        phones: [
          {
            number: '098 577 895',
          },
        ],
        mail: 'ciudadela.florida@renadro.uy',
        hours: 'Lunes a viernes de 13 a 17',
      },
      {
        name: 'Ciudadela Minas, local A',
        address: 'Juan J. Morosoli 615 y Av. Artigas',
        city: 'Minas',
        department: 'Lavalleja',
        phones: [
          {
            number: '092 380 580',
          },
        ],
        mail: 'ciudadela.lavalleja@renadro.uy',
        hours: 'Martes de 14 a 17:30; jueves de 13 a 18:30; viernes de 15 a 20',
      },
      {
        name: 'Ciudadela Minas, local B',
        address: 'RAP, 18 de Julio 668 esq. Domingo Pérez',
        city: 'Minas',
        department: 'Lavalleja',
        phones: [
          {
            number: '092 380 580',
          },
        ],
        mail: 'ciudadela.lavalleja@renadro.uy',
        hours: 'Lunes de 13 a 20; miércoles de 14 a 20',
      },
      {
        name: 'Ciudadela Maldonado, El Vigía',
        address: 'Policlínica El Vigía, Cont. Garzón s/n entre Ferreira Aldunate y Cañada Aparicio, barrio Cugnetti',
        department: 'Maldonado',
        phones: [
          {
            number: '098 010 828',
          },
        ],
        mail: 'ciudadela.maldonado@renadro.uy',
        hours: 'Lunes a viernes de 10 a 18',
      },
      {
        name: 'Ciudadela Maldonado, hospital',
        address: 'Hospital Departamental Dr. Elbio Rivero',
        department: 'Maldonado',
        phones: [
          {
            number: '098 010 828',
          },
        ],
        mail: 'ciudadela.maldonado@renadro.uy',
        hours: 'Viernes de 14 a 18',
      },
      {
        name: 'Ciudadela Pan de Azúcar',
        address: 'Centro Auxiliar Pan de Azúcar',
        city: 'Pan de Azúcar',
        department: 'Maldonado',
        phones: [
          {
            number: '098 010 825',
          },
        ],
        mail: 'ciudadela.maldonado@renadro.uy',
        hours: 'Lunes de 12 a 18',
      },
      {
        name: 'Ciudadela Piriápolis',
        address: 'Policlínica Dr. Héctor Barrios (ASSE)',
        city: 'Piriápolis',
        department: 'Maldonado',
        phones: [
          {
            number: '098 823 720',
          },
        ],
        mail: 'ciudadela.piriapolis@renadro.uy',
        hours: 'Lunes de 9 a 12; jueves de 16 a 18; viernes de 13 a 18',
      },
      {
        name: 'Ciudadela San Carlos, Ceberio',
        address: 'Hospital de San Carlos, Av. Andrés Ceberio 519 casi Abreu',
        city: 'San Carlos',
        department: 'Maldonado',
        phones: [
          {
            number: '098 010 825',
          },
        ],
        mail: 'ciudadela.sancarlos@renadro.uy',
        hours: 'Martes de 12 a 18',
      },
      {
        name: 'Ciudadela San Carlos, hospital',
        address: 'Hospital Florencio Alvariza',
        city: 'San Carlos',
        department: 'Maldonado',
        phones: [
          {
            number: '098 010 825',
          },
        ],
        mail: 'ciudadela.sancarlos@renadro.uy',
        hours: 'Martes, miércoles y viernes de 12 a 18',
      },
      {
        name: 'Ciudadela Montevideo',
        address: 'Tapes 1010',
        department: 'Montevideo',
        phones: [
          {
            number: '092 421 422',
          },
        ],
        mail: 'ciudadela.montevideo@renadro.uy',
        hours: 'Lunes a viernes de 9 a 17',
      },
      {
        name: 'Ciudadela Paysandú',
        address: 'Guayabo 902 esq. Gral. Leandro Gómez',
        department: 'Paysandú',
        phones: [
          {
            number: '091 616 254',
          },
        ],
        mail: 'ciudadela.paysandu@renadro.uy',
        hours: 'Lunes a viernes de 13 a 18',
      },
      {
        name: 'Ciudadela Río Negro',
        address: 'Zorrilla de San Martín 1049',
        city: 'Fray Bentos',
        department: 'Río Negro',
        phones: [
          {
            number: '098 010 816',
          },
        ],
        mail: 'ciudadela.rionegro@renadro.uy',
        hours:
          'De diciembre a febrero: lunes, miércoles y viernes de 10 a 14; martes y jueves de 13 a 17. El resto del año la página no lo dice',
      },
      {
        name: 'Ciudadela Young',
        address: 'Policlínica Young, 25 de Agosto 3259 entre 18 de Julio y 19 de Abril',
        city: 'Young',
        department: 'Río Negro',
        phones: [
          {
            number: '092 533 300',
          },
        ],
        mail: 'ciudadela.young@renadro.uy',
        hours: 'Martes y jueves de 14 a 18; miércoles y viernes de 13 a 18',
      },
      {
        name: 'Ciudadela Rivera',
        address: 'Ituzaingó 585',
        department: 'Rivera',
        phones: [
          {
            number: '098 010 827',
          },
        ],
        mail: 'ciudadela.rivera@renadro.uy',
        hours: 'Lunes a viernes de 13 a 18',
      },
      {
        name: 'Ciudadela Rocha',
        address: '25 de Agosto 169 entre Batlle y Ordóñez y Florencio Sánchez',
        department: 'Rocha',
        phones: [
          {
            number: '098 010 818',
          },
          {
            number: '092 400 803',
          },
          {
            number: '4472 7564',
          },
        ],
        mail: 'ciudadela.rocha@renadro.uy',
        hours: 'Lunes a viernes de 8 a 17',
      },
      {
        name: 'Ciudadela Castillos',
        address: 'Policlínica del Centro Auxiliar Castillos, consultorio 3, Av. Wilson Ferreira esq. 19 de Abril',
        city: 'Castillos',
        department: 'Rocha',
        phones: [
          {
            number: '099 663 262',
          },
        ],
        mail: 'ciudadela.rocha@renadro.uy',
        hours: 'Jueves de 9 a 12',
      },
      {
        name: 'Ciudadela Salto',
        address: 'Av. Barbieri 1887',
        department: 'Salto',
        phones: [
          {
            number: '099 667 515',
          },
          {
            number: '4733 5546',
          },
        ],
        mail: 'ciudadela.salto@renadro.uy',
        hours: 'Primeras entrevistas y seguimiento: lunes a viernes de 13 a 18. Centro diurno: lunes a viernes de 13 a 17',
      },
      {
        name: 'Ciudadela San José',
        address: 'Larrañaga 913 entre Frugoni y Antonio Pan',
        city: 'San José de Mayo',
        department: 'San José',
        phones: [
          {
            number: '098 010 820',
          },
        ],
        mail: 'ciudadela.sanjose@renadro.uy',
        hours: 'Lunes a viernes de 14 a 18',
      },
      {
        name: 'Ciudadela San José, Centro Comunal Barrio Industrial',
        address: 'Guayabos 707 esq. Av. Larriera',
        city: 'San José de Mayo',
        department: 'San José',
        phones: [
          {
            number: '098 010 820',
          },
        ],
        mail: 'ciudadela.sanjose@renadro.uy',
      },
      {
        name: 'Ciudadela Ciudad del Plata, Penino',
        address: 'Policlínica Comunitaria Penino, Henry Ford 1203 esq. Avenida 6, km 29',
        city: 'Ciudad del Plata',
        department: 'San José',
        phones: [
          {
            number: '091 396 459',
          },
        ],
        mail: 'ciudadela.ciudaddelplata@renadro.uy',
        hours: 'Lunes y viernes de 9 a 14; martes, miércoles y jueves de 9 a 17',
      },
      {
        name: 'Ciudadela Ciudad del Plata, Delta El Tigre',
        address: 'Policlínica Delta El Tigre, km 23 de la Ruta 1 vieja, Av. del Malecón 2716 entre Palma y Mallorca',
        city: 'Ciudad del Plata',
        department: 'San José',
        phones: [
          {
            number: '098 788 815',
          },
        ],
        mail: 'ciudadela.ciudaddelplata@renadro.uy',
        hours: 'Lunes y viernes de 8 a 12:30',
      },
      {
        name: 'Ciudadela Mercedes',
        address: 'Leandro Gómez 862',
        city: 'Mercedes',
        department: 'Soriano',
        phones: [
          {
            number: '098 010 815',
          },
        ],
        mail: 'ciudadela.soriano@renadro.uy',
        hours:
          'Verano (desde el 4 de diciembre): lunes a viernes de 8 a 13. Invierno: lunes a viernes de 13 a 18. Talleres del diurno: lunes, martes, miércoles y viernes de 9 a 11',
      },
      {
        name: 'Ciudadela Dolores',
        address: 'José Pedro Varela 1613 esq. Gral. José Gervasio Artigas',
        city: 'Dolores',
        department: 'Soriano',
        phones: [
          {
            number: '099 184 375',
          },
        ],
        mail: 'ciudadela.dolores@renadro.uy',
        hours: 'Lunes a viernes de 13 a 17',
      },
      {
        name: 'Ciudadela Tacuarembó',
        address: 'Rivera 243',
        department: 'Tacuarembó',
        phones: [
          {
            number: '091 070 973',
          },
        ],
        mail: 'ciudadela.tacuarembo@renadro.uy',
        hours: 'Lunes de 12 a 18; martes a viernes de 8 a 18',
      },
      {
        name: 'Ciudadela Paso de los Toros',
        address: 'Gral. Artigas 301 esq. Atanasio Sierra',
        city: 'Paso de los Toros',
        department: 'Tacuarembó',
        phones: [
          {
            number: '098 580 254',
          },
        ],
        mail: 'ciudadela.pasodelostoros@renadro.uy',
        hours: 'Martes y jueves de 10 a 17; miércoles y viernes de 14 a 17',
      },
      {
        name: 'Ciudadela Treinta y Tres',
        address: 'Celedonio Rojas 1379 esq. Pablo Zufriategui',
        department: 'Treinta y Tres',
        phones: [
          {
            number: '098 010 829',
          },
        ],
        mail: 'ciudadela.treintaytres@renadro.uy',
        hours: 'Lunes y viernes de 9 a 14; martes y miércoles de 9 a 18',
      },
    ],
    phones: [
      {
        number: '*1020',
        note: 'línea nacional de la misma red, 24 horas, gratis desde celular',
        other: true,
      },
    ],
    site: 'https://www.gub.uy/junta-nacional-drogas/centros-ciudadela',
    hours: 'Cada centro tiene su horario.',
    unknowns: [
      'Cuánto demora la primera entrevista',
      'Si hay que agendar o se puede ir sin aviso',
      'Qué pasa con el tratamiento si te atendés en una mutualista',
      'El horario de Fray Bentos fuera del verano y el del Centro Comunal de San José',
    ],
    caveat:
      'Las direcciones y los horarios cambian seguido: llamá antes de ir. Son los que dan las páginas de cada departamento, leídas el 24 de diciembre de 2026. Una guía oficial de febrero de 2026 tenía otra dirección para Montevideo, Pando, Carmelo, Nueva Helvecia, Trinidad, San José, Mercedes y Dolores, y nombraba un centro en Lascano (Rocha) que las páginas ya no mencionan.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Departamental de Drogas de Montevideo, Guía de recursos',
        url: 'https://montevideo.gub.uy/sites/default/files/documentos/jddguiaderecursosmontevideo.pdf',
      },
      {
        name: 'Junta Nacional de Drogas, Centros de Atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
      {
        name: 'Junta Nacional de Drogas, Centros Ciudadela de todo el país',
        url: 'https://www.gub.uy/junta-nacional-drogas/centros-ciudadela',
      },
      {
        name: 'Fundación Dianova Uruguay, Ciudadela Treinta y Tres',
        url: 'https://www.dianovauruguay.org/programas/ciudadela-treinta-y-tres/',
      },
      {
        name: 'Junta Nacional de Drogas, Guía de contactos (ficha)',
        url: 'https://www.gub.uy/junta-nacional-drogas/book/1579/download',
      },
      {
        name: 'Observatorio Uruguayo de Drogas, Guía de servicios',
        url: 'https://www.gub.uy/junta-nacional-drogas/book/1094/download',
      },
      {
        name: 'Junta Nacional de Drogas, Dispositivos Ciudadela',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/dispositivos-ciudadela',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Artigas',
        url: 'https://www.gub.uy/junta-nacional-drogas/artigas',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Canelones',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/canelones',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Cerro Largo',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/cerro-largo',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Colonia',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/colonia',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Durazno',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/durazno',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Flores',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/flores',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Florida',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/florida',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Lavalleja',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/lavalleja',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Maldonado',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/maldonado',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Montevideo',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/montevideo',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Paysandú',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/paysandu',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Río Negro',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/rio-negro',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Rivera',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/rivera',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Rocha',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/rocha',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Salto',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/salto',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en San José',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/san-jose',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Soriano',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/soriano',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Tacuarembó',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/tacuarembo',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Treinta y Tres',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/treinta-tres',
      },
    ],
  },
  {
    slug: 'achique-casavalle',
    name: 'El Achique Casavalle',
    kind: 'drogas',
    runBy: 'publico',
    people: ['adultos', 'mayores'],
    summary:
      'Centro diurno gratuito en Montevideo para varones mayores de 18 en situación de vulnerabilidad o con consumo problemático de sustancias.',
    about: ['Se va de día y se trabaja en grupo y con el barrio.', 'Busca rearmar vínculos y ayudar a retomar la vida en comunidad.'],
    offers: ['Centro diurno', 'Convivencia y trabajo comunitario'],
    access: [
      'Se entra por derivación de un servicio de la red de drogas o de un equipo territorial, con un informe.',
      'Es para varones mayores de 18 años.',
    ],
    cost: 'Sin costo.',
    free: true,
    professionals: ['El formato del informe de derivación se pide a elachiquecasavalle@renadro.uy.'],
    places: [
      {
        name: 'El Achique Casavalle',
        address: 'Manuel Meléndez 4447 esq. Cayambé, barrio Las Acacias',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '098 010 824',
      },
    ],
    mail: 'elachiquecasavalle@renadro.uy',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/achique-casavalle',
    hours: 'Lunes a viernes de 9 a 15.',
    unknowns: ['Si hay lista de espera', 'Si dan almuerzo o boletos'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, El Achique Casavalle',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/achique-casavalle',
      },
    ],
  },
  {
    slug: 'espacio-recreo',
    name: 'Espacio ReCreo',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes'],
    summary:
      'Centro de día en Montevideo para chicas y chicos de 10 a 17 años con consumo de drogas y situaciones de violencia, derechos vulnerados o calle.',
    about: [
      'Lo gestiona la Fundación Dianova Uruguay por convenio con INAU.',
      'Tiene lugar para 20 participantes y acompaña hasta 12 meses.',
      'Ayuda a volver a espacios educativos, de salud, deportivos y culturales.',
    ],
    offers: ['Atención especializada', 'Acompañamiento educativo y social'],
    access: [
      'No se entra por cuenta propia: derivan los equipos de Montevideo a través de la Coordinación de Intervenciones Especializadas (CIE) de INAU.',
    ],
    professionals: ['La derivación va por la CIE de INAU.'],
    places: [
      {
        name: 'Espacio ReCreo',
        address: 'Bernardo Susviela 4187, Prado',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2324 1789',
      },
      {
        number: '098 902 000',
      },
    ],
    mail: 'espaciorecreo@dianovauruguay.org',
    site: 'https://www.dianovauruguay.org/programas/espacio-adolescentes/',
    hours: 'Lunes a viernes.',
    unknowns: ['Horario', 'La página no dice si tiene costo'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Fundación Dianova Uruguay, Espacio ReCreo',
        url: 'https://www.dianovauruguay.org/programas/espacio-adolescentes/',
      },
    ],
  },
  {
    slug: 'fundacion-manantiales',
    name: 'Fundación Manantiales',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: ['adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'Fundación con sedes en Montevideo y Maldonado que ofrece internación y tratamiento ambulatorio por consumo de drogas.',
    about: [
      'También trabaja en Argentina y Estados Unidos.',
      'La internación es en comunidades terapéuticas, una rural y otra en la ciudad de Montevideo.',
      'El tratamiento ambulatorio tiene terapia individual, de grupo, de pareja y de familia.',
      'Hay grupos semanales para padres, hermanos y parejas.',
    ],
    offers: ['Internación', 'Tratamiento ambulatorio', 'Terapia individual, grupal, familiar y de pareja', 'Grupos para familiares'],
    access: [
      'El primer paso es una entrevista diagnóstica.',
      'Atiende a adolescentes mayores de 14 años.',
      'Dice tener convenios, pero no nombra con quién.',
    ],
    cost: 'La página dice que varía según cada caso y no publica precios.',
    places: [
      {
        name: 'Sede central',
        address: 'Br. Artigas 1187 esq. Canelones',
        department: 'Montevideo',
        phones: [
          {
            number: '2400 3400',
          },
        ],
      },
      {
        name: 'Grupos de orientación a familiares',
        address: 'Canelones 2327',
        department: 'Montevideo',
      },
      {
        name: 'Comunidad terapéutica',
        address: 'Av. de las Instrucciones 4601',
        department: 'Montevideo',
      },
      {
        name: 'Sede Maldonado',
        address: 'Treinta y Tres 660',
        department: 'Maldonado',
        phones: [
          {
            number: '4226 9992',
          },
        ],
      },
    ],
    phones: [
      {
        number: '2400 3400',
        note: 'sede central, Montevideo',
      },
      {
        number: '097 443 400',
        note: 'WhatsApp de la sede Uruguay',
      },
      {
        number: '4226 9992',
        note: 'Maldonado',
      },
    ],
    site: 'https://manantiales.org/sedes-en-uruguay/',
    hours: 'Atención telefónica de 9 a 18.',
    unknowns: [
      'Precio',
      'Con qué mutualistas tiene convenio',
      'Si las preguntas frecuentes, que son comunes a los tres países, valen igual en Uruguay',
      'Si la permanencia es voluntaria',
    ],
    caveat: 'El sitio es común a Argentina, Uruguay y Estados Unidos: confirmá por teléfono qué se ofrece acá.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Fundación Manantiales, Sedes en Uruguay',
        url: 'https://manantiales.org/sedes-en-uruguay/',
      },
      {
        name: 'Fundación Manantiales, Internación',
        url: 'https://manantiales.org/internacion/',
      },
      {
        name: 'Fundación Manantiales, Tratamiento ambulatorio',
        url: 'https://manantiales.org/tratamiento-ambulatorio/',
      },
      {
        name: 'Fundación Manantiales, Preguntas frecuentes',
        url: 'https://manantiales.org/faqs-preguntas-frecuentes/',
      },
      {
        name: 'Fundación Manantiales, inicio',
        url: 'https://manantiales.org/',
      },
    ],
  },
  {
    slug: 'inau-policlinica-adicciones',
    name: 'INAU, Policlínica de Adicciones y Centro Diurno',
    kind: 'drogas',
    runBy: 'publico',
    people: ['ninos', 'adolescentes'],
    summary: 'Atención pública para niñas, niños y adolescentes de 10 a 17 años con problemas por uso de drogas.',
    about: [
      'La guía de Montevideo de 2022 dice que atiende a todo el país.',
      'Hace diagnóstico, derivación y tratamiento ambulatorio.',
      'Desde ahí se deriva a otros centros que trabajan con INAU, también a internación.',
      'El centro diurno, también en Montevideo, es para adolescentes desde los 12 años.',
    ],
    offers: ['Información y asesoramiento', 'Diagnóstico', 'Tratamiento ambulatorio', 'Centro diurno', 'Derivación a otros centros'],
    access: ['Se pide hora. Escribí al correo o llamá a la línea *1020 para que te orienten.', 'Tener entre 10 años y menos de 18.'],
    places: [
      {
        name: 'Policlínica de Adicciones',
        address: 'Gral. Flores 3214',
        department: 'Montevideo',
        hours: 'Lunes a viernes de 9 a 16, según la guía de 2022',
      },
    ],
    phones: [
      {
        number: '*1020',
        note: 'línea de drogas, gratis desde el celular, para que te orienten',
        other: true,
      },
    ],
    mail: 'adicciones@inau.gub.uy',
    site: 'https://www.inau.gub.uy/info-institucional-inau/division-salud',
    hours: 'Lunes a viernes de 9 a 16, según la guía de 2022.',
    unknowns: ['Teléfono y horario actuales', 'Dirección actual del centro diurno'],
    caveat:
      'Dos páginas oficiales dan teléfonos distintos para este servicio, y por eso no publicamos ninguno. También cambia la dirección del centro diurno. Confirmá antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'INAU, División Salud',
        url: 'https://www.inau.gub.uy/info-institucional-inau/division-salud',
      },
      {
        name: 'Junta Departamental de Drogas de Montevideo, Guía de recursos',
        url: 'https://montevideo.gub.uy/sites/default/files/documentos/jddguiaderecursosmontevideo.pdf',
      },
    ],
  },
  {
    slug: 'irutape',
    name: 'Irütape',
    kind: 'drogas',
    runBy: 'privado',
    people: ['familias'],
    summary: 'Centro residencial en Salto para mujeres y personas trans con uso problemático de sustancias.',
    about: [
      'Recibe a personas de cualquier departamento.',
      'El plan está pensado para 9 meses y se ajusta a cada caso.',
      'Es laico y se entra por voluntad propia; si decidís irte, podés hacerlo.',
      'Durante el tratamiento no se puede vivir ahí con los hijos, pero hay llamadas todas las semanas.',
    ],
    offers: [
      'Tratamiento residencial',
      'Psicoterapia individual y de grupo',
      'Talleres',
      'Orientación a familias',
      'Consulta inicial a distancia',
    ],
    access: [
      'El primer paso es una entrevista gratuita, en Salto o por videollamada.',
      'Hay lugares a través del Mides, con derivación previa que se tramita en una de sus Oficinas Territoriales.',
      'Si tomás medicación, llevás la de un mes.',
    ],
    cost: 'La consulta es gratis. El tratamiento se paga en cuotas y el costo se define en la entrevista. Hay becas de hasta el 50 % y lugares por el Mides.',
    professionals: ['El protocolo de derivación se pide por WhatsApp o correo y se devuelve por correo, no por WhatsApp.'],
    places: [
      {
        name: 'Irütape',
        address: 'Cno. Agua Salto 7031',
        department: 'Salto',
      },
    ],
    phones: [
      {
        number: '099 230 197',
        note: 'WhatsApp',
      },
    ],
    mail: 'consultas@irutape.uy',
    site: 'https://irutape.uy/',
    hours: 'Lunes a viernes de 9 a 18.',
    unknowns: [
      'La habilitación del Ministerio de Salud Pública: su página dice que la tiene, y no encontramos el documento oficial',
      'Precio antes de la beca',
      'Edad mínima',
    ],
    caveat: 'A distancia es solo la entrevista inicial; el tratamiento es con alojamiento en Salto.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Irütape',
        url: 'https://irutape.uy/',
      },
      {
        name: 'Irütape, El centro',
        url: 'https://irutape.uy/el-centro/',
      },
      {
        name: 'Irütape, Para familias',
        url: 'https://irutape.uy/familias',
      },
      {
        name: 'Irütape, Para profesionales',
        url: 'https://irutape.uy/profesionales',
      },
    ],
  },
  {
    slug: 'jug-anon',
    name: 'Jug-Anon Uruguay',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Grupos de ayuda mutua en Montevideo para familiares de personas con problemas de juego.',
    about: [
      'Es para la familia, no para quien juega. Para quien juega está Jugadores Anónimos.',
      'Las reuniones son entre personas que viven la misma situación.',
    ],
    offers: ['Reuniones para familiares', 'Atención telefónica'],
    access: ['Podés llamar o ir a una reunión.'],
    places: [
      {
        name: 'Grupo San Agustín',
        address: 'Parroquia San Agustín, Fray Domingo Ereño y Asilo',
        department: 'Montevideo',
        hours: 'Martes a las 20',
      },
      {
        name: 'Grupo Crecimiento',
        address: 'Instituto Juan XXIII, Mercedes 1769',
        department: 'Montevideo',
        hours: 'Viernes de 19 a 21',
      },
    ],
    phones: [
      {
        number: '2575 5396',
        note: '24 horas, según su página',
      },
    ],
    mail: 'info@juganon.com',
    site: 'https://juganon.com/',
    hours: 'Teléfono las 24 horas; reuniones martes y viernes.',
    unknowns: ['Si las reuniones tienen costo', 'Si hay grupos fuera de Montevideo o virtuales', 'De cuándo son los horarios'],
    caveat: 'La página no tiene fecha y parece vieja. Llamá antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Jug-Anon',
        url: 'https://www.juganon.com/',
      },
      {
        name: 'Jug-Anon, Reuniones',
        url: 'https://juganon.com/reuniones.aspx',
      },
    ],
  },
  {
    slug: 'jugadores-anonimos',
    name: 'Jugadores Anónimos Uruguay',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Grupos de ayuda mutua gratuitos para personas que quieren dejar de jugar por dinero.',
    about: [
      'Las reuniones son entre personas que pasaron por lo mismo. No es un tratamiento profesional.',
      'El único requisito es querer dejar de jugar.',
      'Hay grupos en Montevideo, Canelones, Maldonado, San José y Lavalleja, y uno virtual.',
      'Varios grupos se reúnen en salones de parroquias y colegios.',
    ],
    offers: ['Reuniones presenciales', 'Reuniones virtuales por Zoom', 'Contacto telefónico'],
    access: ['Podés llamar o ir directamente a una reunión.'],
    cost: 'Gratis. No hay cuotas; se sostiene con aportes propios.',
    free: true,
    places: [
      {
        name: 'Grupo San Agustín',
        address: 'Anexo de la iglesia San Agustín, Domingo Ereño 2491 esq. Asilo',
        department: 'Montevideo',
        hours: 'Martes y jueves de 20 a 22; sábados de 16 a 18',
      },
      {
        name: 'Grupo Recuperación',
        address: 'Mario Cassinoni 1342 esq. Rodó',
        department: 'Montevideo',
        hours: 'Miércoles y sábados de 18:45 a 20:45',
      },
      {
        name: 'Grupo Serenidad',
        address: 'Colegio Juan XXIII, Mercedes 1769 entre Tristán Narvaja y Gaboto',
        department: 'Montevideo',
        hours: 'Martes y viernes de 19 a 21',
      },
      {
        name: 'Grupo Un Día a la Vez',
        address: 'Colegio Maturana, Br. Artigas 4365 esq. Agraciada',
        department: 'Montevideo',
        hours: 'Domingos de 10 a 12',
      },
      {
        name: 'Grupo Crecer',
        address: 'Policlínica Montes de Solymar, Av. de los Colibríes esq. Picaflores, Giannattasio km 25.200',
        city: 'Montes de Solymar',
        department: 'Canelones',
        hours: 'Jueves de 20 a 22',
      },
      {
        name: 'Grupo Renacer',
        address: 'Parroquia San Antonio de Padua, Luis Batlle Berres y Ellauri',
        city: 'Las Piedras',
        department: 'Canelones',
        hours: 'Miércoles de 19:30 a 21:30',
      },
      {
        name: 'Grupo Vida Nueva',
        address: 'Club del Adulto Mayor, Diagonal C esq. calle 34',
        city: 'Bello Horizonte',
        department: 'Canelones',
        hours: 'Sábados de 9:45 a 12',
      },
      {
        name: 'Grupo San Fernando',
        address: 'Paseo San Fernando, salón 117',
        department: 'Maldonado',
        hours: 'Martes de 19 a 21',
      },
      {
        name: 'Grupo Camino a la Libertad',
        address: 'Hogar Católico, 25 de Mayo 485 y Asamblea',
        city: 'San José de Mayo',
        department: 'San José',
        hours: 'Jueves de 19:30 a 21:30',
      },
      {
        name: 'Grupo Las Delicias',
        address: 'Parroquia Santa Teresita del Niño Jesús, Garibaldi y Andina',
        city: 'Minas',
        department: 'Lavalleja',
        hours: 'Lunes de 19:30 a 21:30',
      },
      {
        name: 'Grupo Volver a Empezar',
        address: 'Catedral de Minas, José Enrique Rodó y Treinta y Tres',
        city: 'Minas',
        department: 'Lavalleja',
        hours: 'Jueves de 19:30 a 20:30',
      },
    ],
    phones: [
      {
        number: '098 111 533',
      },
    ],
    mail: 'contacto@jugadoresanonimos.com.uy',
    site: 'https://www.jugadoresanonimos.com.uy/',
    hours: 'Cada grupo tiene su horario; el virtual es lunes, miércoles y viernes de 20 a 22.',
    online: true,
    unknowns: ['En qué horario atienden el teléfono'],
    caveat:
      'El grupo Vida Nueva figura a las 9:45 en la página y a las 10 en el directorio de noviembre de 2026. El enlace a la reunión virtual está en su página.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Jugadores Anónimos Uruguay',
        url: 'https://www.jugadoresanonimos.com.uy/',
      },
      {
        name: 'Jugadores Anónimos Uruguay, Directorio de grupos',
        url: 'https://www.jugadoresanonimos.com.uy/wp-content/uploads/2026/11/DIRECTORIO-JA-PC.pdf',
      },
    ],
  },
  {
    slug: 'la-otra-esquina',
    name: 'La Otra Esquina',
    kind: 'drogas',
    runBy: 'publico',
    people: ['familias'],
    summary: 'Centros diurnos en Las Piedras y Pando para personas en situación de calle con consumo problemático de drogas.',
    about: [
      'Se empieza con una entrevista para conocer tu situación y explicarte cómo funciona.',
      'La atención se adapta al proceso de cada persona.',
      'También participan familiares y personas cercanas.',
    ],
    offers: ['Centro diurno', 'Entrevista de ingreso', 'Trabajo con familiares', 'Coordinación con otros servicios'],
    access: ['Tenés que coordinar una entrevista de ingreso, por teléfono o correo.'],
    places: [
      {
        name: 'La Otra Esquina Las Piedras',
        address: 'Baltasar Brum entre Leandro Gómez y Torres García',
        city: 'Las Piedras',
        department: 'Canelones',
        phones: [
          {
            number: '091 329 860',
          },
          {
            number: '098 808 946',
          },
          {
            number: '2363 8847',
          },
        ],
        hours: 'Lunes a viernes de 9 a 15:30',
      },
      {
        name: 'La Otra Esquina Pando',
        address: 'Centro de Barrio Estadio de Pando, Dr. Manuel Quintela esq. Pargas',
        city: 'Pando',
        department: 'Canelones',
        hours: 'Lunes y martes de 11 a 19; miércoles, jueves y viernes de 9 a 15',
      },
    ],
    phones: [
      {
        number: '091 329 860',
        note: 'Las Piedras',
      },
      {
        number: '098 808 946',
        note: 'Las Piedras',
      },
      {
        number: '2363 8847',
        note: 'Las Piedras',
      },
    ],
    mail: 'equipolaotraesquina@gmail.com',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/otra-esquina',
    hours: 'Cada centro tiene su horario.',
    unknowns: ['Teléfono de Pando', 'Edades', 'La página no dice si tiene costo'],
    caveat: 'Para Pando la página solo da un correo: Loe.pando@renadro.uy.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, La Otra Esquina',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/otra-esquina',
      },
    ],
  },
  {
    slug: 'linea-1020',
    name: 'Línea *1020, atención telefónica en drogas',
    kind: 'drogas',
    runBy: 'publico',
    people: ['familias'],
    summary: 'Línea gratuita que escucha y orienta las 24 horas a quien tiene un problema con las drogas o el alcohol, y a su familia.',
    about: [
      'La atiende la Red Nacional de Atención en Drogas (Renadro).',
      'Responden técnicos especializados, psicólogos y licenciados en enfermería con formación en el tema.',
      'Sirve para informarse, para sostener un momento difícil y para saber a qué servicio ir.',
      'La guía de recursos de Montevideo de 2022 aclara que atiende a cualquiera, sin importar la mutualista o si se atiende en ASSE.',
    ],
    offers: ['Escucha y contención', 'Información sobre drogas', 'Orientación sobre dónde tratarse'],
    access: [
      'Llamás directamente. No piden requisitos ni derivación.',
      'Desde un celular de cualquier compañía marcás *1020. Desde un teléfono fijo, 2309 1020.',
    ],
    cost: 'Sin costo. La llamada es gratis desde celulares de cualquier compañía.',
    free: true,
    places: [],
    phones: [
      {
        number: '*1020',
        note: 'gratis desde celular, 24 horas',
      },
      {
        number: '2309 1020',
        note: 'desde teléfono fijo',
      },
    ],
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
    hours: 'Las 24 horas, todo el año.',
    unknowns: ['Si la llamada desde un teléfono fijo tiene costo', 'Si hay atención por WhatsApp o para personas sordas'],
    caveat: 'No es una línea de emergencia médica. Las páginas de la Junta no tienen fecha a la vista.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Línea gratuita *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
      {
        name: 'Junta Nacional de Drogas, Centros de Atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
      {
        name: 'Junta Departamental de Drogas de Montevideo, Guía de recursos',
        url: 'https://montevideo.gub.uy/sites/default/files/documentos/jddguiaderecursosmontevideo.pdf',
      },
    ],
  },
  {
    slug: 'narcoticos-anonimos',
    name: 'Narcóticos Anónimos Uruguay',
    searchTitle: 'Narcóticos Anónimos Uruguay: teléfono las 24 horas',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Grupos de ayuda mutua gratuitos para personas que quieren dejar de consumir drogas, con línea telefónica las 24 horas.',
    about: [
      'Los llevan adelante personas en recuperación. No hay profesionales.',
      'El único requisito es el deseo de dejar de consumir.',
      'No es una religión, pero su programa es espiritual y su material menciona a Dios.',
      'Su página lista unas 90 reuniones presenciales y algunas virtuales.',
    ],
    offers: ['Reuniones presenciales', 'Reuniones virtuales', 'Atención telefónica'],
    access: [
      'Podés llamar o ir a una reunión.',
      'Las reuniones cerradas son para quien consume. A las abiertas puede ir cualquiera, también la familia.',
    ],
    cost: 'Gratis. No hay cuotas; se piden aportes voluntarios.',
    free: true,
    professionals: ['Los grupos dan un certificado de asistencia a quien lo pide. Solo prueba que la persona concurrió.'],
    places: [
      {
        name: 'Oficina',
        address: 'Paysandú 935, piso 3, oficina 10',
        department: 'Montevideo',
        hours: 'Lunes de 18:30 a 20',
      },
    ],
    phones: [
      {
        number: '2901 3282',
        note: 'línea de ayuda, 24 horas',
      },
      {
        number: '091 841 584',
        note: 'WhatsApp',
      },
    ],
    site: 'https://www.na.org.uy/',
    hours: 'Línea telefónica las 24 horas.',
    online: true,
    unknowns: ['Si hay grupos en los 19 departamentos'],
    caveat: 'Los datos de cada reunión cambian: mirá la lista de su página antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Narcóticos Anónimos Uruguay, Contacto',
        url: 'https://www.na.org.uy/index.php?id_prod=60&noticia=contacto',
      },
      {
        name: 'Narcóticos Anónimos Uruguay, Preguntas frecuentes',
        url: 'https://www.na.org.uy/index.php?id_prod=76',
      },
      {
        name: 'Narcóticos Anónimos Uruguay, Primera reunión',
        url: 'https://www.na.org.uy/index.php?id_prod=66',
      },
      {
        name: 'Narcóticos Anónimos Uruguay, Reuniones',
        url: 'https://www.na.org.uy/reuniones_narcoticos_anonimos.php',
      },
    ],
  },
  {
    slug: 'portal-amarillo',
    name: 'Portal Amarillo',
    searchTitle: 'Portal Amarillo: teléfono, dirección y cómo se entra',
    kind: 'drogas',
    runBy: 'publico',
    people: ['adolescentes', 'adultos', 'familias'],
    summary:
      'Centro público nacional de ASSE para tratar el consumo problemático de drogas, con atención ambulatoria, centro diurno e internación.',
    about: [
      'Atiende a personas de 12 a 30 años y orienta a sus familias. Para la internación, la edad mínima es 15 años o muy cerca de cumplirlos.',
      'La internación es para la desintoxicación y para consumos intensos que no se logran frenar de forma ambulatoria.',
      'Según la guía de 2022, se entra y se permanece por voluntad propia, es de puertas abiertas y no recibe internaciones compulsivas.',
    ],
    offers: [
      'Seguimiento médico y psicológico ambulatorio',
      'Centro diurno',
      'Internación para desintoxicación',
      'Orientación a familiares',
    ],
    access: [
      'Tenés que atenderte en ASSE.',
      'Tener entre 12 y 30 años para la atención general.',
      'Para la internación hace falta una evaluación psiquiátrica, según la guía de 2022.',
      'La misma guía indica que el centro diurno es para mayores de 18.',
    ],
    cost: 'Sin costo, para usuarios de ASSE.',
    free: true,
    professionals: [
      'Correo para derivar a internación, según la guía de 2022: lista.derivacionresidencial.pamarillo@asse.com.uy.',
      'Correo del centro diurno, según la misma guía: centrodiurno.pamarillo@asse.com.uy.',
    ],
    places: [
      {
        name: 'Portal Amarillo',
        address: 'Carlos María de Pena 5101 esq. Coronilla',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2309 1024',
        note: 'central',
      },
      {
        number: '2309 1020',
        note: 'línea de la red de drogas, la misma que *1020',
      },
    ],
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/portal-amarillo',
    hours: 'De 9 a 18.',
    unknowns: ['Qué días de la semana atiende', 'Cuánto se espera para internarse', 'Dónde se atiende un usuario de ASSE mayor de 30 años'],
    caveat: 'La guía de 2022 da el número 5105 de la misma calle; la página actual dice 5101. Los correos salen de esa guía.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Portal Amarillo',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/portal-amarillo',
      },
      {
        name: 'Junta Departamental de Drogas de Montevideo, Guía de recursos',
        url: 'https://montevideo.gub.uy/sites/default/files/documentos/jddguiaderecursosmontevideo.pdf',
      },
    ],
  },
  {
    slug: 'juego-patologico-casinos',
    name: 'Programa de Prevención y Tratamiento del Juego Patológico',
    kind: 'drogas',
    runBy: 'publico',
    people: [],
    summary: 'Programa de la Dirección General de Casinos con el Hospital de Clínicas para personas que no pueden parar de jugar.',
    about: [
      'El tratamiento es gratis, en grupo, en persona o por Zoom, para gente de todo el país.',
      'La atención en persona es en Psicología Médica del Hospital de Clínicas. También orientan a familiares.',
      'También podés pedir la autoexclusión: que no te dejen entrar a los casinos y salas del Estado. Es voluntaria.',
    ],
    offers: ['Atención telefónica', 'Atención en persona', 'Trámite de autoexclusión'],
    access: [
      'Para tratarte, llamá al 0800 8631. Fuera de horario, responden dentro de las 24 horas.',
      'La autoexclusión se pide en persona, en cualquier casino o sala del Estado. También en Soriano 802, con agenda por correo.',
      'Para la autoexclusión llevás fotocopia de la cédula y tres fotos de 7 por 5 cm, dos de ellas de perfil.',
    ],
    cost: 'Gratis: la llamada, el tratamiento y la autoexclusión.',
    free: true,
    places: [
      {
        name: 'Hospital de Clínicas, Psicología Médica',
        address: 'Hospital de Clínicas, 1er piso',
        department: 'Montevideo',
      },
      {
        name: 'Dirección General de Casinos',
        address: 'Soriano 802',
        department: 'Montevideo',
        hours: 'Con agenda previa por correo',
      },
    ],
    phones: [
      {
        number: '0800 8631',
        note: 'línea gratuita',
      },
    ],
    mail: 'psicologia@casinos.gub.uy',
    site: 'https://www.gub.uy/tramites/solicitud-autoexclusion-ludopatas-casinos-salas-esparcimiento',
    hours: 'Teléfono: de lunes a domingo, salvo feriados, de 10 a 14 y de 17 a 19',
    online: true,
    unknowns: ['Si el horario sigue igual: sale de una copia de su página de junio de 2025, porque la actual no abre'],
    caveat: 'La autoexclusión vale para los casinos y salas del Estado. La página no habla de apuestas por internet.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Hospital de Clínicas, Programa de Juego Patológico (copia de junio de 2025)',
        url: 'https://web.archive.org/web/20250612221344/https://www.psicologiamedica.hc.edu.uy/index.php/extension/programa-de-prevencion-y-tratamiento-del-juego-patologico',
      },
      {
        name: 'Dirección General de Casinos, Contactos',
        url: 'https://www.gub.uy/ministerio-economia-finanzas/politicas-y-gestion/contactos-direccion-general-casinos',
      },
      {
        name: 'Trámite de autoexclusión',
        url: 'https://www.gub.uy/tramites/solicitud-autoexclusion-ludopatas-casinos-salas-esparcimiento',
      },
    ],
  },
  {
    slug: 'programa-tabaquismo-fnr',
    name: 'Programa de Tratamiento del Tabaquismo',
    kind: 'drogas',
    runBy: 'publico',
    people: [],
    summary:
      'Tratamiento gratuito para dejar de fumar, con apoyo de un equipo y medicación incluida, en centros públicos y privados de casi todo el país.',
    about: [
      'Lo coordina el Fondo Nacional de Recursos.',
      'Dura entre 2 y 6 meses, con apoyo individual o en grupo.',
      'Hay un asistente virtual por celular que ayuda a dejar de fumar.',
      'Acá van algunas unidades. Las listas completas están en la página del Fondo.',
    ],
    offers: ['Apoyo individual y grupal', 'Medicación para dejar de fumar', 'Seguimiento', 'Asistente virtual'],
    access: [
      'Llamás a la unidad más cercana. No piden documentos.',
      'Algunas unidades son para cualquiera y otras solo para quienes se atienden en ese prestador.',
    ],
    cost: 'Gratis, con la medicación incluida.',
    free: true,
    places: [
      {
        name: 'Fondo Nacional de Recursos',
        address: 'La Cumparsita 1373, pisos 6 y 7',
        department: 'Montevideo',
        phones: [
          {
            number: '2624 4091',
            note: 'interno 133',
          },
        ],
        hours: 'Lunes a viernes de 9 a 17',
      },
      {
        name: 'Hospital de Clínicas, abierta a toda la población',
        department: 'Montevideo',
        phones: [
          {
            number: '0800 1953',
          },
        ],
      },
      {
        name: 'Hospital Maciel, para usuarios de ASSE',
        department: 'Montevideo',
        phones: [
          {
            number: '2915 3000',
            note: 'interno 1227',
          },
        ],
      },
      {
        name: 'Hospital Pasteur, para usuarios de ASSE',
        department: 'Montevideo',
        phones: [
          {
            number: '2508 8131',
            note: 'interno 132 o 196',
          },
        ],
      },
      {
        name: 'Hospital Saint Bois, para usuarios de ASSE',
        department: 'Montevideo',
        phones: [
          {
            number: '2322 8080',
            note: 'interno 263',
          },
        ],
      },
      {
        name: 'Centro de Salud Cerro, para usuarios de ASSE',
        department: 'Montevideo',
        phones: [
          {
            number: '2311 7996',
          },
        ],
      },
      {
        name: 'GREMEDA, población general',
        department: 'Artigas',
        phones: [
          {
            number: '4772 4001',
            note: 'interno 126',
          },
        ],
      },
      {
        name: 'Hospital de Las Piedras',
        city: 'Las Piedras',
        department: 'Canelones',
        phones: [
          {
            number: '2364 0284',
            note: 'interno 153',
          },
        ],
      },
      {
        name: 'RAP Colonia',
        city: 'Colonia del Sacramento',
        department: 'Colonia',
        phones: [
          {
            number: '4554 5849',
          },
        ],
      },
      {
        name: 'CAMOC, población general',
        city: 'Carmelo',
        department: 'Colonia',
        phones: [
          {
            number: '4542 6037',
          },
        ],
      },
      {
        name: 'CAMEDUR',
        city: 'Sarandí del Yí',
        department: 'Durazno',
        phones: [
          {
            number: '4367 9332',
          },
        ],
      },
      {
        name: 'RAP Flores',
        city: 'Trinidad',
        department: 'Flores',
        phones: [
          {
            number: '4364 4211',
          },
        ],
      },
      {
        name: 'Policlínica Corralón, RAP Florida',
        department: 'Florida',
        phones: [
          {
            number: '4352 1340',
          },
        ],
      },
      {
        name: 'CAMDEL',
        city: 'Minas',
        department: 'Lavalleja',
        phones: [
          {
            number: '4442 5195',
            note: 'interno 154',
          },
        ],
      },
      {
        name: 'Centro Auxiliar San Carlos',
        city: 'San Carlos',
        department: 'Maldonado',
        phones: [
          {
            number: '4266 9043',
          },
          {
            number: '4266 4909',
          },
        ],
      },
      {
        name: 'Policlínica Mateo Pérez',
        department: 'Paysandú',
        phones: [
          {
            number: '4724 6061',
          },
        ],
      },
      {
        name: 'Centro de Salud Fray Bentos',
        city: 'Fray Bentos',
        department: 'Río Negro',
        phones: [
          {
            number: '4562 2280',
          },
        ],
      },
      {
        name: 'Centro de Salud Dr. José Royol',
        department: 'Rivera',
        phones: [
          {
            number: '4622 3046',
          },
        ],
      },
      {
        name: 'Red de Atención Primaria de Rocha',
        department: 'Rocha',
        phones: [
          {
            number: '4472 2727',
          },
        ],
      },
      {
        name: 'Policlínica UBA 8',
        department: 'Salto',
        phones: [
          {
            number: '4732 9346',
          },
          {
            number: '4732 4366',
          },
        ],
      },
      {
        name: 'Asociación Médica San José, población general',
        city: 'San José de Mayo',
        department: 'San José',
        phones: [
          {
            number: '4342 2675',
          },
        ],
      },
      {
        name: 'CAMS',
        city: 'Mercedes',
        department: 'Soriano',
        phones: [
          {
            number: '4532 0751',
          },
        ],
      },
      {
        name: 'Centro Auxiliar Paso de los Toros',
        city: 'Paso de los Toros',
        department: 'Tacuarembó',
        phones: [
          {
            number: '4664 3507',
          },
          {
            number: '4664 3509',
          },
        ],
      },
      {
        name: 'Red de Atención Primaria de Treinta y Tres',
        department: 'Treinta y Tres',
        phones: [
          {
            number: '4452 6876',
          },
        ],
      },
    ],
    phones: [
      {
        number: '091 365 724',
        note: 'asistente virtual para dejar de fumar',
      },
    ],
    mail: 'tabaquismo@fnr.gub.uy',
    site: 'https://www.fnr.gub.uy/contenido_de_program/ayuda-para-dejar-de-fumar/',
    hours: 'Lunes a viernes de 9 a 17, en el Fondo.',
    unknowns: ['Direcciones de las unidades', 'Cuánto se espera'],
    caveat:
      'La lista de Montevideo es de agosto de 2025 y la del interior, de junio de 2024. En esa lista Cerro Largo no tenía unidad activa. Llamá antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Fondo Nacional de Recursos, Ayuda para dejar de fumar',
        url: 'https://www.fnr.gub.uy/contenido_de_program/ayuda-para-dejar-de-fumar/',
      },
      {
        name: 'Fondo Nacional de Recursos, unidades en Montevideo',
        url: 'https://www.fnr.gub.uy/wp-content/uploads/2025/08/Info-Montevideo.pdf',
      },
      {
        name: 'Fondo Nacional de Recursos, unidades por departamento',
        url: 'https://www.fnr.gub.uy/wp-content/uploads/2015/07/Info-porDepartamento.pdf',
      },
      {
        name: 'Mides, Guía de recursos, Programa Tratamiento de Tabaquismo',
        url: 'https://guiaderecursos.mides.gub.uy/90589/programa-tratamiento-de-tabaquismo',
      },
    ],
  },
  {
    slug: 'residencial-durazno',
    name: 'Residencial de Durazno',
    kind: 'drogas',
    runBy: 'publico',
    people: [],
    summary: 'Centro residencial público en Durazno para varones con uso problemático de drogas, con atención las 24 horas.',
    about: [
      'Lo llevan juntas la Secretaría Nacional de Drogas, ASSE y la Intendencia de Durazno. Se inauguró en noviembre de 2024.',
      'Es un centro de escala regional.',
      'El equipo incluye psiquiatría, medicina, psicología, enfermería y trabajo social.',
      'La página oficial no publica teléfono ni dirección. Para preguntar por un lugar, la vía es el Ciudadela de tu departamento o la línea *1020.',
    ],
    offers: [
      'Tratamiento residencial',
      'Talleres de arte, cultura y deporte',
      'Preparación para volver a trabajar',
      'Trabajo con los vínculos familiares',
    ],
    access: ['La página oficial no explica cómo se entra. Preguntá en el Ciudadela Durazno o en el de tu departamento.'],
    places: [],
    phones: [
      {
        number: '098 010 832',
        note: 'Ciudadela Durazno, para preguntar cómo se entra',
        other: true,
      },
    ],
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/residencial-durazno-espacio-atencion-especializada-region',
    hours: 'Las 24 horas.',
    unknowns: ['Teléfono y dirección', 'Edades', 'Cómo se entra y si hay que ser usuario de ASSE', 'Si tiene costo'],
    caveat: 'El teléfono es del Ciudadela Durazno, no del residencial.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Residencial de Durazno',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/residencial-durazno-espacio-atencion-especializada-region',
      },
      {
        name: 'Junta Nacional de Drogas, inauguración del residencial',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/noticias/nuevo-centro-alta-especializacion-dedicado-brindar-atencion-integral-personas',
      },
      {
        name: 'Junta Nacional de Drogas, Ciudadela en Durazno',
        url: 'https://www.gub.uy/junta-nacional-drogas/comunicacion/publicaciones/centros-ciudadela-todo-pais/centros-ciudadela-todo-pais/durazno',
      },
      {
        name: 'Junta Nacional de Drogas, Centros residenciales',
        url: 'https://www.gub.uy/junta-nacional-drogas/centros-residenciales',
      },
    ],
  },
  {
    slug: 'asesoramiento-drogas-trabajo',
    name: 'Unidad de Asesoramiento Integral en drogas y trabajo',
    kind: 'drogas',
    runBy: 'universidad',
    people: ['familias'],
    summary: 'Consulta gratuita en el Hospital de Clínicas para trabajadores con problemas de alcohol u otras drogas y para sus familias.',
    about: [
      'La crearon el PIT-CNT, la Universidad de la República y la Fundación Luna Nueva.',
      'Hace una evaluación, recomienda un tratamiento y sigue cómo va.',
      'También ayuda a sostener o recuperar el trabajo y a mediar en conflictos laborales por consumo.',
    ],
    offers: [
      'Evaluación diagnóstica',
      'Recomendación de tratamiento y seguimiento',
      'Apoyo a la inserción laboral',
      'Mediación en conflictos laborales',
    ],
    access: ['Se atiende por orden de llegada. No hace falta sacar número.', 'Es para cualquier trabajador y sus familiares.'],
    cost: 'Sin costo.',
    free: true,
    professionals: ['Asesora a sindicatos y a servicios médicos de empresas.'],
    places: [
      {
        name: 'Hospital de Clínicas',
        address: 'Av. Italia y Gral. Las Heras',
        department: 'Montevideo',
      },
    ],
    phones: [],
    mail: 'unidaddrogaslaboral@gmail.com',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/asesoramiento-drogas-ambito-laboral',
    hours: 'Martes de 8 a 11, consultorio A12; jueves de 14 a 18, consultorio C8.',
    unknowns: ['Teléfono', 'Si atienden a distancia a quien vive en el interior'],
    caveat: 'La página no tiene fecha. Conviene escribir antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Unidad de Asesoramiento Integral',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/asesoramiento-drogas-ambito-laboral',
      },
    ],
  },
  {
    slug: 'unidad-movil-uma',
    name: 'Unidad Móvil de Atención (UMA)',
    kind: 'drogas',
    runBy: 'publico',
    people: [],
    summary:
      'Vehículo que recorre puntos fijos de Montevideo y Las Piedras para atender a personas en situación de calle con uso problemático de drogas.',
    about: [
      'No hace falta ir a un centro de salud: el equipo está cada día en un lugar.',
      'Hace atención en salud, reducción de daños y acompañamiento para preparar un cambio.',
      'Hay un recorrido de mañana y otro de tarde.',
    ],
    offers: ['Atención en salud en la calle', 'Reducción de daños', 'Acompañamiento'],
    access: ['La página invita a encontrarlos en el punto y horario de cada día. No menciona agenda ni derivación.'],
    cost: 'Sin costo.',
    free: true,
    professionals: ['Correo del equipo de la tarde: uma.nocturna@renadro.uy.'],
    places: [
      {
        name: 'UMA diurna, lunes',
        address: 'Plaza 1, Ciudad Vieja',
        department: 'Montevideo',
        hours: 'Lunes de 9 a 13',
      },
      {
        name: 'UMA diurna, martes',
        address: 'Nicaragua y Minas',
        department: 'Montevideo',
        hours: 'Martes de 9 a 13',
      },
      {
        name: 'UMA diurna, miércoles',
        address: 'Ferrer Serra y Democracia',
        department: 'Montevideo',
        hours: 'Miércoles de 9 a 13',
      },
      {
        name: 'UMA diurna, jueves',
        address: 'India Muerta y Tembetá',
        department: 'Montevideo',
        hours: 'Jueves de 9 a 13',
      },
      {
        name: 'UMA diurna, viernes',
        address: 'J. Garibaldi y B. Brum',
        city: 'Las Piedras',
        department: 'Canelones',
        hours: 'Viernes de 9 a 13',
      },
      {
        name: 'UMA nocturna, lunes',
        address: 'Concepción Arenal y San Martín',
        department: 'Montevideo',
        hours: 'Lunes de 17 a 21',
      },
      {
        name: 'UMA nocturna, martes',
        address: 'Bartolomé Mitre y Rambla 25 de Agosto',
        department: 'Montevideo',
        hours: 'Martes de 17 a 21',
      },
      {
        name: 'UMA nocturna, miércoles',
        address: 'Madre Selva y República de Corea',
        department: 'Montevideo',
        hours: 'Miércoles de 17 a 21',
      },
      {
        name: 'UMA nocturna, jueves',
        address: 'Luis Piera y Eduardo Acevedo',
        department: 'Montevideo',
        hours: 'Jueves de 17 a 21',
      },
      {
        name: 'UMA nocturna, viernes',
        address: 'Peatonal del Hospital Pasteur',
        department: 'Montevideo',
        hours: 'Viernes de 17 a 21',
      },
    ],
    phones: [],
    mail: 'uma.diurna@renadro.uy',
    site: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/unidad-movil-atencion-uma',
    hours: 'Lunes a viernes de 9 a 13 y de 17 a 21, en un punto distinto cada día.',
    unknowns: ['Teléfono', 'Si salen con lluvia o en feriados'],
    caveat: 'La página no tiene fecha. El recorrido puede cambiar.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas, Unidad Móvil de Atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/unidad-movil-atencion-uma',
      },
    ],
  },
  {
    slug: 'unitra-hospital-de-clinicas',
    name: 'UNITRA, Unidad de Trastornos Relacionados con el Alcohol',
    kind: 'drogas',
    runBy: 'universidad',
    people: ['adolescentes', 'adultos', 'mayores'],
    summary: 'Unidad del Hospital de Clínicas para personas desde los 15 años con problemas por consumo de alcohol.',
    about: [
      'El tratamiento es ambulatorio, con grupos terapéuticos, controles clínicos y trabajo social.',
      'Atiende a usuarios de ASSE y también a personas del sector privado, que pagan.',
    ],
    offers: ['Grupos terapéuticos', 'Controles clínicos', 'Abordaje social'],
    access: ['Podés pedir hora por el teléfono general de agenda del Hospital de Clínicas.', 'Tener 15 años o más.'],
    cost: 'Sin costo para usuarios de ASSE. Si te atendés en el sector privado, se paga; la guía de 2022 no dice cuánto.',
    places: [
      {
        name: 'Hospital de Clínicas',
        address: 'Av. Italia y Gral. Las Heras',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '0800 1953',
        note: 'agenda de policlínicas del hospital, lunes a viernes de 8 a 16',
      },
    ],
    mail: 'unitra@hc.edu.uy',
    site: 'https://www.hc.edu.uy/Area-del-Paciente/Informacion-para-pacientes-uc141',
    hours: 'Martes de 10 a 13; jueves y viernes de 8:30 a 13, según la guía de 2022.',
    unknowns: ['Si la unidad mantiene los días de 2022', 'El precio para el sector privado', 'Piso y consultorio'],
    caveat: 'Lo que se dice de la unidad sale de una guía de noviembre de 2022. El teléfono es el de agenda del hospital, leído en 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Departamental de Drogas de Montevideo, Guía de recursos',
        url: 'https://montevideo.gub.uy/sites/default/files/documentos/jddguiaderecursosmontevideo.pdf',
      },
      {
        name: 'Hospital de Clínicas, Información para pacientes',
        url: 'https://www.hc.edu.uy/Area-del-Paciente/Informacion-para-pacientes-uc141',
      },
      {
        name: 'Junta Nacional de Drogas, Unidad de Asesoramiento Integral',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/asesoramiento-drogas-ambito-laboral',
      },
    ],
  },
  {
    slug: 'nar-anon-uruguay',
    name: 'Nar-Anon Uruguay',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Grupos de ayuda mutua gratuitos para familiares y amigos de personas con consumo problemático de drogas.',
    about: [
      'Es para la familia y los amigos, no para quien consume. Para quien consume está Narcóticos Anónimos.',
      'Las reuniones son entre personas que viven lo mismo. No es un tratamiento profesional.',
      'Sigue un programa de doce pasos.',
      'Hay grupos en Montevideo, Canelones, Colonia, Lavalleja, Maldonado y Paysandú, y reuniones por Zoom.',
    ],
    offers: ['Reuniones presenciales', 'Reuniones virtuales por Zoom'],
    access: [
      'Podés ir directamente a una reunión. Avisá si es tu primera vez.',
      'Para las reuniones virtuales, el enlace está en su página.',
      'Alcanza con tu nombre de pila o un sobrenombre.',
    ],
    cost: 'Gratis.',
    free: true,
    places: [
      {
        name: 'Solo por hoy',
        address: 'Vaz Ferreira 3710 esq. Luis A. de Herrera, Prado',
        department: 'Montevideo',
        hours: 'Sábados 18:00',
      },
      {
        name: 'Serenidad',
        address: 'Cassinoni y Rodó, en la parroquia, Cordón',
        department: 'Montevideo',
        hours: 'Lunes, martes y jueves 19:00',
        note: 'Se entra por secretaría, al salón del fondo.',
      },
      {
        name: 'Vive y deja vivir',
        address: 'Haití 1590, PTI del Cerro',
        department: 'Montevideo',
        hours: 'Lunes 19:30',
      },
      {
        name: 'Volver a empezar',
        address: 'Av. Giannattasio km 21.800, Parroquia San Francisco',
        city: 'Lagomar',
        department: 'Canelones',
        hours: 'Martes 19:00',
      },
      {
        name: 'Que empiece por mí',
        address: 'Ignacio Barrios entre J.P. Varela y Carmen, Archivo Museo del Carmen',
        city: 'Carmelo',
        department: 'Colonia',
        hours: 'Jueves de 17:00 a 18:30',
      },
      {
        name: 'Amor y esperanza',
        address: 'Rivera 184, AEBU',
        city: 'Colonia del Sacramento',
        department: 'Colonia',
        hours: 'Miércoles de 17:00 a 19:00',
      },
      {
        name: 'Abril',
        address: 'Treinta y Tres 547 esq. Rodó',
        city: 'Minas',
        department: 'Lavalleja',
        hours: 'Martes 19:00',
      },
      {
        name: 'Valor para cambiar',
        address: '25 de Mayo esq. Sarandí, Paseo San Fernando',
        city: 'Maldonado',
        department: 'Maldonado',
        hours: 'Viernes de 19:00 a 20:30',
      },
      {
        name: 'Que empiece por mí',
        address: 'Camino del Cerro Eguzquiza esq. Alberto Mastra, Centro Comunal El Tesoro',
        city: 'El Tesoro',
        department: 'Maldonado',
        hours: 'Martes 19:00',
      },
      {
        name: 'Grupo en la Capillita de San José Obrero',
        address: '33 Orientales y Tacuarembó',
        city: 'Paysandú',
        department: 'Paysandú',
        hours: 'Martes 19:00',
      },
      {
        name: 'Grupo en la Iglesia San Francisco de Asís',
        address: 'Éxodo casi Zorrilla',
        city: 'Paysandú',
        department: 'Paysandú',
        hours: 'Viernes 19:00',
      },
    ],
    phones: [
      {
        number: '098 554 588',
      },
    ],
    mail: 'contacto@naranon.org.uy',
    site: 'https://naranon.org.uy/',
    hours: 'Virtuales: todos los días a las 19:00, salvo jueves y sábados, y los miércoles también de 10:00 a 11:30.',
    online: true,
    unknowns: ['La página no tiene fecha. Escribí antes de ir para confirmar el lugar y la hora.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Nar-Anon Uruguay: reuniones',
        url: 'https://naranon.org.uy/reuniones/',
      },
      {
        name: 'Nar-Anon Uruguay',
        url: 'https://naranon.org.uy/',
      },
    ],
  },
  {
    slug: 'al-anon-uruguay',
    name: 'Al-Anon Uruguay',
    kind: 'drogas',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Grupos de ayuda mutua para familiares y amigos de personas con problemas con el alcohol.',
    about: [
      'Es para la familia y los amigos, no para quien toma. Para quien toma está Alcohólicos Anónimos.',
      'Podés ir si la forma de tomar de otra persona te afecta a vos.',
      'Las reuniones son entre personas que viven lo mismo. No es un tratamiento profesional.',
      'Funciona en Uruguay desde 1974 y sigue un programa de doce pasos.',
    ],
    offers: ['Grupos de ayuda mutua', 'Grupos virtuales', 'Atención telefónica'],
    access: ['Llamá para saber qué grupo te queda cerca. Para un grupo virtual, pedí el enlace en el mismo teléfono.'],
    places: [
      {
        name: 'Oficina',
        address: 'Buenos Aires 444, oficina 101',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2915 6360',
      },
    ],
    mail: 'alanonuruguay@gmail.com',
    site: 'https://www.facebook.com/alanon.org.uy/',
    online: true,
    unknowns: [
      'El 24 y el 25 de diciembre de 2026 su página, alanon.org.uy, no abría. La lista de grupos sale de una copia de marzo de 2026.',
      'La lista de grupos virtuales que leímos es de julio de 2025.',
      'No encontramos las direcciones ni los horarios de los grupos presenciales.',
      'No encontramos un grupo activo de Alateen, para adolescentes.',
      'No encontramos dicho en su página que sea gratis. Preguntá al llamar.',
    ],
    caveat:
      'Su página no abría cuando la revisamos. El teléfono, el correo y la dirección están en su Facebook, que tenía publicaciones de diciembre de 2026. Llamá antes de ir.',
    checkedOn: '2026-12-25',
    sources: [
      {
        name: 'Al-Anon Uruguay en Facebook',
        url: 'https://www.facebook.com/alanon.org.uy/',
      },
      {
        name: 'Al-Anon Uruguay: grupos (copia de marzo de 2026)',
        url: 'https://web.archive.org/web/20260308164809/https://alanon.org.uy/inicio/index.php/directorio-de-reuniones',
      },
      {
        name: 'Mapeo de la Sociedad Civil: Al-Anon',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/familiares-y-amigos-de-alcoholicos-anonimos/',
      },
    ],
  },
];
