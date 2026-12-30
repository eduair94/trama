import type { Situation } from '@/lib/situations';
import { INAU } from '../help';
import {
  CHECKED_ON,
  CRISIS_LINE,
  DRUGS_LINE,
  JND_ALERT,
  JND_GUIDE,
  MEDICAL_EMERGENCY,
  MEDLINE_DRUGS,
  MEDLINE_SUICIDE,
  MEDLINE_WITHDRAWAL,
  MSP_TERMS,
  NHS_ALCOHOL,
  NIDA,
  SJA_RECOVERY,
} from './sources';

const CIUDADELA = {
  service: 'ciudadela',
  why: 'La puerta de entrada gratis a la red pública. Se va sin cita previa, también la familia.',
} as const;

/* It says "consumió de más" and never the clinical word: a text about suicide must not carry it, and the two meet in lists. */
export const TOO_MUCH: Situation = {
  slug: 'consumio-de-mas',
  name: 'Tomó o consumió de más',
  summary: 'Primeros auxilios por alcohol u otras drogas: cómo ponerla, qué no darle y cuándo llamar a la emergencia.',
  urgent: {
    cerca: [
      'No responde o no la podés despertar.',
      'Respira lento, raro o deja de respirar.',
      'Está pálida o azulada.',
      'Tiene convulsiones.',
      'Está muy acalorada después de consumir.',
      'Está muy agitada, confundida o ve cosas que no están.',
    ],
    mi: ['Te cuesta respirar o se te cierra el pecho.', 'Te estás por desmayar.', 'Te confundís o ves cosas que no están.'],
  },
  sides: {
    cerca: {
      title: 'Tomó o consumió de más: primeros auxilios',
      heading: 'Alguien tomó o consumió de más',
      lead: 'Si dudás, llamá al 105, al 911 o a su emergencia móvil. Una persona muy borracha también puede estar en peligro: mucha gente lo llama coma etílico. Mientras llega la ayuda, esto es lo que podés hacer.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'Si no respira, llamá a la emergencia y empezá con masaje cardíaco',
              detail: 'Si hay alguien más, que llame mientras vos empezás.',
              why: 'Es lo primero que indican las guías cuando una persona no respira. No esperes a que llegue la ambulancia para empezar.',
              sources: [MEDLINE_DRUGS, SJA_RECOVERY],
            },
            {
              title: 'Quedate con la persona',
              why: 'Se puede ahogar con su propio vómito o dejar de respirar, y alguien tiene que darse cuenta.',
              sources: [NHS_ALCOHOL],
            },
            {
              title: 'Si está despierta, sentala. Si no responde pero respira bien, ponela de costado',
              detail: 'Con la cabeza un poco hacia atrás y la pierna de arriba doblada. Fijate todo el tiempo si respira.',
              why: 'De costado, el aire pasa y el vómito sale sin trabar la respiración.',
              sources: [NHS_ALCOHOL, SJA_RECOVERY, MEDLINE_DRUGS],
            },
            {
              title: 'Si pudo ser para hacerse daño, no la dejes sola',
              detail:
                'Ni siquiera después de pedir ayuda. Contáselo al equipo médico. Para vos y para ella está el 0800 0767, a cualquier hora.',
              why: 'Si hubo un intento de suicidio, además de atender el cuerpo hay que cuidar que no quede a solas.',
              sources: [MEDLINE_SUICIDE],
            },
            {
              title: 'Averiguá qué consumió, cuánto y cuándo',
              detail: 'Guardá los envases o lo que haya quedado, y contáselo al equipo médico. Para orientarte, llamá al 1722.',
              why: 'Son datos que el equipo médico necesita para atenderla.',
              sources: [MEDLINE_DRUGS, JND_GUIDE],
            },
            {
              title: 'Si fue alcohol, abrigala',
              detail: 'Aunque sea un día cálido. Si está despierta, traga bien y no vomita, dale agua de a sorbos.',
              why: 'Se puede enfriar demasiado y deshidratar.',
              sources: [NHS_ALCOHOL, JND_GUIDE],
            },
            {
              title: 'Si fue otra droga y está muy acalorada, llamá ya a la emergencia',
              detail:
                'Mientras esperás, llevala a un lugar fresco y aireado. No le des nada de comer ni de tomar hasta saber qué consumió.',
              why: 'Algunas drogas suben mucho la temperatura del cuerpo, y eso lo tiene que atender un equipo de salud lo antes posible.',
              sources: [JND_GUIDE],
            },
            {
              title: 'Si está asustada por el efecto, bajá todo un cambio',
              detail:
                'Un lugar tranquilo, voz calma, y recordale que va a pasar. Si dura mucho, llevala a un servicio de salud. Si está muy agitada o agresiva, o ve cosas que no están, llamá al 105 o al 911.',
              why: 'El efecto pasa. Mientras tanto, lo fundamental es tranquilizarla y no dejarla a solas.',
              sources: [JND_GUIDE],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Al día siguiente',
          tips: [
            {
              title: 'Elegí un buen momento para hablar',
              detail: 'Pensá antes cómo te gustaría que te hablaran a vos. Decile que te importa.',
              why: 'La Junta Nacional de Drogas recomienda dejar de lado los juicios y lo que genera culpa: la ayuda sirve más con diálogo y respeto.',
              sources: [JND_GUIDE],
            },
            {
              title: 'Llamá vos al *1020',
              detail: 'Orientan también a familiares, aunque la persona no quiera llamar.',
              why: 'La situación te puede sobrepasar, y contar con ayuda extra es importante.',
              sources: [JND_GUIDE],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Dejarla durmiendo a solas para que se le pase',
          why: 'Puede vomitar o dejar de respirar sin que nadie lo note.',
          sources: [NHS_ALCOHOL],
        },
        { title: 'Darle café', why: 'La puede deshidratar más.', sources: [NHS_ALCOHOL] },
        {
          title: 'Meterla en una ducha fría',
          why: 'Se puede enfriar demasiado, caerse o desmayarse en el agua.',
          sources: [NHS_ALCOHOL],
        },
        {
          title: 'Darle comida o hacerla vomitar',
          why: 'Con la comida se puede ahogar. Tampoco hay que hacerla vomitar.',
          sources: [NHS_ALCOHOL],
        },
        {
          title: 'Discutir o pedirle explicaciones',
          why: 'Bajo el efecto no puede razonar. Y para ayudarla ahora no hace falta saber por qué lo hizo.',
          sources: [MEDLINE_DRUGS],
        },
      ],
    },
    mi: {
      title: 'Consumí de más y me siento mal: qué hago',
      heading: 'Consumí de más y me siento mal',
      lead: 'Avisale a alguien ya. Si te cuesta respirar, se te cierra el pecho o te estás por desmayar, llamá al 105 o al 911.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'No te quedes a solas',
              detail: 'Decile a alguien qué consumiste, o abrile la puerta a quien venga a ayudarte.',
              why: 'Si te sentís peor, otra persona puede pedir ayuda por vos.',
              sources: [JND_GUIDE, NHS_ALCOHOL],
            },
            {
              title: 'Contá la verdad a quien te atienda',
              detail: 'Qué fue, cuánto y a qué hora. También podés llamar al 1722: atienden médicos toxicólogos.',
              why: 'Son datos que el equipo médico necesita para atenderte.',
              sources: [MEDLINE_DRUGS, JND_GUIDE],
            },
            {
              title: 'No sigas, y no mezcles',
              why: 'Mezclar puede sumar efectos y hacerlos más difíciles de controlar.',
              sources: [JND_GUIDE],
            },
            {
              title: 'Si te asusta el efecto, buscá un lugar tranquilo y con aire',
              detail: 'Con alguien de confianza. Si no afloja, andá a un servicio de salud.',
              why: 'La sensación pasa. Con calma alrededor es más llevadera.',
              sources: [JND_GUIDE],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Los días que siguen',
          tips: [
            {
              title: 'Si tomás mucho y seguido, no lo cortes de golpe sin ayuda médica',
              detail:
                'Si después de dejar te confundís, ves cosas que no están o tenés fiebre o convulsiones, andá a la emergencia o llamá al 105.',
              why: 'La abstinencia de alcohol puede volverse grave muy rápido, incluso poner en peligro la vida.',
              sources: [MEDLINE_WITHDRAWAL, JND_GUIDE],
            },
            {
              title: 'Hablá con alguien del *1020 o de un Ciudadela',
              why: 'Es gratis, sin cita previa, y te orientan según lo que necesites.',
              sources: [JND_GUIDE],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Manejar, aunque sea hasta la emergencia',
          why: 'Estás más lento y con menos coordinación de lo que parece. Que te lleve alguien o llamá al 105.',
          sources: [NHS_ALCOHOL, JND_GUIDE],
        },
        {
          title: 'Probar con café o una ducha fría',
          why: 'El café te puede deshidratar, y en la ducha te podés caer o enfriar demasiado.',
          sources: [NHS_ALCOHOL],
        },
      ],
    },
  },
  places: [
    MEDICAL_EMERGENCY,
    {
      phone: '911',
      name: 'Emergencia',
      source: INAU,
      why: 'Si no responde, respira raro o tiene convulsiones. Contá qué pasa y dónde están.',
    },
    {
      phone: '1722',
      name: 'Centro de toxicología (CIAT)',
      source: JND_ALERT,
      why: 'Atienden médicos toxicólogos, que te orientan según lo que consumió. Un informe oficial de 2022 dice que está disponible las 24 horas. Si no te atienden, llamá al 105 o a tu emergencia móvil.',
    },
    CRISIS_LINE,
    DRUGS_LINE,
    CIUDADELA,
  ],
  related: [
    ['/que-hacer/recaida', 'Volvió a consumir después de dejar'],
    ['/que-hacer/ideas-de-morir', 'Habla de morir'],
    ['/adicciones/alcohol', 'Alcohol'],
    ['/adicciones/cocaina-y-pasta-base', 'Cocaína y pasta base'],
    ['/adicciones/drogas-sinteticas-y-opioides', 'Drogas sintéticas y opioides'],
    ['/adicciones/tranquilizantes', 'Tranquilizantes'],
    ['/adicciones/cannabis', 'Cannabis'],
  ],
  unknowns: [
    'No llamamos al 1722 ni al *1020: no sabemos cuánto demoran en atender. Las 24 horas del 1722 salen de un informe de 2022: no encontramos una página más nueva que lo diga. Tampoco una que diga si el 105 llega a todo el país.',
  ],
  checkedOn: CHECKED_ON,
};

export const RELAPSE: Situation = {
  slug: 'recaida',
  name: 'Volvió a consumir después de dejar',
  summary: 'Por qué una recaída no borra lo avanzado, qué riesgo tiene y cómo retomar el tratamiento.',
  urgent: {
    cerca: ['No responde, respira raro o tiene convulsiones.', 'Está muy confundida, agitada o ve cosas que no están.'],
    mi: ['Te cuesta respirar, se te cierra el pecho o te estás por desmayar.', 'Te confundís o ves cosas que no están.'],
  },
  sides: {
    cerca: {
      title: 'Recaída de un familiar: qué hacer y qué decir',
      heading: 'Alguien cercano volvió a consumir',
      lead: 'Da bronca y tristeza. No quiere decir que todo fracasó: quiere decir que hay que volver a ajustar el tratamiento.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'Primero mirá si está en peligro',
              detail: 'Si no responde, respira raro o está muy confundida, llamá al 105 o al 911.',
              why: 'Después de un tiempo sin consumir, el cuerpo ya no está acostumbrado: la misma cantidad de antes puede ser demasiado, y con algunas drogas puede ser mortal.',
              sources: [NIDA],
            },
            {
              title: 'Decile que se puede retomar',
              detail: '"Me alegra que me lo cuentes. ¿Cómo seguimos?".',
              why: 'Una recaída no significa que el tratamiento falló. Pasa en una proporción parecida a la de otras enfermedades crónicas, como el asma o la presión alta.',
              sources: [NIDA],
            },
            {
              title: 'Dejá la charla larga para cuando los dos estén bien',
              detail: 'Buscá un buen momento y pensá antes qué querés decir.',
              why: 'La Junta Nacional de Drogas recomienda un trato cálido y sin juicios, que le deje claro que te importa.',
              sources: [JND_GUIDE],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Los días que siguen',
          tips: [
            {
              title: 'Que vuelva a su equipo cuanto antes',
              detail: 'Si no tiene, en el prestador cada espera es de hasta 7 días cuando hay consumo problemático.',
              why: 'La recaída es una señal de que hay que retomar el tratamiento, cambiarlo o probar otro.',
              sources: [NIDA, MSP_TERMS],
            },
            {
              title: 'Ayudala a ver qué hubo antes',
              detail: 'Puede ser estrés, un lugar, una persona o un estado de ánimo.',
              why: 'Son los disparadores más comunes. Reconocerlos permite evitarlos o prepararse.',
              sources: [NIDA],
            },
            {
              title: 'Sumate a un grupo o llamá al *1020',
              why: 'La situación te puede sobrepasar. Hay ayuda para vos aunque la persona no la quiera para sí.',
              sources: [JND_GUIDE],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Decirle "otra vez lo mismo" o "tiraste todo"',
          why: 'La culpa y los reproches no ayudan a acercarse. Y no es cierto: la recaída puede ser parte de la recuperación.',
          sources: [JND_GUIDE, NIDA],
        },
        {
          title: 'Dar por perdido el tratamiento',
          why: 'Dejar de seguir el plan hace más probable otra recaída.',
          sources: [NIDA],
        },
      ],
    },
    mi: {
      title: 'Recaí en el consumo: qué hago ahora',
      heading: 'Volví a consumir',
      lead: 'No empezás de cero. Les pasa a muchas personas que se están recuperando, y se puede retomar.',
      moments: [
        {
          id: 'ahora',
          title: 'Ahora',
          tips: [
            {
              title: 'Cuidado con la cantidad de antes',
              detail: 'Si te sentís mal, llamá al 105 o al 911.',
              why: 'Tu cuerpo ya no está acostumbrado: lo que antes aguantabas ahora puede ser demasiado, y con algunas drogas puede ser mortal.',
              sources: [NIDA],
            },
            {
              title: 'Avisale hoy a alguien',
              detail: 'A una persona de confianza, a tu equipo, a tu grupo o al *1020, a cualquier hora.',
              why: 'Consumir a solas es más peligroso: nadie puede ayudarte si algo sale mal.',
              sources: [JND_GUIDE],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Los días que siguen',
          tips: [
            {
              title: 'Volvé a tu tratamiento y contá lo que pasó',
              detail: 'Si no tenés equipo, tu prestador te tiene que ver: cada espera es de hasta 7 días cuando hay consumo problemático.',
              why: 'No es una falta: es información. Sirve para retomar el tratamiento, cambiarlo o probar otro.',
              sources: [NIDA, MSP_TERMS],
            },
            {
              title: 'Anotá qué pasó antes',
              detail: 'Dónde estabas, con quién, qué sentías.',
              why: 'El estrés, la gente, los lugares y los estados de ánimo son los disparadores más comunes. Verlos ayuda a prepararte.',
              sources: [NIDA],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Pensar que perdiste todo lo que avanzaste',
          why: 'Una recaída no significa que el tratamiento falló.',
          sources: [NIDA],
        },
        {
          title: 'Dejar de ir por vergüenza',
          why: 'Cortar el tratamiento hace más probable volver a recaer.',
          sources: [NIDA],
        },
      ],
    },
  },
  places: [
    DRUGS_LINE,
    CIUDADELA,
    { service: 'narcoticos-anonimos', why: 'Grupos gratis de personas que también dejaron de consumir, con teléfono las 24 horas.' },
    { service: 'alcoholicos-anonimos', why: 'Lo mismo, si el problema es el alcohol.' },
    { service: 'nar-anon-uruguay', why: 'Para la familia y los amigos de quien consume drogas.' },
    { service: 'al-anon-uruguay', why: 'Para la familia y los amigos de quien tiene problemas con el alcohol.' },
  ],
  related: [
    ['/que-hacer/consumio-de-mas', 'Tomó o consumió de más'],
    ['/adicciones/familiares', 'Familiares de alguien que consume'],
    ['/adicciones/alcohol', 'Alcohol'],
    ['/adicciones/cocaina-y-pasta-base', 'Cocaína y pasta base'],
    ['/adicciones/juego-y-apuestas', 'Juego y apuestas'],
    ['/adicciones/tabaco-y-vapeo', 'Tabaco y vapeo'],
  ],
  unknowns: ['Lo que decimos sobre recaídas sale de una fuente de Estados Unidos. No encontramos una uruguaya.'],
  checkedOn: CHECKED_ON,
};
