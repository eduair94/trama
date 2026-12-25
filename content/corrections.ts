/** Public log of what was wrong and got fixed, newest first. Nothing is removed from it. */
export interface Correction {
  day: string;
  page: string;
  title: string;
  detail: string;
  /** For a story: the moment, already past, until which its text was wrong. The next run writes it again from its sources. */
  rewrite?: string;
}
const FIRST_CHECK = '2026-12-25T23:30:00.000Z';
export const CORRECTIONS: Correction[] = [
  {
    day: '2026-12-25',
    page: '/noticias/el-observatorio-del-sistema-de-salud-pide-crear-la-red-que-reemplace-a',
    title: 'El editorial del Observatorio del Sistema de Salud',
    detail:
      'La nota decía que la Ley de Presupuesto eliminó la prohibición de internar en los hospitales monovalentes, sin aclarar en ese lugar que el 15 de diciembre se votó restituirla. Otra afirmación daba 2025 como límite para cerrarlos, sin decir que se corrió a 2029.',
    rewrite: FIRST_CHECK,
  },
  {
    day: '2026-12-25',
    page: '/noticias/diputados-dio-sancion-definitiva-el-proyecto-que-prohibe-nuevas',
    title: 'La prohibición de internar en hospitales monovalentes',
    detail:
      'Una afirmación decía que se había vuelto a habilitar la internación en estos hospitales, sin aclarar en ese lugar que el Parlamento ya restituyó la prohibición. La nota también decía que no se sabía si cambiaba el plazo de cierre, cuando una de sus fuentes informa que se mantiene 2029.',
    rewrite: FIRST_CHECK,
  },
  {
    day: '2026-12-25',
    page: '/noticias/lisdexanfetamina-a-octubre-de-2025-tenia-registros-aprobados-pero-sin',
    title: 'Los registros de lisdexanfetamina',
    detail:
      'El título daba a entender que la lisdexanfetamina no se vendía en Uruguay. El informe del ministerio sólo habla de los productos que lista, registrados y sin comercialización a la fecha del informe.',
    rewrite: FIRST_CHECK,
  },
];
