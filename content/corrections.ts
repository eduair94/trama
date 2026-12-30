/** Public log of what was wrong and got fixed, newest first. Nothing is removed from it. */
export interface Correction {
  day: string;
  page: string;
  title: string;
  /** What was wrong and how it is, read in the official document: the writer takes it as true in every later version. */
  detail: string;
  /** For a story: the moment, about that of the deploy, until which its text was wrong. The first run after it writes it again. */
  rewrite?: string;
}
const FIRST_CHECK = '2026-12-26T00:00:00.000Z';
/** When the writer starts to receive the verified facts: what the second look at every story found is written with them. */
const WITH_FACTS = '2026-12-26T01:00:00.000Z';
/** Ley 20.585 was promulgated on December 24, but we read it in Parliament's file on the 30th. */
const LAW_PROMULGATED = '2026-12-30T08:30:00.000Z';
const LAW_DETAIL =
  'El Poder Ejecutivo la promulgó el 24 de diciembre de 2026: es la Ley 20.585. Vuelve a prohibir internar en los establecimientos asilares existentes y mantiene 2029 como límite para cerrarlos.';
export const CORRECTIONS: Correction[] = [
  {
    day: '2026-12-30',
    page: '/noticias/homicidio-en-el-vilardebo-lustemberg-y-danza-dieron-explicaciones-en',
    title: 'La ley que prohíbe internar en los asilos existentes ya está promulgada',
    detail: `La nota decía que al 29 de diciembre la ley aprobada el 15 de diciembre no figuraba como promulgada. ${LAW_DETAIL}`,
    rewrite: LAW_PROMULGATED,
  },
  {
    day: '2026-12-30',
    page: '/noticias/el-observatorio-del-sistema-de-salud-pide-crear-la-red-que-reemplace-a',
    title: 'La ley que prohíbe internar en los asilos existentes ya está promulgada',
    detail: `La nota decía que al 25 de diciembre el proyecto aprobado el 15 de diciembre no figuraba promulgado. ${LAW_DETAIL}`,
    rewrite: LAW_PROMULGATED,
  },
  {
    day: '2026-12-30',
    page: '/noticias/diputados-dio-sancion-definitiva-el-proyecto-que-prohibe-nuevas',
    title: 'La ley que prohíbe internar en los asilos existentes ya está promulgada',
    detail: `La nota decía que al 25 de diciembre el proyecto no figuraba promulgado. ${LAW_DETAIL}`,
    rewrite: LAW_PROMULGATED,
  },
  {
    day: '2026-12-25',
    page: '/noticias/recibimos-y-publicamos-comunicado-sobre-el-derecho-a-visitas-en-las',
    title: 'Las visitas en un hospital de Montevideo',
    detail:
      'La nota decía que un hospital de Montevideo limita las visitas a cuatro días por semana y prohíbe el ingreso de menores. El comunicado lo dice sólo del servicio de internación de salud mental de ese hospital, no de todo el hospital.',
    rewrite: WITH_FACTS,
  },
  {
    day: '2026-12-25',
    page: '/noticias/montevideo-18-de-diciembre-de-2026-comunicado-asse-hospital-vilardebo',
    title: 'La emergencia del Hospital Vilardebó',
    detail:
      'La nota daba como pendiente lo que ASSE iba a informar el 21 de diciembre de 2026, y como desconocido si había una investigación. El 21 de diciembre ASSE anunció que no habrá nuevas internaciones en el Vilardebó, que la emergencia queda limitada y que los hospitales generales van a recibir a quienes necesiten internarse. ASSE abrió una investigación administrativa e interviene la Fiscalía.',
    rewrite: WITH_FACTS,
  },
  {
    day: '2026-12-25',
    page: '/noticias/el-observatorio-del-sistema-de-salud-pide-crear-la-red-que-reemplace-a',
    title: 'El editorial del Observatorio del Sistema de Salud',
    detail:
      'La nota decía que la Ley de Presupuesto eliminó la prohibición de internar en los asilos y en los hospitales monovalentes existentes. Esa prohibición era sólo para los asilos existentes. Una afirmación tampoco aclaraba que el 15 de diciembre de 2026 el Parlamento sancionó un proyecto que la repone, y que al 25 de diciembre no figura promulgado. Otra daba 2025 como límite para cerrar esos establecimientos, sin decir que se corrió a 2029.',
    rewrite: WITH_FACTS,
  },
  {
    day: '2026-12-25',
    page: '/noticias/diputados-dio-sancion-definitiva-el-proyecto-que-prohibe-nuevas',
    title: 'La prohibición de internar en los asilos existentes',
    detail:
      'El título y el texto decían que el proyecto prohíbe nuevas internaciones en los centros monovalentes. La prohibición de internar es sólo para los asilos existentes. Una afirmación decía que se había vuelto a habilitar la internación, sin aclarar en ese lugar que el Parlamento sancionó un proyecto que la prohíbe otra vez, y que al 25 de diciembre de 2026 no figura promulgado. La nota también decía que no se sabía si cambiaba el plazo para cerrarlos: el proyecto mantiene 2029.',
    rewrite: WITH_FACTS,
  },
  {
    day: '2026-12-25',
    page: '/noticias/lisdexanfetamina-a-octubre-de-2025-tenia-registros-aprobados-pero-sin',
    title: 'Los registros de lisdexanfetamina',
    detail:
      'El título daba a entender que ningún producto con lisdexanfetamina se vendía en Uruguay. El informe del ministerio habla de tres productos registrados y sin comercialización al 28 de octubre de 2025. Puede haber otros que no nombra.',
    rewrite: FIRST_CHECK,
  },
];
