import {
  CARERS_MENU,
  ETHICS_LAW,
  MEDLINE_ANAPHYLAXIS,
  MEDLINE_CARERS,
  MEDLINE_EVALUATION,
  MINORS_DECREE,
  NIMH_BIPOLAR,
  NIMH_SCHIZOPHRENIA,
  RCPSYCH_CARERS,
  type TalkList,
} from './care-sources';
import { PATIENTS_LAW } from './guide';
import type { Step } from './help';

/* The guide for relatives. How to start a talk with somebody and what to do in danger is in `COMPANY` (`content/help.ts`), not here. */

export const START: Step[] = [
  {
    title: 'Preguntale en qué quiere que la ayudes',
    detail:
      'Acuerden cuánto vas a participar y en qué: turnos, medicación, hablar con el equipo. Puede querer ayuda con unas cosas y no con otras, y puede cambiar de idea.',
    source: RCPSYCH_CARERS,
  },
  {
    title: 'Ofrecé cosas concretas',
    detail: 'Por ejemplo, llevarla a la consulta, ir a buscar los medicamentos a la farmacia o invitarla a una salida.',
    source: NIMH_BIPOLAR,
  },
  {
    title: 'Contá lo que ves y dejá el nombre para la consulta',
    detail:
      'No hay un análisis que muestre un trastorno mental. El profesional llega al diagnóstico con lo que la persona cuenta, lo que observa y, a veces, cuestionarios y estudios para descartar otra causa.',
    source: MEDLINE_EVALUATION,
  },
];

export const TALKING: Step[] = [
  {
    title: 'Si cree, ve u oye cosas que vos no',
    detail:
      'Para ella son muy reales. Tratala con respeto y amabilidad. Eso no te obliga a aceptar una conducta peligrosa. La mayoría de las personas con esquizofrenia no son violentas.',
    source: NIMH_SCHIZOPHRENIA,
  },
  {
    title: 'Si su ánimo cambia mucho',
    detail:
      'En un período de mucha energía puede sentirse muy bien y no notar nada raro. La familia a veces lo ve antes. Escuchala, tratá de entender qué situaciones la afectan y prestá atención a los cambios grandes.',
    source: NIMH_BIPOLAR,
  },
  {
    title: 'Si no quiere ayuda',
    detail:
      'En general no podés obligarla. Seguí en contacto y buscá apoyo para vos: eso no depende de que ella acepte. Si corre riesgo o pone en riesgo a otra persona, no esperes: llamá al 911, a la emergencia de su prestador o a su equipo.',
    source: RCPSYCH_CARERS,
  },
];

export const WITH_PSYCHIATRIST: Step[] = [
  {
    title: 'Primero, hablalo con ella',
    detail:
      'Preguntale qué se puede contar, qué no, y si quiere que entres. Pueden entrar juntos y dejarle un rato a solas con el profesional.',
    source: RCPSYCH_CARERS,
  },
  {
    title: 'Qué te pueden contar a vos',
    detail:
      'Si la acompañás y lo pedís, la ley permite que conozcas su situación de salud, salvo que ella se haya negado en forma expresa. Si es una enfermedad que carga con un estigma social, el médico tiene que consultarle antes hasta dónde contar.',
    source: PATIENTS_LAW,
  },
  {
    title: 'Qué no te pueden contar',
    detail:
      'El médico tiene que guardar secreto de lo que ella le confió. Puede romperlo con causa justa, por ejemplo si su vida corre un peligro inminente o si hay una amenaza concreta para la vida de otra persona.',
    source: ETHICS_LAW,
  },
  {
    title: 'Si es tu hija o tu hijo menor de 18',
    detail:
      'Su consulta también es confidencial, y un adolescente tiene derecho a que no te cuenten lo que figura en su historia clínica. Si hay un riesgo grave para su salud o la de otra persona, te pueden avisar. Preguntá al empezar qué te van a contar. La Ley 19.529 pide además el consentimiento de la madre, el padre o el tutor para el tratamiento.',
    source: MINORS_DECREE,
  },
  {
    title: 'Vos igual podés contar',
    detail:
      'Que no te puedan responder no te impide avisar lo que ves. Así lo explica el Colegio de Psiquiatras del Reino Unido: tienen que escucharte, salvo que la persona haya pedido que no. No encontramos un texto uruguayo que lo diga con esas palabras.',
    source: RCPSYCH_CARERS,
  },
  {
    title: 'Preguntá qué va a pasar con lo que digas',
    detail:
      'La historia clínica es de la persona y ella puede leerla. Si algo te preocupa que lo sepa, preguntá antes de contarlo si va a quedar escrito y si se lo van a decir.',
    source: PATIENTS_LAW,
  },
  {
    title: 'Llevá una hoja con fechas',
    detail:
      'El tiempo es corto. Escribí arriba las tres cosas que más te preocupan y abajo los cambios que notaste, con el día en que empezaron.',
    source: RCPSYCH_CARERS,
  },
  {
    title: 'Antes de irte, repetí lo que entendiste',
    detail: 'Decí con tus palabras qué se acordó, quién hace cada cosa y cuándo es la próxima consulta. Si algo quedó mal, se aclara ahí.',
    source: RCPSYCH_CARERS,
  },
];

export const TELL: TalkList = {
  title: 'Qué contar',
  items: [
    'Qué cambió en su ánimo, en lo que piensa y en lo que hace, y desde cuándo.',
    'Cómo duerme y come, y si dejó de hacer cosas que hacía.',
    'Qué pasó antes: una pérdida, una mudanza, problemas de plata, de trabajo o de estudio.',
    'Si toma la medicación y qué molestias le ves.',
    'Cómo está del cuerpo: peso, dolores, otras enfermedades.',
    'Si consume alcohol u otras drogas.',
    'Si habló de morir o de hacerse daño, o si alguien corre peligro. Esto va primero.',
    'Qué ayudó otras veces y qué no.',
  ],
  sources: [RCPSYCH_CARERS, MEDLINE_EVALUATION],
};

export const ASK: TalkList[] = [
  {
    title: 'Sobre lo que le pasa',
    items: [
      '¿Qué significa este diagnóstico? ¿Es seguro o todavía lo están estudiando?',
      '¿Qué podemos esperar en los próximos meses?',
      '¿Dónde puedo leer información confiable?',
    ],
    sources: [RCPSYCH_CARERS],
  },
  {
    title: 'Sobre el tratamiento',
    items: [
      '¿Qué opciones hay y por qué proponen esta?',
      '¿Cuánto demora en hacer efecto y cuánto tiempo va a durar?',
      '¿Qué efectos no deseados puede tener y a quién le aviso?',
      '¿Qué pasa si deja de tomar la medicación?',
      '¿Hay psicoterapia u otros apoyos además de la medicación?',
    ],
    sources: [RCPSYCH_CARERS, CARERS_MENU],
  },
  {
    title: 'Sobre tu lugar',
    items: [
      '¿Le preguntaron qué puedo saber yo?',
      '¿Puedo hablar con usted a solas? ¿Puedo contarle algo sin que se lo diga?',
      '¿Qué se espera de mí? ¿Qué conviene que haga en casa, y qué no?',
      '¿Hay un grupo o una persona que me oriente a mí?',
    ],
    sources: [CARERS_MENU, RCPSYCH_CARERS],
  },
  {
    title: 'Sobre si empeora',
    items: [
      '¿Qué señales avisan que está empeorando?',
      '¿A quién llamo si me preocupo? ¿Y de noche o un fin de semana?',
      '¿Cada cuánto la van a ver?',
      'Si estuvo internada: ¿quién la sigue después del alta y desde qué día?',
    ],
    sources: [CARERS_MENU, RCPSYCH_CARERS],
  },
];

export const CRISIS: Step[] = [
  {
    title: 'Si un medicamento le da una reacción fuerte',
    detail: 'Por ejemplo, si le cuesta respirar o se le hincha la cara. Es una emergencia: llamá al 911 o a la emergencia de su prestador.',
    source: MEDLINE_ANAPHYLAXIS,
  },
  {
    title: 'Armen un plan cuando esté bien',
    detail:
      'Escriban juntos qué señales avisan que empieza a empeorar, qué la ayudó otras veces y a quién llamar. Compártanlo con el equipo que la atiende.',
    source: RCPSYCH_CARERS,
  },
];

export const YOURSELF: Step[] = [
  {
    title: 'Es común sentirse mal',
    detail: 'Estrés, culpa, enojo y cansancio son frecuentes en quien cuida. Contáselo a alguien y no lo lleves en soledad.',
    source: RCPSYCH_CARERS,
  },
  {
    title: 'Señales de que necesitás un respiro',
    detail:
      'Sentirte sin salida o en soledad, dormir mucho menos o mucho más, irritarte por todo, tener dolores de cabeza seguidos o dejar de hacer lo que te gustaba.',
    source: MEDLINE_CARERS,
  },
  {
    title: 'Repartí las tareas',
    detail:
      'Hacé una lista de lo que otras personas pueden hacer y dejá que elijan. Guardá tiempo para vos y para tus propios controles de salud.',
    source: MEDLINE_CARERS,
  },
];
