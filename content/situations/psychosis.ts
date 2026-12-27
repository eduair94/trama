import type { Situation } from '@/lib/situations';
import { RCPSYCH_CARERS } from '../care-sources';
import {
  ASK_FOR_CARE,
  CHECKED_ON,
  CRISIS_LINE,
  FIRST_AID,
  MEDICAL_EMERGENCY,
  NHS_PSYCHOSIS,
  NIMH_PSYCHOSIS,
  PUBLIC_TEAMS,
} from './sources';

export const PSYCHOSIS: Situation = {
  slug: 'oye-voces',
  name: 'Oye voces o cree cosas que los demás no ven',
  summary: 'Cómo hablarle sin discutir, cómo bajar la tensión y por qué conviene que la vean cuanto antes.',
  urgent: {
    cerca: [
      'Quiere hacerse daño o lastimar a otra persona, o las voces se lo piden.',
      'Está muy agitada o fuera de control.',
      'Tuvo un bebé hace poco: es una urgencia, y no puede quedar sola ni un momento.',
    ],
    mi: [
      'Pensás en hacerte daño o en lastimar a alguien, o las voces te lo piden.',
      'Tuviste un bebé hace poco: es una urgencia. No te quedes a solas ni un momento.',
    ],
  },
  sides: {
    cerca: {
      title: 'Alguien cercano oye voces: qué hacer',
      heading: 'Alguien cercano oye voces o cree cosas extrañas',
      lead: 'También se lo llama delirios o brote psicótico. Para la persona es real, y puede dar mucho miedo. No tenés que convencerla: tenés que ayudarla a sentirse a salvo y a que la vean.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'Acercate con calma y decile qué vas a hacer',
              detail:
                'Mantené una distancia cómoda para los dos. Avisá hasta lo más chico: "Voy a sacar el teléfono". Si tiene un arma o te da miedo, no te acerques: alejate y llamá al 911.',
              why: 'Puede desconfiar de todos, también de quienes quiere. Los movimientos bruscos la pueden alterar más.',
              sources: [FIRST_AID],
            },
            {
              title: 'Hablale de lo que siente, no de si es cierto',
              detail: 'No le des la razón ni la contradigas. Podés decir: "Debe dar mucho miedo. ¿Qué te haría sentir a salvo?".',
              why: 'Estas ideas no se van con razones. Lo que siente, en cambio, es real.',
              sources: [FIRST_AID],
            },
            {
              title: 'Bajen los estímulos',
              detail: 'Ofrecele apagar la televisión o bajar las luces. Que hable una sola persona por vez.',
              why: 'Con mucho ruido o mucha gente encima se puede sentir abrumada.',
              sources: [FIRST_AID],
            },
            {
              title: 'Dale opciones para ir a atenderse',
              detail: '"¿Querés ir conmigo o preferís que te acompañe otra persona?".',
              why: 'Elegir le devuelve algo de control, y es mejor que vaya por su voluntad.',
              sources: [FIRST_AID],
            },
            {
              title: 'Que la vean cuanto antes, aunque sea la primera vez',
              detail: 'En la emergencia, con su psiquiatra o con su médico.',
              why: 'Con tratamiento temprano la recuperación suele ser mejor. Y puede haber otra causa: falta de sueño, un medicamento, alcohol, drogas u otra enfermedad.',
              sources: [NIMH_PSYCHOSIS, NHS_PSYCHOSIS],
            },
            {
              title: 'Si llamás al 105 o al 911, contá lo que ves',
              detail:
                'Qué hace, qué dice, si ya tiene un diagnóstico, si puede hacerse daño y si hay un arma cerca. Decí que necesita ayuda médica urgente.',
              why: 'Los hechos le sirven más al equipo que decir "está psicótica".',
              sources: [FIRST_AID],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Cuando esté mejor',
          tips: [
            {
              title: 'Armen un plan para la próxima',
              detail: 'Qué señales aparecen antes, qué ayudó otras veces y a quién llamar. Que lo comparta con su equipo.',
              why: 'Cuando está bien puede decidir ella qué quiere que hagan si vuelve a pasar.',
              sources: [RCPSYCH_CARERS, FIRST_AID],
            },
            {
              title: 'Buscá apoyo para vos',
              detail: 'Un amigo, un profesional o un grupo de familiares.',
              why: 'Es común quedar con miedo, tristeza o enojo. No tenés que encontrarle solución a todo.',
              sources: [FIRST_AID],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Reírte, alarmarte o pedirle que lo frene con voluntad',
          why: 'No se puede frenar con voluntad, así que pedírselo no sirve.',
          sources: [FIRST_AID],
        },
        {
          title: 'Hablar en voz baja con otros sobre ella',
          why: 'Si ya desconfía, eso aumenta la desconfianza.',
          sources: [FIRST_AID],
        },
        {
          title: 'Amenazarla con internarla',
          why: 'Buscar ayuda no quiere decir internarse: muchas veces el tratamiento es ambulatorio. La amenaza puede darle más miedo o ponerla más agresiva.',
          sources: [FIRST_AID],
        },
        {
          title: 'Suponer que es peligrosa',
          why: 'Quienes viven esto no suelen ser agresivos. Corren mucho más riesgo de hacerse daño que otras personas, y es más frecuente que sufran violencia a que la ejerzan.',
          sources: [FIRST_AID],
        },
      ],
    },
    mi: {
      title: 'Oigo voces o siento que me persiguen: qué hacer',
      heading: 'Oigo voces, o siento que me persiguen',
      lead: 'Lo que te pasa tiene tratamiento. Pedir ayuda no quiere decir que te vayan a internar.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'Si las voces te piden que te lastimes o lastimes a alguien, llamá al 911',
              detail: 'O al 0800 0767, a cualquier hora. No te quedes a solas.',
              why: 'Quienes pasan por esto corren más riesgo de hacerse daño que otras personas. Es una urgencia, como cualquier otra de salud.',
              sources: [NHS_PSYCHOSIS],
            },
            {
              title: 'Contáselo hoy a alguien de confianza',
              detail: 'Podés pedirle que te acompañe a la consulta.',
              why: 'Contarlo puede costar mucho al principio, y no tenés que arreglarte a solas.',
              sources: [FIRST_AID],
            },
            {
              title: 'Pedí que te vean cuanto antes',
              detail: 'Tu psiquiatra, tu médico o la puerta de emergencia.',
              why: 'Tratarlo temprano funciona mejor. Y puede tener otra causa: falta de sueño, un medicamento, alcohol, drogas u otra enfermedad.',
              sources: [NHS_PSYCHOSIS, NIMH_PSYCHOSIS],
            },
            {
              title: 'No tomes alcohol ni otras drogas',
              why: 'Pueden empeorar lo que te pasa.',
              sources: [NHS_PSYCHOSIS],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Cuando estés mejor',
          tips: [
            {
              title: 'Escribí qué querés que hagan si vuelve a pasar',
              detail: 'Tus señales, qué te ayuda, a quién llamar y qué no querés. Dáselo a tu equipo y a alguien de confianza.',
              why: 'Así los demás saben qué preferís, aunque en ese momento no puedas explicarlo. Si hay un riesgo grave, puede que no se siga todo.',
              sources: [FIRST_AID, RCPSYCH_CARERS],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Dejar de golpe la medicación',
          why: 'Puede hacer que los síntomas vuelvan. Si te cae mal, hablalo con quien te la indicó.',
          sources: [NHS_PSYCHOSIS],
        },
        {
          title: 'Aislarte',
          why: 'Alejarse de los demás es una de las señales de aviso de la psicosis. Que alguien sepa cómo estás ayuda a verlas.',
          sources: [NIMH_PSYCHOSIS],
        },
      ],
    },
  },
  places: [
    CRISIS_LINE,
    MEDICAL_EMERGENCY,
    ASK_FOR_CARE,
    PUBLIC_TEAMS,
    {
      href: '/servicios/hospital-vilardebo',
      name: 'Si pensabas ir al Vilardebó',
      why: 'Desde el 21 de diciembre de 2026 no recibe internaciones nuevas, y su emergencia sólo atiende a quien llega por sus medios. Andá a la emergencia de otro hospital de ASSE: la ficha los nombra.',
    },
    { service: 'federacion-caminantes', why: 'Reúne a organizaciones de familiares de todo el país: gente que ya pasó por esto.' },
    {
      href: '/guia#familia',
      name: 'Internación: qué dice la ley',
      why: 'Cuándo se puede internar a alguien sin su acuerdo y quién lo controla.',
    },
  ],
  related: [
    ['/trastornos/esquizofrenia-y-psicosis', 'Esquizofrenia y psicosis'],
    ['/trastornos/trastorno-bipolar', 'Trastorno bipolar'],
    ['/trastornos/embarazo-y-posparto', 'Embarazo y posparto'],
    ['/trastornos/demencias-y-alzheimer', 'Demencias y Alzheimer'],
    ['/adicciones/cannabis', 'Cannabis'],
  ],
  unknowns: ['No encontramos una guía uruguaya de primeros auxilios para esta situación. Usamos la que se adaptó para Argentina y Chile.'],
  checkedOn: CHECKED_ON,
};
