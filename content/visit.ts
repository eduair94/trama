import {
  ETHICS_LAW,
  MEDLINE_ANAPHYLAXIS,
  MEDLINE_ANTIDEPRESSANTS,
  MEDLINE_EVALUATION,
  MEDLINE_TALK,
  MEDLINE_VISIT,
  NIMH_BIPOLAR,
  NIMH_MEDICATION,
  NIMH_TALK,
  RCPSYCH_CARERS,
  RCPSYCH_STOPPING,
  type TalkList,
} from './care-sources';
import { MENTAL_HEALTH_LAW, PATIENTS_LAW } from './guide';
import { NATIONAL_LINE, type Step } from './help';

/* The guide for the person who goes to the psychiatrist. How to get the appointment is in `CARE_STEPS` (`content/help.ts`), not here. */

export const BEFORE: Step[] = [
  {
    title: 'Escribí lo que te pasa',
    detail: 'Qué sentís, desde cuándo, cada cuánto, qué tan fuerte y qué lo mejora o lo empeora. En la consulta es fácil olvidarse.',
    source: MEDLINE_TALK,
  },
  {
    title: 'Hacé la lista de todo lo que tomás',
    detail: 'Con la dosis. Incluí lo que se compra sin receta, vitaminas, suplementos y hierbas.',
    source: NIMH_TALK,
  },
  {
    title: 'Averiguá qué hubo en tu familia',
    detail: 'Si alguien tuvo un problema de salud mental y cuál, si lo sabés.',
    source: NIMH_TALK,
  },
  {
    title: 'Elegí las preguntas que más te importan',
    detail: 'El tiempo es corto. Empezá por esas y dejá el resto para el final o para la próxima.',
    source: NIMH_TALK,
  },
  {
    title: 'Podés ir con alguien de confianza',
    detail: 'Puede tomar notas, darte apoyo y contar cómo te ve. También podés entrar sin compañía.',
    source: NIMH_TALK,
  },
  {
    title: 'Que te acompañen es tu derecho',
    detail: 'La ley dice que te puede acompañar, durante el tratamiento y después, quien vos elijas, según cómo trabaje el equipo.',
    source: MENTAL_HEALTH_LAW,
  },
  {
    title: 'Si la consulta es para una niña o un niño',
    detail: 'Pueden pedirte que anotes su conducta durante unos días y que completes un cuestionario. Preguntalo al sacar hora.',
    source: MEDLINE_EVALUATION,
  },
];

export const DURING: Step[] = [
  {
    title: 'Te va a hacer muchas preguntas',
    detail:
      'Sobre tu ánimo, el sueño, el apetito, la energía, la concentración, lo que pensás, lo que te da miedo, el alcohol y otras drogas, tu salud y tu familia. Puede usar un cuestionario.',
    source: MEDLINE_EVALUATION,
  },
  {
    title: 'Puede pedirte análisis',
    detail:
      'Ningún análisis muestra un trastorno mental. Sirven para ver si hay una causa física, como un problema de tiroides. A veces también pide otros estudios.',
    source: MEDLINE_EVALUATION,
  },
  {
    title: 'El diagnóstico puede llevar tiempo',
    detail:
      'Por ejemplo, hay personas con trastorno bipolar que consultan sólo cuando están deprimidas, y los períodos de mucha energía pasan sin que nadie los note. Por eso importa contar también las épocas en que te sentiste muy arriba.',
    source: NIMH_BIPOLAR,
  },
  {
    title: 'Tiene que explicarte',
    detail:
      'Qué te pasa, qué diagnóstico piensa, qué tratamiento propone, qué se espera de él y qué riesgos tiene, con palabras que entiendas. El tratamiento necesita tu acuerdo, salvo las excepciones que marca la ley.',
    source: MENTAL_HEALTH_LAW,
  },
  {
    title: 'El médico guarda secreto',
    detail:
      'No puede contar lo que le confiaste. Hay excepciones, por ejemplo un peligro inminente para tu vida o una amenaza concreta para la vida de otra persona. Podés preguntar cuáles son antes de empezar.',
    source: ETHICS_LAW,
  },
  {
    title: 'Si no querés que tu familia sepa, decilo al empezar',
    detail:
      'Quien te acompaña puede preguntar por tu situación de salud, y la ley permite que se la cuenten si vos no te negaste. Pedí que tu negativa quede escrita en la historia clínica. También podés aceptar que cuenten una parte.',
    source: PATIENTS_LAW,
  },
];

export const TELL: TalkList[] = [
  {
    title: 'Lo que te pasa',
    items: [
      'Lo que más te molesta y desde cuándo.',
      'Cuánto afecta tu trabajo, tu estudio, tu casa y tus vínculos.',
      'Cómo dormís, comés y te concentrás, y cuánta energía tenés.',
      'Épocas en que tenías mucha energía y casi no necesitabas dormir.',
      'Si ves, oís o creés cosas que los demás no.',
      'Cambios o situaciones difíciles de los últimos meses.',
    ],
    sources: [NIMH_TALK, MEDLINE_EVALUATION, NIMH_BIPOLAR],
  },
  {
    title: 'Tu salud y tus tratamientos',
    items: [
      'Otras enfermedades, alergias y operaciones.',
      'Qué tratamientos ya probaste, cuáles te sirvieron y cuáles te cayeron mal.',
      'Si dejaste un medicamento o te salteás tomas, y por qué.',
      'Si estás embarazada, si podrías estarlo o si das de mamar.',
    ],
    sources: [MEDLINE_VISIT, MEDLINE_ANTIDEPRESSANTS, NIMH_MEDICATION],
  },
  {
    title: 'Lo que cuesta decir',
    items: [
      'Cuánto alcohol tomás y qué otras drogas usás. Puede cambiar el tratamiento.',
      'Si pensaste en morir o en hacerte daño. No esperes a la consulta: podés llamar ahora.',
      'Si algo del tratamiento no te convence o no lo vas a poder pagar.',
      'Si te da vergüenza o miedo hablar de algo. Podés empezar por decir eso.',
    ],
    sources: [MEDLINE_VISIT, MEDLINE_TALK, NIMH_TALK],
  },
];

export const ASK: TalkList[] = [
  {
    title: 'Diagnóstico',
    items: [
      '¿Qué piensa que tengo y en qué se basa?',
      '¿Puede ser otra cosa? ¿Hace falta algún estudio?',
      '¿Qué puedo esperar en los próximos meses?',
    ],
    sources: [RCPSYCH_CARERS, MEDLINE_VISIT],
  },
  {
    title: 'Tratamiento',
    items: [
      '¿Qué opciones tengo y por qué me propone esta?',
      '¿Qué pasa si no hago nada por ahora?',
      '¿Me serviría una psicoterapia? ¿Cómo la consigo?',
      '¿Cómo vamos a saber si funciona y cuándo lo revisamos?',
    ],
    sources: [NIMH_TALK, RCPSYCH_CARERS],
  },
  {
    title: 'Si te indica un medicamento',
    items: [
      '¿Para qué es, cómo lo tomo y hasta cuándo?',
      '¿Cuánto demora en hacer efecto?',
      '¿Qué efectos no deseados son comunes y cuáles son para avisar enseguida?',
      '¿Necesito análisis o controles?',
      '¿Se lleva bien con lo que ya tomo, con el alcohol o con un embarazo?',
      '¿Puedo manejar?',
      'Si me olvido de una toma, ¿qué hago? Y si quiero dejarlo, ¿cómo se hace?',
    ],
    sources: [MEDLINE_ANTIDEPRESSANTS, NIMH_MEDICATION, RCPSYCH_CARERS],
  },
  {
    title: 'Cómo seguimos',
    items: [
      '¿Cuándo es la próxima consulta?',
      '¿Cómo lo contacto si algo me cae mal o empeoro? ¿Y fuera de hora?',
      '¿Me puede dejar las indicaciones por escrito?',
    ],
    sources: [MEDLINE_TALK, MEDLINE_VISIT],
  },
];

export const AFTER: Step[] = [
  {
    title: 'Anotá lo que cambia',
    detail: 'Lo que mejora, lo que no y las dudas nuevas. Es lo primero que te van a preguntar la próxima vez.',
    source: MEDLINE_VISIT,
  },
  {
    title: 'Un antidepresivo tarda',
    detail:
      'Para la depresión, suele demorar de 4 a 8 semanas. El sueño y el apetito pueden mejorar antes que el ánimo. A veces hay que probar más de uno. Si te lo indicaron por otro motivo, el plazo puede ser más largo: preguntalo.',
    source: MEDLINE_ANTIDEPRESSANTS,
  },
  {
    title: 'No cambies la dosis ni lo dejes por tu cuenta',
    detail: 'Si querés dejarlo, también porque ya te sentís bien, decilo: se planea con el médico y se baja de a poco.',
    source: RCPSYCH_STOPPING,
  },
  {
    title: 'No esperes a la próxima consulta si algo te preocupa',
    detail:
      'Llamá enseguida a quien te lo indicó si un medicamento te cae mal, si aparece un síntoma nuevo o empeora otro, o si vos o los demás notan que actuás distinto.',
    source: MEDLINE_ANTIDEPRESSANTS,
  },
  {
    title: 'Una reacción fuerte es una emergencia',
    detail:
      'Por ejemplo, si después de tomar un medicamento te cuesta respirar o se te hincha la cara. Llamá al 911 o a la emergencia de tu prestador, o andá a la puerta de emergencia más cercana.',
    source: MEDLINE_ANAPHYLAXIS,
  },
  {
    title: 'Si aparecen o aumentan ideas de hacerte daño, pedí ayuda ya',
    detail: `Llamá al ${NATIONAL_LINE.number}, o al ${NATIONAL_LINE.mobile} desde el celular. Si hay peligro, al 911 o a la emergencia de tu prestador. En algunos casos, antes de los 25 años ese riesgo es mayor al empezar un antidepresivo o cambiar la dosis.`,
    source: MEDLINE_ANTIDEPRESSANTS,
  },
  {
    title: 'Si te quedaron dudas sobre el diagnóstico o el tratamiento',
    detail: 'Podés pedir una segunda opinión. Si para eso vas a un particular, lo pagás vos.',
    source: PATIENTS_LAW,
  },
  {
    title: 'Si no te entendés con quien te atiende',
    detail: 'Podés pedir que te atienda otro profesional u otro equipo.',
    source: MENTAL_HEALTH_LAW,
  },
];

/** To copy or print: the first lines of a note to take along. */
export const SHEET = [
  'Lo que más me preocupa hoy:',
  'Empezó el:',
  'Lo mejora o lo empeora:',
  'Tomo (nombre y dosis):',
  'Me cayó mal o me da alergia:',
  'En mi familia hubo:',
  'Mis tres preguntas:',
  'Lo que acordamos y la próxima fecha:',
];
