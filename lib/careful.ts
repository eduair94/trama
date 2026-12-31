import { plain } from './text';

/* What code can tell about a text written by a model, whoever asked for it: the jobs (pipeline/check.ts) and the assistant. */

const NUMBER_WORDS = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince'.split(' ');
/** Figures as bare digits, so "1.436" and "1436" are the same one. Decimals keep their comma as a dot. */
export function figures(text: string) {
  const found = text.match(/\d+(?:[.,]\d+)*/g) ?? [];
  return found.map((raw) =>
    raw
      .replace(/[.,](?=\d{3}(?!\d))/g, '')
      .replace(',', '.')
      .replace(/^0+(?=\d)/, ''),
  );
}

/** The figures of a text that is known to be true, also the small ones it writes with letters. */
export function knownFigures(text: string) {
  const known = new Set(figures(text));
  const words = new Set(plain(text).split(/[^a-z]+/));
  NUMBER_WORDS.forEach((word, value) => {
    if (words.has(word)) known.add(String(value));
  });
  return known;
}

/**
 * Words that a text about suicide must not carry (PAHO/WHO guidance for media: no method, no note, no
 * judgement or success). The model is asked for the same; this is the net under it.
 */
const HARMFUL: [RegExp, string][] = [
  [
    /ahorc|estrangul|sobredosis|intoxicacion (?:voluntaria|medicamentosa)|envenen|asfixi|degoll|arma de fuego|disparo|se arroj|se tiro|se lanzo|salto al vacio|precipit(?:o|acion) (?:de|desde)/,
    'menciona un método',
  ],
  [/carta de despedida|nota suicida|dejo una (?:carta|nota)|(?:cartas?|notas?) (?:que )?(?:dejo|dejaron|dejadas?)/, 'menciona una nota'],
  [
    /se suicid(?:o|aron)\b|comet(?:io|er|ieron) suicidio|suicidios? (?:exitoso|consumado|frustrado|fallido)|intentos? (?:fallido|exitoso)|quitarse la vida|epidemias? de suicid|olas? de suicid/,
    'usa una expresión desaconsejada',
  ],
];
export const isAboutSuicide = (text: string) => /suicid|autoelimin|autoles/.test(plain(text));

/** Why a text about suicide must not go out as it is. `known`: it is, although it does not say the word. */
export function harmIn(text: string, known = false) {
  const said = plain(text);
  return known || isAboutSuicide(said) ? HARMFUL.filter(([pattern]) => pattern.test(said)).map(([, why]) => why) : [];
}
