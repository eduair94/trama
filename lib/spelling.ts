/* What people type in a hurry, or as it sounds: "deprecion", "sicologo", "esquisofrenia". Everything here is without accents. */

/** Letters that sound the same in Uruguay, written one way. "rr" stays: "perro" is not "pero". */
const SOUNDS: [RegExp, string][] = [
  [/^ps/, 's'],
  [/ch/g, 'C'],
  [/h/g, ''],
  [/qu(?=[ei])|q|c(?![eiC])/g, 'k'],
  [/gu(?=[ei])/g, 'G'],
  [/g(?=[ei])/g, 'j'],
  [/[zc]/g, 's'],
  [/x(?=[^aeiou])/g, 's'],
  [/v/g, 'b'],
  [/ll/g, 'y'],
  [/n(?=[pb])/g, 'm'],
  [/([^r])\1/g, '$1'],
];
export const soundOf = (word: string) => SOUNDS.reduce((sound, [heard, written]) => sound.replace(heard, written), word);

/** Letters to change, add, remove or swap with the next one to go from one word to the other; more than `most` is not counted. */
function distance(one: string, other: string, most: number) {
  if (Math.abs(one.length - other.length) > most) return most + 1;
  let older: number[] = [];
  let before = Array.from({ length: other.length + 1 }, (_, at) => at);
  for (let row = 1; row <= one.length; row++) {
    const now = [row];
    for (let at = 1; at <= other.length; at++) {
      const same = one[row - 1] === other[at - 1];
      const swapped = row > 1 && at > 1 && one[row - 1] === other[at - 2] && one[row - 2] === other[at - 1];
      now[at] = Math.min(before[at]! + 1, now[at - 1]! + 1, before[at - 1]! + (same ? 0 : 1), swapped ? older[at - 2]! + 1 : Infinity);
    }
    if (Math.min(...now) > most) return most + 1;
    [older, before] = [before, now];
  }
  return before[other.length]!;
}

/** A short word with a letter changed is another word: "carrera" is not "cabrera", nor "preso" is "precio". */
const allowed = (length: number) => (length < 7 ? 0 : length < 9 ? 1 : 2);

/** The word of `known` that sounds the same. Of two or three letters there are too many. */
export function sameSound(word: string, known: Iterable<string>) {
  if (word.length < 4) return undefined;
  const sound = soundOf(word);
  for (const candidate of known) if (soundOf(candidate) === sound) return candidate;
  return undefined;
}

/** The word of `known` with the fewest letters to mend, which has to begin with the same sound. Between two as close, the one that comes first. */
export function nearest(word: string, known: Iterable<string>) {
  const sound = soundOf(word);
  let least = allowed(sound.length) + 1;
  let best: string | undefined;
  for (const candidate of known) {
    if (least <= 1) break;
    const heard = soundOf(candidate);
    if (heard[0] !== sound[0]) continue;
    const most = Math.min(least - 1, allowed(heard.length));
    const off = distance(sound, heard, most);
    if (off <= most) [least, best] = [off, candidate];
  }
  return best;
}

/** One letter away, as it is written or as it sounds, also the first one: for the words that must never be missed. */
export const oneAway = (word: string, known: readonly string[]) =>
  word.length < 5
    ? undefined
    : known.find((candidate) => distance(word, candidate, 1) <= 1 || distance(soundOf(word), soundOf(candidate), 1) <= 1);
