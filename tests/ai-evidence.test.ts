import { describe, expect, test } from 'vitest';
import { CHECKS, MY_QUESTIONS, RULES } from '@/content/ai-checks';
import { AI_CONCLUSIONS } from '@/content/ai-conclusions';
import { PUBLISHED_TESTS } from '@/content/ai-tests';
import { ADVICE, AVOID, PROPOSALS, STEPS } from '@/content/ai-thesis';
import * as here from '@/content/ai-thesis-uruguay';
import { IN_URUGUAY, triedKeys, USES, type Said } from '@/content/ai-uses';
import { READING_IDS } from '@/content/ai-bibliography';
import * as ill from '@/content/schizophrenia';
import { EVIDENCE } from '@/lib/ai-evidence';
import { bibtex, REFERENCES, ris, signedBy } from '@/lib/ai-references';
import { figures, harmIn, knownFigures } from '@/lib/careful';

/** Most sources write their small figures in English words. */
const WORDS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen'.split(' ');
const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
/** What a source gives to check a figure with: its own words, which write 0.83 where we write 0,83. */
const wordsOf = (ids: string[]) =>
  ids
    .map((id) => `${EVIDENCE[id]!.title} ${EVIDENCE[id]!.year} ${EVIDENCE[id]!.quotes.join(' ')}`)
    .join(' ')
    .replace(/(\d)\.(\d)/g, '$1,$2')
    .replace(new RegExp(`\\b(${TENS.join('|')})(?:-(\\w+))?`, 'gi'), (_, ten: string, one = 'zero') =>
      String((TENS.indexOf(ten.toLowerCase()) + 2) * 10 + Math.max(0, WORDS.indexOf(one.toLowerCase()))),
    )
    .replace(/[a-z]+/gi, (word) => String(WORDS.includes(word.toLowerCase()) ? WORDS.indexOf(word.toLowerCase()) : word));
const missing = ({ text, from }: Said) => {
  const given = wordsOf(from);
  const known = knownFigures(`${given} ${given.replace(/(\d),(\d{3})\b/g, '$1.$2')}`);
  return figures(text).filter((figure) => !known.has(figure) && !known.has(figure.replace(/0+$/, '').replace(/,$/, '')));
};
const TABLES: Said[] = [
  ...here.DATASETS.map(({ has, from }) => ({ text: has, from: [from] })),
  ...here.FUNDS.map(({ gives, from, call }) => ({ text: gives, from: call ? [from, call] : [from] })),
  ...here.TOOLS.map(({ terms, from }) => ({ text: terms, from: [from] })),
  ...here.PERMITS.map(({ steps, from }) => ({ text: steps.join(' '), from })),
];
/** Our own sums are worked out from the map: `tests/ai-studies.test.ts` looks at them. */
const OURS =
  /^(?:En PubMed encontramos|En salud mental, las revistas|Hicimos la cuenta|Encontramos|En \d+ trabajos|De \d+ trabajos que prueban|Son (?:sólo )?\d+ trabajos|Ninguno de ellos|Las revistas retiraron)|nuestro mapa|del mapa/;
const CONCLUDED: Said[] = AI_CONCLUSIONS.flatMap(({ finding, known, limits, from }) => [
  ...[...finding, ...limits]
    .filter((text) => figures(text).length && !OURS.test(text))
    .map((text) => ({ text, from: [...from, ...known.from] })),
  known,
]);
const ABOUT_SCHIZOPHRENIA: Said[] = [
  ...Object.values(ill.SIGNAL_FACTS).flatMap(({ said }) => said),
  ...ill.TOGETHER,
  ...ill.TRAPS.map(({ said }) => said),
  ill.AT_RISK,
  ...ill.RECORDING.flatMap(({ why }) => why ?? []),
  ...ill.SCHIZOPHRENIA_DATASETS.map(({ has, from }) => ({ text: has, from: [from] })),
  ill.SPEECH_IN_SPANISH,
  ...ill.NEARBY.flatMap(({ said }) => said),
  ...ill.RECORDING_LAW,
  ill.NOT_READY,
];
const SAID = [
  ...CONCLUDED,
  ...ABOUT_SCHIZOPHRENIA,
  ...TABLES,
  ...here.FUND_NOTES,
  ...here.PLACES_TO_STUDY,
  ...STEPS.flatMap(({ why }) => why ?? []),
  ...AVOID,
  ...USES.flatMap(({ shows }) => shows),
  ...CHECKS.map(({ why }) => why),
  ...IN_URUGUAY,
];
const CITED = [
  ...SAID.flatMap(({ from }) => from),
  ...RULES.map(({ from }) => from),
  ...PUBLISHED_TESTS.map(({ from }) => from),
  ...AI_CONCLUSIONS.flatMap(({ from, known }) => [...from, ...known.from]),
];

describe('what the pages about artificial intelligence say', () => {
  test('every source named is in the file, and every one in the file is used', () => {
    expect([...new Set(CITED)].filter((id) => !EVIDENCE[id])).toEqual([]);
    expect(Object.keys(EVIDENCE).filter((id) => !CITED.includes(id))).toEqual([]);
    for (const [id, { url, quotes }] of Object.entries(EVIDENCE)) {
      expect(url, id).toMatch(/^https:\/\//);
      expect(quotes.length, id).toBeGreaterThan(0);
    }
  });
  test.each(SAID.map((said) => [said.text, said] as const))('each figure is in the words of its source: %s', (_, said) => {
    expect(said.from.length).toBeGreaterThan(0);
    expect(missing(said)).toEqual([]);
  });
  test('a published test has the figures of its study', () => {
    for (const { name, sensitivity, specificity, from } of PUBLISHED_TESTS) {
      const given = knownFigures(wordsOf([from]));
      for (const value of [sensitivity, specificity]) {
        const ways = [String(value), value.toFixed(1), (value / 100).toFixed(3), (value / 100).toFixed(2)];
        expect(
          ways.some((way) => given.has(figures(way)[0]!)),
          `${name}: ${value}`,
        ).toBe(true);
      }
    }
  });
  test('says it in the words of the site, and never what a text about suicide must not say', () => {
    const texts = [
      ...USES.flatMap(({ title, short, shows, limits, team, person }) => [
        title,
        short,
        ...shows.map(({ text }) => text),
        ...limits,
        team,
        person,
      ]),
      ...CHECKS.flatMap(({ ask, why, good }) => [ask, why.text, good]),
      ...RULES.map(({ asks }) => asks),
      ...MY_QUESTIONS,
      ...SAID.map(({ text }) => text),
      ...ADVICE,
      ...STEPS.flatMap(({ title, steps, why }) => [title, ...steps, why?.text ?? '']),
      ...ill.signalKeys.map((key) => ill.SIGNAL_FACTS[key].measures),
      ...ill.TRAPS.flatMap(({ title, avoid }) => [title, avoid]),
      ...ill.BEFORE_YES.flatMap(({ ask, why }) => [ask, why]),
      ...ill.SCHIZOPHRENIA_ADVICE,
      ...ill.RECORDING.flatMap(({ title, steps }) => [title, ...steps]),
      ...ill.SCHIZOPHRENIA_DATASETS.flatMap(({ access, flaw }) => [access, flaw]),
      ...ill.SCHIZOPHRENIA_UNKNOWNS,
      ...[...PROPOSALS, ...ill.SCHIZOPHRENIA_IDEAS].flatMap(({ title, question, how, suits, risk }) => [title, question, how, suits, risk]),
      ...AVOID.map(({ text }) => text),
      ...AI_CONCLUSIONS.flatMap(({ title, finding, known, limits, study }) => [
        title,
        ...finding,
        known.text,
        ...limits,
        ...Object.values(study),
      ]),
    ];
    for (const text of texts) {
      expect(harmIn(text), text).toEqual([]);
      expect(text).not.toMatch(/[—–!¡;]|\b(?:no hay|no existen?) (?:ningún|ninguna|estudios?)\b/i);
    }
  });
  test('each address is one of its own', () => {
    for (const ids of [USES.map(({ id }) => id), AI_CONCLUSIONS.map(({ id }) => id)]) expect(new Set(ids).size).toBe(ids.length);
    expect(USES.every(({ tried }) => triedKeys.includes(tried))).toBe(true);
  });
});

describe('the bibliography', () => {
  const entries = bibtex().match(/^@\w+\{.+,$/gm) ?? [];
  test('has the data to cite each work, once', () => {
    expect(new Set(READING_IDS).size).toBe(READING_IDS.length);
    expect(Object.keys(REFERENCES).toSorted()).toEqual([...READING_IDS].toSorted());
    for (const [id, { authors, title, venue, year, url }] of Object.entries(REFERENCES)) {
      expect(authors.length && authors.every(({ family, name }) => family || name), id).toBeTruthy();
      expect(JSON.stringify(authors), id).not.toMatch(/et al/);
      expect([title, venue, url].every(Boolean) && year > 1990, id).toBe(true);
    }
  });
  test('has nothing that LaTeX reads as an order', () => {
    for (const line of bibtex().split('\n')) if (!/^ {2}(?:url|doi) =|^@/.test(line)) expect(line).not.toMatch(/(?<!\\)[&%$#_]/);
  });
  test('goes out whole in both formats', () => {
    expect(entries).toHaveLength(READING_IDS.length);
    expect(ris().match(/^ER {2}- /gm)).toHaveLength(READING_IDS.length);
  });
  test('names up to three of those who sign', () => {
    expect(signedBy(REFERENCES['vabalas-muestra-limitada-2019']!)).toMatch(/^Vabalas, A\., .+ y otros$/);
    expect(signedBy(REFERENCES['varoquaux-validacion-cruzada-2018']!)).toBe('Varoquaux, G.');
    expect(signedBy(REFERENCES['hattori-participant-leakage-2026']!)).toMatch(/^Hattori, .+ y [^,]+, [A-Z]\.$/);
  });
});
