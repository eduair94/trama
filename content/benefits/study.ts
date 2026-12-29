import type { Benefit } from '@/lib/benefits';

export const STUDY: Benefit[] = [
  {
    slug: 'ajustes-en-escuela-liceo-utu',
    name: 'Ajustes para seguir en la escuela, el liceo o la UTU',
    area: 'estudio',
    where: [],
    summary:
      'Un centro educativo, público o privado, tiene que adaptar la forma de enseñar y de evaluar cuando una discapacidad pone una barrera, también si es mental.',
    mental:
      'Sí. El protocolo de 2025 incluye las deficiencias mentales de largo plazo. Pedir un diagnóstico como requisito previo figura como una forma de discriminación.',
    gives: ['Ajustes razonables: por ejemplo, cambiar el formato de una prueba.', 'Que no te nieguen la inscripción ni los apoyos.'],
    who: ['Estudiantes con discapacidad física, mental, intelectual o sensorial de largo plazo, en centros públicos y privados.'],
    papers: [
      'No te pueden exigir un diagnóstico como condición para hacer los ajustes. Si tenés un informe, puede ayudar a decidir cuáles.',
    ],
    steps: [
      'Pedí una reunión con la dirección y llevá por escrito qué necesita la o el estudiante.',
      'Acordá los ajustes y pedí una copia.',
      'Si no hay respuesta, consultá en el MIDES o en el Ministerio de Educación.',
      'Si hay discriminación, podés denunciar ante la Institución Nacional de Derechos Humanos.',
    ],
    time: 'Tenés hasta seis meses para denunciar, desde que supiste lo que pasó.',
    ifDenied: 'Primero se busca el diálogo con el centro. Después está la denuncia ante la Institución Nacional de Derechos Humanos.',
    phones: [
      {
        number: '1948',
        note: 'Institución Nacional de Derechos Humanos, opción 2',
      },
      {
        number: '2400 0302',
        note: 'MIDES, interno 6126',
      },
      {
        number: '1825',
        note: 'Ministerio de Educación y Cultura, interno 02205',
      },
    ],
    mail: 'educacioninclusiva@mides.gub.uy',
    link: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/Protocolo%20-%20GT%20Educaci%C3%B3n%20Inclusiva_1.pdf',
    unknowns: ['Reglas propias de Secundaria o UTU sobre faltas o tolerancias por salud mental: no encontramos una norma específica.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Protocolo de educación inclusiva, INDDHH, MEC y MIDES, 2025',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/Protocolo%20-%20GT%20Educaci%C3%B3n%20Inclusiva_1.pdf',
      },
      {
        name: 'DGES, Pautas de educación inclusiva 2025',
        url: 'https://www.dges.edu.uy/sites/default/files/PAUTAS%20EDUCACI%C3%93N%20INCLUSIVA%202025.pdf',
      },
    ],
  },
  {
    slug: 'ajustes-en-la-facultad',
    name: 'Ajustes para cursar y dar exámenes en la facultad o en magisterio',
    searchTitle: 'Ajustes en la facultad por salud mental: cómo pedirlos',
    area: 'estudio',
    where: [],
    summary:
      'Formación en Educación y varias facultades de la Universidad de la República adaptan cursos y exámenes por salud mental, cada una con su propio protocolo.',
    mental: 'Sí. Los protocolos de Ingeniería y de Formación en Educación nombran la salud mental.',
    gives: ['Cambios en la forma de cursar y de evaluar.'],
    who: [
      'Estudiantes de Formación en Educación (magisterio, profesorado) con trastornos de la salud mental.',
      'Facultad de Ingeniería: nombra ansiedad, fobia social y depresión.',
      'Facultad de Ciencias Económicas: nombra la discapacidad mental.',
      'Facultad de Humanidades: tiene un protocolo para situaciones de discapacidad.',
    ],
    papers: ['En Formación en Educación piden un certificado o diagnóstico. Si no lo tenés, lo pedís en tu prestador de salud.'],
    steps: [
      'Escribí a la unidad de apoyo a estudiantes de tu facultad o instituto y contá qué te cuesta.',
      'Pedí los ajustes antes del parcial o del examen.',
      'En Ingeniería se pide con un formulario en EVA.',
      'Guardá por escrito lo que acuerden.',
    ],
    phones: [],
    mail: 'uae@fhce.edu.uy',
    link: 'https://www.fing.edu.uy/es/node/45476',
    unknowns: ['Un protocolo para toda la Universidad: figura en estudio.', 'Qué hacen las demás facultades y las universidades privadas.'],
    caveat:
      'El correo es de la Facultad de Humanidades. El protocolo de Formación en Educación es de 2020 y pide diagnóstico. El protocolo nacional de 2025 cuenta ese pedido como discriminación cuando es un requisito previo.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Ingeniería, inscripción y apoyos',
        url: 'https://www.fing.edu.uy/es/node/45476',
      },
      {
        name: 'Consejo de Formación en Educación, protocolo 2020',
        url: 'https://cfe.edu.uy/images/stories/pdfs/comisiones/incluison_diversidad/2020/Protocolo_con_resolucion.pdf',
      },
      {
        name: 'Facultad de Ciencias Económicas, estrategias inclusivas',
        url: 'https://fcea.udelar.edu.uy/gestion-administrativa/protocolos/6667-protocolo-sobre-estrategias-inclusivas.html',
      },
      {
        name: 'Facultad de Humanidades, protocolo 2024',
        url: 'https://fhce.edu.uy/wp-content/uploads/2024/07/Protocolo-para-la-atencion-de-situaciones-de-discapacidad-2024.pdf',
      },
      {
        name: 'Protocolo de educación inclusiva 2025',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/Protocolo%20-%20GT%20Educaci%C3%B3n%20Inclusiva_1.pdf',
      },
    ],
  },
  {
    slug: 'bienestar-universitario-psicoterapia-medicamentos',
    name: 'Plata para psicoterapia y medicamentos en la Udelar',
    area: 'estudio',
    where: [],
    summary:
      'Bienestar Universitario ayuda a pagar psicoterapia, medicamentos y otros gastos de salud a estudiantes y funcionarios de la Universidad de la República.',
    mental: 'Sí. La psicoterapia es uno de los apoyos. La página no pide un diagnóstico determinado: mira la situación económica y social.',
    gives: [
      'Subsidio para psicoterapia.',
      'Subsidio para comprar medicamentos que tu prestador no cubre.',
      'Ayuda para estudios médicos, dentista y lentes.',
    ],
    who: ['Estudiantes de la Udelar.', 'Funcionarios con al menos 3 meses de vínculo.', 'Hacen un estudio de tu situación económica.'],
    papers: [
      'Para medicamentos: la orden médica, el presupuesto y la constancia de tu prestador de que no lo cubre.',
      'Comprobantes de ingresos.',
    ],
    steps: [
      'Completá el formulario cuando abran las postulaciones.',
      'Andá a la entrevista con Trabajo Social.',
      'Esperá la notificación.',
    ],
    time: 'En 2026 se pidió del 15 de febrero al 5 de mayo.',
    phones: [
      {
        number: '2408 5865',
        note: 'interno 131, lunes, miércoles y viernes de 9 a 11.30',
      },
    ],
    mail: 'inclusion@bienestar.udelar.edu.uy',
    link: 'https://bienestar.udelar.edu.uy/programa-de-inclusion-y-fortalecimiento-del-bienestar/',
    unknowns: ['Las fechas de 2027.'],
    caveat: 'Si te pasa algo que no podías prever fuera de fecha, escribí igual: la guía prevé una derivación.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Bienestar Universitario, Programa de inclusión',
        url: 'https://bienestar.udelar.edu.uy/programa-de-inclusion-y-fortalecimiento-del-bienestar/',
      },
      {
        name: 'Bienestar Universitario, guía 2026',
        url: 'https://bienestar.udelar.edu.uy/wp-content/uploads/sites/35/2026/03/Guia_inclusion_2026-vf.pdf',
      },
    ],
  },
  {
    slug: 'becas-udelar',
    name: 'Becas de la Udelar',
    area: 'estudio',
    where: [],
    summary:
      'Plata por mes, alojamiento, comedor o materiales para estudiantes de la Universidad de la República con dificultades económicas o familiares.',
    mental: 'La salud mental no es un requisito ni da prioridad escrita. La página habla de vulnerabilidades personales y familiares.',
    gives: [
      'Apoyo económico de 2 BPC por mes, de marzo a diciembre.',
      'Apoyo para alojamiento.',
      'Alimentación, materiales y computadora.',
    ],
    who: ['Estudiantes de la Udelar en situación de vulnerabilidad económica, familiar, social o personal.'],
    papers: ['Los que pida el formulario de becas.'],
    steps: [
      'Entrá a becas.udelar.edu.uy cuando abra la inscripción.',
      'Completá el formulario y contá toda tu situación, también los gastos de salud.',
    ],
    phones: [],
    link: 'https://bienestar.udelar.edu.uy/programa-becas/',
    unknowns: [
      'Las fechas de inscripción para 2027.',
      'Las reglas de la beca del Fondo de Solidaridad por salud: no abrimos una página oficial que lo diga.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Bienestar Universitario, Becas',
        url: 'https://bienestar.udelar.edu.uy/programa-becas/',
      },
    ],
  },
];
