import type { Service } from '@/lib/services';

export const APOYO: Service[] = [
  {
    slug: 'atu-autismo',
    name: 'ATU: Asociación Asperger TEA en Uruguay',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Asociación que informa y acompaña a familias y personas cercanas al autismo.',
    about: ['Existe desde 2015.', 'Da información, ayuda y contención a las familias.'],
    offers: ['Información', 'Apoyo a familias'],
    access: ['Llamar o escribir.'],
    places: [],
    phones: [
      {
        number: '094 360 494',
      },
    ],
    mail: 'asociacionatu2015@gmail.com',
    site: 'https://www.facebook.com/ATUasperger/',
    unknowns: ['Día y lugar de las reuniones', 'Dirección completa', 'Precio'],
    caveat:
      'Su página propia es una red social. Estos datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha es de octubre de 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: ATU',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-atu-asperger-tea-en-uruguay/',
      },
    ],
  },
  {
    slug: 'audas-alzheimer',
    name: 'AUDAS: Asociación Uruguaya de Alzheimer y Similares',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Apoyo e información para familiares y cuidadores de personas con demencia.',
    about: [
      'Funciona desde 1991, sin fines de lucro.',
      'Integra la federación internacional de asociaciones de Alzheimer.',
      'Las consultas y el material informativo son gratuitos, según su ficha.',
    ],
    offers: ['Orientación a familiares y cuidadores', 'Material informativo'],
    access: ['Llamar o escribir.'],
    cost: 'Gratis, según su ficha de 2020.',
    free: true,
    places: [
      {
        name: 'AUDAS',
        address: 'Magallanes 1320, planta baja',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2400 8797',
      },
    ],
    mail: 'audasur@gmail.com',
    site: 'https://www.alzint.org/member/asociacion-uruguaya-de-alzheimer-y-similares/',
    unknowns: ['Horario', 'Si sigue el grupo de Salto'],
    caveat:
      'Su página propia está suspendida. El teléfono y la dirección están en la federación internacional (sin fecha) y en un directorio no oficial, con ficha de mayo de 2020. Llamá antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Alzheimer’s Disease International: AUDAS',
        url: 'https://www.alzint.org/member/asociacion-uruguaya-de-alzheimer-y-similares/',
      },
      {
        name: 'Mapeo de la Sociedad Civil: AUDAS',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-uruguaya-de-alzheimer-y-similares/',
      },
    ],
  },
  {
    slug: 'federacion-caminantes',
    name: 'Caminantes: federación de familiares por la salud mental',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Federación nacional de organizaciones de familiares de personas con trastornos mentales severos.',
    about: [
      'Reúne a asociaciones de familiares de todo el país desde 2004.',
      'Trabaja por mejores tratamientos, menos discriminación y más inclusión social y laboral.',
    ],
    offers: ['Contacto con asociaciones de familiares', 'Defensa de derechos'],
    access: ['Escribir por correo.'],
    places: [
      {
        name: 'Caminantes',
        address: 'Av. 18 de Julio 2175, piso 1',
        department: 'Montevideo',
      },
    ],
    phones: [],
    mail: 'caminantes@vera.com.uy',
    site: 'https://www.facebook.com/federacioncaminantes',
    unknowns: ['Teléfono', 'Horario', 'Qué asociaciones la integran hoy'],
    caveat:
      'Su página propia es una red social. Estos datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha es de junio de 2025. La Sociedad de Psiquiatría también la recomienda.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: Caminantes',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/caminantes-federacion-de-organizaciones-de-familiares-por-la-salud-mental/',
      },
      {
        name: 'Sociedad de Psiquiatría del Uruguay: usuarios',
        url: 'https://www.spu.org.uy/usuarios',
      },
    ],
  },
  {
    slug: 'casa-comunitaria-salud-mental-montevideo',
    name: 'Casa Comunitaria de Promoción de Salud Mental (Intendencia de Montevideo)',
    kind: 'apoyo',
    runBy: 'publico',
    people: [],
    summary: 'Casa abierta de la Intendencia de Montevideo con talleres y grupos para cuidar la salud mental en el barrio.',
    about: [
      'Hay talleres, grupos por tema y espacios de apoyo y seguimiento.',
      'La gestionan en conjunto la Intendencia, la red de salud del Municipio G e instituciones de la zona.',
      'No es un centro de rehabilitación, pero puede ser un lugar para volver a encontrarse con gente.',
    ],
    offers: ['Talleres', 'Grupos por tema', 'Espacios de apoyo y seguimiento', 'Formación e intercambio'],
    access: ['Puede ir cualquier persona interesada.', 'Mandás un mensaje al 092 412 571 o te acercás en el horario de recepción.'],
    places: [
      {
        name: 'Casa Comunitaria',
        address: 'Av. Garzón 1895, esquina Lanús',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '092 412 571',
        note: 'teléfono y mensajes',
      },
    ],
    site: 'https://montevideo.gub.uy/area-tematica/salud-y-alimentacion/atencion-a-la-salud/casa-comunitaria-de-promocion-de-salud-mental',
    hours: 'Recepción: lunes de 13 a 14 y miércoles de 10 a 12.',
    unknowns: ['Qué talleres hay ahora y a qué hora', 'Si tiene costo', 'Edades'],
    caveat: 'La página no muestra fecha de actualización.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, Casa Comunitaria',
        url: 'https://montevideo.gub.uy/area-tematica/salud-y-alimentacion/atencion-a-la-salud/casa-comunitaria-de-promocion-de-salud-mental',
      },
    ],
  },
  {
    slug: 'gass-uruguay',
    name: 'GASS Uruguay: apoyo en el duelo por suicidio',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Grupos gratuitos y confidenciales para quienes perdieron a alguien por suicidio o vivieron un intento.',
    about: [
      'Es un grupo de voluntarios. Su página dice que comparten valores cristianos.',
      'Hay un encuentro presencial y otro por Zoom.',
      'Los encuentros no son terapia y no reemplazan la atención profesional.',
    ],
    offers: ['Grupo presencial', 'Grupo por Zoom', 'Charlas'],
    access: ['Escribir o llamar para saber día y lugar.'],
    cost: 'Gratis.',
    free: true,
    professionals: ['Tienen un código de ética de 2026 publicado en su página.'],
    places: [],
    phones: [
      {
        number: '095 753 955',
      },
    ],
    site: 'https://sites.google.com/view/gassuruguay/inicio',
    online: true,
    unknowns: ['Lugar, día y hora de los encuentros', 'Desde qué edad se puede ir'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'GASS Uruguay: contacto',
        url: 'https://sites.google.com/view/gassuruguay/contactar',
      },
      {
        name: 'GASS Uruguay',
        url: 'https://sites.google.com/view/gassuruguay/inicio',
      },
      {
        name: 'GASS Uruguay: grupos',
        url: 'https://sites.google.com/view/gassuruguay/grupos-de-apoyo',
      },
      {
        name: 'GASS Uruguay: quiénes son',
        url: 'https://sites.google.com/view/gassuruguay/sobre-nosotros',
      },
    ],
  },
  {
    slug: 'grupo-renacer',
    name: 'Grupo Renacer',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Grupos de madres y padres que perdieron a un hijo, en varios departamentos.',
    about: [
      'Se reúnen madres y padres que pasaron por la misma pérdida.',
      'Hay grupos en Montevideo y en el interior, y también reuniones por Zoom.',
    ],
    offers: ['Reuniones presenciales', 'Reuniones por Zoom'],
    access: [
      'Confirmá día y lugar antes de ir. Los teléfonos de cada grupo están en su página: son celulares de integrantes y por eso no los copiamos.',
    ],
    places: [
      {
        name: 'Renacer Montevideo',
        address: 'Av. Libertador 1464 esquina Mercedes, oficinas del Banco de Seguros del Estado',
        department: 'Montevideo',
        hours: 'Primer, tercer y quinto lunes del mes, 20 h',
      },
      {
        name: 'Renacer Congreso',
        address: 'Club Yatai, Amado Nervo 3749, barrio Capurro',
        department: 'Montevideo',
        hours: 'Segundo y cuarto miércoles del mes, 19 h',
      },
      {
        name: 'Renacer Canelones',
        address: 'Salón de la Catedral',
        department: 'Canelones',
        hours: 'Segundo y cuarto miércoles del mes, de 15 a 17 h',
      },
      {
        name: 'Renacer Carmelo',
        address: 'Moldeando el Futuro, Uruguay entre Aldo Chiquito Perrini y General Flores',
        city: 'Carmelo',
        department: 'Colonia',
        hours: 'Miércoles de 19 a 21.30 h',
      },
      {
        name: 'Renacer Fray Bentos',
        address: 'Plaza de la Mujer, Brasil 2324',
        city: 'Fray Bentos',
        department: 'Río Negro',
        hours: 'Último viernes del mes, 20 h',
      },
      {
        name: 'Renacer Maldonado',
        address: 'Sala de la Dirección de Adicciones, Burnet y Acuña de Figueroa',
        department: 'Maldonado',
        hours: 'Segundo y cuarto lunes del mes, 19 h en invierno y 20 h en verano',
      },
      {
        name: 'Renacer Pando',
        address: 'Junta Local de Pando',
        city: 'Pando',
        department: 'Canelones',
        hours: 'Segundo y cuarto martes del mes, 19 h',
      },
      {
        name: 'Renacer Rocha',
        address: 'Hogar Rotativo',
        department: 'Rocha',
        hours: 'Primer sábado del mes. No dice la hora',
      },
      {
        name: 'Renacer San José',
        address: 'Salón de la cooperativa Covifafem, Manuel D. Rodríguez esquina José Pedro Varela',
        city: 'San José de Mayo',
        department: 'San José',
        hours: 'Segundo miércoles y último sábado del mes, 16 h',
      },
    ],
    phones: [],
    mail: 'gruporenacer@gmail.com',
    site: 'https://gruporenacer.wordpress.com/direcciones/uruguay/',
    online: true,
    unknowns: [
      'Si es gratis: las páginas leídas no lo dicen',
      'Contacto del grupo de Trinidad: su página solo da un chat',
      'Hora de la reunión en Rocha',
      'Si el grupo de Canelones se reúne en la ciudad de Canelones o en Santa Rosa: su página nombra las dos',
    ],
    caveat: 'Su página no muestra la fecha de estos datos.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: Renacer Montevideo',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/grupo-renacer-montevideo-1/',
      },
      {
        name: 'La Última Foto: servicios de ayuda',
        url: 'https://laultimafoto.uy/directorio-de-servicios-de-ayuda/',
      },
      {
        name: 'Grupo Renacer: grupos en Uruguay',
        url: 'https://gruporenacer.wordpress.com/direcciones/uruguay/',
      },
    ],
  },
  {
    slug: 'ultimo-recurso',
    name: 'Último Recurso',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Organización dedicada a la prevención del suicidio desde 1989, con atención en crisis y apoyo a quienes perdieron a alguien.',
    about: [
      'Atiende en persona y en línea.',
      'También acompaña a familiares y personas cercanas después de un suicidio.',
      'Tuvo la primera línea de crisis del país. Hoy su página manda a los números de emergencia, así que en una urgencia llamá al 0800 0767 o *0767.',
    ],
    offers: ['Atención en crisis', 'Psicoterapia focalizada', 'Apoyo en el duelo por suicidio'],
    access: ['Escribir por la página de contacto.'],
    professionals: ['Dan cursos, talleres y seminarios en suicidología.', 'Supervisan a profesionales que trabajan con riesgo suicida.'],
    places: [],
    phones: [],
    site: 'https://ultimorecurso.com.uy/contacto.html',
    online: true,
    unknowns: ['Precio: la página no lo dice', 'Teléfono y dirección: la página no los da', 'Cuánto demoran en responder'],
    caveat: 'La página da como contacto correos de profesionales con nombre. No los copiamos acá: están en el enlace.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Último Recurso',
        url: 'https://ultimorecurso.com.uy/',
      },
      {
        name: 'Último Recurso: la institución',
        url: 'https://ultimorecurso.com.uy/sobre-nosotros.html',
      },
      {
        name: 'Último Recurso: contacto',
        url: 'https://ultimorecurso.com.uy/contacto.html',
      },
      {
        name: 'MSP: prestaciones en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
    ],
  },
  {
    slug: 'radio-vilardevoz',
    name: 'Vilardevoz',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: [],
    summary:
      'Radio comunitaria de Montevideo hecha por personas usuarias de salud mental, psicólogos y estudiantes, con talleres y transmisión abierta al público.',
    about: [
      'Nació en 1997 dentro del Hospital Vilardebó y es un proyecto colectivo de comunicación y salud mental.',
      'Se participa en talleres de producción de radio, escritura y digitalización, y en la salida al aire con público.',
      'También tiene una casa comunitaria y un espacio cultural con tienda, por un convenio con el MIDES.',
      'Por un convenio con la Facultad de Psicología, da acompañamiento psicológico a personas con padecimiento mental y vulnerabilidad social.',
    ],
    offers: [
      'Talleres de radio',
      'Taller de escritura',
      'Transmisión abierta al público',
      'Espacio cultural',
      'Acompañamiento psicológico',
    ],
    access: [
      'La transmisión con público está abierta a quien quiera ir.',
      'La página no dice cómo sumarse a los talleres: escribiles por WhatsApp o por mail.',
    ],
    cost: 'Gratis, según la presentación general de los servicios de la Facultad.',
    free: true,
    places: [
      {
        name: 'Radio Vilardevoz',
        address: 'Ituzaingó 1600, esquina 25 de Agosto',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '099 259 992',
        note: 'teléfono y WhatsApp',
      },
      {
        number: '099 276 387',
        note: 'teléfono y WhatsApp',
      },
    ],
    mail: 'vilarvoz@gmail.com',
    site: 'https://radiovilardevoz.org/',
    hours: 'Sábados de 9:30 a 13, según la Facultad de Psicología.',
    unknowns: ['Días y horarios de cada taller', 'Edades'],
    caveat:
      'No es un centro de tratamiento. El horario sale de una copia de mayo de 2026 de la página de la Facultad: confirmalo antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Radio Vilardevoz, Contacto',
        url: 'https://radiovilardevoz.org/?page_id=169',
      },
      {
        name: 'Radio Vilardevoz, el proyecto',
        url: 'https://radiovilardevoz.org/?page_id=207',
      },
      {
        name: 'Facultad de Psicología, Udelar (copia de Internet Archive)',
        url: 'https://web.archive.org/web/20260516021901/https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
      },
    ],
  },
];
