import { existsSync } from 'node:fs';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { ACTIONS, NO_ACTION, PLACES, placeKeys } from '@/content/practice';
import { knownFigures } from '@/lib/careful';
import { cardOf } from '@/lib/cards';
import { isMissing } from '@/lib/missing';
import { actionPath, actionsOf, ALL_ACTIONS, namedIn, nearTo, saidBy, worksOf, placePath, REASONS, LEADING } from '@/lib/practice';
import { findWorks, reasonOf, usesOf, WORKS, type Work } from '@/lib/research';
import { ask, NoAnswer } from '@/pipeline/ai';
import { figures } from '@/pipeline/check';
import { faultsOfStyle } from '@/pipeline/digests';
import { toSort, usesFor } from '@/pipeline/practice';
import { isHarmful } from '@/pipeline/research';

vi.mock('@/pipeline/ai', async (original) => ({ ...(await original<typeof import('@/pipeline/ai')>()), ask: vi.fn() }));

const byId = new Map(WORKS.map((work) => [work.id, work]));
const textOf = ({ title, year, about, digest }: Work) => JSON.stringify([title, year, about, digest]);

describe('what can be done with what was investigated', () => {
  test('every place has its page and its actions, and every action a part of the page', () => {
    for (const place of placeKeys) {
      expect(cardOf(placePath(place))?.title).toBe(PLACES[place].title);
      expect(isMissing(placePath(place))).toBe(false);
      const topics = Object.keys(PLACES[place].topics);
      expect(new Set(ACTIONS[place].map(({ topic }) => topic)), place).toEqual(new Set(topics));
    }
    expect(new Set(ALL_ACTIONS.map(({ id }) => id)).size).toBe(ALL_ACTIONS.length);
    // Both are answers of the same question of the catalog.
    expect(ALL_ACTIONS.filter(({ id }) => Object.hasOwn(NO_ACTION, id))).toEqual([]);
    const links = ALL_ACTIONS.flatMap(({ read = [] }) => read.map(([path]) => path));
    // The pages of /temas are published by a job from their files, so here only the file tells that they exist.
    const isThere = (path: string) =>
      path.startsWith('/temas/') ? existsSync(`content${path}.json`) : cardOf(path) !== undefined && !isMissing(path);
    expect(links.filter((path) => !isThere(path))).toEqual([]);
  });
  describe.each(ALL_ACTIONS.map((action) => [actionPath(action), action] as const))('%s', (_, action) => {
    const { title, steps, why, limits, firm } = action;
    test('rests on works of the catalog that tell what they found', () => {
      const ids = [...new Set(why.flatMap(({ works }) => works))];
      expect(ids.filter((id) => !byId.get(id)?.digest)).toEqual([]);
      expect(why.every(({ works }) => works.length > 0)).toBe(true);
      expect(namedIn(action).length).toBeGreaterThanOrEqual(firm === 'comparado' ? 1 : 2);
    });
    test('each figure is in a work that its sentence cites', () => {
      for (const { text, works } of why) {
        const known = knownFigures(works.map((id) => textOf(byId.get(id)!)).join(' '));
        expect(
          figures(text).filter((figure) => !known.has(figure)),
          text,
        ).toEqual([]);
      }
    });
    // The page of a work shows only the sentences about it: there is no other one before.
    test('each sentence about a work is understood alone', () => {
      for (const { text } of why)
        expect(text).not.toMatch(
          /^(?:(?:En |De |Con |Entre )?(?:otr[oa]s?|es[eao]s?|est[eao]s?|el mismo|la misma|ell[oa]s?)|También|Allí|Ahí|Además|Tampoco|En cambio)(?![\p{L}])/iu,
        );
    });
    test('has steps and limits, and says them as we write', () => {
      expect(steps.length).toBeGreaterThanOrEqual(2);
      expect(limits.length).toBeGreaterThan(0);
      const readable = { title: '', abstract: '', keywords: [] } as unknown as Parameters<typeof isHarmful>[1];
      for (const text of [title, ...steps, ...why.map((one) => one.text), ...limits]) {
        expect(faultsOfStyle(text), text).toEqual([]);
        expect(text).not.toMatch(/[—–!¡;]|\b(?:no hay|no existen?) (?:ningún|ninguna|estudios?)\b/i);
        expect(isHarmful(text, readable, action.topic === 'suicidio'), text).toBe(false);
      }
    });
  });
});

describe('every work of the catalog', () => {
  test('leads to an action of the list or says why not', () => {
    // A work that nobody answered for waits for the next run of the job.
    const silent = WORKS.filter((work) => work.digest !== undefined && !usesOf(work).length && !work.noUse);
    expect(silent.length / WORKS.length).toBeLessThan(0.02);
    expect(LEADING + REASONS.reduce((sum, { count }) => sum + count, 0)).toBe(WORKS.length - silent.length);
    const known = new Set(ALL_ACTIONS.map(({ id }) => id));
    expect(WORKS.flatMap(usesOf).filter((id) => !known.has(id))).toEqual([]);
  });
  test('is found by what can be done with it', () => {
    for (const action of ALL_ACTIONS) expect(findWorks({ accion: action.id }), action.id).toHaveLength(worksOf(action).length);
    const [{ key, count }] = REASONS as [(typeof REASONS)[number]];
    expect(findWorks({ accion: key })).toHaveLength(count);
    const [named] = namedIn(ALL_ACTIONS[0]!);
    expect(actionsOf(named!).map(({ id }) => id)).toContain(ALL_ACTIONS[0]!.id);
    expect(reasonOf(named!)).toBeUndefined();
  });
  test('an action and each of its works lead to each other', () => {
    for (const action of ALL_ACTIONS) {
      const works = worksOf(action);
      expect(new Set(works).size, action.id).toBe(works.length);
      expect(works.slice(0, namedIn(action).length), action.id).toEqual(namedIn(action));
      expect(works.filter((work) => !actionsOf(work).includes(action))).toEqual([]);
      for (const work of namedIn(action)) expect(saidBy(action, work), `${action.id} ${work.id}`).not.toEqual([]);
    }
  });
  test('a work that leads to none shows actions about the same, not about one broad theme', () => {
    const alone = WORKS.filter((work) => reasonOf(work));
    for (const work of alone)
      for (const action of nearTo(work)) {
        const own = new Set<string>([...work.themes, ...work.ages, ...work.groups]);
        const common = worksOf(action).filter(
          ({ themes, ages, groups }) => [...themes, ...ages, ...groups].filter((one) => own.has(one)).length > 1,
        );
        expect(common.length, `${work.id} ${action.id}`).toBeGreaterThan(0);
      }
    expect(alone.map((work) => nearTo(work).length).filter((count) => count > 3)).toEqual([]);
    expect(alone.some((work) => nearTo(work).length)).toBe(true);
    // Nobody's action when all that they share is a theme.
    expect(nearTo({ ...alone[0]!, themes: ['bienestar'], ages: [], groups: [] })).toEqual([]);
  });
});

describe('the job that says what each work leads to', () => {
  const [one, two, three] = ALL_ACTIONS.map(({ id }) => id) as [string, string, string];
  const works = ['a', 'b', 'c'].map((id) => ({ id, title: id, about: 'algo', year: 2020, methods: [] }) as unknown as Work);
  const answers = (said: object[], doubts: object[] = []) =>
    vi.mocked(ask).mockImplementation(async (purpose) => (purpose === 'practice' ? { works: said } : { doubts }) as never);
  // What a hook gives back is called at the end: the mock itself would be.
  beforeEach(() => {
    vi.mocked(ask).mockReset();
  });

  test('keeps ids of the list only, and takes out the ones that the second reading doubts', async () => {
    const said = [
      { n: 1, actions: ['historia', 'inventada'], none: 'historia' },
      { n: 2, actions: [one, two], none: '' },
      { n: 3, actions: [three], none: '' },
    ];
    const doubts = [
      { n: 1, action: two, why: 'sólo el tema' },
      { n: 2, action: three, why: 'sólo el tema' },
    ];
    // The third one is left without actions: only then it is asked why.
    const replies = [{ works: said }, { doubts }, { works: [{ n: 1, actions: [three], none: 'historia' }] }];
    vi.mocked(ask).mockImplementation(async () => replies.shift() as never);
    expect(Object.fromEntries(await usesFor(works))).toEqual({ a: { noUse: 'historia' }, b: { uses: [one] }, c: { noUse: 'historia' } });
  });
  test('a work that the model skips is asked for once more, as a new question, and then waits', async () => {
    answers([{ n: 2, actions: [one], none: '' }]);
    // The second time there are two left, and the second of them gets the answer.
    expect([...(await usesFor(works)).keys()]).toEqual(['b', 'c']);
    const turns = vi
      .mocked(ask)
      .mock.calls.filter(([purpose]) => purpose === 'practice')
      .map((call) => call[6]);
    expect(turns).toEqual([undefined, expect.any(String)]);
  });
  test('without an answer there is no reason either', async () => {
    vi.mocked(ask).mockRejectedValue(new NoAnswer('tope'));
    expect((await usesFor(works)).size).toBe(0);
  });
  test('reads only the new ones, the ones whose page changed and the ones whose action is gone', () => {
    const [a, b, c] = works as [Work, Work, Work];
    const list = [a, { ...b, uses: [one] }, { ...c, uses: ['ya-no-esta'] }, { ...c, noUse: 'historia' as const }];
    const changed: Work = { ...b, uses: [one], waits: ['reader', 'practice'] };
    expect(toSort([...list, changed], false)).toEqual([list[0], list[2], changed]);
    expect(toSort(list, true)).toHaveLength(4);
  });
});
