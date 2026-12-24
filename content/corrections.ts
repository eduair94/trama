/** Public log of what was wrong and got fixed, newest first. Nothing is removed from it. */
export interface Correction {
  day: string;
  page: string;
  title: string;
  detail: string;
}
export const CORRECTIONS: Correction[] = [];
