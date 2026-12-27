import type { Situation } from '@/lib/situations';
import {
  ASK_FOR_CARE,
  CHECKED_ON,
  CHILDREN_LINE,
  CRISIS_LINE,
  ELDERS_LINE,
  HARVARD_CALM,
  HARVARD_REPAIR,
  MAYO_ANGER,
  MAYO_ANGER_CARE,
  NHS_ANGER,
  NHS_SUICIDE,
  NHS_TEEN,
  NIMH_SUICIDE,
  MEDLINE_SUICIDE,
  MSP_TEENS,
  REACHOUT,
  RETHINK,
  UNICEF,
  VIOLENCE_LINE,
  WHO_SUICIDE,
  YOUTH,
} from './sources';

/*
 * The hours after matter as much as the outburst: guilt and shame come when the shouting stops, which is when a family
 * thinks that it is over. That is why this guide has a part for them. It tells no case, and never will.
 */
export const ANGER: Situation = {
  slug: 'crisis-de-enojo',
  name: 'Crisis de enojo: gritos, golpes, cosas rotas',
  summary: 'Qué hacer mientras pasa y, sobre todo, en las horas que siguen, cuando llegan la culpa y la vergüenza.',
  urgent: {
    cerca: [
      'Hay golpes, amenazas o alguien tiene un arma.',
      'Habla de morir, de hacerse daño o de lastimar a otra persona.',
      'Se fue muy mal, habló de morir y no sabés dónde está.',
    ],
    mi: ['Sentís que te podés lastimar ahora, o lastimar a alguien.', 'Alguien quedó lastimado, vos u otra persona.'],
  },
  sides: {
    cerca: {
      title: 'Crisis de enojo de un familiar: qué hacer',
      heading: 'Alguien de tu casa tiene una crisis de enojo',
      lead: 'Un hijo, tu pareja, tu madre: grita, golpea o rompe cosas. Hay quien lo llama ataque de ira o crisis clástica. Lo primero es que nadie salga lastimado. Lo segundo, no darlo por terminado cuando vuelve el silencio.',
      moments: [
        {
          id: 'mientras',
          title: 'Mientras pasa',
          tips: [
            {
              title: 'Si hay peligro, salí',
              detail:
                'Si te amenaza, te golpea o tenés miedo, andate con quienes estén contigo y llamá al 911. No esperes a que te lastime.',
              why: 'Ante una amenaza real, protegerte va antes que calmar a la otra persona.',
              sources: [REACHOUT, NHS_TEEN],
            },
            {
              title: 'Dale espacio',
              detail: 'Quedate a una distancia segura o proponé pasar a otro lugar. Si podés, sentate. No la señales ni cruces los brazos.',
              why: 'La distancia cuida a todos, y un cuerpo tranquilo no se siente como una amenaza.',
              sources: [HARVARD_CALM],
            },
            {
              title: 'Hablá poco, bajo y despacio',
              detail: 'Con frases cortas. Por ejemplo: "Entiendo que estés mal".',
              why: 'Con esa intensidad no se puede razonar. Primero tiene que bajar; después se conversa.',
              sources: [REACHOUT, HARVARD_CALM],
            },
            {
              title: 'Dale a elegir entre dos cosas que puedas aceptar',
              detail: 'Por ejemplo: "¿Querés que lo hablemos ahora o más tarde?".',
              why: 'Elegir devuelve algo de control. En adolescentes, el enojo muchas veces viene del miedo a perderlo.',
              sources: [HARVARD_CALM, REACHOUT, NHS_TEEN],
            },
            {
              title: 'Si no baja, hacé una pausa',
              detail:
                'Decile que te vas a otro lado para que los dos se calmen, y que volvés en media hora. Si habló de morir o de hacerse daño, no la dejes sola: que se quede otra persona, y llamen al 0800 0767.',
              why: 'Seguir cuando nada funciona suma frustración de los dos lados y puede empeorar todo.',
              sources: [NHS_TEEN, REACHOUT, NIMH_SUICIDE],
            },
          ],
        },
        {
          id: 'despues',
          title: 'Las horas que siguen',
          tips: [
            {
              title: 'No lo des por terminado cuando se calla',
              detail: 'Cuando ya no haya peligro, acercate y decile que te importa, aunque lo que hizo esté mal.',
              why: 'Después del arrebato pueden venir la culpa, el arrepentimiento y la vergüenza. La vergüenza y los problemas con alguien cercano pueden sumar al riesgo de suicidio, y la OMS dice que muchas veces ocurre de forma impulsiva, en un momento de crisis.',
              sources: [HARVARD_REPAIR, MAYO_ANGER, NIMH_SUICIDE, WHO_SUICIDE],
            },
            {
              title: 'Mirá si hay señales de alarma',
              detail:
                'Habla de morir, de no tener salida o de ser una carga. Dice que se siente muy culpable o avergonzada. Se despide. Está muy agitada, o pasa de golpe de estar muy triste o ansiosa a una calma que no se explica. Si ves algo de esto, no la dejes sola y llamá al 0800 0767.',
              why: 'La mayoría de las personas que tienen algún factor de riesgo no lo intenta, pero es difícil saber quién sí. Por eso, con señales, la ayuda se busca enseguida.',
              sources: [NIMH_SUICIDE, MEDLINE_SUICIDE],
            },
            {
              title: 'Preguntale directo',
              detail:
                '"¿Estás pensando en suicidarte?". Con calma, y escuchá lo que diga. Si dice que sí, no la dejes sola y llamen al 0800 0767. Si tiene un plan o hay peligro ahora, al 911.',
              why: 'Preguntar no mete la idea en la cabeza: lo mostraron varios estudios. Puede ser la mejor manera de saber si está en riesgo.',
              sources: [NIMH_SUICIDE],
            },
            {
              title: 'Si te preocupa, sacá de su alcance lo que pueda usar para lastimarse',
              why: 'Hay investigaciones que muestran que guardar esas cosas en un lugar más seguro puede ayudar a reducir los intentos de suicidio y las muertes.',
              sources: [NIMH_SUICIDE, MSP_TEENS],
            },
            {
              title: 'Dejá la charla difícil para después',
              detail:
                'Primero hagan algo tranquilo juntos: comer, mirar algo, salir a caminar. Lo que se rompió puede esperar. Si viste señales de alarma, preguntarle por ellas no espera.',
              why: 'Conviene no volver enseguida sobre el tema. Con más calma se puede empezar a ver qué lo provocó.',
              sources: [REACHOUT],
            },
          ],
        },
        {
          id: 'proxima',
          title: 'Para que no se repita',
          tips: [
            {
              title: 'Hablen de lo que pasó',
              detail:
                'Si dijiste algo hiriente, empezá por ahí: "Estaba mal y no tendría que haberte gritado". Preguntale cómo se siente y qué necesita. Decile que la querés, aunque lo que hizo te haya dolido.',
              why: 'Lo que cuida un vínculo no es no pelear nunca: es poder reparar después.',
              sources: [HARVARD_REPAIR],
            },
            {
              title: 'Sostené los límites sin amenazar',
              detail: 'Decí con calma qué no se acepta y qué va a pasar si se repite. Hablá de lo que hizo, no de cómo es.',
              why: 'Si a los gritos consigue lo que pide, aprende que gritar sirve.',
              sources: [NHS_TEEN, REACHOUT],
            },
            {
              title: 'Armen un plan para la próxima',
              detail:
                'Qué cosas la hacen explotar, qué siente antes, a dónde puede ir y a quién puede llamar. Si pueden, háganlo con un profesional.',
              why: 'En pleno arrebato no se piensa en las consecuencias. El plan tiene que estar hecho de antes.',
              sources: [MAYO_ANGER, MAYO_ANGER_CARE],
            },
            {
              title: 'Pidan ayuda si se repite, da miedo o hay golpes',
              why: 'Puede venir junto con ansiedad, depresión o consumo de alcohol u otras drogas, y eso se trata. Hay terapias que enseñan a reconocer qué lo dispara y a responder de otra forma.',
              sources: [MAYO_ANGER, MAYO_ANGER_CARE],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Decirle "calmate" o "no es para tanto"',
          why: 'Quitarle importancia no alivia, y además le suma culpa.',
          sources: [HARVARD_CALM, UNICEF],
        },
        {
          title: 'Contestar los insultos',
          why: 'Junto con el enojo suele haber vergüenza y culpa: está muy sensible a todo lo que suene a otro insulto.',
          sources: [REACHOUT],
        },
        {
          title: 'Gritar, amenazar o pegar',
          why: 'Lo que vos hacés puede mejorar o empeorar la situación. Con violencia le mostrás que la violencia vale.',
          sources: [NHS_TEEN],
        },
        {
          title: 'Aguantar golpes o amenazas porque "está pasando un mal momento"',
          detail:
            'Si hay peligro ahora, salí y llamá al 911. Si pensás en separarte o en irte a vivir a otro lado, planealo antes con orientación: dejar a alguien violento puede ser peligroso. Llamá cuando esa persona no esté.',
          why: 'Que haya una crisis no obliga a soportar violencia. El maltrato no es tu culpa y tenés derecho a protegerte.',
          sources: [MAYO_ANGER_CARE, NHS_TEEN],
        },
      ],
    },
    mi: {
      title: 'Exploté y rompí cosas: qué hago ahora',
      heading: 'Exploté, o siento que voy a explotar',
      lead: 'Lo que pasó se puede hablar. Ahora lo primero es que vos y los demás estén a salvo.',
      moments: [
        {
          id: 'despues',
          title: 'Si ya pasó',
          tips: [
            {
              title: 'No te quedes a solas con la culpa',
              detail: 'Llamá o escribile a alguien de confianza, o andá a donde haya gente.',
              why: 'Después de explotar podés sentir culpa o vergüenza. Aunque ahora parezca insoportable, lo que sentís puede bajar con el tiempo, y con alguien al lado estás más a salvo.',
              sources: [MAYO_ANGER, RETHINK, NHS_SUICIDE],
            },
            {
              title: 'Si pensás en hacerte daño, llamá ya',
              detail: 'Al 0800 0767, o al *0767 desde el celular. Es gratis, las 24 horas. Si estás en peligro, al 911.',
              why: 'No hay una forma correcta de contarlo. Lo que importa es empezar a hablar.',
              sources: [NHS_SUICIDE],
            },
            {
              title: 'Pensá sólo en pasar el día de hoy',
              detail: 'Lo que se rompió, la plata y la discusión pueden esperar a mañana.',
              why: 'En una crisis cuesta mucho más afrontar los problemas. No hace falta resolverlos ahora.',
              sources: [NHS_SUICIDE, WHO_SUICIDE],
            },
            {
              title: 'No tomes alcohol ni otras drogas',
              why: 'Pueden aumentar la agresividad y el riesgo de volver a explotar.',
              sources: [MAYO_ANGER_CARE, NHS_SUICIDE],
            },
            {
              title: 'Cuando los dos estén tranquilos, reparalo',
              detail:
                'Pedí perdón por lo que hiciste, sin excusas. Preguntá cómo se sintió la otra persona y qué necesita. Podés empezar con: "Reaccioné mal y no estuvo bien. ¿Podemos hablar?". Si hubo golpes o amenazas, respetá que la otra persona no quiera verte ni hablar, y pedí ayuda para vos.',
              why: 'Hacerte cargo de tu parte ayuda a recuperar la confianza. Un vínculo no tiene que ser perfecto para seguir.',
              sources: [HARVARD_REPAIR],
            },
          ],
        },
        {
          id: 'antes',
          title: 'Si sentís que viene',
          tips: [
            {
              title: 'Aprendé tus señales',
              detail: 'El corazón se acelera, los músculos se ponen duros, da calor, se cierran los puños o el pecho.',
              why: 'Cuanto antes notás que te estás enojando, antes podés hacer algo para calmarte.',
              sources: [NHS_ANGER],
            },
            {
              title: 'Salí de ahí antes de explotar',
              detail: 'Decí "necesito parar, después seguimos". Caminá o llamá a alguien de confianza.',
              why: 'En el trastorno explosivo intermitente, los arrebatos suelen durar menos de media hora. Alejarte puede ayudarte a que pase.',
              sources: [MAYO_ANGER_CARE, MAYO_ANGER],
            },
            {
              title: 'Contá hasta 10 y respirá',
              detail: 'Tomá aire hondo, aguantalo unos segundos y soltalo. Repetilo 5 veces.',
              why: 'Te da tiempo de pensar antes de reaccionar.',
              sources: [NHS_ANGER, NHS_TEEN],
            },
          ],
        },
        {
          id: 'proxima',
          title: 'Para que no se repita',
          tips: [
            {
              title: 'Hablalo con alguien que no estuvo en la pelea',
              detail: 'Un amigo, un familiar, tu médico.',
              why: 'Puede costar explicar por qué te sentís así, pero hablarlo te puede ayudar a encontrar una salida.',
              sources: [NHS_ANGER],
            },
            {
              title: 'Pedí una consulta si te cuesta manejarlo',
              detail: 'También si asustaste o lastimaste a alguien, o si hace más de dos semanas que estás mal de ánimo.',
              why: 'No es tu forma de ser y punto: responder distinto se aprende. Hay terapias que trabajan justo eso.',
              sources: [NHS_ANGER, MAYO_ANGER_CARE],
            },
            {
              title: 'Dormí bien y movete',
              why: 'El descanso y el ejercicio pueden mejorar cuánto tolerás la frustración.',
              sources: [MAYO_ANGER_CARE],
            },
          ],
        },
      ],
      avoid: [
        {
          title: 'Volver a la discusión para tener razón',
          why: 'Con el enojo arriba no hay charla posible. Primero tiene que bajar.',
          sources: [REACHOUT],
        },
        {
          title: 'Bajar la bronca apostando, tomando o consumiendo',
          why: 'Todo eso puede empeorar tu salud mental.',
          sources: [NHS_ANGER],
        },
        {
          title: 'Pensar que sos la única persona a la que le pasa',
          why: 'La mayoría de la gente se enoja a veces, y hay ayuda.',
          sources: [NHS_ANGER],
        },
      ],
    },
  },
  places: [
    CRISIS_LINE,
    VIOLENCE_LINE,
    CHILDREN_LINE,
    ELDERS_LINE,
    ASK_FOR_CARE,
    YOUTH,
    {
      service: 'equipo-dbt-montevideo',
      why: 'Si cuesta mucho regular las emociones: hace terapia para aprender a manejarlas y talleres mensuales para familiares. Es privado.',
    },
  ],
  related: [
    ['/trastornos/trastorno-limite-de-la-personalidad', 'Trastorno límite de la personalidad'],
    ['/trastornos/infancia-y-adolescencia', 'Infancia y adolescencia'],
    ['/trastornos/autolesiones', 'Autolesiones'],
    ['/trastornos/tdah', 'TDAH'],
    ['/adicciones/videojuegos', 'Videojuegos'],
    ['/adicciones/alcohol', 'Alcohol'],
  ],
  unknowns: [
    'No encontramos una guía uruguaya para familias sobre qué hacer durante una crisis de enojo en casa. Casi todos los pasos salen de guías de otros países, y varias están pensadas para adolescentes.',
    'A veces estas crisis se nombran como "crisis clásticas". No encontramos una definición oficial uruguaya, así que hablamos de lo que se ve.',
    'Parte de lo que contamos viene de páginas sobre el trastorno explosivo intermitente. Tener una crisis de enojo no quiere decir tenerlo.',
    'No encontramos una línea de violencia doméstica para hombres de entre 18 y 65 años. Si hay peligro, el 911 atiende a cualquiera.',
  ],
  checkedOn: CHECKED_ON,
};
