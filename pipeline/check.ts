import { figures, harmInStory, knownFigures } from '@/lib/careful';
import { plain } from '@/lib/text';

export { figures, isAboutSuicide } from '@/lib/careful';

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

/** Figures of the draft that no source has. Its own dates of publication count as a source. */
export function inventedFigures(draft: Draft, evidence: Evidence[]) {
  const text = evidence.map((item) => `${item.title}\n${item.body}\n${item.published.slice(0, 10).replaceAll('-', ' ')}`).join('\n');
  const known = knownFigures(text);
  return [...new Set(figures(published(draft)).filter((figure) => !known.has(figure)))];
}

/** Claims whose quote is not, word for word, in the source they name. */
export const unprovedClaims = (draft: Draft, evidence: Evidence[]) =>
  draft.claims.filter((claim) => {
    const source = evidence[claim.source - 1];
    const quote = plain(claim.quote).replace(/^[.… ]+|[.… ]+$/g, '');
    return !source || quote.length < 12 || !plain(`${source.title}\n${source.body}`).includes(quote);
  });

/** Claims and their verbatim quotes also appear on the public story page. */
export const harmfulWords = (draft: Draft) =>
  harmInStory([published(draft), ...draft.claims.flatMap(({ text, quote }) => [text, quote])].join('\n'));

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
