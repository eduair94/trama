import type { Service } from '@/lib/services';

export const PUBLICO: Service[] = [
  {
    slug: 'mujeres-con-discapacidad-violencia',
    name: 'Atención a mujeres con discapacidad que viven violencia de género',
    kind: 'publico',
    runBy: 'publico',
    people: [],
    summary:
      'Servicio de la Intendencia de Montevideo y la Facultad de Psicología para mujeres con discapacidad en situación de violencia.',
    about: [
      'Se contacta por teléfono o en persona, en días y horas fijas.',
      'Las mujeres sordas tienen otro servicio, con intérpretes de lengua de señas: primer y tercer jueves de cada mes, de 8 a 12, en la policlínica Luisa Tiraparé, Uruguay 1936.',
    ],
    offers: ['Atención a mujeres con discapacidad en situación de violencia'],
    access: ['Llamar o ir en el horario de atención.'],
    cost: 'Gratis, según la presentación general de los servicios de la Facultad.',
    free: true,
    places: [
      {
        name: 'Anexo de la Intendencia de Montevideo',
        address: 'Soriano 1426',
        department: 'Montevideo',
      },
      {
        name: 'Policlínica Luisa Tiraparé (mujeres sordas)',
        address: 'Uruguay 1936',
        department: 'Montevideo',
        hours: 'Primer y tercer jueves de cada mes, de 8 a 12',
      },
    ],
    phones: [
      {
        number: '1950 8809',
      },
    ],
    site: 'https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
    hours: 'Lunes de 10 a 14, martes y jueves de 8 a 12.',
    unknowns: ['Desde qué edad atienden'],
    caveat:
      'La página de la Facultad no abría desde acá: se leyó la copia de Internet Archive del 16 de mayo de 2026. Confirmá cupos y horarios antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Psicología, Udelar (copia de Internet Archive)',
        url: 'https://web.archive.org/web/20260516021901/https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
      },
    ],
  },
  {
    slug: 'seadr-discriminacion-racial',
    name: 'Atención psicológica a personas afrodescendientes (SEADR)',
    kind: 'publico',
    runBy: 'universidad',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Atención psicológica para personas afrodescendientes desde los 10 años que viven en el Municipio B de Montevideo.',
    about: [
      'Es un convenio entre la Facultad de Psicología y el Municipio B.',
      'Trabaja sobre los efectos del racismo en la salud mental.',
      'El Municipio B incluye Cordón, Parque Rodó, Palermo, Barrio Sur, Ciudad Vieja, Centro y parte de La Aguada, La Comercial y Tres Cruces.',
    ],
    offers: ['Orientación psicológica', 'Tratamiento psicológico individual breve', 'Talleres'],
    access: [
      'Ser una persona afrodescendiente, mayor de 10 años, y vivir en el Municipio B.',
      'Escribir un correo con tu nombre, edad, celular, horario preferido y un motivo breve. El equipo te contacta.',
    ],
    cost: 'Gratis, según la presentación general de los servicios de la Facultad.',
    free: true,
    places: [
      {
        name: 'Anexo de la Facultad de Psicología',
        address: 'Mercedes 1737 esquina Gaboto',
        department: 'Montevideo',
      },
    ],
    phones: [],
    mail: 'seadr@psico.edu.uy',
    site: 'https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
    unknowns: ['Cuánto demoran en responder', 'Horarios'],
    caveat:
      'La página de la Facultad no abría desde acá: se leyó la copia de Internet Archive del 16 de mayo de 2026. Confirmá cupos y horarios antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Psicología, Udelar (copia de Internet Archive)',
        url: 'https://web.archive.org/web/20260516021901/https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
      },
    ],
  },
  {
    slug: 'bienestar-udelar-psicoterapia',
    name: 'Bienestar Udelar: ayuda económica para psicoterapia',
    kind: 'publico',
    runBy: 'universidad',
    people: [],
    summary: 'Subsidio para pagar psicoterapia o medicamentos, para estudiantes y trabajadores de la Universidad de la República.',
    about: [
      'Se pide una vez al año, en un período fijo. El de 2026 fue del 15 de febrero al 5 de mayo.',
      'Fuera de ese período, los equipos de cada facultad pueden derivar situaciones imprevistas.',
      'Vos elegís al psicólogo de un listado que comparte el programa.',
    ],
    offers: ['Subsidio para psicoterapia', 'Subsidio para medicamentos'],
    access: [
      'Ser estudiante de grado de la Udelar, o trabajar ahí desde hace 3 meses o más.',
      'Completar el formulario en línea y adjuntar los documentos.',
    ],
    places: [
      {
        name: 'Bienestar Universitario',
        address: 'José Enrique Rodó 1839',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2408 5865',
        note: 'interno 131, Programa de Inclusión y Fortalecimiento del Bienestar',
      },
    ],
    mail: 'inclusion@bienestar.udelar.edu.uy',
    site: 'https://bienestar.udelar.edu.uy/programa-de-inclusion-y-fortalecimiento-del-bienestar/',
    hours: 'Teléfono: lunes, miércoles y viernes de 9 a 11.30.',
    unknowns: ['Fechas de 2027', 'Monto del subsidio'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Bienestar Udelar',
        url: 'https://bienestar.udelar.edu.uy/programa-de-inclusion-y-fortalecimiento-del-bienestar/',
      },
    ],
  },
  {
    slug: 'inau-maltrato-y-abuso',
    name: 'Centros de INAU para niños y adolescentes víctimas de violencia',
    kind: 'publico',
    runBy: 'publico',
    people: ['ninos', 'adolescentes', 'familias'],
    summary: 'Atención especializada a niños, adolescentes y sus familias cuando hubo maltrato, violencia o abuso sexual.',
    about: [
      'Trabajan con los niños y también orientan a la familia o a las personas de confianza.',
      'Para denunciar o consultar está la Línea Azul, gratis desde todo el país. Podés no dar tu nombre. De noche no atiende: si hay peligro ahora, llamá al 911.',
    ],
    offers: ['Atención a niños y adolescentes', 'Orientación a la familia'],
    access: [],
    places: [],
    phones: [
      {
        number: '0800 5050',
        note: 'Línea Azul, gratis. Desde celular: *5050. Lunes a viernes de 8 a 20, sábados y domingos de 9 a 19, feriados laborables de 10 a 16',
        other: true,
      },
      {
        number: '2915 7317',
        note: 'Central de INAU',
      },
    ],
    mail: 'contacto@inau.gub.uy',
    site: 'https://inau.gub.uy/programas-asociados-situaciones-de-vulneracion-de-derechos/centro-de-atencion-ninos-y-ninas-victimas-de-maltrato-violencia-infantil-y-abuso-sexual',
    unknowns: ['Dirección de los centros', 'Cómo se entra: la página no lo dice'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'INAU, Línea Azul',
        url: 'https://inau.gub.uy/linea-azul',
      },
      {
        name: 'INAU: centros de atención a víctimas',
        url: 'https://inau.gub.uy/programas-asociados-situaciones-de-vulneracion-de-derechos/centro-de-atencion-ninos-y-ninas-victimas-de-maltrato-violencia-infantil-y-abuso-sexual',
      },
    ],
  },
  {
    slug: 'centros-ni-silencio-ni-tabu',
    name: 'Centros Ni Silencio Ni Tabú',
    kind: 'publico',
    runBy: 'publico',
    people: ['adolescentes'],
    summary: 'Lugares para adolescentes y jóvenes de 14 a 24 años que quieren hablar de lo que les pasa. Se va sin agenda.',
    about: [
      'Son del Instituto Nacional de la Juventud (MIDES), con UNICEF y el MSP.',
      'Hay psicólogos, trabajadores sociales y educadores.',
      'La atención terapéutica es de 14 a 24 años. Los talleres y actividades llegan hasta los 29.',
      'Podés ir solo o con alguien.',
    ],
    offers: ['Terapia individual', 'Terapia en grupo', 'Talleres y actividades'],
    access: ['Tener entre 14 y 24 años para la atención terapéutica.', 'Acercarte al centro. No hace falta llamar ni avisar.'],
    professionals: ['Coordinan y derivan con el sistema de salud y otros servicios.'],
    places: [
      {
        name: 'Centro Cerro Largo',
        address: 'Exequiel Meira 1164 esquina José Entenza',
        city: 'Melo',
        department: 'Cerro Largo',
        phones: [
          {
            number: '099 560 303',
          },
        ],
        hours: 'Lunes a viernes de 8 a 20',
      },
      {
        name: 'Centro Florida',
        address: 'Av. Hipódromo s/n',
        department: 'Florida',
        phones: [
          {
            number: '098 292 499',
          },
        ],
        hours: 'Lunes a viernes de 8 a 20',
      },
      {
        name: 'Centro Las Piedras',
        address: 'Garibaldi 585',
        city: 'Las Piedras',
        department: 'Canelones',
        phones: [
          {
            number: '098 574 720',
          },
        ],
        hours: 'Lunes a viernes de 8 a 20',
      },
      {
        name: 'Centro Montevideo Oeste',
        address: 'Alfredo Mones Quintela, entre Pasaje 5 y Pasaje 6, Cerro',
        department: 'Montevideo',
        phones: [
          {
            number: '092 233 075',
          },
        ],
        hours: 'Lunes a viernes de 8 a 20',
      },
      {
        name: 'Centro Río Negro',
        address: 'Andrés Montaño',
        city: 'Fray Bentos',
        department: 'Río Negro',
        phones: [
          {
            number: '099 920 268',
          },
        ],
        hours: 'Lunes a viernes de 8 a 20',
      },
      {
        name: 'Centro Rocha',
        address: 'Mario Anza s/n, frente a la terminal de ómnibus',
        department: 'Rocha',
        phones: [
          {
            number: '092 523 114',
          },
        ],
        hours: 'Lunes a viernes de 8 a 20',
      },
      {
        name: 'Centro Casavalle',
        address: 'Bvar. Aparicio Saravia 3250 esquina Azotea de Lima',
        department: 'Montevideo',
        hours: 'Lunes a viernes de 8 a 20',
      },
    ],
    phones: [],
    mail: 'nisilencionitabu.centros@mides.gub.uy',
    site: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/centros-silencio-tabu',
    hours: 'Lunes a viernes de 8 a 20.',
    unknowns: [
      'Si es gratis: las páginas leídas no lo dicen',
      'Teléfono del centro Casavalle',
      'Si ya abrió el centro anunciado en Salto',
      'Si hace falta permiso de un adulto',
    ],
    caveat: 'Direcciones y teléfonos: lista del MIDES de febrero de 2025. El centro Casavalle abrió después, en octubre de 2025.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES: centros Ni Silencio Ni Tabú',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/centros-silencio-tabu',
      },
      {
        name: 'Presidencia: centros Ni Silencio Ni Tabú',
        url: 'https://www.gub.uy/presidencia/comunicacion/noticias/700-adolescentes-jovenes-recurren-centros-silencio-tabu-busca-acompanamiento',
      },
      {
        name: 'MIDES: ficha del programa',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/node/12779',
      },
      {
        name: 'Municipio D: centro Casavalle',
        url: 'https://municipiod.montevideo.gub.uy/noticias/ni-silencio-ni-tabu',
      },
    ],
  },
  {
    slug: 'comuna-mujer',
    name: 'Comuna Mujer',
    kind: 'publico',
    runBy: 'publico',
    people: ['adolescentes', 'adultos', 'mayores'],
    summary: 'Atención psicosocial y jurídica gratuita para mujeres mayores de 15 años que viven o vivieron violencia, en Montevideo.',
    about: [
      'Son servicios de la Intendencia de Montevideo, en todos los municipios.',
      'La atención es presencial y confidencial.',
      'Reciben a mujeres sin distinción de identidad de género u orientación sexual.',
    ],
    offers: ['Atención psicosocial', 'Atención jurídica'],
    access: ['Ser mujer y tener más de 15 años.', 'Llamar o ir en el horario de cada lugar.'],
    cost: 'Gratis.',
    free: true,
    places: [
      {
        name: 'Comuna Mujer 14',
        address: 'Vitoria y Llupes (ex Mercadito Municipal)',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 9835',
          },
        ],
        hours: 'Lunes y viernes de 12 a 18, jueves de 8 a 14',
      },
      {
        name: 'Comuna Mujer 17',
        address: 'Haití 1606',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 7655',
          },
        ],
        hours: 'Martes de 8 a 14, jueves de 14 a 20, sábados de 9 a 13',
      },
      {
        name: 'Comuna Mujer 18',
        address: 'Camino Tomkinson 2467',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 7677',
          },
        ],
        hours: 'Lunes y viernes de 9 a 15, miércoles de 12 a 18',
      },
      {
        name: 'Comuna Mujer Andrea Hernández',
        address: 'Soriano 1426, planta baja',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 8665',
          },
        ],
        hours: 'Lunes y miércoles de 14.30 a 19.30, martes, jueves y viernes de 12 a 17, sábados de 8 a 12',
      },
      {
        name: 'Comuna Mujer C',
        address: 'Av. Gral. Flores 3478 esquina Bvar. Batlle y Ordóñez',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 7795',
          },
        ],
        hours: 'Lunes de 12 a 18, martes de 10 a 16, viernes de 8 a 14',
      },
      {
        name: 'Comuna Mujer CH',
        address: 'Capitán Antonio Pérez s/n entre Molles y Vanguardia (policlínica Buceo)',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 7830',
          },
        ],
        hours: 'Lunes y miércoles de 12 a 18, jueves de 8 a 14',
      },
      {
        name: 'Comuna Mujer 10',
        address: 'Camino Capitán Tula y Av. Belloni',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 7402',
          },
        ],
        hours: 'Lunes y viernes de 13 a 19, miércoles de 8 a 14',
      },
      {
        name: 'Comuna Mujer 11',
        address: 'Centro Cívico Luisa Cuesta, Gustavo Volpe 4060 esquina José Martirené',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 8538',
          },
        ],
        hours: 'Martes y viernes de 9 a 15, jueves de 10 a 16',
      },
      {
        name: 'Comuna Mujer 6',
        address: 'Av. Italia 3433 y Bvar. Batlle y Ordóñez',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 9851',
          },
        ],
        hours: 'Lunes de 8 a 14, jueves de 14 a 20',
      },
      {
        name: 'Policlínica INVE 16',
        address: 'Hipólito Yrigoyen 2069 esquina Iguá',
        department: 'Montevideo',
        hours: 'Viernes de 8 a 14',
      },
      {
        name: 'Comuna Mujer 8',
        address: 'Av. Bolivia 2591',
        department: 'Montevideo',
        phones: [
          {
            number: '2604 0687',
          },
          {
            number: '2606 1837',
          },
        ],
        hours: 'Martes de 12 a 18, miércoles de 8 a 14, sábados de 9 a 13',
      },
      {
        name: 'Comuna Mujer Intercambiador Belloni',
        address: 'Av. 8 de Octubre y Av. José Belloni, planta alta',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 9073',
          },
        ],
        hours: 'Lunes, miércoles y viernes de 13 a 18, martes y jueves de 9 a 14, sábados de 9 a 13',
      },
      {
        name: 'Comuna Mujer 9',
        address: 'Policlínica de Punta de Rieles, Camino Maldonado 6870 esquina Camino Guerra',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 8474',
          },
        ],
        hours: 'Martes y miércoles de 9 a 15, sábados de 8 a 12',
      },
      {
        name: 'Comuna Mujer 12',
        address: 'Centro Cívico Enrique Erro, Av. Gral. Garzón 2122 y Camino Colman',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 7497',
          },
        ],
        hours: 'Martes y viernes de 14 a 20, jueves de 8 a 14',
      },
      {
        name: 'Comuna Mujer 13',
        address: 'Av. Sayago 1160 y Bvar. Batlle y Ordóñez',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 7522',
          },
        ],
        hours: 'Lunes y miércoles de 8 a 13, martes, jueves y viernes de 13 a 18, sábados de 9 a 13',
      },
    ],
    phones: [],
    site: 'https://montevideo.gub.uy/area-tematica/igualdad-de-genero/atencion-en-violencia-de-genero/comuna-mujer',
    unknowns: ['Si hace falta agenda', 'Si hay lugar para ir con hijos'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo: Comuna Mujer',
        url: 'https://montevideo.gub.uy/area-tematica/igualdad-de-genero/atencion-en-violencia-de-genero/comuna-mujer',
      },
    ],
  },
  {
    slug: 'equipos-salud-mental-asse',
    name: 'Equipos de Salud Mental de ASSE',
    searchTitle: 'Salud mental en ASSE: teléfonos por departamento',
    kind: 'publico',
    runBy: 'publico',
    people: [],
    summary: 'Equipos de salud mental de los centros de salud y hospitales públicos, en los 19 departamentos.',
    about: [
      'Son la atención de salud mental de ASSE cerca de donde vivís.',
      'Atienden a personas usuarias de ASSE. Llegás desde la policlínica, con derivación del equipo de salud, o desde una emergencia.',
      'No figura el equipo del Hospital Vilardebó, porque el Ministerio de Salud Pública pidió en diciembre de 2026 un plan para cerrar ese hospital.',
    ],
    offers: ['Atención en salud mental para usuarios de ASSE'],
    access: [
      'Ser usuario de ASSE.',
      'Pedí la derivación en tu policlínica de ASSE. También puede derivarte la emergencia.',
      'No piden documentación, según la guía del MIDES.',
    ],
    professionals: ['La derivación la hace el equipo básico de salud o el servicio de emergencia.'],
    places: [
      {
        name: 'Equipo de Salud Mental Cerro (Policlínica INVE 18)',
        address: 'Carlos Tellier 4442',
        department: 'Montevideo',
        phones: [
          {
            number: '2359 1302',
          },
        ],
        note: 'La guía del MIDES da otro número, 2309 6974. Usamos el de la página de ASSE.',
      },
      {
        name: 'Equipo de Policlínica Maracaná Sur (Cerro)',
        address: 'Av. Cibils esquina Nuble Yic',
        department: 'Montevideo',
        phones: [
          {
            number: '2314 9552',
          },
        ],
      },
      {
        name: 'Centro de Salud Dr. Enrique Claveaux (ex Filtro)',
        address: 'Pampillo y Novas 3661 esquina Cufré',
        department: 'Montevideo',
        phones: [
          {
            number: '2201 3820',
          },
        ],
        note: 'Es la central del centro de salud según ASSE. La guía del MIDES da para el equipo el 2209 2008.',
      },
      {
        name: 'Equipo de Salud Mental Hospital Maciel',
        address: '25 de Mayo 174 esquina Guaraní',
        department: 'Montevideo',
        phones: [
          {
            number: '2915 3000',
            note: 'interno 1005',
          },
        ],
      },
      {
        name: 'Farmacodependencia, Hospital Maciel',
        address: '25 de Mayo 174 esquina Guaraní',
        department: 'Montevideo',
        phones: [
          {
            number: '2915 3000',
            note: 'interno 1004',
          },
        ],
        note: 'Atiende consumo de drogas, según el nombre del equipo.',
      },
      {
        name: 'Equipo de Salud Mental Hospital Pasteur',
        address: 'Larravide 2458 esquina Asilo',
        department: 'Montevideo',
        phones: [
          {
            number: '2508 8131',
            note: 'interno 270',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Hospital de la Mujer (Pereira Rossell)',
        address: 'Bvar. Artigas 1550',
        department: 'Montevideo',
        phones: [
          {
            number: '2708 7741',
            note: 'interno 257',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Hospital Saint Bois',
        address: 'Camino Fauquet 6358',
        department: 'Montevideo',
        phones: [
          {
            number: '2322 8080',
            note: 'interno 126',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Jardines del Hipódromo',
        address: 'Malinas 3843',
        department: 'Montevideo',
        phones: [
          {
            number: '2514 5269',
          },
        ],
        note: 'ASSE publica para el centro de salud, en la misma dirección, el 2511 2353.',
      },
      {
        name: 'Equipo de Salud Mental La Cruz de Carrasco',
        address: 'Juan Agazzi 2737',
        department: 'Montevideo',
        phones: [
          {
            number: '2525 7024',
          },
        ],
        note: 'ASSE publica para el centro de salud vecino el 2522 7431.',
      },
      {
        name: 'Equipo de Salud Mental Maroñas',
        address: 'José María Guerra 3510 esquina Shaw',
        department: 'Montevideo',
        phones: [
          {
            number: '2513 7942',
          },
        ],
        note: 'ASSE publica para el centro de salud, en la misma dirección, el 2513 7369 y el 2513 4672.',
      },
      {
        name: 'Equipo de Salud Mental Misurraco',
        address: 'Gral. Enrique Castro 4149 esquina Aparicio Saravia',
        department: 'Montevideo',
        phones: [
          {
            number: '2211 8207',
          },
          {
            number: '2215 4595',
          },
        ],
        note: 'ASSE publica para el Centro de Salud Misurraco el 2211 7247.',
      },
      {
        name: 'Equipo de Salud Mental Piedras Blancas',
        address: 'Av. José Belloni 4602',
        department: 'Montevideo',
        phones: [
          {
            number: '2227 5295',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Sayago (UDAI II)',
        address: 'Laura Cortinas 6370 esquina Rinaldi Guerra',
        department: 'Montevideo',
        phones: [
          {
            number: '2355 2511',
          },
        ],
        note: 'La guía del MIDES da el mismo teléfono y otro número de puerta: 5307.',
      },
      {
        name: 'Equipo de Salud Mental Unión',
        address: 'Vicenza 2815',
        department: 'Montevideo',
        phones: [
          {
            number: '2513 4048',
          },
        ],
        note: 'ASSE publica para el centro de salud, en la misma dirección, el 2511 8943 interno 201.',
      },
      {
        name: 'Equipo de Salud Mental Artigas',
        address: 'Bernabé Rivera 394',
        department: 'Artigas',
        phones: [
          {
            number: '4772 7911',
          },
        ],
        note: 'Central del hospital según ASSE: 4772 3701.',
      },
      {
        name: 'Equipo de Salud Mental Canelones',
        address: 'Dr. Francisco Soca 1070',
        department: 'Canelones',
        phones: [
          {
            number: '4332 3288',
            note: 'interno 199',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Ciudad de la Costa',
        address: 'Av. Giannattasio km 22.200, manzana 966',
        city: 'Solymar Sur, Ciudad de la Costa',
        department: 'Canelones',
        phones: [
          {
            number: '2698 3041',
          },
          {
            number: '2698 7008',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Las Piedras',
        address: 'Lavalleja 585',
        city: 'Las Piedras',
        department: 'Canelones',
        phones: [
          {
            number: '2365 0052',
          },
        ],
        note: 'Central del hospital según ASSE: 2365 7658.',
      },
      {
        name: 'Equipo de Salud Mental Pando',
        address: 'Solís 1178 esquina 25 de Agosto',
        city: 'Pando',
        department: 'Canelones',
        phones: [
          {
            number: '2292 8125',
          },
        ],
        note: 'Central del hospital según ASSE: 2292 9165.',
      },
      {
        name: 'Equipo de Salud Mental Santa Lucía',
        address: 'Gral. Mitre 191',
        city: 'Santa Lucía',
        department: 'Canelones',
        phones: [
          {
            number: '4334 3078',
          },
        ],
        note: 'Este teléfono figura sólo en la guía del MIDES.',
      },
      {
        name: 'Equipo de Salud Mental Santoral',
        address: 'Av. Batlle y Ordóñez s/n',
        city: 'San Ramón',
        department: 'Canelones',
        phones: [
          {
            number: '4312 2156',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Cerro Largo',
        address: 'Bartolomé Silva 584',
        city: 'Melo',
        department: 'Cerro Largo',
        phones: [
          {
            number: '4643 0402',
          },
        ],
        note: 'Central del hospital según ASSE: 4642 2175.',
      },
      {
        name: 'Equipo de Salud Mental Colonia',
        address: 'Alberto Méndez 162',
        city: 'Colonia del Sacramento',
        department: 'Colonia',
        phones: [
          {
            number: '4523 8115',
          },
        ],
        note: 'Central del hospital según ASSE: 4523 6819.',
      },
      {
        name: 'Equipo de Salud Mental Carmelo',
        address: 'Artigas esquina 19 de Abril',
        city: 'Carmelo',
        department: 'Colonia',
        phones: [
          {
            number: '4542 3666',
            note: 'interno 230',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Juan Lacaze',
        address: 'Zorrilla de San Martín 515',
        city: 'Juan Lacaze',
        department: 'Colonia',
        phones: [
          {
            number: '4586 2814',
          },
          {
            number: '4586 3058',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Nueva Palmira',
        address: 'José Pedro Varela s/n',
        city: 'Nueva Palmira',
        department: 'Colonia',
        phones: [
          {
            number: '4544 6082',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Durazno',
        address: 'Francisco Antonio Maciel s/n',
        department: 'Durazno',
        phones: [
          {
            number: '4362 7701',
            note: 'interno 149',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Flores',
        address: 'José Batlle y Ordóñez 834',
        city: 'Trinidad',
        department: 'Flores',
        phones: [
          {
            number: '4364 4555',
            note: 'interno 118 y 155',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Florida',
        address: 'Dr. Baltasar Brum 414',
        department: 'Florida',
        phones: [
          {
            number: '4352 6883',
          },
        ],
        note: 'Central del hospital según ASSE, en la misma dirección: 4352 2021.',
      },
      {
        name: 'Equipo de Salud Mental Lavalleja',
        address: 'José Pedro Varela 1185',
        city: 'Minas',
        department: 'Lavalleja',
        phones: [
          {
            number: '4442 8362',
          },
          {
            number: '4442 4413',
            note: 'interno 104',
          },
        ],
        note: 'Central del hospital según ASSE, en la misma dirección: 4442 2483 y 4442 2355.',
      },
      {
        name: 'Equipo de Salud Mental Maldonado',
        address: 'Ventura Alegre s/n',
        department: 'Maldonado',
        phones: [
          {
            number: '4222 5890',
          },
          {
            number: '4222 5889',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental San Carlos',
        address: 'Dr. Andrés Ceberio 519',
        city: 'San Carlos',
        department: 'Maldonado',
        phones: [
          {
            number: '4266 8162',
            note: 'interno 139',
          },
        ],
        note: 'Central del hospital según ASSE, en la misma dirección: 4266 9043.',
      },
      {
        name: 'Equipo de Salud Mental Paysandú',
        address: 'Montecaseros 520',
        department: 'Paysandú',
        phones: [
          {
            number: '4722 4836',
            note: 'interno 182',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Río Negro',
        address: 'Etcheverría y Lavalleja',
        city: 'Fray Bentos',
        department: 'Río Negro',
        phones: [
          {
            number: '4562 3512',
            note: 'interno 124',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Rivera',
        address: 'Bvar. Presidente Viera entre Sarandí y Joaquín Suárez',
        department: 'Rivera',
        phones: [
          {
            number: '4622 3307',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Rocha',
        address: 'Dr. Martínez Rodríguez esquina Treinta y Tres',
        department: 'Rocha',
        phones: [
          {
            number: '4472 2608',
            note: 'interno 149',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Salto',
        address: 'Av. Líber Seregni 179',
        department: 'Salto',
        phones: [
          {
            number: '4734 2480',
          },
        ],
        note: 'Central del hospital según ASSE: 4733 3292.',
      },
      {
        name: 'Equipo de Salud Mental San José',
        address: 'María Espínola 325',
        city: 'San José de Mayo',
        department: 'San José',
        phones: [
          {
            number: '4342 5100',
          },
        ],
        note: 'Central del hospital según ASSE: 4342 3621.',
      },
      {
        name: 'Equipo de Salud Mental Ciudad del Plata',
        address: 'Ruta 1 km 26, calle Rivera s/n esquina Salto',
        city: 'Ciudad del Plata',
        department: 'San José',
        phones: [
          {
            number: '2347 5179',
            note: 'interno 626',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Soriano',
        address: 'Florencio Sánchez 204',
        city: 'Mercedes',
        department: 'Soriano',
        phones: [
          {
            number: '4532 2177',
            note: 'interno 165',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Tacuarembó',
        address: 'Treinta y Tres 444',
        department: 'Tacuarembó',
        phones: [
          {
            number: '4632 3812',
            note: 'interno 132',
          },
        ],
      },
      {
        name: 'Equipo de Salud Mental Treinta y Tres',
        address: 'José Enrique Rodó',
        department: 'Treinta y Tres',
        phones: [
          {
            number: '4452 2002',
          },
          {
            number: '4452 4800',
          },
        ],
      },
    ],
    phones: [],
    site: 'https://guiaderecursos.mides.gub.uy/93007/x',
    unknowns: [
      'Horario de cada equipo',
      'Cuánto demora la primera consulta',
      'Qué profesionales hay en cada lugar',
      'Desde qué edad atiende cada equipo',
    ],
    caveat:
      'Los teléfonos vienen de la guía de recursos del MIDES, que no muestra fecha. Donde ASSE publica otro número, lo decimos. Si no te atienden, llamá a la central del hospital o del centro de salud.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Guía de recursos del MIDES: equipos de salud mental',
        url: 'https://guiaderecursos.mides.gub.uy/93007/x',
      },
      {
        name: 'ASSE: CENTRO DE SALUD CERRO',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-CERRO-12247',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Cerro (Policlínica INVE 18)',
        url: 'https://guiaderecursos.mides.gub.uy/97882/x?recursoid=93007',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Policlínica Maracaná Sur (Cerro)',
        url: 'https://guiaderecursos.mides.gub.uy/97891/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD DR ENRIQUE CLAVEAUX EX FILTRO',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-DR-ENRIQUE-CLAVEAUX--EX-FILTRO--2379',
      },
      {
        name: 'Guía de recursos del MIDES: Centro de Salud Dr. Enrique Claveaux (ex Filtro)',
        url: 'https://guiaderecursos.mides.gub.uy/97883/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital Maciel',
        url: 'https://www.asse.com.uy/contenido/Hospital-Maciel-5212',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Hospital Maciel',
        url: 'https://guiaderecursos.mides.gub.uy/97885/x?recursoid=93007',
      },
      {
        name: 'Guía de recursos del MIDES: Farmacodependencia, Hospital Maciel',
        url: 'https://guiaderecursos.mides.gub.uy/97884/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital Pasteur',
        url: 'https://www.asse.com.uy/contenido/Hospital-Pasteur-5213',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Hospital Pasteur',
        url: 'https://guiaderecursos.mides.gub.uy/97886/x?recursoid=93007',
      },
      {
        name: 'ASSE: Centro Hospitalario Pereira Rossell',
        url: 'https://www.asse.com.uy/contenido/Centro-Hospitalario-Pereira-Rossell-5214',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Hospital de la Mujer (Pereira Rossell)',
        url: 'https://guiaderecursos.mides.gub.uy/97888/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital General Gustavo Saint Bois',
        url: 'https://www.asse.com.uy/contenido/Hospital-General-Gustavo-Saint-Bois-5215',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Hospital Saint Bois',
        url: 'https://guiaderecursos.mides.gub.uy/97895/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD JARDINES DEL HIPODROMO',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-JARDINES-DEL-HIPODROMO-2382',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Jardines del Hipódromo',
        url: 'https://guiaderecursos.mides.gub.uy/97889/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD CRUZ DE CARRASCO',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-CRUZ-DE-CARRASCO-2384',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental La Cruz de Carrasco',
        url: 'https://guiaderecursos.mides.gub.uy/97890/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD MARONAS',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-MARONAS-2388',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Maroñas',
        url: 'https://guiaderecursos.mides.gub.uy/97892/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD DR RUBEN MISURRACO',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-DR-RUBEN-MISURRACO--2372',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Misurraco',
        url: 'https://guiaderecursos.mides.gub.uy/97893/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD PIEDRAS BLANCAS DR BADANO REPETTO',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-PIEDRAS-BLANCAS-DR-BADANO-REPETTO--2380',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Piedras Blancas',
        url: 'https://guiaderecursos.mides.gub.uy/97894/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD SAYAGO',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-SAYAGO-2378',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Sayago (UDAI II)',
        url: 'https://guiaderecursos.mides.gub.uy/97896/x?recursoid=93007',
      },
      {
        name: 'Guía de recursos del MIDES: Centro Diurno Sayago',
        url: 'https://guiaderecursos.mides.gub.uy/97880/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD DE LA UNION',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-DE-LA-UNION-2387',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Unión',
        url: 'https://guiaderecursos.mides.gub.uy/97897/x?recursoid=93007',
      },
      {
        name: 'ASSE: HOSPITAL DE ARTIGAS Dr Luis Eduardo Juan',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-DE-ARTIGAS-Dr-Luis-Eduardo-Juan--5250',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Artigas',
        url: 'https://guiaderecursos.mides.gub.uy/97899/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital Canelones Dr Francisco Soca',
        url: 'https://www.asse.com.uy/contenido/Hospital-Canelones-Dr-Francisco-Soca--5217',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Canelones',
        url: 'https://guiaderecursos.mides.gub.uy/97900/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD CIUDAD DE LA COSTA',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-CIUDAD-DE-LA-COSTA-5425',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Ciudad de la Costa',
        url: 'https://guiaderecursos.mides.gub.uy/97901/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Las Piedras Dr Alfonso Espinola',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Las-Piedras-Dr-Alfonso-Espinola--5218',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Las Piedras',
        url: 'https://guiaderecursos.mides.gub.uy/97902/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Pando',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Pando-5219',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Pando',
        url: 'https://guiaderecursos.mides.gub.uy/97903/x?recursoid=93007',
      },
      {
        name: 'Guía de recursos del MIDES: Centro de rehabilitación de Pando',
        url: 'https://guiaderecursos.mides.gub.uy/97904/x?recursoid=93007',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Santa Lucía',
        url: 'https://guiaderecursos.mides.gub.uy/97905/x?recursoid=93007',
      },
      {
        name: 'ASSE: RAP Canelones',
        url: 'https://www.asse.com.uy/contenido/RAP-Canelones-5337',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Santoral',
        url: 'https://guiaderecursos.mides.gub.uy/97906/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital Cerro Largo',
        url: 'https://www.asse.com.uy/contenido/Hospital-Cerro-Largo-5253',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Cerro Largo',
        url: 'https://guiaderecursos.mides.gub.uy/97907/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Colonia del Sacramento Colonia',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Colonia-del-Sacramento-Colonia-2303',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Colonia',
        url: 'https://guiaderecursos.mides.gub.uy/97908/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Carmelo Colonia',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Carmelo-Colonia-5273',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Carmelo',
        url: 'https://guiaderecursos.mides.gub.uy/97909/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Juan Lacaze Colonia',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Juan-Lacaze-Colonia-5274',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Juan Lacaze',
        url: 'https://guiaderecursos.mides.gub.uy/97910/x?recursoid=93007',
      },
      {
        name: 'ASSE: Centro Auxiliar Nueva Palmira',
        url: 'https://www.asse.com.uy/contenido/Centro-Auxiliar-Nueva-Palmira-14764',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Nueva Palmira',
        url: 'https://guiaderecursos.mides.gub.uy/97911/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital Durazno',
        url: 'https://www.asse.com.uy/contenido/Hospital-Durazno-5258',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Durazno',
        url: 'https://guiaderecursos.mides.gub.uy/97912/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Flores Trinidad',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Flores-Trinidad-5259',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Flores',
        url: 'https://guiaderecursos.mides.gub.uy/97913/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Florida',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Florida-2307',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Florida',
        url: 'https://guiaderecursos.mides.gub.uy/97914/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Lavalleja Minas',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Lavalleja-Minas-2308',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Lavalleja',
        url: 'https://guiaderecursos.mides.gub.uy/97915/x?recursoid=93007',
      },
      {
        name: 'ASSE: Centro Departamental Hospitalario Maldonado',
        url: 'https://www.asse.com.uy/contenido/Centro-Departamental-Hospitalario-Maldonado-2312',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Maldonado',
        url: 'https://guiaderecursos.mides.gub.uy/97916/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de San Carlos Florencio Alvariza',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-San-Carlos-Florencio-Alvariza-5272',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental San Carlos',
        url: 'https://guiaderecursos.mides.gub.uy/97917/x?recursoid=93007',
      },
      {
        name: 'ASSE: HOSPITAL DEPARTAMENTAL PAYSANDU Escuela del Litoral Galan y Rocha',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-DEPARTAMENTAL-PAYSANDU-Escuela-del-Litoral-Galan-y-Rocha--2313',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Paysandú',
        url: 'https://guiaderecursos.mides.gub.uy/97918/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Fray Bentos Rio Negro',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Fray-Bentos-Rio-Negro-5261',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Río Negro',
        url: 'https://guiaderecursos.mides.gub.uy/97919/x?recursoid=93007',
      },
      {
        name: 'ASSE: HOSPITAL RIVERA Dr Andres Toriani',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-RIVERA-Dr-Andres-Toriani--5260',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Rivera',
        url: 'https://guiaderecursos.mides.gub.uy/97920/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Rocha',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Rocha-5263',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Rocha',
        url: 'https://guiaderecursos.mides.gub.uy/97921/x?recursoid=93007',
      },
      {
        name: 'ASSE: HOSPITAL REGIONAL SALTO',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-REGIONAL-SALTO-2332',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Salto',
        url: 'https://guiaderecursos.mides.gub.uy/97922/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de San Jose de Mayo San Jose',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-San-Jose-de-Mayo-San-Jose-5266',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental San José',
        url: 'https://guiaderecursos.mides.gub.uy/97923/x?recursoid=93007',
      },
      {
        name: 'ASSE: CENTRO DE SALUD CIUDAD DEL PLATA',
        url: 'https://www.asse.com.uy/contenido/CENTRO-DE-SALUD-CIUDAD-DEL-PLATA-5426',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Ciudad del Plata',
        url: 'https://guiaderecursos.mides.gub.uy/97924/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Mercedes Soriano',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Mercedes-Soriano-5267',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Soriano',
        url: 'https://guiaderecursos.mides.gub.uy/97925/x?recursoid=93007',
      },
      {
        name: 'ASSE: HOSPITAL TACUAREMBO',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-TACUAREMBO-6290',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Tacuarembó',
        url: 'https://guiaderecursos.mides.gub.uy/97926/x?recursoid=93007',
      },
      {
        name: 'ASSE: Hospital de Treinta y Tres',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Treinta-y-Tres-5262',
      },
      {
        name: 'Guía de recursos del MIDES: Equipo de Salud Mental Treinta y Tres',
        url: 'https://guiaderecursos.mides.gub.uy/97927/x?recursoid=93007',
      },
    ],
  },
  {
    slug: 'espacio-contas',
    name: 'Espacio Contás',
    kind: 'publico',
    runBy: 'publico',
    people: ['adolescentes'],
    summary: 'Atención gratuita en salud mental de la Intendencia de Montevideo, para jóvenes de 15 a 20 años.',
    about: [
      'El equipo tiene psicólogas, psiquiatras y trabajadoras sociales.',
      'Son 12 encuentros en total, hasta que consigas atención en tu prestador de salud.',
      'No atiende emergencias ni consumo problemático de drogas.',
    ],
    offers: ['Atención individual', 'Atención en grupo'],
    access: [
      'Tener entre 15 y 20 años.',
      'Vivir en Montevideo.',
      'No tener un trastorno psiquiátrico severo.',
      'Pedir hora por correo. El WhatsApp no está disponible.',
    ],
    cost: 'Gratis.',
    free: true,
    places: [
      {
        name: 'Espacio Contás',
        address: 'San José esquina Ejido',
        department: 'Montevideo',
      },
    ],
    phones: [],
    mail: 'contas@imm.gub.uy',
    site: 'https://montevideo.gub.uy/area-tematica/inclusion-social/infancia-adolescencia-y-juventud/acciones-para-la-ninez-y-adolescencias/espacio-contas',
    hours: 'Lunes a viernes de 8.30 a 18.30.',
    unknowns: ['Cuánto demoran en responder el correo', 'Si hace falta permiso de un adulto'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo: Espacio Contás',
        url: 'https://montevideo.gub.uy/area-tematica/inclusion-social/infancia-adolescencia-y-juventud/acciones-para-la-ninez-y-adolescencias/espacio-contas',
      },
    ],
  },
  {
    slug: 'hospital-de-clinicas',
    name: 'Hospital de Clínicas: psiquiatría y emergencia',
    kind: 'publico',
    runBy: 'universidad',
    people: ['adolescentes', 'adultos', 'mayores'],
    summary:
      'Hospital de la Universidad de la República, con emergencia las 24 horas y una sala de internación en salud mental, para mayores de 15 años usuarios de ASSE.',
    about: [
      'Atiende a usuarios de ASSE mayores de 15 años de su área de referencia.',
      'En abril de 2026 abrió una sala de salud mental con 10 camas, para personas que entran por la emergencia y necesitan una internación breve.',
      'La emergencia abre todos los días del año. Si no sos de ASSE, te hacen la primera atención y te derivan a tu prestador.',
      'Para una consulta con especialista, la pide tu médico en la historia clínica y el hospital te llama con día y hora.',
      'La consulta particular existe para cualquier persona.',
    ],
    offers: ['Psiquiatría (piso 3, ala este)', 'Emergencia las 24 horas', 'Internación breve en salud mental', 'Consulta particular'],
    access: [
      'Tener más de 15 años y ser usuario de ASSE de su área.',
      'La consulta con especialista la solicita el médico tratante.',
      'Llevá la cédula vigente.',
    ],
    cost: 'Gratis en emergencia para usuarios de ASSE. Si no lo sos y querés atenderte ahí, se paga la consulta antes.',
    professionals: ['Es hospital universitario: psiquiatría es un servicio clínico de la Facultad de Medicina.'],
    places: [
      {
        name: 'Hospital de Clínicas Dr. Manuel Quintela',
        address: 'Av. Italia 2870',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '1953',
        note: 'Central, las 24 horas',
      },
      {
        number: '0800 1953',
        note: 'Agenda de policlínicas, lunes a viernes de 8 a 16',
      },
      {
        number: '2487 1410',
        note: 'Atención al usuario, lunes a viernes de 8 a 13 y de 13.30 a 15',
      },
      {
        number: '091 333 415',
        note: 'Consulta particular',
      },
    ],
    mail: 'atencionalusuario@hc.edu.uy',
    site: 'https://www.hc.edu.uy',
    hours: 'Emergencia: todos los días, las 24 horas.',
    unknowns: [
      'Precio de la consulta particular',
      'Cuánto demora la consulta con psiquiatría',
      'Qué zonas entran en el área de referencia',
    ],
    caveat: 'Hay psiquiatría en el hospital, pero su página no describe qué ofrece ni sus horarios.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Udelar: nueva sala de internación en salud mental (mayo de 2026)',
        url: 'https://udelar.edu.uy/noticias/nueva-sala-de-internacion-en-salud-mental-en-el-hospital-de-clinicas',
      },
      {
        name: 'Hospital de Clínicas: cómo agendarse',
        url: 'https://www.hc.edu.uy/categoria/Como-agendarse-atenderse-44',
      },
      {
        name: 'Hospital de Clínicas: información para pacientes',
        url: 'https://www.hc.edu.uy/Area-del-Paciente/Informacion-para-pacientes-uc141',
      },
      {
        name: 'Hospital de Clínicas: servicios clínicos',
        url: 'https://www.hc.edu.uy/categoria/Servicios-Clinicos-30',
      },
    ],
  },
  {
    slug: 'apex-personas-mayores',
    name: 'Programa Apex: atención a personas mayores',
    kind: 'publico',
    runBy: 'universidad',
    people: ['mayores'],
    summary: 'Policlínica con psicología, geriatría, nutrición y trabajo social para mayores de 65 años usuarios de ASSE.',
    about: [
      'Es de la Universidad de la República.',
      'Las actividades son para mayores de 65 años. Para la policlínica también tenés que ser usuario de ASSE.',
    ],
    offers: ['Psicología', 'Geriatría', 'Nutrición', 'Trabajo social'],
    access: ['Tener más de 65 años.', 'Ser usuario de ASSE, para la policlínica.'],
    cost: 'Gratis, según la presentación general de los servicios de la Facultad.',
    free: true,
    places: [],
    phones: [
      {
        number: '2314 8694',
      },
      {
        number: '098 844 216',
        note: 'Celular',
      },
    ],
    mail: 'ciclodevidavejez@apex.edu.uy',
    site: 'https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
    hours: 'Miércoles de 9 a 13.',
    unknowns: ['Dirección: la página no la dice', 'Cuánto se espera'],
    caveat:
      'La página de la Facultad no abría desde acá: se leyó la copia de Internet Archive del 16 de mayo de 2026. Confirmá cupos y horarios antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Psicología, Udelar (copia de Internet Archive)',
        url: 'https://web.archive.org/web/20260516021901/https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
      },
    ],
  },
  {
    slug: 'psiquiatria-pediatrica-pereira-rossell',
    name: 'Psiquiatría pediátrica del Pereira Rossell',
    kind: 'publico',
    runBy: 'publico',
    people: ['ninos', 'adolescentes'],
    summary: 'Salud mental de niños y adolescentes en el hospital pediátrico público de Montevideo.',
    about: [
      'Funciona dentro del Centro Hospitalario Pereira Rossell, de ASSE.',
      'Tiene un hospital de día: se va durante el día, en lugar de una internación, cuando el cuadro es severo.',
      'El tratamiento del hospital de día lo lleva un equipo de varias profesiones.',
    ],
    offers: ['Atención ambulatoria', 'Hospital de día para cuadros severos'],
    access: [
      'La guía del MIDES pide, para todos los equipos de ASSE, ser usuario y llegar con derivación de la policlínica o de la emergencia.',
    ],
    places: [
      {
        name: 'Centro Hospitalario Pereira Rossell',
        address: 'Bvar. Artigas 1550',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2708 5035',
        note: 'Equipo de salud mental de niños, según la guía del MIDES',
      },
      {
        number: '2708 7741',
        note: 'Central del Pereira Rossell',
      },
      {
        number: '2706 9860',
        note: 'interno 229, Atención al usuario, lunes a viernes de 8.30 a 16',
      },
    ],
    mail: 'atencionalusuario.pereirarossell@asse.com.uy',
    site: 'https://www.pereirarossell.gub.uy',
    unknowns: [
      'Horario de la policlínica',
      'Hasta qué edad atienden',
      'Cómo se entra al hospital de día',
      'Cuánto demora la primera consulta',
    ],
    caveat: 'La nota sobre el hospital de día es de octubre de 2021. El 2708 5035 está solo en la guía del MIDES, sin fecha.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Guía de recursos del MIDES: equipo de niños del Pereira Rossell',
        url: 'https://guiaderecursos.mides.gub.uy/97887/x?recursoid=93007',
      },
      {
        name: 'ASSE: Centro Hospitalario Pereira Rossell',
        url: 'https://www.asse.com.uy/contenido/Centro-Hospitalario-Pereira-Rossell-5214',
      },
      {
        name: 'ASSE: hospital de día del Pereira Rossell',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Dia-en-Psiquiatria-Pediatrica-en-el-Pereira-Rossell-13307',
      },
      {
        name: 'Guía de recursos del MIDES: equipos de salud mental',
        url: 'https://guiaderecursos.mides.gub.uy/93007/x',
      },
    ],
  },
  {
    slug: 'salas-salud-mental-hospitales',
    name: 'Salas de salud mental en hospitales generales de ASSE',
    kind: 'publico',
    runBy: 'publico',
    people: ['adolescentes', 'adultos', 'mayores'],
    summary: 'Internación en salud mental dentro de hospitales públicos generales, para usuarios de ASSE.',
    about: [
      'Se entra por la emergencia del hospital, donde deciden si hace falta internar.',
      'La ley pide que la internación se haga en un hospital general y sea lo más breve posible.',
      'La mayoría recibe adolescentes desde los 15 años, en los mismos sectores que las personas adultas, y pide que siempre haya un acompañante. En San José solo entraban los que derivaba INAU.',
      'La Institución Nacional de Derechos Humanos visitó nueve de estas salas entre 2021 y 2023. Para Fray Bentos y Rivera, la información es de ASSE.',
      'En 2025 volvió a visitar varias: en el interior solían estar llenas y con lista de espera.',
    ],
    offers: ['Internación en salud mental'],
    access: ['Ser usuario de ASSE.', 'Ir a la emergencia del hospital: el ingreso se decide ahí.'],
    professionals: ['El informe 143 del Mecanismo Nacional de Prevención describe cada sala: plazas, equipo y condiciones.'],
    places: [
      {
        name: 'Hospital Maciel',
        address: '25 de Mayo 174',
        department: 'Montevideo',
        phones: [
          {
            number: '2915 3000',
          },
        ],
      },
      {
        name: 'Hospital Pasteur',
        address: 'Larravide 2458',
        department: 'Montevideo',
        phones: [
          {
            number: '2508 8131',
          },
        ],
      },
      {
        name: 'Hospital de Florida',
        address: 'Baltasar Brum 414 esquina Lavalleja',
        department: 'Florida',
        phones: [
          {
            number: '4352 2021',
          },
        ],
      },
      {
        name: 'Hospital de Mercedes',
        address: 'Florencio Sánchez 204 esquina Pozzolo',
        city: 'Mercedes',
        department: 'Soriano',
        phones: [
          {
            number: '4532 2177',
          },
        ],
      },
      {
        name: 'Hospital de Paysandú',
        address: 'Monte Caseros 520',
        department: 'Paysandú',
        phones: [
          {
            number: '4722 4836',
          },
        ],
      },
      {
        name: 'Hospital de Rocha',
        address: 'Av. Martínez Rodríguez esquina Treinta y Tres',
        department: 'Rocha',
        phones: [
          {
            number: '4472 2608',
          },
        ],
      },
      {
        name: 'Hospital de Salto',
        address: 'Cervantes esquina 18 de Julio',
        department: 'Salto',
        phones: [
          {
            number: '4733 3292',
          },
        ],
      },
      {
        name: 'Hospital de San Carlos',
        address: 'Av. Andrés Ceberio 519',
        city: 'San Carlos',
        department: 'Maldonado',
        phones: [
          {
            number: '4266 9043',
          },
        ],
      },
      {
        name: 'Hospital de San José',
        address: 'Dámaso A. Larrañaga entre Vidal y Di Martino',
        city: 'San José de Mayo',
        department: 'San José',
        phones: [
          {
            number: '4342 3621',
          },
        ],
      },
      {
        name: 'Hospital de Fray Bentos',
        address: 'Etcheverría y Lavalleja s/n',
        city: 'Fray Bentos',
        department: 'Río Negro',
        phones: [
          {
            number: '4562 3512',
          },
        ],
      },
      {
        name: 'Hospital de Rivera',
        address: 'Bvar. Presidente Viera s/n',
        department: 'Rivera',
        phones: [
          {
            number: '4622 3307',
          },
        ],
      },
    ],
    phones: [],
    site: 'https://www.asse.com.uy/',
    unknowns: [
      'Horarios de visita de cada sala',
      'Plazas actuales: los datos del informe son de visitas de 2021 a 2023',
      'Si todos los hospitales reciben menores de 18 años hoy',
    ],
    caveat:
      'Los teléfonos son las centrales de los hospitales. El informe de la INDDHH (febrero de 2024) hizo observaciones sobre las condiciones de varias salas, por ejemplo pocas actividades y falta de sectores para adolescentes. En esas visitas, algunas salas derivaban los casos más complejos al Hospital Vilardebó, que desde diciembre de 2026 no recibe nuevas internaciones.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'INDDHH: Informe Anual 2025, páginas 161 a 163',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/2026-04/INFORME%20ANUAL%202025_INDDHH.pdf',
      },
      {
        name: 'INDDHH: informe 143, salas de salud mental',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/143.%20Informe%20_IP_Salas%20SM_2024-02-07.pdf',
      },
      {
        name: 'ASSE: obras en Fray Bentos',
        url: 'https://www.asse.com.uy/contenido/ASSE-abrio-base-del-SAME-105-y-presento-las-obras-del-Servicio-de-Salud-Mental-15579',
      },
      {
        name: 'ASSE: salud mental en el Hospital de Rivera',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Rivera-Inauguracion-de-nuevo-sector-de-internacion-de-Salud-Mental-11764',
      },
      {
        name: 'IMPO: Ley 19.529 de Salud Mental',
        url: 'https://www.impo.com.uy/bases/leyes/19529-2017',
      },
      {
        name: 'ASSE: Hospital Maciel',
        url: 'https://www.asse.com.uy/contenido/Hospital-Maciel-5212',
      },
      {
        name: 'ASSE: Hospital Pasteur',
        url: 'https://www.asse.com.uy/contenido/Hospital-Pasteur-5213',
      },
      {
        name: 'ASSE: Hospital de Florida',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Florida-2307',
      },
      {
        name: 'ASSE: Hospital de Mercedes Soriano',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Mercedes-Soriano-5267',
      },
      {
        name: 'ASSE: HOSPITAL DEPARTAMENTAL PAYSANDU Escuela del Litoral Galan y Rocha',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-DEPARTAMENTAL-PAYSANDU-Escuela-del-Litoral-Galan-y-Rocha--2313',
      },
      {
        name: 'ASSE: Hospital de Rocha',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Rocha-5263',
      },
      {
        name: 'ASSE: HOSPITAL REGIONAL SALTO',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-REGIONAL-SALTO-2332',
      },
      {
        name: 'ASSE: Hospital de San Carlos Florencio Alvariza',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-San-Carlos-Florencio-Alvariza-5272',
      },
      {
        name: 'ASSE: Hospital de San Jose de Mayo San Jose',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-San-Jose-de-Mayo-San-Jose-5266',
      },
      {
        name: 'ASSE: Hospital de Fray Bentos Rio Negro',
        url: 'https://www.asse.com.uy/contenido/Hospital-de-Fray-Bentos-Rio-Negro-5261',
      },
      {
        name: 'ASSE: HOSPITAL RIVERA Dr Andres Toriani',
        url: 'https://www.asse.com.uy/contenido/HOSPITAL-RIVERA-Dr-Andres-Toriani--5260',
      },
    ],
  },
  {
    slug: 'sappa-trabajadores-de-la-salud',
    name: 'SAPPA: atención psicológica para trabajadores de ASSE y MSP',
    kind: 'publico',
    runBy: 'universidad',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'Atención psicológica para quienes trabajan o se jubilaron en ASSE o el MSP, y para su familia directa.',
    about: [
      'Es un convenio entre la Facultad de Psicología, ASSE y el MSP.',
      'Atiende a funcionarios activos y jubilados y a su núcleo familiar.',
      'También trabaja con equipos de salud en grupo.',
    ],
    offers: ['Atención individual', 'Atención de pareja y familia', 'Grupos'],
    access: ['Trabajar o haberse jubilado en ASSE o el MSP, o ser familiar directo.', 'Llamar, escribir o ir al Anexo.'],
    cost: 'Gratis, según la presentación general de los servicios de la Facultad.',
    free: true,
    professionals: ['Los equipos de salud pueden pedir trabajo en grupo de promoción y prevención.'],
    places: [
      {
        name: 'Anexo de la Facultad de Psicología',
        address: 'Mercedes 1737 esquina Gaboto',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2401 1631',
      },
      {
        number: '2400 5169',
      },
    ],
    mail: 'sappa@psico.edu.uy',
    site: 'https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
    hours: 'Lunes a viernes de 10 a 16. En persona, de 10 a 15.',
    unknowns: ['Cuánto se espera', 'Atención fuera de Montevideo'],
    caveat:
      'La página de la Facultad no abría desde acá: se leyó la copia de Internet Archive del 16 de mayo de 2026. Confirmá cupos y horarios antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Psicología, Udelar (copia de Internet Archive)',
        url: 'https://web.archive.org/web/20260516021901/https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
      },
    ],
  },
  {
    slug: 'violencia-de-genero-mides',
    name: 'Servicios de atención a mujeres en situación de violencia (MIDES)',
    kind: 'publico',
    runBy: 'publico',
    people: ['adultos', 'mayores'],
    summary: 'Atención psicosocial y legal para mujeres mayores de 18 años en situación de violencia de género, en todo el país.',
    about: [
      'Dependen del Ministerio de Desarrollo Social.',
      'En el interior también acompañan el juicio con patrocinio legal.',
      'Están en los 19 departamentos.',
    ],
    offers: ['Atención psicosocial', 'Atención legal', 'Patrocinio en juicio en el interior'],
    access: ['Ser mujer mayor de 18 años.', 'Llamar para reservar día y hora, o ir al servicio más cercano.', 'Llevar la cédula.'],
    places: [],
    phones: [
      {
        number: '0800 4141',
        note: 'orientación las 24 horas, gratis',
      },
      {
        number: '*4141',
        note: 'la misma línea, desde el celular',
      },
      {
        number: '2400 0302',
        note: 'interno 5503, 5505 y 5512, Montevideo',
      },
    ],
    site: 'https://guiaderecursos.mides.gub.uy/27548/servicios-de-atencion-a-mujeres-en-situacion-de-violencia-basada-en-genero',
    unknowns: ['Dirección y teléfono de cada servicio del interior', 'Horarios', 'Si es gratis: la página no lo dice'],
    caveat: 'La guía del MIDES no muestra la fecha de esta información.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Guía de recursos del MIDES: violencia de género',
        url: 'https://guiaderecursos.mides.gub.uy/27548/servicios-de-atencion-a-mujeres-en-situacion-de-violencia-basada-en-genero',
      },
      {
        name: 'MIDES, orientación a mujeres en situación de violencia doméstica',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/tramites-y-servicios/servicios/servicio-orientacion-telefonica-mujeres-situacion-violencia',
      },
    ],
  },
  {
    slug: 'unidad-de-victimas-fiscalia',
    name: 'Unidad de Víctimas y Testigos de la Fiscalía',
    kind: 'publico',
    runBy: 'publico',
    people: [],
    summary: 'Orientación y acompañamiento para víctimas y testigos de delitos durante el proceso penal.',
    about: [
      'La ley les da a las víctimas derecho a recibir asistencia psicológica, social y médica.',
      'La Fiscalía tiene que informar cómo avanza el caso y qué derechos tenés.',
      'No necesitás abogado para que respeten tus derechos.',
    ],
    offers: ['Información sobre derechos', 'Asistencia a víctimas y testigos'],
    access: ['En Montevideo, llamar a la Unidad.', 'En el interior, comunicarse con la fiscalía departamental.'],
    places: [],
    phones: [
      {
        number: '1985',
        note: 'internos 1251 a 1259, Montevideo',
      },
    ],
    site: 'https://www.gub.uy/fiscalia-general-nacion/politicas-y-gestion/informacion-derechos-victimas-cpp-vigente',
    unknowns: ['Horario', 'Teléfonos de cada fiscalía del interior'],
    caveat: 'La página de la Fiscalía es de junio de 2021 y también da celulares, que pueden haber cambiado: miralos ahí.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Fiscalía: derechos de las víctimas',
        url: 'https://www.gub.uy/fiscalia-general-nacion/politicas-y-gestion/informacion-derechos-victimas-cpp-vigente',
      },
    ],
  },
  {
    slug: 'centro-diurno-union-asse',
    name: 'Centro Diurno Unión (ASSE)',
    kind: 'publico',
    runBy: 'publico',
    people: ['adolescentes', 'adultos'],
    summary: 'Centro de día de ASSE, en Montevideo, para personas mayores de 15 años con riesgo de suicidio.',
    about: [
      'El tratamiento es intensivo y dura seis meses, con terapia individual y en grupo.',
      'El equipo tiene psiquiatra, psicólogos, trabajo social, acompañantes terapéuticos y enfermería.',
    ],
    offers: ['Terapia individual', 'Terapia en grupo', 'Seguimiento con psiquiatra'],
    access: [
      'Ser usuario de ASSE y tener más de 15 años.',
      'Te deriva un psiquiatra, desde la emergencia o desde el equipo de salud mental. No se pide hora por cuenta propia.',
    ],
    places: [
      {
        address: 'Juan Antonio Cabrera 3696',
        department: 'Montevideo',
      },
    ],
    phones: [],
    site: 'https://www.asse.com.uy/contenido/Centro-Diurno-Union--Primario-en-el-Pais-y-la-Region-para-el-Tratamiento-Especializado-de-Pacientes-con-Conductas-Suicidas--14783',
    hours: 'De 9 a 17.',
    unknowns: ['Teléfono', 'Si hay lista de espera', 'Precio'],
    caveat: 'Los datos son de cuando abrió, en mayo de 2024. No es una emergencia: si hay peligro ahora, llamá al 911 o al 0800 0767.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'ASSE, Centro Diurno Unión',
        url: 'https://www.asse.com.uy/contenido/Centro-Diurno-Union--Primario-en-el-Pais-y-la-Region-para-el-Tratamiento-Especializado-de-Pacientes-con-Conductas-Suicidas--14783',
      },
      {
        name: 'Presidencia, inauguración del centro diurno',
        url: 'https://www.gub.uy/presidencia/comunicacion/calendario-actividades/asse-inaugura-primer-centro-diurno-especializado-tratamiento',
      },
      {
        name: 'Sociedad de Psiquiatría del Uruguay, para usuarios',
        url: 'https://www.spu.org.uy/usuarios',
      },
    ],
  },
  {
    slug: 'centros-de-dia-sistema-de-cuidados',
    name: 'Centros de Día del Sistema de Cuidados',
    kind: 'publico',
    runBy: 'publico',
    people: ['mayores', 'familias'],
    summary:
      'Centros gratuitos donde personas mayores de 65 años con dependencia leve o moderada pasan parte del día con actividades y un equipo de profesionales.',
    about: [
      'Son para quien vive en su casa y tiene dificultades con las actividades de todos los días, por límites físicos o mentales.',
      'También le dan un respiro a la familia que cuida.',
    ],
    offers: ['Actividades culturales y recreativas', 'Estimulación física y cognitiva', 'Asistencia 2, 3 o 5 días por semana'],
    access: [
      'Llamar al 0800 1811 para postularse. Puede llamar la persona o alguien que la represente.',
      'Te hacen una entrevista para valorar la dependencia. Entra quien tiene dependencia leve o moderada.',
      'Después te entrevista el equipo del centro.',
    ],
    free: true,
    places: [
      {
        name: 'Casa del Vecino',
        address: 'Gral. Flores 5171 esquina Jorge Isaac',
        city: 'Montevideo',
        department: 'Montevideo',
        phones: [
          {
            number: '092 831 868',
          },
          {
            number: '2216 5262',
          },
        ],
        hours: 'Lunes a viernes de 8:30 a 12:30',
      },
      {
        name: 'Centro Intergeneracional',
        address: 'Luis Alberto de Herrera s/n esquina Parque Artigas',
        city: 'Pando',
        department: 'Canelones',
        phones: [
          {
            number: '2291 8728',
          },
        ],
        hours: 'Lunes a viernes de 8:30 a 12:30',
      },
      {
        address: 'José Enrique Rodó 168',
        city: 'La Paz',
        department: 'Canelones',
        phones: [
          {
            number: '092 321 415',
          },
          {
            number: '098 068 728',
          },
        ],
        hours: 'Lunes a viernes de 9 a 13',
      },
      {
        name: 'Salón Comunal MEVIR II',
        city: 'Tranqueras',
        department: 'Rivera',
        phones: [
          {
            number: '4656 3028',
          },
        ],
        hours: 'Lunes a viernes de 13 a 17',
      },
      {
        address: 'Ansina esquina Julián Graña s/n',
        city: 'Rocha',
        department: 'Rocha',
        phones: [
          {
            number: '098 866 005',
          },
        ],
        hours: 'Lunes a viernes de 13 a 17',
      },
      {
        address: 'Horacio Vachelli 545',
        city: 'Juan Lacaze',
        department: 'Colonia',
        phones: [
          {
            number: '4586 5684',
          },
        ],
        hours: 'Lunes a viernes de 8 a 12',
      },
      {
        address: 'José Ramírez 1605 esquina Libertos',
        city: 'Melo',
        department: 'Cerro Largo',
        phones: [
          {
            number: '4644 8638',
          },
        ],
        hours: 'Lunes a viernes de 13 a 17. Desde diciembre, horario de verano de 8 a 12',
      },
      {
        address: 'Uruguay 775',
        city: 'Paysandú',
        department: 'Paysandú',
        phones: [
          {
            number: '099 740 321',
          },
          {
            number: '099 989 882',
          },
        ],
        hours: 'Lunes a viernes de 8 a 12',
      },
      {
        address: 'Rivera 957 esquina Paula Bermúdez de Godoy',
        city: 'Paso de los Toros',
        department: 'Tacuarembó',
        phones: [
          {
            number: '099 864 238',
          },
        ],
        hours: 'Lunes a viernes de 9 a 13',
      },
    ],
    phones: [
      {
        number: '0800 1811',
        note: 'para postularse',
      },
    ],
    site: 'https://www.gub.uy/sistema-cuidados/tramites-y-servicios/servicios/centros-dia',
    unknowns: [
      'Lista de espera',
      'Si hay transporte',
      'Si reciben a personas con un diagnóstico de demencia o de otro trastorno mental: la página habla de límites físicos y mentales, sin nombrar diagnósticos',
    ],
    caveat: 'La página oficial no tiene fecha. Llamá antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Sistema de Cuidados, Centros de Día',
        url: 'https://www.gub.uy/sistema-cuidados/tramites-y-servicios/servicios/centros-dia',
      },
    ],
  },
  {
    slug: 'centros-diurnos-personas-mayores-montevideo',
    name: 'Centros diurnos para personas mayores de la Intendencia de Montevideo',
    kind: 'publico',
    runBy: 'publico',
    people: ['mayores'],
    summary: 'Dos centros para mayores de 60 años que se arreglan solos y viven con soledad o en una situación difícil.',
    about: [
      'Uno está en Camino Carrasco y recibe a personas de Montevideo y la zona metropolitana.',
      'El otro, La Estación, es para personas en situación de calle o de refugio, y también prioriza a quienes están solos y aislados.',
    ],
    offers: [
      'Talleres, gimnasia y recreación',
      'Orientación en servicios sociales',
      'En La Estación: comidas, atención psicosocial y taller de estimulación cognitiva',
    ],
    access: [
      'Tener más de 60 años y no necesitar ayuda para las actividades de todos los días.',
      'Para Camino Carrasco, pedir una entrevista técnica en el lugar o por teléfono.',
      'La Estación puede considerar a alguien menor de 60 con envejecimiento precoz.',
    ],
    places: [
      {
        name: 'Centro diurno Camino Carrasco',
        address: 'Cno. Carrasco 4467',
        city: 'Montevideo',
        department: 'Montevideo',
        phones: [
          {
            number: '2524 9190',
          },
          {
            number: '1950',
            note: 'internos 8607, 8610 y 8611',
          },
        ],
        hours: 'Lunes, miércoles y viernes de 9 a 17',
      },
      {
        name: 'La Estación',
        address: 'Durazno 1142',
        city: 'Montevideo',
        department: 'Montevideo',
        phones: [
          {
            number: '1950 9566',
          },
        ],
        mail: 'andamiantes@gmail.com',
        hours: 'Lunes a sábados de 9 a 17',
        note: 'Prioriza a quienes viven en la calle o en refugios',
      },
    ],
    phones: [
      {
        number: '1950',
        note: 'Secretaría de las Personas Mayores, internos 8607, 8610 y 8611, lunes a viernes de 10 a 16',
      },
    ],
    mail: 'personas.mayores@imm.gub.uy',
    site: 'https://montevideo.gub.uy/area-tematica/inclusion-social/personas-mayores/centros-diurnos-para-personas-mayores',
    unknowns: ['Precio: la página no lo menciona', 'Lista de espera'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, centros diurnos para personas mayores',
        url: 'https://montevideo.gub.uy/area-tematica/inclusion-social/personas-mayores/centros-diurnos-para-personas-mayores',
      },
      {
        name: 'Intendencia de Montevideo, Secretaría de las Personas Mayores',
        url: 'https://montevideo.gub.uy/institucional/dependencias/secretaria-de-las-personas-mayores',
      },
    ],
  },
  {
    slug: 'inmayores-personas-mayores-vulnerabilidad',
    name: 'Inmayores: servicio para personas mayores en situación de vulnerabilidad',
    kind: 'publico',
    runBy: 'publico',
    people: ['mayores'],
    summary:
      'Equipo del MIDES que orienta y acompaña a mayores de 65 años en abandono, aislamiento o riesgo social, en Montevideo y el área metropolitana.',
    about: [
      'Trabajan juntas las áreas social, psicológica, sanitaria y legal.',
      'Es distinto del servicio de maltrato, que atiende en los internos 7551 y 7552.',
    ],
    offers: ['Orientación y seguimiento', 'Ayuda para llegar a servicios de salud y otros recursos'],
    access: [
      'Tener 65 años o más y vivir en Montevideo o el área metropolitana.',
      'Puede avisar cualquiera que vea la situación, por teléfono, por mail o por el trámite en línea.',
    ],
    places: [
      {
        name: 'Instituto Nacional de las Personas Mayores',
        address: 'Mercedes 1227 entre Yi y Cuareim',
        city: 'Montevideo',
        department: 'Montevideo',
        hours: 'Lunes a viernes de 9 a 15',
      },
    ],
    phones: [
      {
        number: '2400 0302',
        note: 'internos 7530 y 7531',
      },
    ],
    mail: 'accionesinmayores@mides.gub.uy',
    site: 'https://guiaderecursos.mides.gub.uy/32136/servicio-de-consulta-e-intervencion-para-personas-mayores-en-situacion-de-vulnerabilidad',
    hours: 'Lunes a viernes de 9 a 15',
    unknowns: ['A quién llamar en el resto del país', 'Precio: la página no lo menciona'],
    caveat: 'La dirección y el horario son de una página de 2020. El teléfono y el mail también están en la guía de recursos del MIDES.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, servicios de atención de Inmayores (2020)',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/servicios-atencion-del-instituto-nacional-personas-mayores',
      },
      {
        name: 'Guía de recursos del MIDES, personas mayores en situación de vulnerabilidad',
        url: 'https://guiaderecursos.mides.gub.uy/32136/servicio-de-consulta-e-intervencion-para-personas-mayores-en-situacion-de-vulnerabilidad',
      },
    ],
  },
  {
    slug: 'uruguay-crece-contigo',
    name: 'Uruguay Crece Contigo',
    kind: 'publico',
    runBy: 'publico',
    people: ['familias'],
    summary:
      'Programa del MIDES que acompaña el embarazo y la primera infancia, con un asistente por WhatsApp a toda hora y acompañamiento en casa para algunas familias.',
    about: [
      'El asistente responde con materiales revisados por el programa, el MSP, UNICEF y la OPS.',
      'Si una consulta muestra violencia, falta de comida o mucha angustia, la pasa a un equipo de personas del programa.',
      'No reemplaza una consulta médica.',
    ],
    offers: [
      'Respuestas sobre embarazo, alimentación, desarrollo, sueño, límites y derechos',
      'Acompañamiento familiar en el embarazo y la primera infancia',
      'Grupos para quienes crían, llamados En Ronda',
      'Set de bienvenida que entregan los servicios de salud',
    ],
    access: [
      'Mandar la palabra Crece por WhatsApp al 098 007 263.',
      'Para el acompañamiento familiar hay un formulario de postulación en la página del programa.',
    ],
    places: [],
    phones: [
      {
        number: '098 007 263',
        note: 'WhatsApp, sólo mensajes, a toda hora',
      },
    ],
    site: 'https://www.gub.uy/ministerio-desarrollo-social/ucc',
    unknowns: ['Qué condiciones hay que cumplir para el acompañamiento familiar', 'Dónde y cuándo se hacen los grupos En Ronda'],
    caveat: 'El asistente responde de forma automática. En una emergencia llamá al 911.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, asistente virtual de crianza (2026)',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/presentamos-asistente-virtual-crianza-relanzamos-set-bienvenida',
      },
      {
        name: 'MIDES, Uruguay Crece Contigo',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/ucc',
      },
      {
        name: 'MIDES, cuidar a quienes cuidan (2026)',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/cuidar-infancias-es-cuidar-cuidan-uruguay-compartio-su-experiencia-encuentro',
      },
    ],
  },
  {
    slug: 'policlinica-de-la-memoria-ffaa',
    name: 'Policlínica de la memoria de Sanidad de las Fuerzas Armadas',
    kind: 'publico',
    runBy: 'publico',
    people: ['mayores', 'familias'],
    summary:
      'Consulta por olvidos, ánimo o problemas familiares para mayores de 64 años que se atienden en Sanidad de las Fuerzas Armadas, y para quienes los cuidan.',
    about: ['Si hace falta, estudian la memoria y orientan a la persona.'],
    offers: ['Consulta por problemas de memoria', 'Orientación a familiares y cuidadores'],
    access: [
      'Ser usuario de Sanidad de las Fuerzas Armadas y tener más de 64 años. No hace falta pase, sólo anotarse.',
      'Un familiar que cuida puede ir en su lugar: tiene que anotar al usuario y presentarse el día y la hora de la consulta.',
    ],
    places: [
      {
        address: 'Av. 8 de Octubre 3050',
        city: 'Montevideo',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2480 4444',
        note: 'para anotarse',
      },
      {
        number: '2487 6666',
        note: 'central',
      },
    ],
    site: 'https://www.dnsffaa.gub.uy/policlinica-de-la-memoria',
    unknowns: ['Días de consulta'],
    caveat: 'La página no tiene fecha.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Sanidad de las Fuerzas Armadas, Policlínica de la memoria',
        url: 'https://www.dnsffaa.gub.uy/policlinica-de-la-memoria',
      },
    ],
  },
];
