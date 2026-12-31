import type { Source } from '@/lib/processes';
import type { Service } from '@/lib/services';

/** Why the Comisión de Contralor carries a caveat: since when it did not work, and who was named to it. */
const COMMISSION_STOPPED: Source = {
  name: 'INDDHH, internaciones en salud mental, abril de 2026, página 11 (menciona muertes de personas internadas)',
  url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/Informe%20web%20notificaciones%20internaciones%20salud%20mental.pdf',
};
const COMMISSION_NAMED: Source = {
  name: 'Presidencia, designación de integrantes, marzo de 2026',
  url: 'https://www.gub.uy/presidencia/institucional/normativa/resolucion-sn026-designacion-para-integrar-comision-nacional-contralor',
};

export const INFORMACION: Service[] = [
  {
    slug: 'appia',
    name: 'APPIA: psicopatología y psiquiatría de la infancia y la adolescencia',
    searchTitle: 'APPIA Uruguay: teléfonos y dirección',
    kind: 'informacion',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Asociación de profesionales que trabajan con niños y adolescentes, con cursos y biblioteca.',
    about: [
      'Funciona en la Clínica de Psiquiatría Pediátrica del Pereira Rossell.',
      'No es un lugar de atención.',
      'En diciembre de 2026 su página avisaba que la sala de la biblioteca estaba suspendida por un tiempo.',
    ],
    offers: ['Biblioteca', 'Cursos'],
    access: [],
    professionals: ['Biblioteca especializada, con préstamo de libros y revistas.', 'Cursos y eventos sobre infancia y adolescencia.'],
    places: [
      {
        name: 'APPIA',
        address: 'Bvar. Artigas 1550, Clínica de Psiquiatría Pediátrica, planta alta',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2709 3219',
        note: 'Secretaría',
      },
      {
        number: '091 659 990',
        note: 'Secretaría y biblioteca, WhatsApp',
      },
      {
        number: '2708 4196',
        note: 'Biblioteca, lunes a viernes de 8.30 a 12',
      },
    ],
    mail: 'secretaria@appia.uy',
    site: 'https://appia.uy/',
    hours: 'Secretaría: lunes a viernes de 8.30 a 12.30, martes y jueves también de 15.15 a 18.15.',
    unknowns: ['Si quien no es socio puede usar la biblioteca'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'APPIA',
        url: 'https://appia.uy/',
      },
    ],
  },
  {
    slug: 'comision-contralor-salud-mental',
    name: 'Comisión Nacional de Contralor de la Atención en Salud Mental',
    searchTitle: 'Comisión de Contralor en Salud Mental: cómo denunciar',
    kind: 'informacion',
    runBy: 'publico',
    people: [],
    summary: 'Recibe denuncias sobre la atención en salud mental, en hospitales, residenciales y otros lugares. Es gratis.',
    about: [
      'Controla que se cumplan los derechos de la Ley de Salud Mental.',
      'Pueden denunciar usuarios, familiares y cualquier persona que conozca la situación de forma directa.',
      'Los prestadores tienen que avisarle de toda internación involuntaria dentro de las 24 horas.',
    ],
    offers: ['Denuncias en línea y en persona', 'Consultas por teléfono y correo'],
    access: [
      'En línea, con usuario gub.uy o identidad digital.',
      'En persona, con cédula vigente. No es obligatorio llevar documentos.',
      'En el interior, en las Direcciones Departamentales de Salud.',
    ],
    cost: 'Gratis.',
    free: true,
    professionals: ['Recibe las notificaciones de internación involuntaria y las de más de 45 días.'],
    places: [
      {
        name: 'Comisión Nacional de Contralor',
        address: '18 de Julio 2175, piso 1',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '1934',
        note: 'interno 6291',
      },
    ],
    mail: 'comisioncontralorsaludmental@msp.gub.uy',
    site: 'https://www.gub.uy/tramites/denuncia-atencion-salud-mental',
    hours: '9.15 a 14.30.',
    unknowns: ['Cuánto demora una denuncia'],
    caveat:
      'No funcionó desde agosto de 2025 hasta por lo menos marzo de 2026, cuando se nombró a nuevos integrantes. No encontramos si ya volvió a atender. La página del trámite se actualizó por última vez en diciembre de 2020.',
    checkedOn: '2026-12-27',
    sources: [
      COMMISSION_STOPPED,
      COMMISSION_NAMED,
      {
        name: 'gub.uy: denuncia sobre atención en salud mental',
        url: 'https://www.gub.uy/tramites/denuncia-atencion-salud-mental',
      },
      {
        name: 'IMPO: Ley 19.529 de Salud Mental',
        url: 'https://www.impo.com.uy/bases/leyes/19529-2017',
      },
    ],
  },
  {
    slug: 'coordinadora-de-psicologos',
    name: 'Coordinadora de Psicólogos del Uruguay',
    kind: 'informacion',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Gremio de los psicólogos, con código de ética, aranceles y guías publicados.',
    about: [
      'Integra la Comisión Nacional de Contralor de la Atención en Salud Mental para 2026-2029.',
      'Publica guías sobre prevención del suicidio y primeros auxilios psicológicos.',
      'No es un lugar de atención.',
    ],
    offers: ['Código de ética', 'Aranceles', 'Guías'],
    access: [],
    professionals: ['Cursos, conferencias y biblioteca.', 'Revista Psique e informes sobre suicidio.'],
    places: [
      {
        name: 'Coordinadora de Psicólogos del Uruguay',
        address: 'Ejido 1341, oficina 102, esquina 18 de Julio',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2908 1282',
      },
    ],
    site: 'https://www.psicologos.org.uy/',
    unknowns: ['Horario', 'Si ayudan a encontrar psicólogo'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Coordinadora de Psicólogos del Uruguay',
        url: 'https://www.psicologos.org.uy/',
      },
      {
        name: 'Coordinadora de Psicólogos: Comisión de Contralor',
        url: 'https://www.psicologos.org.uy/noticias/la-coordinadora-de-psicologos-del-uruguay-integra-la-comision-nacional-de-contralor-de-la-atencion-en-salud-mental-para-el-periodo-2026-2029/',
      },
    ],
  },
  {
    slug: 'impo-ley-de-salud-mental',
    name: 'IMPO: la Ley de Salud Mental en lenguaje claro',
    kind: 'informacion',
    runBy: 'publico',
    people: [],
    summary: 'Explicación oficial, en palabras simples, de la Ley de Salud Mental.',
    about: [
      'La publica IMPO, en su programa Lenguaje Ciudadano.',
      'Está en preguntas y respuestas: derechos, internación y controles.',
      'Se actualizó en enero de 2026.',
    ],
    offers: ['Explicación de la ley', 'Texto completo de la ley'],
    access: [],
    places: [],
    phones: [],
    site: 'https://www.impo.com.uy/salud-mental/',
    unknowns: [],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO: Ley de Salud Mental en lenguaje claro',
        url: 'https://www.impo.com.uy/salud-mental/',
      },
    ],
  },
  {
    slug: 'infotitulos-registro-profesionales',
    name: 'Infotítulos: registro de profesionales de la salud',
    searchTitle: 'Infotítulos: cómo ver si un médico tiene título',
    kind: 'informacion',
    runBy: 'publico',
    people: [],
    summary: 'Consulta gratuita del Ministerio de Salud Pública para ver los títulos de un profesional de la salud.',
    about: [
      'Muestra los títulos de grado y posgrado de profesionales de la salud.',
      'Conocer el nombre y la especialidad de quien te atiende es un derecho.',
    ],
    offers: ['Consulta de títulos por internet'],
    access: [
      'Entrá al formulario en línea. Alcanza con un dato: apellido, nombre, cédula o número de la Caja de Profesionales.',
      'El resultado muestra el nombre completo y los títulos registrados.',
      'Si no aparece, escribí a infotitulos@msp.gub.uy. Puede ser que su profesión todavía no esté en la aplicación.',
    ],
    cost: 'Gratis.',
    free: true,
    places: [],
    phones: [],
    mail: 'infotitulos@msp.gub.uy',
    site: 'https://www.gub.uy/tramites/infotitulos-consultas-registro-profesionales-salud',
    unknowns: ['Qué profesiones están cargadas hoy: la página nombra más que el manual'],
    caveat: 'Cómo buscar sale del manual del Ministerio, que no tiene fecha.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'gub.uy: Infotítulos',
        url: 'https://www.gub.uy/tramites/infotitulos-consultas-registro-profesionales-salud',
      },
      {
        name: 'MSP, manual de Infotítulos para la ciudadanía',
        url: 'https://docs.msp.gub.uy/MA-12011-001_Consultas_Infotitulos_Sobre_Formacion_Profesionales_Salud.pdf',
      },
    ],
  },
  {
    slug: 'inddhh',
    name: 'Institución Nacional de Derechos Humanos y Defensoría del Pueblo',
    searchTitle: 'INDDHH: teléfonos, dirección y cómo denunciar',
    kind: 'informacion',
    runBy: 'publico',
    people: [],
    summary: 'Recibe denuncias por violaciones de derechos humanos, también en la atención de salud mental.',
    about: [
      'Tiene un área de salud mental y visita las salas de internación.',
      'Los prestadores también le tienen que avisar de cada internación involuntaria.',
    ],
    offers: ['Denuncias por correo, teléfono o en persona'],
    access: ['Escribir, llamar o ir.'],
    professionals: ['Publica informes de sus visitas a salas de salud mental.'],
    places: [
      {
        name: 'INDDHH',
        address: 'Bvar. Artigas 1532',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '1948',
        note: 'opción 2 o interno 311, en horario de oficina',
      },
      {
        number: '091 364 764',
        note: 'fuera del horario de oficina',
      },
    ],
    mail: 'denuncias@inddhh.gub.uy',
    site: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/',
    hours: 'En persona, de lunes a viernes de 10 a 16.',
    unknowns: ['Cuánto demora una denuncia'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'INDDHH: vías de denuncia',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/comunicacion/comunicados/comunicado-ante-muertes-personas-problemas-salud-mental-hospital-clinicas',
      },
      {
        name: 'INDDHH: informe 143, salas de salud mental',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/143.%20Informe%20_IP_Salas%20SM_2024-02-07.pdf',
      },
      {
        name: 'IMPO: Ley 19.529 de Salud Mental',
        url: 'https://www.impo.com.uy/bases/leyes/19529-2017',
      },
    ],
  },
  {
    slug: 'msp-salud-mental',
    name: 'Página de salud mental del Ministerio de Salud Pública',
    kind: 'informacion',
    runBy: 'publico',
    people: [],
    summary: 'Explica qué atención psicológica tiene que darte tu prestador de salud, para quién es y en qué plazos.',
    about: [
      'Todos los prestadores del sistema de salud tienen que dar atención psicológica.',
      'Explica las tres modalidades, con cantidad de sesiones y quién puede pedirlas.',
      'Tiene enlaces a la ley, los decretos y los canales de denuncia.',
    ],
    offers: ['Prestaciones de salud mental', 'Normas y guías'],
    access: [],
    professionals: [
      'Guía de práctica clínica para el abordaje de la conducta suicida (2024).',
      'Guía de abordaje frente al riesgo suicida en adolescentes (2023).',
      'Protocolo de atención y seguimiento a personas con intento de autoeliminación.',
    ],
    places: [],
    phones: [],
    site: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
    unknowns: [],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MSP: prestaciones en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'MSP: guía clínica de conducta suicida',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/MSP_GUIA_CLINICA_CONDUCTA_SUICIDA_DIGITAL.pdf',
      },
      {
        name: 'MSP: guía sobre adolescentes',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/Gu%C3%ADa%20abordaje%20frente%20a%20riesgo%20suicida%20en%20adolescentes%20(web).pdf',
      },
      {
        name: 'MSP: protocolo de seguimiento',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2019-07/Protocolo%20IAE%20.pdf',
      },
    ],
  },
  {
    slug: 'sociedad-de-psiquiatria-del-uruguay',
    name: 'Sociedad de Psiquiatría del Uruguay: recursos para usuarios',
    kind: 'informacion',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Página de los psiquiatras del país con información, líneas de ayuda y trámites para usuarios y familias.',
    about: [
      'Junta teléfonos de ayuda, guías sobre depresión, alcohol y adolescencia, y redes de familiares.',
      'También enlaza trámites de discapacidad, cuidados y transporte de medicamentos.',
      'No es un lugar de atención.',
    ],
    offers: ['Guías y videos', 'Líneas de ayuda', 'Enlaces a trámites'],
    access: [],
    professionals: ['Publica la Revista de Psiquiatría del Uruguay.'],
    places: [
      {
        name: 'Sociedad de Psiquiatría del Uruguay',
        address: 'Lord Ponsonby 2430',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '091 690 062',
      },
      {
        number: '092 090 828',
      },
    ],
    mail: 'socpsiquiatria@spu.org.uy',
    site: 'https://www.spu.org.uy/usuarios',
    hours: '9 a 13.',
    unknowns: [],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Sociedad de Psiquiatría del Uruguay: usuarios',
        url: 'https://www.spu.org.uy/usuarios',
      },
    ],
  },
  {
    slug: 'farmacovigilancia-msp',
    name: 'Unidad de Farmacovigilancia del MSP',
    kind: 'informacion',
    runBy: 'publico',
    people: [],
    summary: 'Recibe avisos de efectos no deseados de medicamentos, también de los psiquiátricos.',
    about: [
      'Pueden avisar tanto el personal de salud como los usuarios.',
      'Los avisos sirven para que el uso de los medicamentos sea más seguro.',
      'No es una consulta médica. Si te sentís mal con un medicamento, hablá con tu médico o tu emergencia.',
    ],
    offers: ['Aviso en línea de reacciones adversas', 'Aviso de errores de medicación'],
    access: ['Completar el formulario en línea.'],
    professionals: [
      'La clozapina tiene farmacovigilancia activa: hay una declaración jurada para el médico tratante.',
      'Hay un manual para notificar reacciones y errores de medicación.',
    ],
    places: [],
    phones: [],
    mail: 'farmacovigilancia@msp.gub.uy',
    site: 'https://www.gub.uy/ministerio-salud-publica/unidad-farmaco-vigilancia',
    unknowns: ['Teléfono', 'Si responden a cada aviso'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MSP: Unidad de Farmacovigilancia',
        url: 'https://www.gub.uy/ministerio-salud-publica/unidad-farmaco-vigilancia',
      },
      {
        name: 'MSP: notificación de eventos adversos',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/notificacion-eventos-adversos-medicamentos',
      },
    ],
  },
  {
    slug: 'mec-educacion-inclusiva',
    name: 'Programa Educación Inclusiva del MEC',
    kind: 'informacion',
    runBy: 'publico',
    people: [],
    summary: 'Recibe y sigue casos de estudiantes a los que se excluye o se les niegan apoyos por discapacidad u otros motivos.',
    about: [
      'Es del Ministerio de Educación y Cultura.',
      'También asesora a instituciones y a cualquier persona sobre educación inclusiva.',
    ],
    offers: ['Orientación', 'Seguimiento de casos', 'Caja de herramientas sobre autismo'],
    access: ['Escribir contando qué pasó, en qué centro y qué respuesta te dieron.'],
    places: [
      {
        address: 'Magallanes 1328, planta baja',
        city: 'Montevideo',
        department: 'Montevideo',
      },
    ],
    phones: [],
    mail: 'educacion.inclusiva@mec.gub.uy',
    site: 'https://www.gub.uy/ministerio-educacion-cultura/edinclusiva',
    unknowns: [
      'Teléfono directo: la lista del MEC sólo da los internos 02205 y 02206',
      'Cuánto demora la respuesta',
      'Si su página nombra las dificultades de aprendizaje o el TDAH: habla de discapacidad y otros motivos',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MEC, Programa Educación Inclusiva',
        url: 'https://www.gub.uy/ministerio-educacion-cultura/edinclusiva',
      },
      {
        name: 'MEC, servicios de referencia en autismo (PDF, marzo de 2026)',
        url: 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-03/Caja%203_Servicios%20de%20referencia.pdf',
      },
    ],
  },
  {
    slug: 'proedu',
    name: 'ProEdu',
    kind: 'informacion',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Programa que asesora a familias que buscan una escuela o un liceo inclusivo y se encuentran con trabas.',
    about: ['Defiende el derecho de las personas con discapacidad a estudiar sin discriminación.'],
    offers: ['Asesoramiento a familias', 'Puente entre la familia y el centro educativo'],
    access: ['Escribir por mail.'],
    places: [],
    phones: [],
    mail: 'proedu@proeduinclusiva.org.uy',
    site: 'https://proeduinclusiva.org.uy/',
    unknowns: [
      'Precio',
      'Teléfono',
      'Si orienta a familias de todo el país',
      'Si toma casos de TDAH o dislexia sin certificado de discapacidad',
    ],
    caveat: 'Lo que hace con las familias lo dice la lista del MEC de marzo de 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'ProEdu',
        url: 'https://proeduinclusiva.org.uy/',
      },
      {
        name: 'MEC, servicios de referencia en autismo (PDF, marzo de 2026)',
        url: 'https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-03/Caja%203_Servicios%20de%20referencia.pdf',
      },
    ],
  },
];
