import { beforeEach, expect, test, vi } from 'vitest';

const store = new Map<string, string>();
let full = false;
vi.stubGlobal('localStorage', {
  getItem: (place: string) => store.get(place) ?? null,
  setItem: (place: string, value: string) => {
    if (full) throw new Error('lleno');
    store.set(place, value);
  },
});
vi.stubGlobal('window', new EventTarget());
/** As the browser does: one at a time. */
let line: Promise<unknown> = Promise.resolve();
vi.stubGlobal('navigator', {
  locks: { request: (_: string, work: () => Promise<unknown>) => (line = line.catch(() => {}).then(work)) },
});
let online = true;
const sent: { method: string; body: any }[] = [];
vi.stubGlobal('fetch', async (_: string, { method, body }: { method: string; body: string }) => {
  if (!online) throw new TypeError('sin red');
  sent.push({ method, body: JSON.parse(body) });
  return new Response(null, { status: 204 });
});
const { decide, lend, lends, onLending, takeBack } = await import('@/lib/lend');
const { MAX_COPIED, MAX_COPY } = await import('@/lib/conversation');

const chat = (id: string, text = 'Hola') => ({ id, turns: [{ by: 'reader' as const, text }] });
beforeEach(() => {
  store.clear();
  sent.length = 0;
  online = true;
  full = false;
});

test('nothing goes before a yes, nor after a no', async () => {
  await lend(chat('a'));
  expect(lends()).toBeUndefined();
  await decide(false);
  await lend(chat('a'));
  expect(lends()).toBe(false);
  expect(sent).toEqual([]);
});

test('each conversation has a copy with an id of its own, without its pictures', async () => {
  const told = vi.fn();
  const stop = onLending(told);
  await decide(true);
  expect(told).toHaveBeenCalled();
  stop();
  await lend({ id: 'a', turns: [{ by: 'reader', text: 'Mirá', pictures: ['data:image/jpeg;base64,AAAA'], seen: 'Una carta' }] });
  await lend(chat('a'));
  await lend(chat('b'));
  const ids = sent.map(({ body }) => body.id);
  expect(ids[0]).toBe(ids[1]);
  expect(new Set([...ids, 'a', 'b']).size).toBe(4);
  expect(sent[0]!.body.turns).toEqual([{ by: 'reader', text: 'Mirá', pictures: 1 }]);
});

test('of a long one goes the end', async () => {
  await decide(true);
  await lend({ id: 'a', turns: Array.from({ length: 80 }, (_, at) => ({ by: 'trama' as const, text: `${at} ${'a'.repeat(5_000)}` })) });
  const { turns } = sent[0]!.body;
  expect(turns.length).toBeLessThanOrEqual(MAX_COPIED);
  expect(JSON.stringify(turns).length).toBeLessThanOrEqual(MAX_COPY);
  expect(turns.at(-1).text).toMatch(/^79 /);
});

test('a no erases what went, and tries again on another visit when it could not', async () => {
  await decide(true);
  await lend(chat('a'));
  await lend(chat('b'));
  const ids = sent.map(({ body }) => body.id);
  online = false;
  expect(await decide(false)).toBe(false);
  online = true;
  sent.length = 0;
  expect(await takeBack([])).toBe(true);
  expect(sent).toEqual([{ method: 'DELETE', body: { ids } }]);
  await takeBack([]);
  expect(sent).toHaveLength(1);
});

test('one that is erased takes its copy; brought back, it has another', async () => {
  await decide(true);
  await lend(chat('a'));
  await lend(chat('b'));
  const [a] = sent.map(({ body }) => body.id);
  await takeBack(['a']);
  expect(sent.at(-1)).toEqual({ method: 'DELETE', body: { ids: [a] } });
  await lend(chat('a'));
  expect(sent.at(-1)!.body.id).not.toBe(a);
});

test('without a place to write its id nothing goes: it could not be erased', async () => {
  await decide(true);
  full = true;
  await lend(chat('a'));
  expect(sent).toEqual([]);
});
