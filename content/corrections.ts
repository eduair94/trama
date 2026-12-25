/** Public log of what was wrong and got fixed, newest first. Nothing is removed from it. */
export interface Correction {
  day: string;
  page: string;
  title: string;
  /** What was wrong and how it is, read in the official document: the writer takes it as true in every later version. */
  detail: string;
  /** For a story: the moment, about that of the deploy, until which its text was wrong. The next run writes it again. */
  rewrite?: string;
}
const FIRST_CHECK = '2026-12-26T00:00:00.000Z';
export const CORRECTIONS: Correction[] = [
  {
    day: '2026-12-25',
    page: '/noticias/el-observatorio-del-sistema-de-salud-pide-crear-la-red-que-reemplace-a',
    title: 'El editorial del Observatorio del Sistema de Salud',
    detail:
      'Una afirmación decía que la Ley de Presupuesto eliminó la prohibición de internar en los asilos existentes, sin aclarar en ese lugar que el 15 de diciembre de 2026 el Parlamento sancionó un proyecto que la repone. Al 25 de diciembre de 2026 ese proyecto no figura promulgado. Otra afirmación daba 2025 como límite para cerrar esos establecimientos, sin decir que se corrió a 2029.',
    rewrite: FIRST_CHECK,
  },
  {
    day: '2026-12-25',
    page: '/noticias/diputados-dio-sancion-definitiva-el-proyecto-que-prohibe-nuevas',
    title: 'La prohibición de internar en los asilos existentes',
    detail:
      'Una afirmación decía que se había vuelto a habilitar la internación, sin aclarar en ese lugar que el Parlamento sancionó un proyecto que la prohíbe otra vez. La prohibición es para los asilos existentes y, al 25 de diciembre de 2026, el proyecto no figura promulgado. La nota también decía que no se sabía si cambiaba el plazo para cerrarlos: el proyecto mantiene 2029.',
    rewrite: FIRST_CHECK,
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
