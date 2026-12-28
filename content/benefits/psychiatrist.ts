import type { Source } from '@/lib/processes';

/** The day every page in `SOURCES` was read. */
export const CHECKED_ON = '2026-12-24';

/** From choosing the procedure to appealing a refusal, in the order things happen. */
export const PARTS: { id: string; title: string; items: string[]; ordered?: boolean; benefits?: string[] }[] = [
  {
    id: 'cual',
    title: 'Qué trámite va con tu situación',
    items: [
      'Tenés empleo y no podés trabajar por un tiempo: licencia médica con subsidio por enfermedad.',
      'No podés volver a tu tarea habitual, pero quizás sí a otra: subsidio transitorio por incapacidad parcial.',
      'No podés hacer ningún trabajo y tenés el mínimo de aportes: jubilación por incapacidad total.',
      'No podés trabajar, no llegás a esos aportes y no tenés ingresos suficientes: pensión por invalidez.',
    ],
  },
  {
    id: 'sin-psiquiatra',
    title: 'Si todavía no tenés psiquiatra',
    items: [
      'Si estás en peligro ahora, no esperes una consulta: llamá a la Línea de Prevención del Suicidio, 0800 0767, o andá a la emergencia de tu prestador.',
      'Podés pedir entrada por tu cuenta: no hace falta que te derive otro médico. Pedí hora en la administración de tu prestador para el Comité de Recepción, la entrada a las prestaciones de salud mental.',
      'El Comité te tiene que recibir en 15 días. Si indica un tratamiento, tiene que empezar dentro de los 15 días siguientes.',
      'Mientras tanto, pedí hora con medicina general: el plazo máximo es de 24 horas hábiles. Contale qué te pasa y pedile el pase a psiquiatría.',
      'Con el pase, la primera fecha con un especialista no puede pasar de 30 días corridos.',
      'Después de un intento de autoeliminación, la primera consulta con alguien del equipo de salud mental tiene que ser en 7 días como máximo, y el Comité te tiene que recibir antes de las 48 horas.',
      'Si el prestador no cumple, reclamá por escrito en atención al usuario.',
      'Para la pensión o la jubilación, el BPS mira años de historia clínica. Empezar a atenderte hoy también sirve para eso.',
    ],
  },
  {
    id: 'antes',
    title: 'Antes de la consulta',
    items: [
      'Pensá qué necesitás: unos días de licencia, un cambio en tu trabajo, o un ingreso más largo. Cada cosa es un trámite distinto.',
      'Anotá con ejemplos qué no podés hacer: levantarte, viajar, concentrarte, tratar con gente, cumplir un horario, manejar plata.',
      'Anotá desde cuándo, los tratamientos que hiciste, las internaciones y cómo te fue al volver a trabajar.',
      'Pedí tu historia clínica en tu prestador de salud. Para la pensión y la jubilación van los últimos 2 años. Para la incapacidad parcial, los últimos 3.',
      'Fijate cuántos meses de trabajo registrado tenés. Lo ves en la web del BPS, en Consultar vida laboral.',
      'Si querés, andá con alguien de confianza.',
    ],
  },
  {
    id: 'informe',
    title: 'Qué pedirle a tu psiquiatra',
    items: [
      'Pedí un informe escrito con el diagnóstico, los antecedentes, la evolución y los estudios que lo confirman. Es lo que pregunta el formulario del BPS para el médico tratante.',
      'Pedí que cuente los tratamientos que ya hiciste y qué resultado tuvieron.',
      'Pedí que diga qué podés y qué no podés hacer en el trabajo y en la vida diaria, con ejemplos.',
      'Pedí que diga desde cuándo hay síntomas sin interrupción, si es así, y qué consultas lo muestran. El baremo pide 2 años para el grado III y 4 años para el grado IV en varios de los trastornos.',
      'Pedí que diga si, a su juicio, la incapacidad es permanente y si es para tu trabajo o para cualquier trabajo.',
      'Si necesitás ayuda de otra persona para vestirte, comer, moverte o relacionarte, pedí que lo escriba.',
      'Pedí firma, sello y fecha, y preguntá si hace falta timbre profesional.',
      'Preguntale qué piensa del trámite. Puede creer que conviene probar antes otra cosa.',
    ],
  },
  {
    id: 'papeles',
    title: 'Papeles para la evaluación del BPS',
    items: [
      'Cédula de identidad vigente y fotocopia.',
      'Historia clínica de los últimos 2 años, o 3 para la incapacidad parcial.',
      'Formulario Solicitud de Prestación del BPS.',
      'Consentimiento informado del BPS, que permite a sus médicos ver tus datos clínicos.',
      'Informe de tu psiquiatra. El trámite actual no lo lista como obligatorio, pero el baremo dice que hay que contar con los informes de los médicos tratantes.',
      'Estudios complementarios, si tenés. Son opcionales.',
      'Si hay curatela judicial, avisalo antes de la evaluación.',
    ],
  },
  {
    id: 'licencia',
    title: 'Pasos para la licencia por enfermedad',
    ordered: true,
    items: [
      'Consultá en tu prestador de salud, en persona.',
      'Si el médico te certifica, el prestador carga los días en el sistema en 48 horas.',
      'Avisale a la empresa cuántos días son. El diagnóstico no se informa.',
      'Volvé a consultar antes de que venza.',
      'Pasados los 3 meses, puede citarte una junta médica.',
      'Si se acerca el año y seguís sin poder trabajar, hablá con tu psiquiatra sobre las otras rutas.',
    ],
    benefits: ['subsidio-por-enfermedad', 'licencia-medica-de-funcionarios-publicos'],
  },
  {
    id: 'pension',
    title: 'Pasos para la pensión por invalidez',
    ordered: true,
    items: [
      'Pedí el informe y la historia clínica de los últimos 2 años.',
      'Bajá del BPS el formulario Solicitud de Prestación y el consentimiento informado.',
      'Presentá todo en el BPS para la evaluación de incapacidad.',
      'Andá al examen médico.',
      'Seguí el resultado en la web del BPS.',
      'Con el dictamen a favor, presentá los datos de residencia, ingresos y familia. Un dictamen a favor no asegura la pensión.',
    ],
    benefits: ['pension-por-invalidez'],
  },
  {
    id: 'incapacidad',
    title: 'Pasos si no podés volver a trabajar',
    ordered: true,
    items: [
      'Definí con tu psiquiatra cuál de las dos describe tu situación.',
      'Fijate si llegás al mínimo: 2 años de actividad, o 6 meses si tenés hasta 25 años.',
      'Juntá la historia clínica: 3 años para la incapacidad parcial, 2 para la total.',
      'Presentá los papeles en el BPS y andá al examen.',
      'Si te dan la parcial, dura hasta 3 años y hay controles. Si dentro del plazo pasa a ser total, se convierte en jubilación.',
      'Si te dan la total, no podés seguir trabajando.',
    ],
    benefits: ['subsidio-por-incapacidad-parcial', 'jubilacion-por-incapacidad-total'],
  },
  {
    id: 'examen',
    title: 'Cómo es el examen del BPS',
    items: [
      'Lo hacen médicos del BPS. Tu médico informa, pero no decide.',
      'Hay una entrevista. El baremo dice que se miran las internaciones, los informes de tus médicos, la evolución y tu historia social y de trabajo. Pueden pedir pruebas psicológicas.',
      'El capítulo de salud mental tiene 4 grados. Grado I: hasta 15 %. Grado II: 16 a 30 %. Grado III: 31 a 60 %. Grado IV: más de 61 %.',
      'Grado II quiere decir que hay síntomas, pero podés trabajar. Grado III, en los casos más graves, que solo podés hacer un trabajo muy simple. Grado IV, que no podés ejercer ninguna profesión y necesitás supervisión y ayuda.',
      'En los trastornos del humor, de ansiedad y otros, el grado III pide 2 años de enfermedad activa sin períodos libres de síntomas, y el grado IV pide 4, a pesar del tratamiento y con documentación médica periódica.',
      'En los trastornos específicos de la personalidad la tabla llega a 40 %. El baremo aclara que el trastorno límite, por su gravedad, puede corresponderse con un 60 %.',
      'Al porcentaje de la enfermedad se suman otros factores, como la edad, los estudios y el tipo de tarea. Suman como máximo un 35 % del porcentaje de la enfermedad.',
      'El BPS pide 66 % para la incapacidad total. Desde 50 % se presume la incapacidad para tu trabajo habitual.',
      'No se evalúa en plena crisis: el baremo dice que se hace después de aplicar los tratamientos o pasado un tiempo del episodio agudo.',
      'Llevá la cédula, la historia clínica, el informe del psiquiatra y una lista de lo que no podés hacer. Contá también cómo son los días malos.',
      'El trámite es presencial. Si no podés salir de tu casa, preguntá en el BPS qué alternativa hay.',
    ],
  },
  {
    id: 'costos',
    title: 'Cuánto cuesta',
    items: [
      'El BPS no informa un costo por el trámite ni por el examen.',
      'Los informes y certificados médicos pueden llevar timbre profesional: $ 170 en 2026. ASSE no lo paga en los trámites que revisamos.',
      'Preguntá antes de la consulta si el informe se paga aparte.',
    ],
  },
  {
    id: 'negaron',
    title: 'Si te lo negaron',
    items: [
      'Guardá la notificación. Fijate la fecha: desde ahí corre el plazo.',
      'Tenés 10 días hábiles para presentar el recurso de revocación ante el mismo órgano que decidió. En el mismo escrito hay que agregar el recurso jerárquico, si el órgano tiene un superior.',
      'El plazo se suspende en las ferias judiciales y en la Semana de Turismo. Si la notificación no te informó que podías recurrir ni el plazo, decilo en el recurso: la ley dice que así el plazo no corre. Igual presentalo cuanto antes.',
      'Pedí el dictamen con el porcentaje y los motivos. Llevá documentos nuevos. En un caso que estudió la INDDHH, el BPS mantuvo el dictamen porque lo aportado ya estaba contemplado.',
      'Tu médico tratante puede pedir un Tribunal de Alzada. El baremo prevé que lo integre un médico de la Facultad de Medicina, y que tu médico participe con voz y sin voto.',
      'Si pasan 150 días sin respuesta, o 200 si presentaste los dos recursos, se toma como negado y podés ir a juicio. La demanda de nulidad tiene un plazo de 90 días corridos y necesita abogado.',
      'Ayuda gratis: Consultorio Jurídico de la Udelar, 0800 3337, Colonia 1801, Montevideo. En 2026 el tope de ingresos es de $ 55.000 nominales.',
      'Defensoría Pública: 1907, para quien gana hasta 5 BPC. Preguntá si toman reclamos contra el BPS.',
      'La INDDHH recibe denuncias si sentís que no respetaron tus derechos: 1948, Bulevar Artigas 1532, de lunes a viernes de 10 a 16. Presentá el recurso igual, para no perder el plazo.',
    ],
  },
  {
    id: 'no-se-sabe',
    title: 'Lo que no se sabe',
    items: [
      'No encontramos una norma que diga si la licencia la puede dar solo un psiquiatra o también un médico general.',
      'El formulario del informe del médico tratante sigue en la web del BPS, con validez de 6 meses, pero el trámite actual no lo pide. Preguntá si todavía lo reciben.',
      'No encontramos información del BPS sobre examen a domicilio o por video.',
      'No encontramos cuánto demora el dictamen.',
      'El BPS no explica en sus páginas dónde se presenta el recurso. La ley dice ante el mismo órgano que decidió.',
      'No verificamos si el Tribunal de Alzada funciona hoy en la práctica.',
      'Desde 2025 hay un baremo único nacional. La evaluación del BPS para pensiones sigue con el de 2013, según el decreto vigente.',
    ],
  },
];

export const SOURCES: Source[] = [
  {
    name: 'BPS, evaluación de incapacidad',
    url: 'https://www.bps.gub.uy/11446/evaluacion-de-incapacidad.html',
  },
  {
    name: 'BPS, formulario de informe del médico tratante',
    url: 'https://www.bps.gub.uy/bps/file/20030/1/jubilacion-por-incapacidad-fisica---informe-medico.pdf',
  },
  {
    name: 'BPS, baremo, capítulo de salud mental',
    url: 'https://www.bps.gub.uy/bps/file/99/1/02_-_impedimento_mental.pdf',
  },
  {
    name: 'BPS, subsidio por enfermedad',
    url: 'https://www.bps.gub.uy/4774/subsidio-por-enfermedad.html',
  },
  {
    name: 'BPS, formulario Solicitud de Prestación',
    url: 'https://www.bps.gub.uy/bps/file/15731/12/solicitud-de-prestacion.pdf',
  },
  {
    name: 'IMPO, Ley 20.130, sistema previsional',
    url: 'https://www.impo.com.uy/bases/leyes/20130-2023',
  },
  {
    name: 'BPS, baremo, introducción',
    url: 'https://www.bps.gub.uy/bps/file/98/1/1._introduccion.pdf',
  },
  {
    name: 'IMPO, Decreto 306/013, baremo de invalidez',
    url: 'https://www.impo.com.uy/bases/decretos/306-2013',
  },
  {
    name: 'BPS, consentimiento informado',
    url: 'https://www.bps.gub.uy/bps/file/20032/3/consentimiento-informado.pdf',
  },
  {
    name: 'BPS, pago a terceros por única vez',
    url: 'https://www.bps.gub.uy/15695/pago-a-terceros-por-unica-vez.html',
  },
  {
    name: 'IMPO, Código de lo Contencioso Administrativo',
    url: 'https://www.impo.com.uy/bases/codigo-contencioso-administrativo/20333-2024',
  },
  {
    name: 'INDDHH, resolución 1217/2023',
    url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/institucional/informacion-gestion/resoluciones/resolucion-n-12172023-recomendaciones',
  },
  {
    name: 'Udelar, consultorio jurídico',
    url: 'https://www.fder.edu.uy/consultorio-juridico',
  },
  {
    name: 'Intendencia de Montevideo, servicios jurídicos gratuitos',
    url: 'https://montevideo.gub.uy/tipo/area-tematica/convivencia/prestadores-de-servicios-juridicos-gratuitos',
  },
  {
    name: 'INDDHH, contacto',
    url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/institucional/contacto',
  },
  {
    name: 'MSP, salud mental, modalidad y plazos',
    url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
  },
  {
    name: 'MSP, plan de prestaciones en salud mental (PDF, 2011)',
    url: 'https://www.gub.uy/sites/gubuy/files/documentos/publicaciones/Plan%20de%20Prestaciones%20en%20Salud%20Mental%20%281%29.pdf',
  },
  {
    name: 'OPS Uruguay, salud mental',
    url: 'https://www.paho.org/es/uruguay/salud-mental',
  },
  {
    name: 'IMPO, Decreto 44/026, tiempos de espera',
    url: 'https://www.impo.com.uy/bases/decretos/44-2026',
  },
  {
    name: 'IMPO, Decreto 232/023, pensión por invalidez',
    url: 'https://www.impo.com.uy/bases/decretos/232-2023',
  },
  {
    name: 'IMPO, Decreto 72/025, baremo único nacional',
    url: 'https://www.impo.com.uy/bases/decretos/72-2025',
  },
];
