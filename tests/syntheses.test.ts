import { describe, expect, test } from 'vitest';
import { GAPS } from '@/content/research-gaps';
import { SYNTHESES, type Synthesis } from '@/content/syntheses';
import { knownFigures } from '@/lib/careful';
import { WORKS } from '@/lib/research';
import { worksOf } from '@/lib/syntheses';
import { plain } from '@/lib/text';
import { figures } from '@/pipeline/check';
import { isHarmful } from '@/pipeline/research';

const byId = new Map(WORKS.map((work) => [work.id, work]));
const textOf = (id: string) => {
  const { title, year, about, digest } = byId.get(id)!;
  return JSON.stringify([title, year, about, digest]);
};
const wordsOf = ({ title, shows, so, limits, use }: Synthesis) => [title, ...shows.map(({ text }) => text), ...so, ...limits, use];

describe('what several works say together', () => {
  test('there is something to read, each with its own address', () => {
    expect(SYNTHESES.length).toBeGreaterThan(5);
    expect(new Set(SYNTHESES.map(({ id }) => id)).size).toBe(SYNTHESES.length);
  });
  describe.each(SYNTHESES.map((synthesis) => [synthesis.id, synthesis] as const))('%s', (_, synthesis) => {
    test('rests on three works of the catalog or more, that tell their results and are not all of the same hand', () => {
      const ids = [...new Set(synthesis.shows.flatMap(({ works }) => works))];
      expect(ids.filter((id) => !byId.get(id)?.digest)).toEqual([]);
      const works = worksOf(synthesis);
      expect(works.length).toBeGreaterThanOrEqual(3);
      // "I. Olmos" and "Ismael Olmos" are one person.
      const signers = works.map(({ authors }) => authors.map((name) => plain(name).replace(/^(\w)\S*.* (?=\S+$)/, '$1 ')));
      expect(signers[0]!.filter((name) => signers.every((names) => names.includes(name)))).toEqual([]);
    });
    test('each figure is in a work that its sentence cites', () => {
      for (const { text, works } of synthesis.shows) {
        expect(works.length, text).toBeGreaterThan(0);
        const known = knownFigures(works.map(textOf).join(' '));
        expect(
          figures(text).filter((figure) => !known.has(figure)),
          text,
        ).toEqual([]);
      }
      const cited = knownFigures(synthesis.shows.map(({ text }) => text).join(' '));
      for (const text of [synthesis.title, ...synthesis.so])
        expect(
          figures(text).filter((figure) => !cited.has(figure)),
          text,
        ).toEqual([]);
    });
    test('says why it may be wrong, and never what a text about suicide must not say', () => {
      expect(synthesis.limits.length).toBeGreaterThan(0);
      if (synthesis.gap) expect(GAPS.map(({ id }) => id)).toContain(synthesis.gap);
      const readable = { title: '', abstract: '', keywords: [] } as unknown as Parameters<typeof isHarmful>[1];
      for (const text of wordsOf(synthesis)) {
        expect(isHarmful(text, readable, synthesis.themes.includes('suicidio')), text).toBe(false);
        expect(text).not.toMatch(/[—–!¡;]|\b(?:no hay|no existen?) (?:ningún|ninguna|estudios?)\b/i);
      }
    });
  });
});
