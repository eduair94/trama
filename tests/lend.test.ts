import { afterEach, beforeEach, expect, test, vi } from 'vitest';

const store = new Map<string, string>();
let full = false;
vi.stubGlobal('localStorage', {
  getItem: (place: string) => store.get(place) ?? null,
  setItem: (place: string, value: string) => {
    if (full) throw new Error('lleno');
    store.set(place, value);
  },
  removeItem: (place: string) => store.delete(place),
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
const { hasCopies, isLent, lend, lendFrom, lentAs, saidNo, sayNo, takeBack } = await import('@/lib/lend');
const { MAX_COPIED, MAX_COPY } = await import('@/lib/conversation');

const chat = (id: string, text = 'Hola') => ({ id, turns: [{ by: 'reader' as const, text }] });
/** What was asked for before is done. */
const settled = () => navigator.locks.request('', async () => {});
const say = async (id: string) => {
  expect(lendFrom(chat(id))).toBe(true);
  await settled();
  return sent.at(-1)!.body.id as string;
};
beforeEach(() => {
  store.clear();
  sent.length = 0;
  online = true;
  full = false;
});
afterEach(() => void vi.useRealTimers());

test('nothing goes before a yes, and a yes is for one conversation', async () => {
  await lend(chat('a'));
  expect(sent).toEqual([]);
  const copy = await say('a');
  expect(copy).not.toBe('a');
  // Whoever uses this browser next is not lent by it.
  await lend(chat('b'));
  expect(sent).toHaveLength(1);
  await lend(chat('a', 'Sigue'));
  expect(sent.at(-1)!.body).toEqual({ id: copy, turns: [{ by: 'reader', text: 'Sigue' }] });
});

test('from a picture on nothing goes: the answers repeat what it says', async () => {
  await say('a');
  const turns = [
    { by: 'reader' as const, text: 'Hola' },
    { by: 'reader' as const, text: 'Mirá', pictures: ['data:image/jpeg;base64,AAAA'], seen: 'Cédula 1.234.567-8' },
    { by: 'trama' as const, text: 'Tu cédula es 1.234.567-8' },
  ];
  await lend({ id: 'a', turns });
  expect(sent.at(-1)!.body.turns).toEqual([{ by: 'reader', text: 'Hola' }]);
  sent.length = 0;
  await lend({ id: 'a', turns: turns.slice(1) });
  expect(sent).toEqual([]);
});

test('of a long one goes the end', async () => {
  await say('a');
  await lend({ id: 'a', turns: Array.from({ length: 80 }, (_, at) => ({ by: 'trama' as const, text: `${at} ${'a'.repeat(5_000)}` })) });
  const { turns } = sent.at(-1)!.body;
  expect(turns.length).toBeLessThanOrEqual(MAX_COPIED);
  expect(JSON.stringify(turns).length).toBeLessThanOrEqual(MAX_COPY);
  expect(turns.at(-1).text).toMatch(/^79 /);
});

test('taken back, it is erased and no more of it goes; the others stay', async () => {
  const [a] = [await say('a'), await say('b')];
  expect(await takeBack(['a'])).toBe(true);
  expect(sent.at(-1)).toEqual({ method: 'DELETE', body: { ids: [a] } });
  await lend(chat('a'));
  expect(sent.at(-1)!.method).toBe('DELETE');
  expect([isLent('a'), isLent('b')]).toEqual([false, true]);
  await takeBack();
  expect(hasCopies()).toBe(false);
});

test('without a network, or with the page closed before it went, the next visit erases it', async () => {
  const a = await say('a');
  online = false;
  expect(await takeBack(['a'])).toBe(false);
  expect(isLent('a')).toBe(false);
  online = true;
  expect(await takeBack([])).toBe(true);
  expect(sent.at(-1)).toEqual({ method: 'DELETE', body: { ids: [a] } });

  const b = await say('b');
  // It is written down at once, not when its turn comes.
  let free = () => {};
  void navigator.locks.request('', () => new Promise<void>((done) => (free = done)));
  const waits = takeBack(['b']);
  expect(store.get('asistente-copias')).toContain('"gone":true');
  await new Promise((done) => setTimeout(done));
  free();
  await waits;
  expect(sent.at(-1)).toEqual({ method: 'DELETE', body: { ids: [b] } });
  const { length } = sent;
  await takeBack([]);
  expect(sent).toHaveLength(length);
});

test('with the storage full it is erased all the same', async () => {
  const a = await say('a');
  full = true;
  const done = takeBack(['a']);
  full = false;
  expect(await done).toBe(true);
  expect(sent.at(-1)).toEqual({ method: 'DELETE', body: { ids: [a] } });
  expect(hasCopies()).toBe(false);
});

test('when the account gives it another id, its copy is still the same', async () => {
  const a = await say('a');
  lentAs('a', 'b');
  await lend(chat('b'));
  expect(sent.at(-1)!.body.id).toBe(a);
});

test('an old one is not sent again: there it was erased by its age', async () => {
  await say('a');
  vi.useFakeTimers({ now: Date.now() + 86 * 86_400_000, toFake: ['Date'] });
  await lend(chat('a'));
  expect(sent).toHaveLength(1);
});

test('one that arrived late can be erased as long as it is there', async () => {
  const a = await say('a');
  // The yes was on day 0, the first one that arrived on day 85: there it lasts until day 175.
  vi.useFakeTimers({ now: Date.now() + 176 * 86_400_000, toFake: ['Date'] });
  expect(hasCopies()).toBe(true);
  expect(await takeBack()).toBe(true);
  expect(sent.at(-1)).toEqual({ method: 'DELETE', body: { ids: [a] } });
});

test('without a place to write its id nothing goes: it could not be erased', async () => {
  full = true;
  expect(lendFrom(chat('a'))).toBe(false);
  await settled();
  expect(sent).toEqual([]);
});

test('a no is for this tab, also where nothing can be written', () => {
  expect(saidNo()).toBe(false);
  sayNo();
  expect(saidNo()).toBe(true);
});
