import { plain } from '@/lib/text';

export interface Draft {
  title: string;
  summary: string;
  plain: string[];
  pro: string[];
  unknowns: string[];
  disagreement: string;
  claims: { text: string; quote: string; source: number }[];
}
export interface Evidence {
  title: string;
  body: string;
  published: string;
}

const published = (draft: Draft) =>
  [draft.title, draft.summary, ...draft.plain, ...draft.pro, ...draft.unknowns, draft.disagreement].join('\n');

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

/** Figures of the draft that no source has. Its own dates of publication count as a source. */
export function inventedFigures(draft: Draft, evidence: Evidence[]) {
  const text = evidence.map((item) => `${item.title}\n${item.body}\n${item.published.slice(0, 10).replaceAll('-', ' ')}`).join('\n');
  const known = new Set(figures(text));
  const words = plain(text).split(/[^a-z]+/);
  NUMBER_WORDS.forEach((word, value) => {
    if (words.includes(word)) known.add(String(value));
  });
  return [...new Set(figures(published(draft)).filter((figure) => !known.has(figure)))];
}

/** Claims whose quote is not, word for word, in the source they name. */
export const unprovedClaims = (draft: Draft, evidence: Evidence[]) =>
  draft.claims.filter((claim) => {
    const source = evidence[claim.source - 1];
    const quote = plain(claim.quote).replace(/^[.… ]+|[.… ]+$/g, '');
    return !source || quote.length < 12 || !plain(`${source.title}\n${source.body}`).includes(quote);
  });

/**
 * Words that a text about suicide must not carry (PAHO/WHO guidance for media: no method, no note, no
 * judgement or success). The model is asked for the same; this is the net under it.
 */
const HARMFUL: [RegExp, string][] = [
  [
    /ahorc|estrangul|sobredosis|intoxicacion (?:voluntaria|medicamentosa)|envenen|asfixi|degoll|arma de fuego|disparo|se arroj|se tiro|se lanzo|salto al vacio|precipit(?:o|acion) (?:de|desde)/,
    'menciona un método',
  ],
  [/carta de despedida|nota suicida|dejo una (?:carta|nota)/, 'menciona una nota'],
  [
    /se suicid(?:o|aron)\b|comet(?:io|er|ieron) suicidio|suicidios? (?:exitoso|consumado|frustrado|fallido)|intentos? (?:fallido|exitoso)|quitarse la vida|epidemias? de suicid|olas? de suicid/,
    'usa una expresión desaconsejada',
  ],
];
export const isAboutSuicide = (text: string) => /suicid|autoelimin|autoles/.test(plain(text));

export function harmfulWords(draft: Draft) {
  const text = plain(published(draft));
  if (!isAboutSuicide(text)) return [];
  return HARMFUL.filter(([pattern]) => pattern.test(text)).map(([, why]) => why);
}

/** Everything code can tell is wrong, as sentences the writer can act on. A figure may come from `facts`; a quote may not. */
export function problemsOf(draft: Draft, evidence: Evidence[], facts: Evidence[] = []) {
  const problems = [
    ...inventedFigures(draft, [...evidence, ...facts]).map((figure) => `La cifra «${figure}» no está en ninguna fuente.`),
    ...unprovedClaims(draft, evidence).map(
      (claim) => `La cita «${claim.quote.slice(0, 90)}» no aparece textual en la fuente ${claim.source}.`,
    ),
    ...harmfulWords(draft).map((why) => `El texto ${why}.`),
  ];
  if (draft.claims.length < 2) problems.push('Faltan afirmaciones con su cita textual.');
  if (draft.title.length > 120) problems.push('El título es demasiado largo.');
  return problems;
}
