import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { parseOpinions } from '@/lib/opinions';

const review = (over: Record<string, unknown> = {}) => ({
  id: 'una',
  rating: 5,
  title: 'Muy claro',
  text: 'Encontré  dónde pedir el boleto.\n',
  language: 'es',
  isPending: false,
  dates: { publishedDate: '2026-12-20T10:00:00.000Z' },
  consumer: { displayName: 'Ana Pérez' },
  ...over,
});
const answer = (reviews: unknown[], unit = {}) => ({
  data: { pageProps: { businessUnit: { numberOfReviews: reviews.length, trustScore: 4.2, ...unit }, reviews } },
});

describe('what is taken from Trustpilot', () => {
  test('the words, the stars and the day, never who wrote them', () => {
    const read = parseOpinions(answer([review()]));
    expect(read).toEqual({
      score: 4.2,
      total: 1,
      latest: [{ id: 'una', rating: 5, text: 'Muy claro. Encontré dónde pedir el boleto.', lang: 'es', at: '2026-12-20T10:00:00.000Z' }],
    });
    expect(JSON.stringify(read)).not.toContain('Ana');
  });
  test('low ratings come too, the latest first', () => {
    const old = review({ id: 'vieja', dates: { publishedDate: '2026-01-02T10:00:00.000Z' } });
    expect(parseOpinions(answer([old, review({ rating: 1 })]))!.latest.map(({ id, rating }) => [id, rating])).toEqual([
      ['una', 1],
      ['vieja', 5],
    ]);
  });
  test('a title that is the start of the text is not said twice', () => {
    expect(parseOpinions(answer([review({ title: 'Encontré dónde…', text: 'Encontré dónde pedir ayuda.' })]))!.latest[0]!.text).toBe(
      'Encontré dónde pedir ayuda.',
    );
  });
  test('one that cannot be read does not take the others with it, and what is not a page is nothing', () => {
    expect(parseOpinions(answer([null, review({ rating: 7 }), review({ isPending: true }), review()]))!.latest).toHaveLength(1);
    expect(parseOpinions(answer([], { trustScore: 0 }))).toEqual({ score: null, total: 0, latest: [] });
    expect(parseOpinions({ error: 'x' })).toBeUndefined();
  });
});

describe('reading it', () => {
  const ask = vi.fn();
  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal('fetch', ask);
    vi.stubEnv('TRUSTPILOT_READER_URL', 'http://lector.invalid');
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    ask.mockReset();
  });
  const reply = (status: number, body: unknown = {}) => ask.mockResolvedValueOnce(new Response(JSON.stringify(body), { status }));
  const HOUR = 3_600_000;

  test('no page waits: the first gets nothing, the next what was read, and it is not asked again for six hours', async () => {
    const { opinions } = await import('@/lib/opinions');
    reply(200, answer([review()]));
    expect(opinions(1)).toBeUndefined();
    await vi.waitFor(() => expect(opinions(2)?.total).toBe(1));
    opinions(5 * HOUR);
    expect(ask).toHaveBeenCalledOnce();
  });
  test('a failure keeps what was known, and no page there shows nothing', async () => {
    const { opinions, readOpinions } = await import('@/lib/opinions');
    reply(200, answer([review()]));
    await readOpinions(0);
    reply(503);
    await readOpinions(0);
    ask.mockRejectedValueOnce(new Error('timeout'));
    await readOpinions(0);
    expect(opinions(1)?.total).toBe(1);
    reply(404);
    await readOpinions(0);
    expect(opinions(1)).toBeUndefined();
  });
  test('a site that is not the public one asks nobody', async () => {
    vi.stubEnv('TRUSTPILOT_READER_URL', '');
    const { opinions } = await import('@/lib/opinions');
    expect(opinions()).toBeUndefined();
    expect(ask).not.toHaveBeenCalled();
  });
});

describe('what the site shows of it', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv('TRAMA_DATA', ':memory:');
  });
  afterEach(() => vi.unstubAllEnvs());

  test.each([
    'Pensaba en matarme y esta página me ayudó.',
    'I wanted to kill myself and this site helped',
    'Juan Pérez me atendió pésimo en la clínica.',
    'Mi hija Ana tiene esquizofrenia y está internada.',
    'Todo muy claro.',
  ])('nothing until a person said so: %s', async (text) => {
    const { checkedOpinions, decideOpinion, wordsOf } = await import('@/lib/opinions');
    const read = parseOpinions(answer([review({ title: '', text })]))!;
    expect(checkedOpinions(read)).toEqual([]);
    decideOpinion('una', wordsOf(read.latest[0]!), false);
    expect(checkedOpinions(read)).toEqual([]);
    decideOpinion('una', wordsOf(read.latest[0]!), true);
    expect(checkedOpinions(read)).toEqual(read.latest);
  });
  test('a yes is for those words: when they change, it stops showing and is asked again', async () => {
    vi.stubEnv('TRUSTPILOT_READER_URL', 'http://lector.invalid');
    const { checkedOpinions, decideOpinion, opinions, opinionsToCheck, readOpinions, wordsOf } = await import('@/lib/opinions');
    const readAgain = async (text: string) => {
      vi.stubGlobal('fetch', async () => Response.json(answer([review({ title: '', text })])));
      await readOpinions();
      return opinions()!;
    };
    const before = await readAgain('Todo muy claro.');
    expect(opinionsToCheck()).toHaveLength(1);
    decideOpinion('una', wordsOf(before.latest[0]!), true);
    expect([opinionsToCheck(), checkedOpinions(before)]).toEqual([[], before.latest]);
    const after = await readAgain('Llamen a Juan Pérez.');
    expect([opinionsToCheck(), checkedOpinions(after)]).toEqual([after.latest, []]);
    vi.unstubAllGlobals();
  });
});
