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
    searchTitle: 'Casa Comunitaria de Salud Mental: teléfono y dirección',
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
    summary:
      'Organización dedicada a la prevención del suicidio desde 1989, con atención en crisis y apoyo a quienes perdieron a alguien así.',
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
  {
    slug: 'neuroticos-anonimos',
    name: 'Neuróticos Anónimos Uruguay',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Grupos de ayuda mutua, en línea y en Montevideo, para personas con ansiedad, depresión u otro malestar emocional.',
    about: [
      'Son personas que se reúnen para compartir lo que les pasa. No es psicoterapia ni reemplaza un tratamiento.',
      'Su página incluye una oración que nombra a Dios. Si eso te importa, preguntá cómo lo viven en el grupo.',
      'Existe en Uruguay desde 1990, según un directorio de organizaciones.',
    ],
    offers: ['Reuniones en línea de domingo a viernes a las 19:30', 'Reuniones en persona los jueves y los sábados en Montevideo'],
    access: ['Llamar o escribir para pedir el enlace de la reunión en línea.', 'Confirmar el lugar antes de ir a una reunión en persona.'],
    places: [
      {
        name: 'Grupo Hacia la Luz',
        address: 'Cassinoni 1342 bis',
        department: 'Montevideo',
        hours: 'Jueves a las 19:00',
      },
      {
        name: 'Grupo Despertar a la Vida, Colegio Maturana',
        address: 'Bulevar Artigas 4365, esquina Agraciada',
        department: 'Montevideo',
        hours: 'Sábados a las 18:30',
        note: 'También se puede entrar en línea.',
      },
    ],
    phones: [
      {
        number: '098 467 191',
      },
    ],
    mail: 'neuroticosanonimosuy@vera.com.uy',
    site: 'https://neuroticosanonimos9.wixsite.com/neuroticosanonimos',
    hours: 'En línea: domingo a viernes a las 19:30.',
    online: true,
    unknowns: ['Si piden algún aporte', 'Si sigue el grupo de San José que nombra el directorio'],
    caveat: 'Su página no dice cuándo se actualizó por última vez. Confirmá día y lugar por teléfono.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Neuróticos Anónimos Uruguay',
        url: 'https://neuroticosanonimos9.wixsite.com/neuroticosanonimos',
      },
      {
        name: 'Mapeo de la Sociedad Civil: Neuróticos Anónimos',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/neuroticos-anonimos/',
      },
    ],
  },
  {
    slug: 'asociacion-toc-uruguay',
    name: 'Asociación de Trastorno Obsesivo Compulsivo',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Asociación de ayuda mutua para personas con TOC y para sus familiares.',
    about: ['Orienta por teléfono y por correo, y organiza grupos de apoyo.', 'Se entra con una entrevista.'],
    offers: ['Grupos de apoyo', 'Orientación por teléfono y correo'],
    access: ['Llamar para pedir la entrevista de ingreso.'],
    cost: 'Gratis. No cobra cuota y acepta donaciones.',
    free: true,
    places: [
      {
        address: 'Pastoriza 1350, apto. 204, esquina Haedo',
        department: 'Montevideo',
        note: 'Pedí la entrevista por teléfono antes de ir.',
      },
    ],
    phones: [
      {
        number: '2708 9816',
      },
      {
        number: '099 604 605',
      },
    ],
    mail: 'info@obsesivocompulsivo.com.uy',
    site: 'https://www.obsesivocompulsivo.com.uy/',
    hours: 'Teléfono: lunes a viernes de 10 a 22.',
    unknowns: ['Si los grupos se reúnen hoy, y si son en línea o en persona'],
    caveat: 'Las últimas novedades de su página son de alrededor de 2021. Llamá para confirmar que sigue funcionando.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Asociación de TOC, contacto',
        url: 'https://www.obsesivocompulsivo.com.uy/contacto',
      },
      {
        name: 'Asociación de TOC, la asociación',
        url: 'https://www.obsesivocompulsivo.com.uy/asociacion',
      },
    ],
  },
  {
    slug: 'grupo-de-la-esperanza',
    name: 'Grupo de La Esperanza',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Grupo de familiares de personas con esquizofrenia, en Montevideo.',
    about: [
      'Se fundó en 1986, según un directorio de organizaciones.',
      'Hizo talleres para que las familias aprendan sobre la enfermedad y se apoyen.',
    ],
    offers: ['Apoyo entre familiares', 'Talleres para familias'],
    access: ['Llamar o escribir.'],
    places: [
      {
        address: 'Paysandú 1403/803',
        department: 'Montevideo',
        note: 'Llamá antes de ir.',
      },
    ],
    phones: [
      {
        number: '099 000 986',
      },
    ],
    mail: 'contacto.gdelaesperanza@gmail.com',
    site: 'https://gdelaesperanza.blogspot.com/',
    unknowns: ['Día y lugar de las reuniones', 'Precio'],
    caveat:
      'Lo último que publicó en su blog es de octubre de 2021, y su ficha en un directorio no oficial es de 2020. Confirmá que sigue funcionando.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Grupo de La Esperanza, blog',
        url: 'https://gdelaesperanza.blogspot.com/',
      },
      {
        name: 'Mapeo de la Sociedad Civil: Grupo de La Esperanza',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/grupo-de-la-esperanza/',
      },
    ],
  },
  {
    slug: 'helpers-apoyo-emocional',
    name: 'Helpers: apoyo emocional',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['adultos'],
    summary: 'Apoyo emocional gratis, con voluntarios, para mayores de edad de todo el país.',
    about: [
      'Más de 50 voluntarios escuchan y acompañan. Algunos son psicólogos y otros son coaches, que no son profesionales de la salud.',
      'No es psicoterapia ni atiende emergencias.',
    ],
    offers: ['Escucha y apoyo emocional'],
    access: ['Completar el formulario de su página.', 'Te contactan en un par de días hábiles.'],
    cost: 'Gratis.',
    free: true,
    places: [],
    phones: [
      {
        number: '099 711 611',
        note: 'WhatsApp',
      },
    ],
    mail: 'info@helpers.ngo',
    site: 'https://helpers.ngo/apoyo-emocional',
    hours: 'Lunes a viernes de 9 a 17.',
    unknowns: ['Cuántos encuentros ofrecen', 'Si es por teléfono, videollamada o en persona', 'Si te atiende un psicólogo o un coach'],
    caveat: 'Si necesitás hablar ahora, no esperes la respuesta: llamá al 0800 1920.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Helpers, apoyo emocional',
        url: 'https://helpers.ngo/apoyo-emocional',
      },
    ],
  },
  {
    slug: 'dasa-uruguay',
    name: 'DASA, Dependientes de Amor y Sexo Anónimos',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: [],
    summary:
      'Grupos de ayuda mutua en Montevideo para personas que no logran controlar su conducta sexual o tienen vínculos de dependencia.',
    about: [
      'Las reuniones son entre personas que pasan por lo mismo. No es un tratamiento profesional.',
      'Se basa en el modelo de Alcohólicos Anónimos.',
      'Es parte de una organización de otros países, conocida como SLAA.',
    ],
    offers: ['Reuniones presenciales'],
    access: ['Escribí antes de ir para confirmar el lugar y la hora.'],
    cost: 'Gratis. Se sostiene con aportes voluntarios.',
    free: true,
    places: [
      {
        name: 'Grupo Plenitud',
        address: 'Mario Cassinoni 1342 esq. José Enrique Rodó',
        department: 'Montevideo',
        hours: 'Viernes de 19:00 a 20:30',
      },
      {
        name: 'Grupo Unidad',
        address: 'Colonia 2189, Club Banco Hipotecario',
        department: 'Montevideo',
        hours: 'Martes de 19:00 a 20:30',
      },
    ],
    phones: [],
    mail: 'dasa.uruguay@gmail.com',
    site: 'https://www.dasa.org.uy/',
    unknowns: ['La página no tiene fecha y no publica un teléfono.', 'No encontramos reuniones fuera de Montevideo.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'DASA Uruguay: reuniones',
        url: 'https://www.dasa.org.uy/p/reuniones.html',
      },
      {
        name: 'Mapeo de la Sociedad Civil: DASA',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/dependientes-de-amor-y-sexo-anonimos-adictos-al-sexo-y-al-amor-anonimos/',
      },
    ],
  },
  {
    slug: 'aletea',
    name: 'Aletea',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias', 'adultos'],
    summary:
      'Asociación de familiares y profesionales que orienta a familias de personas autistas y tiene un espacio para personas autistas adultas.',
    about: [
      'Trabaja por la inclusión de las personas autistas.',
      'Responde a las familias en 3 a 5 días y a las personas adultas en 5 a 7 días.',
    ],
    offers: [
      'Orientación a familias',
      'Encuentros presenciales y virtuales entre familias',
      'Espacio para adultos autistas: encuentros, orientación y derechos',
      'Fútbol inclusivo',
      'Cursos',
    ],
    access: ['Escribir por WhatsApp, por mail o por el formulario de su página.', 'No hace falta tener claro qué necesitás.'],
    places: [
      {
        city: 'Montevideo',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '099 294 421',
        note: 'WhatsApp',
      },
    ],
    mail: 'info@aletea.org',
    site: 'https://aletea.org/',
    unknowns: ['Dirección', 'Precio de las actividades', 'Si atiende a personas de otros departamentos'],
    caveat: 'La lista del MEC de marzo de 2026 da otro teléfono y otro mail. Publicamos los de su propia página.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Aletea',
        url: 'https://aletea.org/',
      },
      {
        name: 'Aletea, familias',
        url: 'https://aletea.org/familias/',
      },
      {
        name: 'Aletea, adultos autistas',
        url: 'https://aletea.org/adultos-autistas/',
      },
      {
        name: 'Mapeo de la Sociedad Civil: Aletea',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/aletea-org-1/',
      },
      {
        name: 'MEC, servicios de referencia en autismo (PDF, marzo de 2026)',
        url: 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-03/Caja%203_Servicios%20de%20referencia.pdf',
      },
    ],
  },
  {
    slug: 'autismo-en-uruguay',
    name: 'Asociación Civil Autismo en Uruguay',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Asociación con dos locales en Montevideo que da cursos, orientación y evaluaciones gratuitas sobre autismo.',
    about: ['Existe desde 2014.', 'Los cursos son para madres, padres, maestros, asistentes técnicos y educadores.'],
    offers: ['Cursos sobre autismo', 'Orientación', 'Evaluaciones'],
    access: ['Escribir o llamar antes de ir.'],
    free: true,
    places: [
      {
        name: 'Ciudad Vieja',
        address: 'Treinta y Tres 1546 esquina Piedras',
        city: 'Montevideo',
        department: 'Montevideo',
      },
      {
        name: 'Sayago',
        address: 'Danubio 5120 esquina Garzón',
        city: 'Montevideo',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '098 874 192',
      },
    ],
    mail: 'autismouruguay@gmail.com',
    site: 'https://autismoenuruguay.uy/asociacion.php',
    unknowns: ['Horario', 'Qué evaluaciones hace y si sirven para un trámite'],
    caveat: 'Su página no tiene fecha. El teléfono sale de la lista del MEC de marzo de 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Asociación Civil Autismo en Uruguay',
        url: 'https://autismoenuruguay.uy/asociacion.php',
      },
      {
        name: 'MEC, servicios de referencia en autismo (PDF, marzo de 2026)',
        url: 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-03/Caja%203_Servicios%20de%20referencia.pdf',
      },
    ],
  },
  {
    slug: 'encuentro-tea',
    name: 'Encuentro TEA',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Asociación de madres, padres, familiares y amigos de personas autistas que defiende sus derechos.',
    about: ['Existe desde 2011.', 'Trabaja por la inclusión, la salud, el trabajo y la vivienda.'],
    offers: ['Encuentro entre familias', 'Defensa de derechos'],
    access: ['Llamar o escribir.'],
    places: [
      {
        address: 'Bvar. Artigas 1569',
        city: 'Montevideo',
        department: 'Montevideo',
        note: 'Funciona en el local del Sindicato Médico del Uruguay',
      },
    ],
    phones: [
      {
        number: '094 261 765',
      },
      {
        number: '099 245 497',
      },
    ],
    mail: 'encuentrotea1@gmail.com',
    unknowns: ['Días de reunión', 'Precio'],
    caveat: 'Los teléfonos y la dirección están en la lista del MEC de marzo de 2026. Lo demás es de una ficha de 2021.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MEC, servicios de referencia en autismo (PDF, marzo de 2026)',
        url: 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-03/Caja%203_Servicios%20de%20referencia.pdf',
      },
      {
        name: 'Mapeo de la Sociedad Civil: Encuentro TEA',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-civil-encuentro-trastornos-del-espectro-autista/',
      },
    ],
  },
  {
    slug: 'afauco-costa-de-canelones',
    name: 'AFAUCO: familias de personas con autismo de la Costa',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Asociación de Ciudad de la Costa donde familias de personas autistas comparten experiencias y se apoyan.',
    about: ['Existe desde 2012.'],
    offers: ['Encuentro y apoyo entre familias'],
    access: ['Llamar o escribir.'],
    places: [
      {
        city: 'Ciudad de la Costa',
        department: 'Canelones',
      },
    ],
    phones: [
      {
        number: '4375 6822',
      },
      {
        number: '099 258 113',
      },
    ],
    mail: 'afauco@gmail.com',
    unknowns: ['Dirección', 'Días de reunión', 'Precio'],
    caveat:
      'Los datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha es de noviembre de 2023.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: AFAUCO',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-de-familias-de-personas-con-autismo-unidas-de-la-costa/',
      },
    ],
  },
  {
    slug: 'acatu-pando',
    name: 'ACATU: Asociación Canaria de Autismo y TGD',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes', 'familias'],
    summary: 'Centro de Pando que atiende a niños y jóvenes autistas y trabaja con sus familias.',
    about: ['Existe desde 2006.'],
    offers: ['Atención a niños y jóvenes', 'Trabajo con las familias'],
    access: ['Llamar o escribir.'],
    places: [
      {
        address: 'Independencia 709',
        city: 'Pando',
        department: 'Canelones',
      },
    ],
    phones: [
      {
        number: '097 080 237',
      },
    ],
    mail: 'centroeducativoacatu@gmail.com',
    site: 'https://www.facebook.com/acatu.centroeducativo/',
    unknowns: ['Precio y convenios', 'Edades que recibe', 'Horario'],
    caveat:
      'Los datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha es de julio de 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: ACATU',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-canaria-de-autismo-y-tgd-uruguay/',
      },
    ],
  },
  {
    slug: 'ampau-florecer',
    name: 'AMPAU Florecer',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Asociación de madres y padres de San José con un centro para personas autistas.',
    about: ['Existe desde 2001.', 'Combina lo terapéutico y lo educativo.'],
    offers: ['Centro para personas autistas'],
    access: ['Llamar o escribir.'],
    places: [
      {
        address: 'Dr. Luis Alberto de Herrera 224',
        city: 'San José de Mayo',
        department: 'San José',
      },
    ],
    phones: [
      {
        number: '4343 1370',
      },
    ],
    mail: 'ampauflorecersj@gmail.com',
    site: 'https://www.facebook.com/ampau.florecer/about/',
    unknowns: ['Edades que recibe', 'Precio y convenios', 'Horario'],
    caveat:
      'Los datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha es de enero de 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Mapeo de la Sociedad Civil: AMPAU Florecer',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-maragata-de-padres-de-autistas/',
      },
    ],
  },
  {
    slug: 'atatea-tacuarembo',
    name: 'ATATEA: Asociación Tacuaremboense del TEA',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes', 'familias'],
    summary: 'Asociación de Tacuarembó que apoya y orienta a niños y adolescentes autistas y a sus familias.',
    about: ['Existe desde 2014.'],
    offers: ['Orientación y apoyo a familias', 'Cursos y charlas'],
    access: ['Llamar o escribir.'],
    places: [
      {
        address: 'Generales Flores 490',
        city: 'Tacuarembó',
        department: 'Tacuarembó',
      },
    ],
    phones: [
      {
        number: '092 307 730',
        note: 'Es el que figura en su página de Facebook',
      },
      {
        number: '4634 4965',
        note: 'De una ficha de 2020',
      },
    ],
    mail: 'atatea.uy@gmail.com',
    site: 'https://web.facebook.com/atatea2014/',
    unknowns: ['Si el centro de atención que se proponía crear funciona', 'Precio', 'Horario'],
    caveat:
      'Su página de Facebook seguía activa en diciembre de 2026, con este celular, esta dirección y este correo. En 2022 contaron que iban a arreglar otro local en el barrio Ferrocarril: preguntá dónde atienden antes de ir.',
    checkedOn: '2026-12-25',
    sources: [
      {
        name: 'ATATEA en Facebook',
        url: 'https://www.facebook.com/atatea2014/',
      },
      {
        name: 'Radio Tabaré, campaña de ATATEA (2022)',
        url: 'https://www.radiotabare.com.uy/tacuarembo-campana-de-atatea-2022/',
      },
      {
        name: 'Mapeo de la Sociedad Civil: ATATEA',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-tacuaremboense-del-trastorno-del-espectro-autista/',
      },
    ],
  },
  {
    slug: 'centea-uruguay',
    name: 'CENTEA Uruguay',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Asociación de familiares y amigos que trabaja para crear un hogar con apoyos para personas autistas.',
    about: ['Busca que puedan aprender a vivir con más autonomía y ejercer sus derechos.'],
    offers: ['Inclusión y defensa de derechos'],
    access: ['Llamar o escribir.'],
    places: [
      {
        address: 'Emancipación 4379 bis',
        city: 'Montevideo',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '099 423 789',
      },
    ],
    mail: 'centeauruguay@gmail.com',
    unknowns: ['Si el hogar ya funciona', 'Horario', 'Precio'],
    caveat:
      'Teléfono, mail y dirección son de la lista del MEC de marzo de 2026. La ficha del Mapeo de la Sociedad Civil da el teléfono y el mail de otra institución.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MEC, servicios de referencia en autismo (PDF, marzo de 2026)',
        url: 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-03/Caja%203_Servicios%20de%20referencia.pdf',
      },
      {
        name: 'Mapeo de la Sociedad Civil: CENTEA',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/centea-uruguay/',
      },
    ],
  },
  {
    slug: 'disfam-uruguay',
    name: 'Disfam Uruguay',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Sede uruguaya de una organización internacional de familias de personas con dislexia.',
    about: ['Impulsa una ley nacional de dislexia.', 'Hace reuniones con autoridades de la educación.'],
    offers: ['Información sobre dislexia', 'Gestiones por los derechos de las personas con dislexia'],
    access: ['Escribir por mail. Atiende preferentemente de lunes a jueves de tarde.'],
    places: [],
    phones: [],
    mail: 'uruguay@disfam.org',
    site: 'https://disfam.org/uruguay/',
    hours: 'Lunes a jueves de tarde',
    unknowns: ['Teléfono en Uruguay', 'Precio', 'Si organiza grupos o encuentros'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Disfam Uruguay',
        url: 'https://disfam.org/uruguay/',
      },
    ],
  },
  {
    slug: 'adap-paysandu',
    name: 'ADAP: Atención de Alzheimer Paysandú',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['mayores', 'familias'],
    summary: 'Centro diurno de Paysandú para personas con Alzheimer u otra demencia, con apoyo a sus familias.',
    about: ['Funciona desde octubre de 2005.', 'Trabajan voluntarios y profesionales.'],
    offers: ['Talleres de estimulación cognitiva, fisioterapia, música, plástica y yoga', 'Reuniones mensuales con familiares'],
    access: [
      'Llamar y pedir una entrevista.',
      'Llevar la recomendación del médico tratante, el neurólogo o el psiquiatra donde conste el diagnóstico.',
      'Piden las vacunas al día, de preferencia.',
    ],
    places: [
      {
        address: 'Washington 843',
        city: 'Paysandú',
        department: 'Paysandú',
        hours: 'Lunes a viernes de 15 a 17. En marzo, martes a jueves de 16 a 18',
      },
    ],
    phones: [
      {
        number: '098 848 395',
      },
    ],
    unknowns: [
      'Precio',
      'Si funciona en enero y febrero: la nota de febrero de 2026 dice que el año empieza en marzo',
      'Mail y página propia',
    ],
    caveat: 'Los datos son de la prensa local, de 2024 a 2026. No encontramos una página propia.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'El Telégrafo, ADAP se prepara para un nuevo año (febrero de 2026)',
        url: 'https://www.eltelegrafo.com/2026/02/adap-se-prepara-para-un-nuevo-ano-obras-de-accesibilidad-en-su-local/',
      },
      {
        name: 'El Telégrafo, 20 años de ADAP (diciembre de 2025)',
        url: 'https://www.eltelegrafo.com/2025/12/reconocimiento-por-los-20-anos-de-adap-piden-impulsar-plan-nacional-de-demencia/',
      },
      {
        name: 'El Telégrafo, encuentro sobre Alzheimer (septiembre de 2024)',
        url: 'https://www.eltelegrafo.com/2024/09/encuentro-sobre-alzheimer-se-vivio-en-la-sociedad-suiza-de-paysandu/',
      },
    ],
  },
  {
    slug: 'grupo-alzheimer-salto',
    name: 'Grupo Alzheimer Salto',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Grupo voluntario y gratuito de Salto para familiares y cuidadores de personas con Alzheimer u otras demencias.',
    about: ['En 2026 la prensa local contó que funciona desde hace casi cinco años.', 'No hace falta ser parte del grupo para ir.'],
    offers: ['Acompañamiento y orientación', 'Espacio de apoyo psicológico cada quince días', 'Talleres para quienes cuidan'],
    access: ['Ir a la sede o al espacio de apoyo psicológico.'],
    free: true,
    places: [
      {
        name: 'Sede',
        address: 'Zorrilla 93',
        city: 'Salto',
        department: 'Salto',
      },
      {
        name: 'Espacio Conecta',
        address: 'Sarandí 100',
        city: 'Salto',
        department: 'Salto',
        note: 'Apoyo psicológico cada quince días',
      },
    ],
    phones: [],
    unknowns: ['Teléfono', 'Días y horario', 'Fechas del espacio de apoyo psicológico'],
    caveat: 'Los datos son de la prensa de Salto, de junio a diciembre de 2026. No encontramos una página propia ni un teléfono.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'El Pueblo de Salto, Grupo Alzheimer Salto (diciembre de 2026)',
        url: 'https://elpueblodigital.uy/grupo-alzheimer-salto-jornada-derechos/',
      },
      {
        name: 'La Prensa de Salto, Alzheimer Salto (septiembre de 2026)',
        url: 'https://laprensa.com.uy/informaci%C3%B3n/locales/alzheimer-salto-brinda-apoyo-gratuito-a-familiares-y-cuidadores-de-personas-con-demencia',
      },
      {
        name: 'El Pueblo de Salto, taller para quienes cuidan (junio de 2026)',
        url: 'https://elpueblodigital.uy/cuidarse-para-cuidar-una-jornada-para-comprender-y-acompanar-el-alzheimer/',
      },
    ],
  },
  {
    slug: 'centro-demencias-san-carlos',
    name: 'Centro de apoyo a personas con demencia de San Carlos',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['mayores', 'familias'],
    summary: 'Centro de San Carlos, en Maldonado, para personas con Alzheimer u otra demencia y sus familias.',
    about: [
      'Lo creó la asociación de jubilados de la enseñanza de San Carlos (AFUJE).',
      'En abril de 2026, en la Junta Departamental de Maldonado, dijeron que funciona como centro diurno y de apoyo a las familias.',
    ],
    offers: ['Centro diurno', 'Apoyo a familiares', 'Formación para cuidadores'],
    access: ['Llamar antes de ir.'],
    places: [
      {
        address: '25 de Agosto 775',
        city: 'San Carlos',
        department: 'Maldonado',
        note: 'Es la dirección de la asociación, en publicaciones de 2015 y 2019',
      },
    ],
    phones: [
      {
        number: '4266 3636',
      },
    ],
    mail: 'afujesancarlos@hotmail.com',
    unknowns: [
      'Horario',
      'Precio',
      'Requisitos para entrar',
      'Si el teléfono sigue siendo el mismo: la última vez que lo vimos publicado fue en 2019',
    ],
    caveat:
      'El teléfono y la dirección salen de una ficha de 2015 y de una nota local de 2019, que coinciden. Que el centro funciona lo dice el acta de la Junta de abril de 2026.',
    checkedOn: '2026-12-25',
    sources: [
      {
        name: 'JBC de Piriápolis, nota sobre la asociación (2019)',
        url: 'https://www.jbcdepiriapolis.com.uy/2019/05/maldonado-tuvo-por-primera-vez-una.html',
      },
      {
        name: 'Mapeo de la Sociedad Civil: AFUJE',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/asociacion-de-funcionarios-jubilados-de-la-ensenanza-de-san-carlos/',
      },
      {
        name: 'Junta Departamental de Maldonado, sesión del 7 de abril de 2026',
        url: 'https://juntamaldonado.gub.uy/index.php/documentos/versiones-taquigraficas/versiones-2026/sesion-ordinaria-07-de-abril-de-2026',
      },
    ],
  },
  {
    slug: 'era-en-abril-uruguay',
    name: 'Era en Abril Uruguay',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Acompaña a familias que perdieron un hijo durante el embarazo, en el parto o después de nacer.',
    about: [
      'Es parte de una fundación de Argentina y trabaja en Uruguay desde hace años.',
      'También orienta a familiares, amigos y empleadores que quieren saber cómo ayudar.',
    ],
    offers: ['Acompañamiento individual', 'Grupos de WhatsApp', 'Encuentros virtuales'],
    access: ['Escribir a la fundación, por correo o por el formulario de su página, y pedir el contacto de Montevideo.'],
    places: [],
    phones: [],
    mail: 'coordinadoraseea@gmail.com',
    site: 'https://www.eraenabril.org/',
    online: true,
    unknowns: [
      'Un teléfono o correo propio de Uruguay: la página nombra a una referente en Montevideo, pero no dice cómo ubicarla',
      'Precio',
      'Fechas de los encuentros',
    ],
    caveat:
      'Lo que hace en Uruguay lo contó un diario de Maldonado en octubre de 2026. El mail es el de la fundación en Argentina, de una página de 2023.',
    checkedOn: '2026-12-25',
    sources: [
      {
        name: 'Diario La R, duelo perinatal (octubre de 2026)',
        url: 'https://grupormultimedio.com/duelo-perinatal-el-reclamo-por-un-acompanamiento-respetuoso-id208782/',
      },
      {
        name: 'Fundación Era en Abril, contacto',
        url: 'https://www.eraenabril.org/contacto-2/',
      },
    ],
  },
  {
    slug: 'namuy',
    name: 'Namuy: Nacimientos Múltiples Uruguay',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Red de familias de mellizos, gemelos, trillizos y más, para acompañarse en el embarazo, el posparto y la crianza.',
    about: [
      'Existe desde 2025.',
      'Comparte información sobre embarazo múltiple, puerperio, crianza y salud mental.',
      'Acompaña a familias de todo el país.',
    ],
    offers: ['Red de apoyo entre familias', 'Información y orientación'],
    access: ['Escribir o llamar.'],
    places: [
      {
        city: 'Montevideo',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '092 261 311',
      },
    ],
    mail: 'nacimientosmultiplesuruguay@gmail.com',
    site: 'https://www.namuy.org',
    unknowns: ['Precio', 'Si hay encuentros presenciales y dónde'],
    caveat:
      'Los datos los carga la organización en el Mapeo de la Sociedad Civil, un directorio que no es oficial. La ficha es de mayo de 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Namuy',
        url: 'https://www.namuy.org',
      },
      {
        name: 'Mapeo de la Sociedad Civil: Namuy',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/nacimientos-multiples-uruguay/',
      },
    ],
  },
];
