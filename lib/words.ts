import { plain } from './text';

/* The words people type, for every search over what is written by hand. The news have their own index (`lib/stories.ts`). */

const DRUGS = 'cocaina heroina marihuana cannabis pasta base crack drogadiccion drogadicto';
const DISORDERS = 'esquizofrenia psicosis psicotico bipolar bipolaridad';
const DISTRESS = 'panico fobia toc tristeza soledad angustia insomnio ansiedad depresion estres';
/** What people type, and the words the pages use for it. */
const ALSO = new Map<string, string[]>(
  (
    [
      ['alcoholismo alcoholico alcoholica', ['alcohol']],
      ['adiccion adicciones adicto', ['droga', 'alcohol']],
      [DRUGS, ['droga']],
      ['ludopatia apuestas casino', ['jugar', 'problemas de juego', 'juego patologico']],
      ['tabaquismo tabaco cigarrillo', ['fumar']],
      ['anciano ancianos ancianas', ['personas mayores']],
      ['anorexia bulimia atracones', ['trastornos alimentarios']],
      [DISORDERS, ['trastorno mental', 'trastornos mentales', 'trastornos de salud mental']],
      [DISTRESS, ['psicoterapia', 'atencion psicologica']],
      ['suicidio suicida suicidas autolesion autolesiones', ['suicid']],
    ] as const
  ).flatMap(([typed, used]) => typed.split(' ').map((word): [string, string[]] => [word, [...used]])),
);
export const alsoCalled = (word: string): readonly string[] => ALSO.get(word) ?? [];

/** A search that may come from somebody in danger: the help line goes first, and any wording finds who works on this. */
export const isCrisis = (q = '') =>
  /suicid|autoles|autoelimin|\bmatar(me|se|te)?\b|\bmorir|\bquit\w* la vida|no quier[eo] vivir|(terminar|acabar) con (mi|su|la) vida|(lastimar|cortar)(me|se|te)\b|\bme (corto|lastimo|mato)\b|hacer(me|se) dano/.test(
    plain(q),
  );

/** The word without its ending, so "psicólogo" finds "psicología" and "talleres" finds "taller". What is left keeps five letters. */
export const stem = (word: string) => word.replace(/^(.{5,}?)(es|[aeo]s|[aeos])$/, '$1');

/** What was typed, word by word. Whatever says that somebody is in danger looks for the same. */
export const wordsOf = (q = '') =>
  plain(isCrisis(q) ? 'suicidio' : q)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
