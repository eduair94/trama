import type { Benefit } from '@/lib/benefits';

export const MONEY: Benefit[] = [
  {
    slug: 'tarjeta-uruguay-social',
    name: 'Tarjeta Uruguay Social (TUS)',
    area: 'dinero',
    where: [],
    summary:
      'Una tarjeta con plata todos los meses para comprar alimentos, artículos de higiene y limpieza, ropa y supergás, para los hogares con más carencias.',
    mental: 'El diagnóstico no cuenta. Miran cómo vive el hogar y con cuánta plata.',
    gives: ['Dinero por mes en una tarjeta.', 'La TUS también abre la puerta a la tarifa rebajada de UTE y de OSE.'],
    who: ['Hogares en vulnerabilidad socioeconómica extrema. Lo mide el MIDES con el Índice de Carencias Críticas.'],
    papers: ['Cédula de todas las personas del hogar.', 'Los ingresos nominales de cada persona.'],
    steps: [
      'Pedí agenda en el MIDES o en el BPS.',
      'Andá con las cédulas. La entrevista lleva unos 45 minutos.',
      'En ese momento te dicen el resultado.',
      'Si te la dan, esperá el aviso para retirar la tarjeta.',
    ],
    time: 'La tarjeta demora entre uno y dos meses. Si no te la dan, podés volver a pedirla a los seis meses, o antes si te mudaste o cambió quién vive en tu casa.',
    ifDenied: 'Podés hacer una nueva declaración a los seis meses, o antes si cambió tu hogar o tu domicilio.',
    phones: [
      {
        number: '0800 7263',
        note: 'MIDES',
      },
      {
        number: '092 643 370',
        note: 'MIDES, WhatsApp',
      },
    ],
    link: 'https://www.gub.uy/ministerio-desarrollo-social/tramites-y-servicios/servicios/solicitar-asignaciones-familiares-del-plan-equidad-tarjeta-uruguay',
    unknowns: ['Los montos de 2026 en una página oficial.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, Cómo solicitar AFAM-PE, TUS y Asistencia a la Vejez',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/tramites-y-servicios/servicios/solicitar-asignaciones-familiares-del-plan-equidad-tarjeta-uruguay',
      },
      {
        name: 'MIDES, Tarjeta Uruguay Social',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/politicas-y-gestion/programas/tarjeta-uruguay-social',
      },
    ],
  },
  {
    slug: 'comedores-inda',
    name: 'Comedor gratis del INDA',
    area: 'dinero',
    where: [],
    summary:
      'El Instituto Nacional de Alimentación da comida en sus comedores a personas con pocos ingresos o que no pueden trabajar por su salud.',
    mental:
      'Para el comedor, el trámite pide un diagnóstico y si podés trabajar, sin nombrar enfermedades: no excluye la salud mental, pero tampoco la nombra. Ojo: el otro apoyo del INDA, para enfermos crónicos, tiene una lista cerrada y no incluye ninguna condición psiquiátrica.',
    gives: ['Comida en un comedor del Sistema Nacional de Comedores.'],
    who: [
      'Personas que muestran con papeles su situación económica.',
      'Si no podés trabajar por tu salud, el certificado médico lo tiene que decir.',
    ],
    papers: [
      'Cédula de todas las personas de tu casa.',
      'Certificado médico con el diagnóstico, que diga si no podés trabajar por un tiempo o de forma permanente.',
      'Constancia de que no tenés actividad.',
      'Ingresos y constancia de domicilio.',
    ],
    steps: [
      'Llamá al 0800 7263 y pedí agenda para la entrevista.',
      'Llevá los papeles.',
      'En la entrevista te dicen si te corresponde uno o más apoyos.',
    ],
    cost: 'No tiene costo.',
    phones: [
      {
        number: '0800 7263',
        note: 'Agenda para la entrevista',
      },
    ],
    link: 'https://www.gub.uy/tramites/solicitud-acceso-programa-inda',
    unknowns: ['Cuánto demora la entrevista.'],
    caveat: 'La página del trámite es de agosto de 2024.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, Solicitud de acceso a programa INDA',
        url: 'https://www.gub.uy/tramites/solicitud-acceso-programa-inda',
      },
      {
        name: 'Guía de recursos MIDES, Apoyo a Enfermos Crónicos',
        url: 'https://guiaderecursos.mides.gub.uy/63027/programa-de-apoyo-a-enfermos-cronicos',
      },
    ],
  },
  {
    slug: 'subsidio-por-enfermedad',
    name: 'Subsidio por enfermedad del BPS',
    area: 'dinero',
    where: [],
    summary:
      'Si no podés trabajar por una enfermedad y tenés un trabajo registrado, el BPS te paga una parte de lo que ganabas mientras dura la certificación.',
    mental:
      'La enfermedad psiquiátrica está incluida: el BPS habla de toda afección física o psiquiátrica que impida trabajar. Lo que cuenta es que hoy no puedas hacer tu tarea, no el diagnóstico solo.',
    gives: [
      'El 70 % de tus ingresos gravados, con un tope de $ 67.754 por mes en 2026, más la parte de aguinaldo.',
      'Se cobra desde el cuarto día de certificación. Si estás internado, en el sanatorio o en tu casa, desde el primer día.',
      'Dura hasta un año, con otro año de prórroga como máximo, o 2 años alternados dentro de los últimos 4 por la misma dolencia.',
      'Mientras estás certificado, y hasta 30 días después de volver, si te despiden la indemnización es el doble de la común. No corre si hubo notoria mala conducta o si la empresa prueba que el despido no tiene que ver con la enfermedad.',
      'La empresa puede pagarte un complemento hasta llegar al 100 %.',
    ],
    who: [
      'Trabajadores mensuales de la actividad privada con 3 meses de actividad en el último año.',
      'Jornaleros y destajistas con 75 jornales trabajados en el último año.',
      'Titulares de unipersonales y monotributistas al día con los aportes y con 3 meses de actividad en el último año. En unipersonales, con hasta 5 dependientes.',
      'Socios de cooperativas, asistentes personales y trabajadores de Uruguay Impulsa.',
    ],
    papers: ['Cédula de identidad.', 'No tenés que llevar nada al BPS: el prestador de salud carga la certificación en el sistema.'],
    steps: [
      'Consultá con un médico de tu prestador de salud. La certificación tiene que salir de una consulta presencial.',
      'Contale qué parte de tu trabajo no podés hacer hoy y desde cuándo.',
      'Si te certifica, avisale a la empresa que estás certificado y por cuántos días. No tenés que decir el diagnóstico ni entregar tu copia.',
      'Fijate en la web del BPS que la certificación haya quedado cargada. El prestador tiene 48 horas.',
      'Preguntá si podés salir de tu casa durante la licencia y pedí que quede indicado: el BPS puede controlar.',
      'Si tenés más de un empleo, pedí la certificación para todos a la vez.',
      'Antes de que venza, volvé a consultar. Cada certificación cubre hasta 30 días como regla general.',
    ],
    time: 'El prestador carga la certificación dentro de las 48 horas de la consulta. El BPS paga por mes.',
    cost: 'El BPS no cobra el trámite.',
    ifDenied:
      'Preguntá en el BPS, en Control y Seguimiento, 8 de Octubre 2935, Montevideo, o en la sucursal de tu ciudad. Si hay una resolución escrita en contra, tenés 10 días hábiles para recurrir.',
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
    link: 'https://www.bps.gub.uy/4774/subsidio-por-enfermedad.html',
    unknowns: [
      'No encontramos una regla que diga si certifica solo el psiquiatra o también el médico general. El BPS habla del médico tratante, y aclara que un prestador puede anular certificados emitidos por alguien que no es especialista.',
      'La página del BPS no menciona aparte a las trabajadoras domésticas. Entran en la regla general de dependientes privados, pero conviene confirmarlo en el BPS.',
      'No encontramos la lista de diagnósticos que no se aceptan como causa de certificación.',
    ],
    caveat:
      'Si trabajás en el Estado, en un banco, como escribano o como profesional independiente, las reglas son otras. Pasados los 3 meses puede citarte una junta médica. Al terminar el plazo máximo la empresa puede darte de baja sin indemnización: ahí corresponde pedir el subsidio por incapacidad parcial o la jubilación por incapacidad. No podés cobrar a la vez este subsidio y el de desempleo.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, subsidio por enfermedad',
        url: 'https://www.bps.gub.uy/4774/subsidio-por-enfermedad.html',
      },
      {
        name: 'BPS, manual de prestaciones 2026',
        url: 'https://www.bps.gub.uy/bps/file/24264/1/prestaciones.pdf',
      },
      {
        name: 'IMPO, Decreto-Ley 14.407, seguro por enfermedad',
        url: 'https://www.impo.com.uy/bases/decretos-ley/14407-1975',
      },
      {
        name: 'BPS, taller sobre incapacidad laboral para médicos',
        url: 'https://www.bps.gub.uy/bps/file/12884/17/taller-de-sensibilizacion-incapacidad-laboral.pdf',
      },
      {
        name: 'BPS, preguntas frecuentes sobre certificaciones médicas',
        url: 'https://www.bps.gub.uy/bps/file/20099/1/preguntas-frecuentes-certificaciones-medicas.pdf',
      },
    ],
  },
  {
    slug: 'subsidio-por-incapacidad-parcial',
    name: 'Subsidio transitorio por incapacidad parcial',
    area: 'dinero',
    where: [],
    summary: 'Para quien ya no puede hacer su trabajo habitual, pero podría hacer otro. Se cobra por un tiempo, hasta 3 años.',
    mental:
      'No se nombra a la salud mental en los requisitos. El baremo con el que se mide tiene un capítulo de salud mental. Desde un 50 % se presume la incapacidad para el trabajo habitual; con menos, el BPS igual puede mirar la carga de tu tarea.',
    gives: [
      'Un pago mensual por un máximo de 3 años. No puede ser menor que la pensión por invalidez, que en 2026 es de $ 18.575.',
      'Un 20 % más si tenés hijos a cargo que cumplan las condiciones de la ley.',
      'Si dentro del plazo la incapacidad pasa a ser total, se convierte en jubilación.',
    ],
    who: [
      'Personas con un dictamen del BPS de incapacidad absoluta y permanente para su empleo o profesión habitual.',
      'Hasta los 25 años: 6 meses de actividad. Con más de 25: 2 años.',
      'Si la causa es el trabajo, no se pide un mínimo de actividad.',
      'No haber llegado a la edad y los años para otra jubilación.',
    ],
    papers: [
      'Cédula de identidad vigente.',
      'Historia clínica de los últimos 3 años.',
      'Formulario Solicitud de Prestación.',
      'Consentimiento informado del BPS, completo y firmado.',
      'Estudios complementarios, si tenés.',
    ],
    steps: [
      'Pedí la historia clínica a tu prestador de salud.',
      'Pedile a tu psiquiatra un informe que explique qué tareas de tu trabajo no podés hacer.',
      'Presentá todo en el BPS y pedí la evaluación de incapacidad.',
      'Andá al examen médico.',
      'Si te lo dan, no faltes a los controles: la ausencia sin justificar suspende el pago.',
      'Para renovar, pedí la revisión desde 180 días antes del vencimiento.',
    ],
    cost: 'El BPS no informa un costo del trámite. Los informes particulares pueden llevar timbre profesional.',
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
    link: 'https://www.bps.gub.uy/11446/evaluacion-de-incapacidad.html',
    unknowns: [
      'El manual del BPS dice imposibilidad física, aunque el baremo incluye salud mental. Si en una sucursal te dicen que no corresponde, pedilo por escrito.',
    ],
    caveat: 'El diagnóstico solo no alcanza. El dictamen lo hace el BPS, no tu médico.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, evaluación de incapacidad',
        url: 'https://www.bps.gub.uy/11446/evaluacion-de-incapacidad.html',
      },
      {
        name: 'IMPO, Ley 20.130, sistema previsional',
        url: 'https://www.impo.com.uy/bases/leyes/20130-2023',
      },
      {
        name: 'BPS, montos de jubilaciones y pensiones 2026',
        url: 'https://www.bps.gub.uy/6182/',
      },
      {
        name: 'BPS, manual de prestaciones 2026',
        url: 'https://www.bps.gub.uy/bps/file/24264/1/prestaciones.pdf',
      },
      {
        name: 'IMPO, Decreto 306/013, baremo de invalidez',
        url: 'https://www.impo.com.uy/bases/decretos/306-2013',
      },
    ],
  },
  {
    slug: 'jubilacion-por-incapacidad-total',
    name: 'Jubilación por incapacidad total',
    area: 'dinero',
    where: [],
    summary: 'Para quien trabajó y tiene una incapacidad permanente para todo tipo de trabajo, según un dictamen del BPS.',
    mental:
      'La página del BPS no nombra diagnósticos. El baremo tiene un capítulo de salud mental y pide, para los grados más altos, documentación de varios años.',
    gives: [
      'Un pago mensual de por vida.',
      'Un 25 % más con dependencia severa y un 20 % más con hijos a cargo, si se cumplen las condiciones.',
    ],
    who: [
      'Hasta los 25 años: 6 meses de actividad. Con más de 25: 2 años.',
      'Si la causa es el trabajo, no se pide un mínimo de actividad.',
      'Si la incapacidad llegó después de dejar de trabajar: 10 años de actividad, no tener otra pasividad y haber vivido en el país desde el cese.',
      'No tener edad y años para otra jubilación.',
      'Dictamen médico del BPS de incapacidad total: 66 % o más según el baremo.',
    ],
    papers: [
      'Cédula de identidad vigente.',
      'Historia clínica de los últimos 2 años.',
      'Formulario Solicitud de Prestación.',
      'Consentimiento informado del BPS, completo y firmado.',
    ],
    steps: [
      'Hablá con tu psiquiatra sobre si la incapacidad es permanente y para cualquier trabajo, o solo para el tuyo. Son dos trámites distintos.',
      'Pedí la historia clínica de los últimos 2 años a tu prestador.',
      'Presentate en el BPS con los papeles. El trámite es presencial.',
      'Andá al examen médico del BPS.',
      'Seguí el trámite por la web del BPS.',
    ],
    cost: 'El BPS no informa un costo del trámite. Los informes particulares pueden llevar timbre profesional.',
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
    link: 'https://www.bps.gub.uy/21476/jubilacion-por-incapacidad-total.html',
    unknowns: ['El BPS no publica cuánto demora la resolución.', 'No publicamos un monto: depende de tu historia laboral.'],
    caveat: 'No se puede cobrar esta jubilación y trabajar. Si pensás volver a trabajar, preguntá antes por la incapacidad parcial.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, trámite de jubilación por incapacidad total',
        url: 'https://www.bps.gub.uy/21476/jubilacion-por-incapacidad-total.html',
      },
      {
        name: 'BPS, jubilación por incapacidad total',
        url: 'https://www.bps.gub.uy/3501/jubilacion-por-incapacidad-total.html',
      },
      {
        name: 'IMPO, Decreto 306/013, baremo de invalidez',
        url: 'https://www.impo.com.uy/bases/decretos/306-2013',
      },
      {
        name: 'MIDES, preguntas frecuentes sobre discapacidad',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/preguntas-frecuentes',
      },
    ],
  },
  {
    slug: 'pension-por-invalidez',
    name: 'Pensión por invalidez',
    area: 'dinero',
    where: [],
    summary:
      'Un pago mensual del BPS para quien tiene una incapacidad total según su dictamen médico y no llega a una jubilación por incapacidad. No hace falta haber trabajado.',
    mental:
      'La salud mental puede dar derecho: el baremo tiene un capítulo propio. El diagnóstico solo no alcanza. Severa quiere decir que necesitás la ayuda de otra persona para la vida diaria.',
    gives: [
      'Hasta $ 18.575 por mes en 2026. Puede ser menos si hay otros ingresos.',
      'Podés trabajar y seguir cobrándola. Si tus ingresos por trabajo superan 3 pensiones, se descuenta el 33 % de lo que pase.',
    ],
    who: [
      'Personas con dictamen médico del BPS de incapacidad total: 66 % o más según el baremo.',
      'Con incapacidad severa no se miran los ingresos, ni los tuyos ni los de tu familia.',
      'Con incapacidad común hay que comprobar falta de recursos. Se miran tus ingresos y los de los familiares obligados a ayudarte.',
      'Haber vivido en el país al menos 10 de los últimos 20 años. A los menores de edad no se les pide.',
    ],
    papers: [
      'Cédula de identidad vigente.',
      'Pasaporte y documento extranjero, si tenés.',
      'Historia clínica de los últimos 2 años y consentimiento informado, para la evaluación de incapacidad.',
      'Formulario Solicitud de Prestación.',
      'Declaración de períodos trabajados. A los menores no se les pide.',
      'Comprobantes de otros ingresos, si hay.',
      'Si ya hay declaración judicial de incapacidad: el oficio judicial y la cédula del curador, en lugar de la evaluación.',
    ],
    steps: [
      'Pedí la historia clínica a tu prestador de salud.',
      'Iniciá la evaluación de incapacidad en el BPS.',
      'Andá al examen médico.',
      'Con el dictamen a favor, completá los datos de ingresos y familia.',
      'Si se vence, pedí la renovación desde 180 días antes.',
      'Cobrala todos los meses: si pasan 3 meses seguidos sin cobrar, el pago se corta y hay que pedir la rehabilitación.',
    ],
    time: 'El pago empieza desde la fecha de la resolución. El BPS no publica cuánto demora.',
    cost: 'El BPS no informa un costo del trámite.',
    ifDenied:
      'Pedí la resolución por escrito y presentá el recurso de revocación dentro de los 10 días hábiles de la notificación. La guía con el psiquiatra explica cómo. Si el motivo son los ingresos, avisá de los gastos médicos de la casa: la página del BPS dice que se tienen en cuenta.',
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
    link: 'https://www.bps.gub.uy/11431/',
    unknowns: ['El BPS no publica el plazo de respuesta ni qué porcentaje de los pedidos por salud mental se aprueba.'],
    caveat:
      'Si salís del país más de 30 días o sin avisar, el pago cesa. Si estuviste internado y no cobraste, guardá el comprobante de la internación. Una valoración de discapacidad del MIDES no reemplaza a la del BPS.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, trámite de pensión por invalidez',
        url: 'https://www.bps.gub.uy/11431/',
      },
      {
        name: 'BPS, montos de jubilaciones y pensiones 2026',
        url: 'https://www.bps.gub.uy/6182/',
      },
      {
        name: 'BPS, pensión por invalidez',
        url: 'https://www.bps.gub.uy/20545/pension-por-invalidez.html',
      },
      {
        name: 'MIDES, preguntas frecuentes sobre discapacidad',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/preguntas-frecuentes',
      },
      {
        name: 'IMPO, Decreto 306/013, baremo de invalidez',
        url: 'https://www.impo.com.uy/bases/decretos/306-2013',
      },
      {
        name: 'IMPO, Decreto 232/023, pensión por invalidez',
        url: 'https://www.impo.com.uy/bases/decretos/232-2023',
      },
      {
        name: 'BPS, baremo, introducción',
        url: 'https://www.bps.gub.uy/bps/file/98/1/1._introduccion.pdf',
      },
    ],
  },
  {
    slug: 'ayuda-extraordinaria-ayex',
    name: 'Ayuda extraordinaria del BPS para rehabilitación',
    area: 'dinero',
    where: [],
    summary: 'Ayuda mensual para pagar un instituto de rehabilitación, el transporte o los boletos de quien acompaña.',
    mental:
      'Habla de personas con discapacidad o alteraciones en el desarrollo. No nombra la salud mental, pero para adultos la puerta es la pensión por invalidez, que sí la contempla.',
    gives: [
      'Instituto: $ 8.575,05 por mes, valor de enero de 2026.',
      'Transporte: $ 4.341,55 por mes, valor de julio de 2026.',
      'Boletos para el acompañante: $ 4.341,55 por mes, valor de julio de 2026.',
    ],
    who: [
      'Personas que cobran pensión por invalidez, de cualquier edad.',
      'Hijos o menores a cargo de trabajadores privados, hasta los 18 años.',
      'Otros grupos que lista el BPS.',
    ],
    papers: [
      'Cédula de la persona y de su representante, si lo hay.',
      'Formulario de solicitud AYEX completo por el médico tratante.',
      'Para transporte o boletos: constancia de que va a la escuela o al instituto.',
      'Quien cobra pensión por invalidez no necesita presentar informes técnicos.',
    ],
    steps: [
      'Elegí un instituto habilitado en la lista del BPS.',
      'Llevale el formulario AYEX a tu médico para que lo complete.',
      'Presentá la solicitud en el BPS. Si sos mayor de edad y no tenés curatela, la podés hacer vos.',
      'Esperá la evaluación del equipo técnico.',
      'Renová antes de que venza.',
    ],
    cost: 'Timbre profesional de $ 180 en el formulario y los informes, valor de 2026. ASSE y el Hospital de Clínicas no lo necesitan.',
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
    link: 'https://www.bps.gub.uy/11436/',
    unknowns: [
      'La lista del BPS no dice a quién atiende cada instituto. Sabemos que trabajan con salud mental de adultos Sur Palermo y el Centro Psicosocial Montevideo, en Montevideo, el centro Nélida Giacoya, en Florida, y EPI, en Nueva Helvecia.',
    ],
    caveat: 'No se pueden cobrar juntas la ayuda de instituto y la de transporte, salvo resolución del Directorio.',
    checkedOn: '2026-12-31',
    sources: [
      {
        name: 'BPS, solicitud de ayuda extraordinaria',
        url: 'https://www.bps.gub.uy/11436/',
      },
      {
        name: 'BPS, ayuda extraordinaria',
        url: 'https://www.bps.gub.uy/3555/ayuda-extraordinaria.html',
      },
    ],
  },
  {
    slug: 'asignacion-familiar-por-discapacidad',
    name: 'Asignación familiar por discapacidad',
    area: 'dinero',
    where: [],
    summary:
      'La asignación por un hijo con discapacidad es más alta y puede seguir después de los 18 años, si se pide antes de cumplirlos.',
    mental: 'El Plan de Equidad habla de incapacidad física o psíquica. Hace falta un certificado: el diagnóstico solo no alcanza.',
    gives: [
      'Plan de Equidad: $ 3.837,89 por mes por cada beneficiario con discapacidad, valor de 2026.',
      'Asignación familiar de trabajadores privados: el doble de la común. La común es de $ 1.347 o $ 674 por mes en 2026, según los ingresos de la casa.',
    ],
    who: [
      'Niños y adolescentes con discapacidad a cargo de trabajadores privados, jubilados o pensionistas, con tope de ingresos.',
      'Niños y adolescentes con discapacidad en hogares en situación de vulnerabilidad, por el Plan de Equidad.',
    ],
    papers: ['Certificado del Centro Martínez Visca (ex Patronato).', 'Cédulas de identidad.'],
    steps: [
      'Pedí el certificado del Centro Martínez Visca.',
      'Presentá la solicitud en el BPS antes de que cumpla 18 años.',
      'Después de los 18, en el Plan de Equidad, andá a la revisión médica cada 3 años.',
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
    link: 'https://www.bps.gub.uy/3540/plan-de-equidad.html',
    unknowns: [
      'No verificamos los requisitos del certificado del Centro Martínez Visca para salud mental.',
      'Falta la reglamentación de la asignación única de 2027.',
    ],
    caveat:
      'Desde el 1 de enero de 2027 empieza una asignación única para la infancia. Entran embarazadas y niños nacidos desde el 1 de enero de 2025. Quienes nacieron antes siguen con las asignaciones de hoy.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, Plan de Equidad',
        url: 'https://www.bps.gub.uy/3540/plan-de-equidad.html',
      },
      {
        name: 'BPS, asignación familiar',
        url: 'https://www.bps.gub.uy/5470/asignacion-familiar.html',
      },
      {
        name: 'IMPO, Ley 20.531, asignación única desde 2027',
        url: 'https://www.impo.com.uy/bases/leyes/20531-2026',
      },
    ],
  },
  {
    slug: 'asistencia-a-la-vejez',
    name: 'Asistencia a la vejez',
    area: 'dinero',
    where: [],
    summary: 'Un pago mensual del MIDES para personas de 65 a 69 años en pobreza extrema, hasta que puedan pedir la pensión a la vejez.',
    mental: 'No está pensada para la salud mental ni la nombra. Sirve si por edad te toca y no tenés ingresos.',
    gives: ['$ 18.575 por mes en 2026.'],
    who: ['Personas de 65 a 69 años en vulnerabilidad socioeconómica extrema.'],
    papers: ['Cédula de identidad vigente.'],
    steps: [
      'Llamá al MIDES o andá a una oficina territorial.',
      'Alguien mayor de edad de la casa responde preguntas sobre el hogar, los ingresos y los estudios.',
    ],
    ifDenied: 'Llamá al MIDES y pedí que te expliquen el motivo.',
    phones: [
      {
        number: '0800 7263',
        note: 'MIDES, lunes a viernes de 9 a 17',
      },
      {
        number: '092 643 370',
        note: 'WhatsApp del MIDES',
      },
    ],
    link: 'https://www.bps.gub.uy/21159/asistencia-a-la-vejez.html',
    unknowns: [],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, asistencia a la vejez',
        url: 'https://www.bps.gub.uy/21159/asistencia-a-la-vejez.html',
      },
      {
        name: 'BPS, manual de prestaciones 2026',
        url: 'https://www.bps.gub.uy/bps/file/24264/1/prestaciones.pdf',
      },
    ],
  },
  {
    slug: 'caja-de-profesionales-incapacidad',
    name: 'Caja de Profesionales: subsidio y jubilación por incapacidad',
    area: 'dinero',
    where: [],
    summary: 'Para profesionales universitarios que aportan a la Caja por ejercicio libre y no pueden ejercer por una enfermedad.',
    mental: 'No nombra la salud mental ni la excluye. Habla de accidente o enfermedad.',
    gives: [
      'Los primeros 90 días, el 70 % del promedio de los sueldos fictos de los últimos 6 meses.',
      'Después, lo que te tocaría como jubilación por incapacidad.',
      'Hasta un año, con otro año de prórroga.',
    ],
    who: [
      'Afiliados con al menos 6 meses de ejercicio libre justo antes de la certificación.',
      'Certificación de 15 días o más.',
      'Al día con la Caja y sin ninguna actividad profesional durante el período.',
    ],
    papers: [
      'Cédula de identidad vigente.',
      'Certificado médico con diagnóstico, fecha de inicio, tiempo, firma y timbre profesional.',
      'Formulario 1.2.1 y formulario 1.4.7.',
    ],
    steps: [
      'Pedí el certificado a tu médico tratante.',
      'Mandá los papeles por correo o andá con agenda previa.',
      'Pedilo dentro de los 60 días del inicio y mientras dure la certificación.',
      'Para la jubilación por incapacidad: informe completo del médico tratante y copia autenticada de la historia clínica de los últimos 2 años.',
    ],
    time: 'Si pasan los 60 días, se paga desde la fecha de solicitud.',
    cost: 'Timbre profesional en el certificado.',
    ifDenied: 'Pedí la respuesta por escrito y consultá con el Servicio Médico de la Caja qué recurso corresponde y en qué plazo.',
    phones: [],
    mail: 'smedico@cjppu.org.uy',
    link: 'https://www.cjppu.org.uy/activos.php?t=act&i=10&is=11',
    unknowns: [],
    caveat:
      'Para la jubilación por incapacidad hay que dejar por completo la actividad profesional independiente y no tener deudas con la Caja.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Caja de Profesionales, subsidio por incapacidad temporal',
        url: 'https://www.cjppu.org.uy/activos.php?t=act&i=10&is=11',
      },
      {
        name: 'Caja de Profesionales, prórrogas del subsidio',
        url: 'https://www.cjppu.org.uy/activos.php?t=act&i=10&is=54',
      },
      {
        name: 'Caja de Profesionales, jubilación por incapacidad',
        url: 'https://www.cjppu.org.uy/activos.php?t=act&i=12&is=37',
      },
    ],
  },
  {
    slug: 'caja-bancaria-incapacidad',
    name: 'Caja Bancaria: subsidio y jubilación por incapacidad',
    area: 'dinero',
    where: [],
    summary: 'Para afiliados a la Caja Bancaria. El subsidio por enfermedad se pide en la Caja, no en el BPS.',
    mental: 'No nombra la salud mental ni la excluye.',
    gives: [
      'El 70 % del promedio de los últimos 6 meses, más la parte de aguinaldo, con un tope de $ 73.398 por mes en 2026.',
      'Se cobra desde el cuarto día, o desde el inicio si estás internado.',
    ],
    who: [
      'Afiliados activos con derecho al subsidio según la ley de la Caja.',
      'Para la jubilación por incapacidad total: 2 años de servicios, o 6 meses si tenés menos de 25 años.',
    ],
    papers: [
      'Cédula de identidad.',
      'Certificado médico con período, diagnóstico, firma y número de aportante a la Caja de Profesionales del médico.',
    ],
    steps: [
      'Presentá una solicitud por cada empresa donde trabajás, en la Caja (Sarandí 325, de 11 a 17:30) o en el Correo.',
      'Presentala dentro de los 30 días del certificado. Después te piden también la historia clínica.',
      'Si la licencia pasa de 3 meses, llevá la historia clínica y un informe actualizado de tu médico para la junta médica.',
      'Para la jubilación, pedí el formulario que completa tu médico tratante.',
    ],
    cost: 'La Caja paga el timbre profesional del certificado médico.',
    ifDenied: 'Si las pericias dicen que no hay incapacidad, la Caja te da plazo para presentar nuevos antecedentes médicos.',
    phones: [],
    link: 'https://www.cjpb.org.uy/prestaciones/prestaciones-de-salud/subsidio-por-enfermedad/',
    unknowns: ['No verificamos qué bancos quedan fuera de este subsidio y lo pagan por convenio. Preguntá en tu empresa o en la Caja.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Caja Bancaria, subsidio por enfermedad',
        url: 'https://www.cjpb.org.uy/prestaciones/prestaciones-de-salud/subsidio-por-enfermedad/',
      },
      {
        name: 'Caja Bancaria, jubilación',
        url: 'https://www.cjpb.org.uy/prestaciones/jubilacion/',
      },
    ],
  },
  {
    slug: 'caja-notarial-incapacidad',
    name: 'Caja Notarial: subsidio y jubilación por incapacidad',
    area: 'dinero',
    where: [],
    summary: 'Para escribanos y empleados afiliados que no pueden trabajar por 30 días o más.',
    mental:
      'No nombra la salud mental. Excluye enfermedades crónicas que empezaron antes de afiliarse: si tenés un tratamiento desde antes, preguntá cómo lo aplican.',
    gives: [
      'Los primeros 90 días, el 70 % del promedio de los últimos 3 años, con tope.',
      'Después, dos tercios de lo que te tocaría como jubilación por incapacidad.',
      'Hasta 3 años.',
    ],
    who: ['Afiliados en actividad con al menos 3 años en la Caja.', 'Incapacidad de 30 días o más.'],
    papers: [
      'Nota simple con la afección y el período.',
      'Certificado médico con la enfermedad y el tiempo.',
      'Consentimiento informado firmado.',
      'Escribanos: fecha de las últimas actuaciones.',
    ],
    steps: ['Escribí la nota. La puede firmar otra persona por vos.', 'Presentala con el certificado dentro de los 60 días corridos.'],
    time: 'Si pasan los 60 días, se paga desde que presentás la solicitud.',
    ifDenied: 'Pedí la respuesta por escrito y consultá en la Caja qué recurso corresponde y en qué plazo.',
    phones: [],
    link: 'https://www.cajanotarial.org.uy/innovaportal/v/352/1/caja2026/subsidio-por-enfermedad.html',
    unknowns: ['No encontramos el tope de 2026. La página muestra el de 2025.'],
    caveat: 'No podés ejercer mientras lo cobrás.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Caja Notarial, subsidio por enfermedad',
        url: 'https://www.cajanotarial.org.uy/innovaportal/v/352/1/caja2026/subsidio-por-enfermedad.html',
      },
    ],
  },
  {
    slug: 'cobrar-en-nombre-de-otra-persona',
    name: 'Cobrar o hacer trámites en nombre de otra persona',
    area: 'dinero',
    where: [],
    summary: 'Una carta poder alcanza en muchos casos. No hace falta declarar incapaz a la persona para que alguien la ayude con el BPS.',
    mental: 'No nombra la salud mental. La curatela común la decide un juez. Consultá con un abogado antes de pedirla.',
    gives: [
      'Un apoderado puede hacer trámites, cobrar o las dos cosas.',
      'Si es una sola vez, hay un permiso especial para que otro cobre en efectivo.',
      'Para la pensión por invalidez, un familiar puede registrarse como familiar a cargo sin ir a un juez, si el dictamen del BPS dice que hace falta curatela.',
    ],
    who: [
      'Personas que cobran del BPS y no pueden ir.',
      'Para el pago por única vez: quien cobra en efectivo, está orientado en tiempo y espacio y no tiene apoderado.',
      'Para familiar a cargo: hijos, hermanos, padres o cónyuge. No concubinos.',
    ],
    papers: [
      'Carta poder hecha por escribano, con menos de 30 días.',
      'Cédulas de los dos.',
      'Para que haga trámites: comprobante del parentesco, si no está registrado en el BPS.',
      'Pago por única vez: certificado médico de menos de 72 horas, constancia de domicilio de quien cobra y formulario del BPS firmado por los dos.',
    ],
    steps: [
      'Charlen qué puede hacer el apoderado y qué no. El poder se puede revocar.',
      'En Montevideo, la persona puede ir al BPS con su cédula y la copia de la del representante, y hacer el poder ante un escribano del BPS.',
      'En el interior, hacé la carta poder con un escribano.',
      'Si cobra por banco, preguntá en el banco.',
      'Presentá todo en el BPS.',
    ],
    cost: 'El BPS devuelve parte del costo de la carta poder: media Unidad Reajustable en Montevideo si cobrás hasta $ 20.592, y una en el interior si cobrás hasta $ 24.024, valores de 2026. El certificado del pago por única vez lleva timbre de $ 170, salvo en ASSE.',
    ifDenied: 'Pedí que te digan qué papel falta. En la sucursal te pueden dar el modelo de carta poder.',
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
    link: 'https://www.bps.gub.uy/11414/representantes-de-personas-fisicas.html',
    unknowns: [
      'A diciembre de 2026 hay un proyecto de ley sobre apoyos para tomar decisiones, en el Parlamento. No sabemos cuándo se vota.',
    ],
    caveat: 'El pago por única vez se puede pedir una vez al año.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, representantes de personas físicas',
        url: 'https://www.bps.gub.uy/11414/representantes-de-personas-fisicas.html',
      },
      {
        name: 'BPS, pago a terceros por única vez',
        url: 'https://www.bps.gub.uy/15695/pago-a-terceros-por-unica-vez.html',
      },
      {
        name: 'CNHD, proyecto de ley de apoyos',
        url: 'https://cnhd.org.uy/destacada/noticias-destacadas/la-cnhd-participo-en-una-instancia-de-trabajo-parlamentario-sobre-el-proyecto-de-ley-de-apoyos-y-salvaguardias/',
      },
    ],
  },
];
