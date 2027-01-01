import type { Step } from './help';
import type { Source } from '@/lib/processes';

/** The day the law and its decrees were read, whole, on the official site. */
export const CHECKED_ON = '2026-12-25';

const LAW_URL = 'https://www.impo.com.uy/bases/leyes/19529-2017';
export const LAW: Source = { name: 'IMPO, Ley 19.529 de Salud Mental', url: LAW_URL };
export const DECREE: Source = { name: 'IMPO, Decreto 226/018', url: 'https://www.impo.com.uy/bases/decretos/226-2018' };
const COORDINATION: Source = { name: 'IMPO, Decreto 331/019', url: 'https://www.impo.com.uy/bases/decretos/331-2019' };
/** The words each version had: the address without "originales" shows only the text in force. */
const ORIGINAL: Source = {
  name: 'Ley 19.529, artículo 38, texto original',
  url: 'https://www.impo.com.uy/bases/leyes-originales/19529-2017/38',
};
const BUDGET: Source = { name: 'Ley 20.446, artículo 381', url: 'https://www.impo.com.uy/bases/leyes-originales/20446-2025/381' };
const LAW_20585: Source = {
  name: 'Parlamento, Ley 20.585, promulgada el 24/12/2026',
  url: 'https://parlamento.gub.uy/documentosyleyes/ficha-asunto/171530',
};
const LAW_20585_TEXT: Source = {
  name: 'Parlamento, Repartido 736 (2026), texto aprobado',
  url: 'https://parlamento.gub.uy/documentosyleyes/documentos/repartido/representantes/50/736/0/PDF',
};
/** An annex about the network of services: it says what the ministry takes the word of the law to mean. Read on 2027-01-01. */
const ORDINANCE: Source = {
  name: 'MSP, Ordenanza 1488/2019, anexo I (PDF)',
  url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2019-11/ord_1488-2019.pdf',
};
/** The official site has one address per article. */
const article = (number: number): Source => ({ name: `Ley 19.529, artículo ${number}`, url: `${LAW_URL}/${number}` });
const decree = (number: number): Source => ({ name: `Decreto 226/018, artículo ${number}`, url: `${DECREE.url}/${number}` });

/** What the law says, in the order a reader asks. How each thing is done is in `content/guide.ts`. */
export const LAW_PARTS = {
  derechos: {
    title: 'Qué derechos da',
    steps: [
      {
        title: 'Decidir y estar informado',
        detail:
          'Tenés derecho a recibir información completa y que se entienda, a decidir sobre tu tratamiento, a cambiar de profesional o de equipo, a estar acompañado y a ver tu historia clínica.',
        source: article(6),
      },
      {
        title: 'El tratamiento que menos te limite',
        detail:
          'Entre las opciones indicadas para tu situación, corresponde la que menos restrinja tus derechos y libertades. También tenés derecho a que se cuide tu intimidad.',
        source: article(6),
      },
      {
        title: 'Que no te discriminen por un diagnóstico',
        detail: 'Nadie puede identificarte ni discriminarte por un diagnóstico, de ahora o de antes.',
        source: article(6),
      },
      {
        title: 'Con qué motivos no se puede diagnosticar',
        detail:
          'Ningún diagnóstico puede basarse sólo en tu situación económica, tus ideas, tu religión, tu orientación sexual, tu identidad de género, un pedido de tu familia o de tu trabajo, o en que ya te trataste antes.',
        source: article(4),
      },
      {
        title: 'Dar tu consentimiento',
        detail:
          'Los tratamientos necesitan tu consentimiento informado, que queda en la historia clínica. Hay excepciones previstas en las normas. Para niñas, niños y adolescentes lo dan la madre, el padre o el tutor, y también se les pide a ellos según su edad y su estado.',
        source: article(23),
      },
    ],
  },
  atencion: {
    title: 'Cómo tiene que ser la atención',
    steps: [
      {
        title: 'En la comunidad, de preferencia',
        detail: 'La atención se hace preferentemente en la comunidad, y pasa a servicios más complejos cuando hace falta.',
        source: article(17),
      },
      {
        title: 'Con un equipo y no con una sola profesión',
        detail:
          'La atención está a cargo de equipos con distintas disciplinas, y el equipo básico del primer nivel es el primer contacto. Cuando falta personal, la ley deja el caso a la reglamentación.',
        source: article(19),
      },
      {
        title: 'También por consumo de drogas',
        detail:
          'El consumo problemático se trata como parte de la salud mental, con reducción de riesgos y daños y apoyo para estudiar y trabajar.',
        source: article(5),
      },
      {
        title: 'Rehabilitación accesible',
        detail:
          'Tiene que estar adaptada a cada etapa de la persona y buscar que gane autonomía para estudiar, trabajar y estar con otros.',
        source: article(21),
      },
      {
        title: 'Vivienda con apoyo',
        detail: 'La ley manda crear programas de residencias con apoyo para personas con trastornos severos y persistentes.',
        source: article(22),
      },
    ],
  },
  internacion: {
    title: 'Qué dice sobre la internación',
    steps: [
      {
        title: 'Sólo cuando ayuda más que otra cosa, y lo más breve posible',
        detail:
          'Se reserva sobre todo para situaciones agudas y se procura que sea en un hospital general. No se puede internar a nadie, ni alargar una internación, por problemas sociales o de vivienda.',
        source: article(24),
      },
      {
        title: 'Contacto con tu gente',
        detail:
          'Durante la internación se promueve el contacto con familiares, allegados, el trabajo y el entorno. El equipo sólo puede negarlo por razones de tratamiento debidamente fundadas.',
        source: article(24),
      },
      {
        title: 'Sin tope de días de cobertura',
        detail: 'Tu prestador no puede cortar la internación por haber llegado a un límite de días, a ninguna edad.',
        source: article(25),
      },
      {
        title: 'Si es voluntaria, podés irte',
        detail:
          'Podés decidir irte en cualquier momento. Antes de que aceptes te tienen que avisar que pueden impedirlo si se cumplen las condiciones de una internación involuntaria.',
        source: article(28),
      },
      {
        title: 'Cuándo puede ser involuntaria',
        detail:
          'Sólo si hay riesgo inminente de vida para la persona o para otros, o si su capacidad de juicio está afectada y no internarla la empeoraría mucho o impediría un tratamiento que sólo se da internado.',
        source: article(30),
      },
      {
        title: 'Quién firma una involuntaria',
        detail:
          'El familiar más cercano, un allegado o el representante legal, y dos médicos del servicio, uno de ellos psiquiatra, sin parentesco, amistad ni vínculo económico con la persona. Si no hay familia o se niega, alcanza con los dos médicos.',
        source: article(31),
      },
      {
        title: 'Quién controla una involuntaria',
        detail:
          'En 24 horas el prestador tiene que avisar a un juez, a la Comisión Nacional de Contralor y a la Institución Nacional de Derechos Humanos. El juez puede pedir más información u otro peritaje.',
        source: article(32),
      },
      {
        title: 'También la puede ordenar un juez',
        detail:
          'Necesita un informe médico que la justifique, y puede pedir información en cualquier momento para ver si sigue haciendo falta. Cuando la persona está para el alta, el prestador le avisa y el juez tiene hasta tres días hábiles para resolver.',
        source: article(33),
      },
      {
        title: 'Si pasa de 45 días',
        detail:
          'El prestador tiene que avisarlo a la Comisión y a la Institución Nacional de Derechos Humanos dentro de las 72 horas, también cuando es voluntaria.',
        source: article(29),
      },
    ],
  },
  cierre: {
    title: 'Qué manda cerrar, y para cuándo',
    steps: [
      {
        title: 'Qué es un hospital monovalente',
        detail:
          'Es un establecimiento en el que predomina una sola especialidad, como un hospital sólo psiquiátrico. El Ministerio de Salud Pública agrega que su atención está separada del resto de los servicios de salud. La ley usa la palabra y no la define: el Ministerio lo hizo en una ordenanza de 2019.',
        source: ORDINANCE,
      },
      {
        title: 'No se pueden abrir más hospitales sólo psiquiátricos',
        detail:
          'La ley los llama establecimientos asilares y monovalentes. Está prohibido crear nuevos, públicos o privados. Los que ya existen se tienen que adaptar a la ley hasta que otros servicios los reemplacen.',
        source: article(38),
      },
      {
        title: 'Qué tiene que haber en su lugar',
        detail:
          'Entre otros, centros de atención en la comunidad, viviendas con apoyo y centros de rehabilitación. No pueden repetir las prácticas de encierro.',
        source: article(37),
      },
      {
        title: 'El límite para cerrar los que quedan es el año 2029',
        detail: 'El Poder Ejecutivo tiene que fijar el cronograma, y no puede pasar de ese año. La ley no dice día ni mes.',
        source: article(38),
      },
    ],
  },
  control: {
    title: 'Quién controla que se cumpla',
    steps: [
      {
        title: 'El Ministerio de Salud Pública',
        detail: 'Aplica la ley. Los prestadores públicos y privados tienen que adaptarse a ella.',
        source: article(7),
      },
      {
        title: 'La Comisión Nacional de Contralor de la Atención en Salud Mental',
        detail: 'Inspecciona los lugares de internación y recibe denuncias de usuarios, familiares y cualquier otra persona.',
        source: article(40),
      },
      {
        title: 'Quiénes integran la Comisión',
        detail:
          'El Ministerio, la Universidad de la República, trabajadores, sociedades científicas, usuarios, familiares y organizaciones sociales. Es honoraria.',
        source: article(41),
      },
      {
        title: 'Puede entrar sin avisar',
        detail:
          'Puede recorrer cualquier establecimiento, pedir historias clínicas y hablar a solas con las personas internadas. Si hace falta, puede sumar a un intérprete, un familiar u otra persona que ayude.',
        source: decree(5),
      },
      {
        title: 'Quién sanciona',
        detail:
          'Si la Comisión encuentra una falta, la eleva al Ministerio de Salud Pública, que aplica las sanciones de la norma sanitaria general.',
        source: decree(6),
      },
      {
        title: 'La Institución Nacional de Derechos Humanos',
        detail: 'La ley le encarga en especial defender y promover los derechos de las personas usuarias.',
        source: article(46),
      },
    ],
  },
} satisfies Record<string, { title: string; steps: Step[] }>;
export type LawPart = keyof typeof LAW_PARTS;

/** What people look for in this law and is not in it. */
export const NOT_IN_LAW = [
  'Cuántos días podés esperar una consulta. Esos plazos están en otras normas.',
  'Cuántas sesiones de psicoterapia te cubren, ni cuánto cuestan.',
  'Qué multa le toca a un prestador que no cumple. El decreto remite a la norma sanitaria general.',
];

export const LAW_HISTORY: { day: string; text: string; sources: Source[] }[] = [
  {
    day: '2017-08-24',
    text: 'Se promulga la ley. Deroga la anterior, que era de 1936. Prohíbe internar en los asilos existentes y pone 2025 como límite para cerrarlos.',
    sources: [article(47), ORIGINAL],
  },
  {
    day: '2018-07-16',
    text: 'Un decreto define qué es riesgo inminente de vida y cómo trabaja la Comisión Nacional de Contralor.',
    sources: [DECREE],
  },
  { day: '2019-11-04', text: 'Otro decreto crea la comisión que coordina a los ministerios.', sources: [COORDINATION] },
  {
    day: '2025-12-16',
    text: 'La Ley de Presupuesto cambia el artículo 38: el límite pasa a 2029 y desaparece la frase que prohibía internar en los asilos existentes.',
    sources: [BUDGET, ORIGINAL],
  },
  {
    day: '2026-12-24',
    text: 'La Ley 20.585 cambia otra vez el artículo 38: vuelve la prohibición de internar en los asilos existentes y el límite sigue en 2029.',
    sources: [LAW_20585, LAW_20585_TEXT],
  },
];
