import type { Situation } from '@/lib/situations';
import {
  ASK_FOR_CARE,
  CHECKED_ON,
  CRISIS_LINE,
  MEDLINE_SUICIDE,
  MSP_PLAN,
  MSP_TEENS,
  MSP_TERMS,
  NHS_SUICIDE,
  NIMH_SUICIDE,
  PUBLIC_TEAMS,
  RETHINK,
  SUPPORT_LINE,
  WHO_SUICIDE,
  YOUTH,
} from './sources';
import { COMPLAINTS, MSP_HELP } from '../help';
import type { Source } from '@/lib/processes';

const MSP_SERVICES: Source = { name: 'MSP, prestaciones en salud mental', url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental' };
const DECREE_2024: Source = { name: 'IMPO, Decreto 114/024', url: 'https://www.impo.com.uy/bases/decretos/114-2024' };

const SAFETY_PLAN = {
  why: 'Tener un plan con pasos concretos puede ayudar a reducir el riesgo de actuar por esos pensamientos.',
  sources: [NIMH_SUICIDE, RETHINK],
};

export const TALKS_OF_DYING: Situation = {
  slug: 'ideas-de-morir',
  name: 'Ideas de morir o de hacerse daño',
  summary: 'Qué decir, qué no, y cómo pasar las próximas horas en un lugar seguro y con compañía.',
  urgent: {
    cerca: [
      'Dice que se quiere matar, o tiene un plan para hacerlo.',
      'Se lastimó.',
      'Se despide de la gente o regala cosas que le importan.',
    ],
    mi: ['Sentís que te podés lastimar ahora, o tenés un plan.', 'Te lastimaste.'],
  },
  sides: {
    cerca: {
      title: 'Alguien cercano habla de morir: qué hacer',
      heading: 'Alguien cercano habla de morir',
      lead: 'No hace falta que tengas las palabras justas. Hace falta que estés, que preguntes y que no lo cargues a solas.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'Tomalo en serio',
              detail: 'Aunque lo diga al pasar, con enojo o en broma.',
              why: 'Hablar de suicidio no es una respuesta común al estrés. No pienses que es sólo para llamar la atención: es señal de que necesita ayuda.',
              sources: [NIMH_SUICIDE, MEDLINE_SUICIDE, RETHINK],
            },
            {
              title: 'Preguntale directo',
              detail: '"¿Estás pensando en suicidarte?". Si dice que sí, preguntale si ya tiene un plan.',
              why: 'Preguntar no mete la idea en la cabeza ni la aumenta. Y poder hablarlo puede ser un alivio.',
              sources: [NIMH_SUICIDE, RETHINK],
            },
            {
              title: 'Escuchá más de lo que hablás',
              detail: 'Decile que te importa y que no está a solas con esto. Repetí con tus palabras lo que te cuenta.',
              why: 'Escuchar y tomarlo en serio puede ayudar más que cualquier respuesta. A veces, hablar con alguien que no juzga ya reduce el riesgo.',
              sources: [NHS_SUICIDE, MEDLINE_SUICIDE, RETHINK],
            },
            {
              title: 'Quedate, y pidan ayuda juntos',
              detail: 'Llamen al 0800 0767. Si hay peligro ahora, al 911 o a la puerta de emergencia más cercana.',
              why: 'No hay que dejarla sola, ni siquiera después de haber pedido ayuda. Y no es algo para manejar por tu cuenta.',
              sources: [MEDLINE_SUICIDE, NIMH_SUICIDE],
            },
            {
              title: 'Sacá de su alcance lo que pueda usar para lastimarse',
              why: 'Hay investigaciones que muestran que guardar esas cosas en un lugar más seguro puede ayudar a reducir los intentos de suicidio y las muertes.',
              sources: [NIMH_SUICIDE],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Los días que siguen',
          tips: [
            {
              title: 'Armen un plan de seguridad',
              detail:
                'Por escrito: a quién llamar, qué la ayuda a pasar un mal momento, qué hay que sacar de casa y qué motivos tiene para vivir.',
              ...SAFETY_PLAN,
            },
            {
              title: 'Acompañala a pedir atención',
              detail:
                'Pídanla hoy. En su prestador la tienen que recibir en 15 días como máximo, o en 7 si hubo un intento. Si las ideas siguen o empeoran no esperen el turno: vayan a la emergencia.',
              why: 'Hay terapias que ayudan a reconocer esos pensamientos y a hacer otra cosa cuando aparecen.',
              sources: [MSP_TERMS, NIMH_SUICIDE, MEDLINE_SUICIDE],
            },
            {
              title: 'Seguí en contacto',
              detail: 'Un mensaje, una visita, una caminata.',
              why: 'Mantener el contacto puede ayudar a reducir el riesgo de un intento.',
              sources: [NIMH_SUICIDE],
            },
            {
              title: 'Buscá apoyo para vos',
              why: 'Acompañar a alguien así te puede afectar. Vos también podés llamar a la línea.',
              sources: [RETHINK],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Prometer que lo vas a guardar en secreto',
          why: 'Para que esté a salvo, otra persona de confianza o un profesional lo tiene que saber.',
          sources: [NIMH_SUICIDE],
        },
        {
          title: 'Decir "animate", "hay gente peor" o "tendrías que agradecer lo que tenés"',
          why: 'Puede hacer que se sienta más sola, culpable o incomprendida.',
          sources: [RETHINK],
        },
        {
          title: 'Cambiar de tema',
          why: 'Suele ser mejor hablar de frente de lo que siente que esquivarlo.',
          sources: [RETHINK],
        },
      ],
    },
    mi: {
      title: 'Pienso en morir: qué puedo hacer ahora',
      heading: 'Pienso en morir o en hacerme daño',
      lead: 'Lo que sentís ahora es muy intenso y puede bajar. Hay gente que te puede acompañar mientras tanto, a cualquier hora.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'Contáselo a alguien',
              detail:
                'Llamá al 0800 0767, o al *0767 desde el celular. O a alguien de confianza. Si sentís que te podés lastimar ahora, al 911, o andá a la puerta de emergencia más cercana: también podés pedirle a alguien que llame. Podés decir sólo esto: "Estoy pensando en morir y no quiero quedarme a solas".',
              why: 'No hay una forma correcta ni incorrecta de decirlo. Lo importante es empezar.',
              sources: [NHS_SUICIDE],
            },
            {
              title: 'Andá a donde haya gente',
              detail: 'La casa de alguien que quieras, por ejemplo.',
              why: 'Quienes te quieren te pueden dar apoyo y ayudarte a estar a salvo.',
              sources: [NHS_SUICIDE],
            },
            {
              title: 'Alejate de lo que podrías usar para lastimarte',
              detail: 'O pedile a alguien que lo guarde.',
              why: 'Tenerlo lejos puede ayudar a reducir el riesgo.',
              sources: [NIMH_SUICIDE],
            },
            {
              title: 'No tomes alcohol ni otras drogas',
              why: 'Evitarlos puede reducir el riesgo de suicidio.',
              sources: [NHS_SUICIDE, MEDLINE_SUICIDE],
            },
            {
              title: 'Pensá sólo en pasar el día de hoy',
              detail: 'Hacé algo que te guste, aunque sea chico: música, una caminata, un rato con tu mascota.',
              why: 'La intensidad de lo que sentís puede bajar con el tiempo.',
              sources: [NHS_SUICIDE, RETHINK],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Cuando baje',
          tips: [
            {
              title: 'Pedí atención',
              detail:
                'Pedila hoy. En tu prestador te tienen que recibir en 15 días como máximo, sin derivación. Si las ideas siguen o empeoran, no esperes el turno: andá a la puerta de emergencia.',
              why: 'Hay terapias que ayudan a reconocer esos pensamientos y a hacer otra cosa cuando aparecen.',
              sources: [MSP_TERMS, NIMH_SUICIDE, MEDLINE_SUICIDE],
            },
            {
              title: 'Escribí tu plan para los malos momentos',
              detail: 'A quién llamar, a dónde ir, qué te distrae y qué te importa. Dale una copia a alguien.',
              ...SAFETY_PLAN,
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Callarte para no preocupar a nadie',
          why: 'Sentir que sos una carga es parte de lo que te está pasando. No quiere decir que los demás lo vean así.',
          sources: [RETHINK, MEDLINE_SUICIDE],
        },
        {
          title: 'Esperar a estar peor para llamar',
          why: 'Las líneas también son para cuando te sentís mal o sin salida, no sólo para una emergencia.',
          sources: [MSP_HELP, NHS_SUICIDE],
        },
      ],
    },
  },
  places: [
    CRISIS_LINE,
    SUPPORT_LINE,
    ASK_FOR_CARE,
    YOUTH,
    PUBLIC_TEAMS,
    {
      service: 'ultimo-recurso',
      why: 'Se dedica a prevenir el suicidio y también acompaña a quien perdió a alguien. Se le escribe por su página: en una urgencia, llamá al 0800 0767.',
    },
  ],
  related: [
    ['/trastornos/depresion', 'Depresión'],
    ['/trastornos/autolesiones', 'Autolesiones'],
    ['/trastornos/trastorno-bipolar', 'Trastorno bipolar'],
    ['/trastornos/trastorno-limite-de-la-personalidad', 'Trastorno límite de la personalidad'],
    ['/trastornos/duelo', 'Duelo'],
  ],
  unknowns: ['No llamamos a las líneas: no sabemos cuánto demoran en atender.'],
  checkedOn: CHECKED_ON,
};

export const AFTER_AN_ATTEMPT: Situation = {
  slug: 'despues-de-un-intento',
  name: 'Después de un intento de suicidio',
  summary: 'La vuelta a casa, el plan de seguridad, la consulta que corresponde en 7 días y cómo cuidarse entre todos.',
  urgent: {
    cerca: ['Se lastimó o puede necesitar atención médica.', 'Vuelve a hablar de morir o dice que tiene un plan.'],
    mi: ['Te lastimaste o podés necesitar atención médica.', 'Sentís que te podés lastimar otra vez, o tenés un plan.'],
  },
  sides: {
    cerca: {
      title: 'Después de un intento de suicidio: cómo acompañar',
      heading: 'Alguien cercano tuvo un intento',
      lead: 'Los primeros días son los que más compañía piden. Esta guía sigue la que hizo el Ministerio de Salud Pública para familias de adolescentes.',
      moments: [
        {
          id: 'primero',
          title: 'Las primeras horas',
          tips: [
            {
              title: 'Pará un minuto y mirá qué sentís vos',
              detail: 'Rabia, impotencia, culpa, vergüenza, sorpresa. Todo eso puede aparecer.',
              why: 'Esos sentimientos hacen más difícil hablar bien con la persona. Reconocerlos es el primer paso.',
              sources: [MSP_TEENS],
            },
            {
              title: 'Pedile al equipo toda la información',
              detail:
                'Si indican una internación, no te opongas. Antes del alta, preguntá qué tenés que vigilar, a quién llamar, y con quién, dónde, qué día y a qué hora es la próxima consulta.',
              why: 'El riesgo puede ser mayor poco después de un alta: conviene salir de ahí sabiendo qué hacer.',
              sources: [MSP_TEENS, RETHINK],
            },
          ],
        },
        {
          id: 'casa',
          title: 'Cuando vuelve a casa',
          tips: [
            {
              title: 'Que no quede sola, y no lo hagas todo vos',
              detail: 'Pedí ayuda a familiares, amigos y vecinos, y organícense. Además, sigan en contacto con mensajes y videollamadas.',
              why: 'Un intento previo es un factor de riesgo importante. Una red de gente cuida mejor que una sola persona.',
              sources: [MSP_TEENS, WHO_SUICIDE],
            },
            {
              title: 'Sacá de su alcance lo que pueda usar para lastimarse',
              why: 'Hay investigaciones que muestran que guardar esas cosas en un lugar más seguro puede ayudar a reducir los intentos de suicidio y las muertes.',
              sources: [NIMH_SUICIDE, MSP_TEENS],
            },
            {
              title: 'Escriban juntos un plan de seguridad',
              detail:
                'Qué recursos tiene para un momento de desesperación, propios y de afuera. Con los teléfonos de su psiquiatra, su médico, su psicólogo, amigos y familia.',
              why: 'Tener un plan con pasos concretos puede ayudar a reducir el riesgo de actuar por esos pensamientos.',
              sources: [MSP_TEENS, NIMH_SUICIDE],
            },
            {
              title: 'Controlá que le den la consulta',
              detail:
                'La primera es en 7 días como máximo, y el seguimiento dura por lo menos 6 meses. El plan del Ministerio dice que el comité de recepción tiene que recibir antes de las 48 horas a quien tuvo un intento, a cualquier edad, y que, si indica psicoterapia, empieza sin espera. Si no se la dan, reclamá en el prestador y después en el Ministerio.',
              why: 'Mantener el contacto y el seguimiento ayuda a reducir el riesgo de otro intento.',
              sources: [MSP_TERMS, MSP_PLAN, MSP_TEENS, NIMH_SUICIDE, ...COMPLAINTS.slice(0, 2).map(({ source }) => source)],
            },
            {
              title: 'Pedí apoyo para vos',
              detail: 'Tu prestador tiene grupos gratis para quienes son cercanos a alguien que tuvo un intento en el último año.',
              why: 'El Ministerio lo recomienda a las familias cuando la rabia, la vergüenza o la desesperación hacen más difícil hablar con la persona.',
              sources: [MSP_SERVICES, MSP_TEENS],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Juzgar el motivo o decir que no era para tanto',
          why: 'Puede hacer que se sienta culpable, criticada o sola justo cuando más necesita hablar.',
          sources: [MSP_TEENS, RETHINK],
        },
        {
          title: 'Esconderlo por vergüenza',
          why: 'Sin contarlo no hay red de apoyo, y la van a necesitar.',
          sources: [MSP_TEENS],
        },
        {
          title: 'Hacer como si no hubiera pasado',
          why: 'Suele ser mejor hablar de frente de lo que siente que esquivarlo.',
          sources: [RETHINK],
        },
      ],
    },
    mi: {
      title: 'Tuve un intento de suicidio: qué viene ahora',
      heading: 'Tuve un intento',
      lead: 'Que estés leyendo esto importa. Hay atención que te corresponde, y gente que te puede acompañar mientras llega.',
      moments: [
        {
          id: 'primero',
          title: 'Los primeros días',
          tips: [
            {
              title: 'Si te lastimaste, andá ahora a una emergencia',
              detail: 'O llamá al 105 o al 911, o pedile a alguien que llame.',
              why: 'Una emergencia de salud mental es tan seria como una física. No le hacés perder el tiempo a nadie.',
              sources: [NHS_SUICIDE, RETHINK],
            },
            {
              title: 'No te quedes a solas',
              detail: 'Pedile a alguien que se quede con vos, o andá a su casa.',
              why: 'Quienes te quieren te pueden dar apoyo y ayudarte a estar a salvo.',
              sources: [NHS_SUICIDE],
            },
            {
              title: 'Pedí tu consulta',
              detail: 'Te corresponde en 7 días como máximo, con seguimiento por lo menos 6 meses.',
              why: 'Que un equipo siga en contacto con vos ayuda a reducir el riesgo de otro intento.',
              sources: [MSP_TERMS, NIMH_SUICIDE],
            },
          ],
        },
        {
          id: 'seguir',
          title: 'Para seguir',
          tips: [
            {
              title: 'Escribí tu plan para los malos momentos',
              detail: 'A quién llamar, a dónde ir, qué te calma y qué te importa. Dale una copia a alguien.',
              ...SAFETY_PLAN,
            },
            {
              title: 'Usá la psicoterapia que te corresponde',
              detail: 'Después de un intento la cubre tu prestador, a cualquier edad y con el copago más bajo.',
              why: 'Hay terapias que ayudan. Una de ellas, la dialéctica conductual, mostró que reduce las conductas suicidas en adolescentes y los intentos en personas adultas con trastorno límite de la personalidad.',
              sources: [DECREE_2024, MSP_SERVICES, NIMH_SUICIDE],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Dejar de golpe la medicación',
          why: 'En general el beneficio de tomarla es mayor que el riesgo, y para dejarla hace falta control médico. Si te sentís peor, hablalo enseguida con quien te la indicó.',
          sources: [RETHINK],
        },
        {
          title: 'Tomar alcohol u otras drogas',
          why: 'Evitarlos puede reducir el riesgo de suicidio.',
          sources: [MEDLINE_SUICIDE],
        },
      ],
    },
  },
  places: [
    CRISIS_LINE,
    ASK_FOR_CARE,
    PUBLIC_TEAMS,
    YOUTH,
    {
      href: '/ayuda#reclamar',
      name: 'Reclamar si no te atienden a tiempo',
      why: 'El Ministerio fija plazos máximos. Primero se reclama en el prestador y después en el Ministerio.',
    },
  ],
  related: [
    ['/trastornos/autolesiones', 'Autolesiones'],
    ['/trastornos/depresion', 'Depresión'],
    ['/trastornos/duelo', 'Duelo'],
    ['/internacion', 'Internación'],
  ],
  unknowns: [
    'La guía del Ministerio que usamos es para familias de adolescentes. No encontramos una uruguaya para familias de personas adultas.',
  ],
  checkedOn: CHECKED_ON,
};
