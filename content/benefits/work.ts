import type { Benefit } from '@/lib/benefits';

export const WORK: Benefit[] = [
  {
    slug: 'seguro-de-desempleo-y-salud-mental',
    name: 'Subsidio por desempleo si te enfermás',
    area: 'trabajo',
    where: [],
    summary: 'El seguro de paro cubre a quien perdió el trabajo sin quererlo. No se puede cobrar junto con el subsidio por enfermedad.',
    mental:
      'No nombra la salud mental. Si estás en el seguro de paro y te enfermás, conservás la asistencia médica, pero no pasás a cobrar enfermedad.',
    gives: [
      'Un pago mensual por tiempo limitado, calculado sobre tu sueldo.',
      'Un 20 % más si estás casado o en concubinato registrado, o si tenés menores o personas con discapacidad a cargo.',
    ],
    who: [
      'Trabajadores mensuales con 180 días en planilla en los últimos 12 meses.',
      'Personas despedidas, suspendidas o con reducción de trabajo.',
      'No lo cobra quien renuncia, quien ya está jubilado ni quien fue despedido por razones disciplinarias.',
    ],
    papers: ['Cédula de identidad.'],
    steps: [
      'Antes de renunciar, hablá con tu médico: si renunciás, perdés el seguro de paro y se corta el subsidio por enfermedad.',
      'Si te despiden, pedí el subsidio en el BPS. El plazo es de 30 días.',
      'Si cobrás pensión por invalidez, avisá: el seguro de paro cuenta como ingreso por trabajo para el tope de 3 pensiones.',
    ],
    ifDenied:
      'Pedí la resolución por escrito y presentá el recurso de revocación dentro de los 10 días hábiles de la notificación. La guía con el psiquiatra explica cómo.',
    phones: [
      {
        number: '0800 1997',
        note: 'BPS, desde teléfono fijo, lunes a viernes de 8 a 18',
      },
      {
        number: '*1997',
        note: 'BPS, desde celular',
      },
    ],
    link: 'https://www.bps.gub.uy/bps/file/24264/1/prestaciones.pdf',
    unknowns: [],
    caveat: 'Si estás certificado cuando te despiden, consultá antes de pedir el seguro de paro: puede corresponder indemnización doble.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, manual de prestaciones 2026',
        url: 'https://www.bps.gub.uy/bps/file/24264/1/prestaciones.pdf',
      },
      {
        name: 'IMPO, Decreto-Ley 14.407, seguro por enfermedad',
        url: 'https://www.impo.com.uy/bases/decretos-ley/14407-1975',
      },
    ],
  },
  {
    slug: 'licencia-medica-de-funcionarios-publicos',
    name: 'Licencia médica de funcionarios públicos',
    area: 'trabajo',
    where: [],
    summary:
      'En la Administración Central, las enfermedades de salud mental que fije la reglamentación se pagan al 100 % desde el primer día. Lo dice una ley que rige desde 2026.',
    mental:
      'La ley nombra las enfermedades de salud mental, pero deja a la reglamentación decir cuáles. No des por hecho que cualquier diagnóstico entra.',
    gives: [
      '12 días de licencia por enfermedad al año con el sueldo completo.',
      'Desde el día 13, el 75 % del salario.',
      'El 100 % desde el primer día en las enfermedades de salud mental que fije la reglamentación.',
      'El 100 % mientras estás internado, en hospital o en tu casa, y hasta 7 días de convalecencia después de una internación hospitalaria.',
    ],
    who: [
      'Presupuestados y contratados de la Administración Central y de otros organismos que nombra la ley.',
      'No entran los entes autónomos. Ellos y las intendencias pueden sumarse.',
    ],
    papers: ['Certificado médico de tu prestador de salud.'],
    steps: [
      'Consultá con un médico de tu prestador. El certificado va al BPS por sistema.',
      'Preguntá en Recursos Humanos si tu organismo está en este régimen y qué enfermedades de salud mental cubre el 100 %.',
      'Si te descuentan, pedí por escrito la explicación.',
    ],
    ifDenied: 'Reclamá por escrito en tu organismo. Si hay una resolución, tenés 10 días hábiles para recurrir.',
    phones: [],
    link: 'https://www.impo.com.uy/bases/leyes/20075-2022',
    unknowns: ['No encontramos la reglamentación de 2026 que dice qué enfermedades de salud mental se pagan al 100 %.'],
    caveat: 'Si las licencias pasan de 30 días en 12 meses o de 50 en 24 meses, tu organismo pide un dictamen médico.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 20.075, licencia médica de funcionarios públicos',
        url: 'https://www.impo.com.uy/bases/leyes/20075-2022',
      },
      {
        name: 'IMPO, Ley 16.104, licencias de funcionarios públicos',
        url: 'https://www.impo.com.uy/bases/leyes/16104-1990',
      },
    ],
  },
  {
    slug: 'policias-incapacidad',
    name: 'Policías: tareas compatibles, subsidio y retiro por incapacidad',
    searchTitle: 'Policías: subsidio y retiro por incapacidad',
    area: 'trabajo',
    where: [],
    summary:
      'La junta médica del Ministerio del Interior dice si podés seguir en la función, pasar a otras tareas, o cobrar un subsidio o un retiro.',
    mental: 'La norma habla de aptitud para la función policial y no nombra diagnósticos.',
    gives: [
      'Cambio a tareas compatibles con tu salud, si es posible.',
      'Subsidio transitorio por incapacidad parcial.',
      'Retiro por incapacidad total.',
    ],
    who: [
      'Personal policial.',
      'Retiro por incapacidad total: 2 años de servicios, o 6 meses hasta los 25 años. Si la causa es el trabajo, no se pide un mínimo.',
    ],
    papers: ['Documentación médica de tu tratamiento, para la junta médica.'],
    steps: [
      'Consultá en Sanidad Policial y contá que hoy no podés cumplir la función.',
      'Antes de la junta, pedile a tu psiquiatra un informe sobre qué tareas podés hacer y cuáles no.',
      'En la junta, preguntá por las tareas compatibles.',
      'Si dicen que no sos apto para ningún trabajo, pueden pedir la intervención del BPS.',
    ],
    ifDenied: 'Pedí el dictamen por escrito y consultá con un abogado qué recurso corresponde antes de que pasen 10 días hábiles.',
    phones: [],
    link: 'https://www.impo.com.uy/bases/decretos/230-2023',
    unknowns: ['No encontramos una página de trámite con papeles, plazos o contacto.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 230/023, incapacidad y subsidio transitorio',
        url: 'https://www.impo.com.uy/bases/decretos/230-2023',
      },
      {
        name: 'IMPO, Ley 18.405, retiros policiales',
        url: 'https://www.impo.com.uy/bases/leyes/18405-2008',
      },
    ],
  },
  {
    slug: 'militares-incapacidad',
    name: 'Militares: subsidio y retiro por incapacidad',
    area: 'trabajo',
    where: [],
    summary: 'La ley de retiros militares nombra la incapacidad mental. La constata una junta médica de Sanidad de las Fuerzas Armadas.',
    mental: 'La ley dice incapacidad física o mental. El baremo es el de las actividades del BPS.',
    gives: [
      'Retiro por incapacidad.',
      'Subsidio transitorio por incapacidad parcial, por un máximo de 3 años.',
      'Seguir en la actividad militar, si la incapacidad es incompleta y así se resuelve.',
    ],
    who: ['Personal militar.', 'Retiro por incapacidad total: 2 años de servicios, o 6 meses hasta los 25 años.'],
    papers: ['Documentación médica de tu tratamiento, para la junta médica.'],
    steps: [
      'Consultá en Sanidad de las Fuerzas Armadas.',
      'Llevá un informe de tu psiquiatra a la junta.',
      'Pedí el dictamen por escrito.',
    ],
    ifDenied: 'Consultá con un abogado qué recurso corresponde antes de que pasen 10 días hábiles.',
    phones: [],
    link: 'https://www.impo.com.uy/bases/leyes/19695-2018',
    unknowns: ['No encontramos una página de trámite con papeles, plazos o contacto.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 19.695, retiros militares',
        url: 'https://www.impo.com.uy/bases/leyes/19695-2018',
      },
    ],
  },
  {
    slug: 'salud-mental-y-enfermedad-profesional',
    name: 'Salud mental por el trabajo: BPS sí, Banco de Seguros no',
    area: 'trabajo',
    where: [],
    summary:
      'Los trastornos mentales están fuera de la lista oficial de enfermedades profesionales. Si el trabajo te enfermó, la licencia va por el BPS como enfermedad común.',
    mental: 'El decreto de 2011 los excluye por el momento, porque no ve condiciones técnicas para determinar si la causa es el trabajo.',
    gives: ['La licencia por enfermedad del BPS, si cumplís sus requisitos.'],
    who: ['Trabajadores que se enferman por estrés, acoso u otra situación laboral.'],
    papers: ['Los del subsidio por enfermedad.'],
    steps: [
      'Consultá en tu prestador de salud y contá qué pasa en el trabajo.',
      'Guardá mails, mensajes y notas.',
      'Si hay acoso o malas condiciones, consultá en la Inspección General del Trabajo.',
    ],
    ifDenied: 'Si el Banco de Seguros rechaza el caso, llevá el rechazo al BPS para que ingresen la certificación.',
    phones: [
      {
        number: '0800 7171',
        note: 'Inspección General del Trabajo',
      },
    ],
    mail: 'inspecciondetrabajo@mtss.gub.uy',
    link: 'https://www.impo.com.uy/bases/decretos/210-2011',
    unknowns: ['No verificamos si un reclamo judicial por daños puede prosperar. Consultá con un abogado laboral.'],
    caveat: 'El teléfono y el correo de la Inspección salen de un folleto de 2021.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 210/011, enfermedades profesionales',
        url: 'https://www.impo.com.uy/bases/decretos/210-2011',
      },
      {
        name: 'BPS, subsidio por enfermedad',
        url: 'https://www.bps.gub.uy/4774/subsidio-por-enfermedad.html',
      },
      {
        name: 'MTSS y BPS, folleto sobre trabajo y discapacidad',
        url: 'https://www.bps.gub.uy/bps/file/18527/2/folleto-accesible.pdf',
      },
    ],
  },
  {
    slug: 'cupo-en-empleos-publicos',
    name: 'Cupo en empleos públicos',
    area: 'trabajo',
    where: [],
    summary: 'El Estado tiene que llenar al menos el 4 % de sus vacantes con personas con discapacidad.',
    mental:
      'La ley incluye las deficiencias mentales de largo plazo. El diagnóstico solo no alcanza: tiene que haber una valoración que diga que hay discapacidad.',
    gives: ['Puestos reservados en los llamados públicos.', 'Adaptaciones en el puesto.'],
    who: ['Personas inscriptas en el Registro Nacional de Personas con Discapacidad que cumplan el perfil del cargo.'],
    papers: ['Constancia del Registro Nacional de Personas con Discapacidad.', 'Los papeles de cada llamado.'],
    steps: [
      'Inscribite en el registro del MIDES.',
      'Buscá en Uruguay Concursa con el filtro «Personas con discapacidad (Art. 49 Ley N° 18.651)».',
      'Si quedás, pedí las adaptaciones que necesites.',
    ],
    ifDenied:
      'Si te dejaron afuera, pedí la resolución del llamado por escrito. Podés recurrir en 10 días hábiles o consultar en la INDDHH.',
    phones: [
      {
        number: '2400 0302',
        note: 'MIDES, registro, interno 6113',
      },
    ],
    mail: 'registrodiscapacidad@mides.gub.uy',
    link: 'https://www.impo.com.uy/bases/leyes/18651-2010',
    unknowns: [],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 18.651, personas con discapacidad',
        url: 'https://www.impo.com.uy/bases/leyes/18651-2010',
      },
      {
        name: 'MIDES, inscripción en el registro',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/inscripcion-registro-nacional-personas-discapacidad-se-realizara-unicamente',
      },
    ],
  },
  {
    slug: 'cupo-en-empresas-privadas',
    name: 'Cupo y apoyos en empresas privadas',
    area: 'trabajo',
    where: [],
    summary: 'Las empresas con 25 trabajadores permanentes o más tienen que contratar personas con discapacidad cuando toman gente nueva.',
    mental: 'Usa la definición de discapacidad de la ley, que incluye las deficiencias mentales de largo plazo.',
    gives: [
      'Una cuota del 4 % en los ingresos nuevos.',
      'Adaptaciones en el puesto y apoyos, como un compañero de referencia.',
      'Un operador laboral gratis, si el MIDES ve que hace falta.',
      'Si te despiden sin una causa razonable, 6 meses de sueldo más la indemnización legal.',
      'Para la empresa: paga una parte de los aportes patronales jubilatorios los primeros 3 años.',
    ],
    who: ['Personas inscriptas en el Registro Nacional de Personas con Discapacidad que cumplan las condiciones del cargo.'],
    papers: ['Constancia del Registro Nacional de Personas con Discapacidad.'],
    steps: [
      'Inscribite en el registro del MIDES.',
      'Pedí la entrevista de orientación laboral del MIDES.',
      'Al entrar, acordá por escrito los apoyos: horarios, pausas, tareas, lugar tranquilo.',
      'Si la empresa no cumple, consultá en la Inspección General del Trabajo.',
    ],
    ifDenied: 'Consultá en la Inspección General del Trabajo.',
    phones: [
      {
        number: '2400 0302',
        note: 'MIDES, empleo, internos 6151, 6152 y 6153',
      },
      {
        number: '0800 7171',
        note: 'Inspección General del Trabajo',
      },
    ],
    mail: 'empleodiscapacidad@mides.gub.uy',
    link: 'https://www.impo.com.uy/bases/leyes/19691-2018',
    unknowns: [],
    caveat: 'La protección ante el despido es para quien entró por esta ley. El teléfono de la Inspección sale de un folleto de 2021.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 19.691, empleo privado y discapacidad',
        url: 'https://www.impo.com.uy/bases/leyes/19691-2018',
      },
      {
        name: 'IMPO, Decreto 73/019, empleo privado y discapacidad',
        url: 'https://www.impo.com.uy/bases/decretos/73-2019',
      },
      {
        name: 'MTSS y BPS, folleto sobre trabajo y discapacidad',
        url: 'https://www.bps.gub.uy/bps/file/18527/2/folleto-accesible.pdf',
      },
      {
        name: 'MIDES, apoyo a la inclusión laboral',
        url: 'https://guiaderecursos.mides.gub.uy/56977/entrevista-de-orientacion-laboral',
      },
    ],
  },
  {
    slug: 'licencia-sin-sueldo-por-discapacidad',
    name: 'Licencia sin sueldo por discapacidad',
    area: 'trabajo',
    where: [],
    summary: 'Hasta 3 meses al año sin sueldo, sin perder el trabajo, por un motivo ligado a la discapacidad.',
    mental: 'No nombra la salud mental. El motivo tiene que estar directamente relacionado con la discapacidad.',
    gives: ['Hasta 3 meses al año, juntos o separados.', 'Se suma a la licencia anual y a la licencia por enfermedad.'],
    who: ['Trabajadores comprendidos en la Ley 19.691, de empleo privado de personas con discapacidad.'],
    papers: [
      'Cédula de identidad.',
      'Constancia del Registro Nacional de Personas con Discapacidad.',
      'Historia clínica con documentación de los últimos 2 años.',
      'Documentación que explique el motivo de la licencia.',
      'Certificado del BPS, sector Evaluación de Incapacidad.',
    ],
    steps: [
      'Pedí el certificado en el BPS con esos papeles.',
      'Avisale a la empresa con 48 horas de anticipación como mínimo, con el certificado.',
    ],
    ifDenied: 'Consultá en la Inspección General del Trabajo.',
    phones: [
      {
        number: '0800 7171',
        note: 'Inspección General del Trabajo',
      },
    ],
    link: 'https://www.impo.com.uy/bases/leyes/19691-2018',
    unknowns: ['No verificamos si alcanza a quien ya trabajaba en la empresa antes de inscribirse en el registro.'],
    caveat: 'Si trabajaste menos de un año, los días son proporcionales. El teléfono sale de un folleto de 2021.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 19.691, empleo privado y discapacidad',
        url: 'https://www.impo.com.uy/bases/leyes/19691-2018',
      },
      {
        name: 'IMPO, Decreto 73/019, empleo privado y discapacidad',
        url: 'https://www.impo.com.uy/bases/decretos/73-2019',
      },
      {
        name: 'MTSS y BPS, folleto sobre trabajo y discapacidad',
        url: 'https://www.bps.gub.uy/bps/file/18527/2/folleto-accesible.pdf',
      },
    ],
  },
  {
    slug: 'registro-de-personas-con-discapacidad',
    name: 'Registro y valoración de discapacidad del MIDES',
    area: 'trabajo',
    where: [],
    summary: 'La constancia que piden los cupos de empleo y varios servicios. Es gratis y no vence.',
    mental: 'No pide un diagnóstico determinado. Mira un informe médico, uno social y una entrevista.',
    gives: [
      'Una constancia de discapacidad.',
      'Acceso a los cupos de empleo y a la orientación laboral del MIDES.',
      'Acceso a otros servicios que piden la valoración.',
    ],
    who: ['Personas de 15 años o más que el MIDES valore en situación de discapacidad: leve, moderada, severa o muy severa.'],
    papers: ['Informe Biomédico Funcional.', 'Informe de Redes Sociales Apoyos.', 'Declaración jurada.'],
    steps: [
      'Bajá los formularios de la web del MIDES.',
      'Llevale el informe biomédico funcional a tu médico para que lo complete.',
      'Subí todo a la web del MIDES. No pongas tildes en los nombres de los archivos: el sistema no los acepta.',
      'Hacé la entrevista de valoración. Si vivís en el interior, es por videollamada.',
      'Descargá la constancia.',
    ],
    cost: 'Gratis.',
    ifDenied: 'Si el resultado fue sin discapacidad, podés pedir otra valoración a partir de los 6 meses.',
    phones: [
      {
        number: '2400 0302',
        note: 'MIDES, registro, interno 6113',
      },
    ],
    mail: 'registrodiscapacidad@mides.gub.uy',
    link: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/valoracion-discapacidad',
    unknowns: ['No encontramos cuánto demora la valoración.'],
    caveat: 'No sirve para cobrar la pensión del BPS: el BPS hace su propia evaluación. Tampoco te hace perder la que ya cobrás.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, valoración de discapacidad',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/valoracion-discapacidad',
      },
      {
        name: 'MIDES, preguntas frecuentes sobre discapacidad',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/preguntas-frecuentes',
      },
      {
        name: 'MIDES, inscripción en el registro',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/noticias/inscripcion-registro-nacional-personas-discapacidad-se-realizara-unicamente',
      },
    ],
  },
  {
    slug: 'orientacion-laboral-del-mides',
    name: 'Orientación laboral del MIDES',
    area: 'trabajo',
    where: [],
    summary: 'Una entrevista para armar tu perfil y conectarte con cursos y trabajos.',
    mental: 'Es para personas con discapacidad en general. No nombra la salud mental.',
    gives: [
      'Perfil laboral.',
      'Derivación a programas de empleo y capacitación.',
      'Acompañamiento los primeros 3 meses, si conseguís trabajo.',
    ],
    who: ['Mayores de 15 años inscriptos en el Registro Nacional de Personas con Discapacidad.'],
    papers: ['Cédula de identidad.', 'Inscripción en el registro.'],
    steps: [
      'Pedí la entrevista por correo a empleodiscapacidad@mides.gub.uy. Hoy es la única forma.',
      'Esperá el llamado: respetan el orden de inscripción.',
      'Contá en la entrevista qué te ayuda a trabajar y qué te lo complica.',
    ],
    time: 'No informa el tiempo de espera.',
    cost: 'Gratis.',
    ifDenied: 'Si no te llaman, escribí al correo del programa.',
    phones: [
      {
        number: '2400 0302',
        note: 'MIDES, internos 6151, 6152, 6153 y 6154',
      },
      {
        number: '091 512 419',
        note: 'WhatsApp',
      },
    ],
    mail: 'empleodiscapacidad@mides.gub.uy',
    link: 'https://www.gub.uy/tramites/solicitud-entrevista-orientacion-laboral',
    unknowns: [],
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'MIDES, entrevista de orientación laboral',
        url: 'https://www.gub.uy/tramites/solicitud-entrevista-orientacion-laboral',
      },
      {
        name: 'MIDES, apoyo a la inclusión laboral',
        url: 'https://guiaderecursos.mides.gub.uy/56977/entrevista-de-orientacion-laboral',
      },
    ],
  },
  {
    slug: 'subsidio-para-empresas-que-contratan',
    name: 'Subsidio a empresas que contratan personas con discapacidad',
    area: 'trabajo',
    where: [],
    summary:
      'Desde 2026, el Estado le paga a la empresa hasta el 80 % del sueldo si contrata a una persona con discapacidad sin trabajo. Vos no perdés la pensión por invalidez.',
    mental: 'No nombra la salud mental. Hay que tener la discapacidad reconocida.',
    gives: [
      'Para la empresa: hasta el 80 % de las retribuciones mensuales, por un tiempo limitado. El tope es de 3,7 BPC por contratación.',
      'Para vos: un contrato con todos los derechos y la pensión por invalidez durante todo el plazo.',
    ],
    who: [
      'Personas con discapacidad que están sin trabajo.',
      'Sirve cualquiera de estas pruebas: registro del MIDES, valoración del BPS para la pensión por invalidez, o tarjeta de transporte metropolitano por discapacidad.',
    ],
    papers: ['La constancia que tengas de las anteriores.'],
    steps: [
      'Contale a la empresa que existe este subsidio y pasale la Ley 20.506.',
      'Registrate en Integra Empleo, la plataforma del Ministerio de Trabajo, en «Personas».',
      'La empresa también se registra ahí y pide el subsidio.',
      'Si no estás en el registro, el decreto prevé que te deriven a la valoración.',
    ],
    time: 'En empresas de más de 19 trabajadores, hasta 12 meses. En las más chicas, hasta 18.',
    ifDenied: 'La solicitud es de la empresa. Si a vos te suspenden la pensión por ese contrato, llevá la ley al BPS y recurrí.',
    phones: [
      {
        number: '1928',
        note: 'Ministerio de Trabajo, interno 1911',
      },
    ],
    link: 'https://www.impo.com.uy/bases/leyes/20506-2026',
    unknowns: [],
    caveat: 'Reemplaza los subsidios de la Ley 19.973, que se derogaron. No se suma con los beneficios de la Ley 19.691.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'Integra Empleo, plataforma del Ministerio de Trabajo',
        url: 'https://www.integraempleo.gub.uy/home',
      },
      {
        name: 'IMPO, Ley 20.506, promoción del empleo',
        url: 'https://www.impo.com.uy/bases/leyes/20506-2026',
      },
      {
        name: 'IMPO, Decreto 276/026, promoción del empleo',
        url: 'https://www.impo.com.uy/bases/decretos/276-2026',
      },
      {
        name: 'IMPO, Ley 19.973, derogada en parte',
        url: 'https://www.impo.com.uy/bases/leyes/19973-2021',
      },
    ],
  },
];
