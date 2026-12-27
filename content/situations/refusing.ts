import type { Situation } from '@/lib/situations';
import { RCPSYCH_CARERS } from '../care-sources';
import { MENTAL_HEALTH_LAW, PATIENTS_LAW } from '../guide';
import {
  ASK_FOR_CARE,
  CHECKED_ON,
  CRISIS_LINE,
  DRUGS_LINE,
  FIRST_AID,
  MEDLINE_SUICIDE,
  MSP_TALK,
  NHS_ANGER,
  SUPPORT_LINE,
  YOUTH,
} from './sources';

export const REFUSES_HELP: Situation = {
  slug: 'no-quiere-ayuda',
  name: 'No quiere pedir ayuda',
  summary: 'Cómo hablarlo sin pelear, qué podés hacer mientras tanto y cuándo no hay que esperar.',
  urgent: {
    cerca: ['Habla de morir o de hacerse daño.', 'Puede lastimar a otra persona.'],
    mi: ['Pensás en morir o en hacerte daño.', 'Sentís que podés lastimar a otra persona.'],
  },
  sides: {
    cerca: {
      title: 'Mi familiar no quiere ayuda: qué puedo hacer',
      heading: 'Alguien cercano no quiere pedir ayuda',
      lead: 'No quiere ir al psicólogo ni al psiquiatra, o dice que no le pasa nada. En general no la podés obligar. Sí podés cuidar el vínculo, facilitarle el camino y buscar apoyo para vos.',
      moments: [
        {
          id: 'hablar',
          title: 'Cómo hablarlo',
          tips: [
            {
              title: 'Contale con calma qué te preocupa',
              detail: 'Decí lo que ves, sin ponerle un nombre: "Hace semanas que casi no dormís".',
              why: 'Las etiquetas y los juicios pueden dar vergüenza y poner a la defensiva.',
              sources: [FIRST_AID, MSP_TALK],
            },
            {
              title: 'Preguntale por qué no quiere, y escuchá',
              detail: 'Sin discutir la respuesta.',
              why: 'Puede tener miedo a que la internen, creer que nada la va a ayudar o no saber a dónde ir. A cada motivo se le puede buscar una respuesta.',
              sources: [FIRST_AID, MEDLINE_SUICIDE],
            },
            {
              title: 'Buscá algo que también le moleste a ella',
              detail:
                'Tal vez no acepta que está mal, pero sí que duerme mal o que se pone nerviosa con gente. Proponele consultar por eso.',
              why: 'Es más fácil pedir ayuda por un problema que uno reconoce.',
              sources: [FIRST_AID],
            },
            {
              title: 'Ofrecé acompañarla',
              detail: 'Pedir la hora, llevarla, esperar afuera. O preguntale quién prefiere que vaya.',
              why: 'Hacer trámites o llamadas puede costar mucho cuando una persona está mal.',
              sources: [FIRST_AID, RCPSYCH_CARERS],
            },
            {
              title: 'Preparate para varias charlas',
              why: 'Pueden hacer falta varias. Si cuidás la relación, puede aceptar tu ayuda más adelante.',
              sources: [FIRST_AID],
            },
          ],
        },
        {
          id: 'mientras',
          title: 'Mientras tanto',
          tips: [
            {
              title: 'Pedí orientación vos',
              detail: 'Las líneas también atienden a familiares. Si ya tiene un equipo, contales lo que ves.',
              why: 'Tu ayuda y tu descanso no dependen de que la otra persona acepte.',
              sources: [RCPSYCH_CARERS],
            },
            {
              title: 'Anotá los cambios que ves, con fecha',
              why: 'El día que consulte, contar qué hizo, qué dijo y cuándo le da al profesional lo que necesita.',
              sources: [FIRST_AID, RCPSYCH_CARERS],
            },
            {
              title: 'Tené claro cuándo no se espera',
              detail: 'Si corre peligro o pone en peligro a otra persona, llamá al 911, al 105 o a su emergencia móvil, aunque no quiera.',
              why: 'La ley permite internar sin acuerdo sólo en casos graves: riesgo inminente de vida para ella o para otros, o una capacidad de juicio afectada, si no internarla puede empeorarla mucho o impedir un tratamiento que sólo se da en internación.',
              sources: [MENTAL_HEALTH_LAW, RCPSYCH_CARERS],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Amenazarla con internarla',
          why: 'La amenaza puede darle más miedo o ponerla más agresiva.',
          sources: [FIRST_AID],
        },
        {
          title: 'Ponerle un diagnóstico vos',
          why: 'Etiquetar suma vergüenza, y del diagnóstico se ocupa un profesional.',
          sources: [MSP_TALK, FIRST_AID],
        },
      ],
    },
    mi: {
      title: 'Me dicen que pida ayuda y no quiero',
      heading: 'Me dicen que pida ayuda y no sé si quiero',
      lead: 'La decisión es tuya. Esto es para que la tomes sabiendo qué pasa si consultás y qué no.',
      moments: [
        {
          id: 'pensar',
          title: 'Para pensarlo',
          tips: [
            {
              title: 'Fijate qué te está costando',
              detail: 'Dormir, trabajar, estudiar, estar con gente, controlar el enojo, disfrutar algo.',
              why: 'Podés consultar si algo te cuesta y lo que probaste no funciona.',
              sources: [NHS_ANGER, FIRST_AID],
            },
            {
              title: 'Consultar no te obliga a nada',
              detail: 'Podés preguntar, escuchar opciones y decir que no. También podés cambiar de idea después.',
              why: 'Por ley, el tratamiento necesita tu consentimiento y lo podés retirar cuando quieras. Las excepciones son una urgencia y los casos graves en que la ley permite internar sin acuerdo.',
              sources: [PATIENTS_LAW, MENTAL_HEALTH_LAW],
            },
            {
              title: 'Pedir ayuda no quiere decir internarte',
              why: 'Muchas veces el tratamiento es con consultas, sin dejar tu casa.',
              sources: [FIRST_AID],
            },
          ],
        },
        {
          id: 'probar',
          title: 'Si querés probar',
          tips: [
            {
              title: 'Empezá por algo chico',
              detail: 'Una llamada al 0800 1920, o contárselo a una persona en la que confíes.',
              why: 'Hablar con alguien que te escucha sin juzgar ya puede aliviar.',
              sources: [FIRST_AID, MEDLINE_SUICIDE],
            },
            {
              title: 'Andá con alguien',
              detail: 'Que te acompañe hasta la puerta, o que entre con vos.',
              why: 'Podés pedírselo a alguien de confianza: no tenés que ir a solas.',
              sources: [FIRST_AID],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Pensar que pedir ayuda es ser débil',
          why: 'Es una de las razones por las que hay gente que no la busca. Pedir ayuda es un signo de fortaleza.',
          sources: [MEDLINE_SUICIDE, FIRST_AID],
        },
      ],
    },
  },
  places: [
    CRISIS_LINE,
    SUPPORT_LINE,
    DRUGS_LINE,
    ASK_FOR_CARE,
    YOUTH,
    {
      href: '/familias',
      name: 'Guía para familiares',
      why: 'Qué te pueden contar a vos, qué podés contar y cómo prepararte para hablar con su psiquiatra.',
    },
    {
      href: '/guia#familia',
      name: 'Internación: qué dice la ley',
      why: 'Cuándo se puede internar a alguien sin su acuerdo, quién firma y quién lo controla.',
    },
  ],
  related: [
    ['/adicciones/familiares', 'Familiares de alguien que consume'],
    ['/trastornos/esquizofrenia-y-psicosis', 'Esquizofrenia y psicosis'],
    ['/trastornos/trastorno-bipolar', 'Trastorno bipolar'],
    ['/trastornos/trastornos-de-la-conducta-alimentaria', 'Trastornos de la conducta alimentaria'],
    ['/trastornos/cuidar-a-alguien', 'Cuidar a alguien'],
  ],
  unknowns: [],
  checkedOn: CHECKED_ON,
};
