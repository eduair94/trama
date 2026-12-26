import { beforeEach, expect, test, vi } from 'vitest';
import { chooseEngine, chosenEngine, isKept } from '@/lib/chosen';
import { PUTER_MODELS } from '@/lib/engines';
import { reasonFrom } from '@/lib/puter';

const store = () => {
  const kept = new Map<string, string>();
  return {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => void kept.set(key, value),
    removeItem: (key: string) => void kept.delete(key),
  };
};
beforeEach(() => {
  vi.stubGlobal('localStorage', store());
  vi.stubGlobal('sessionStorage', store());
  vi.resetModules();
});

test('a key lasts as long as the tab, unless the reader says it stays', () => {
  const engine = { by: 'groq', key: 'clave-de-prueba' } as const;
  chooseEngine(engine);
  expect(localStorage.getItem('asistente-motor')).toBeNull();
  expect([chosenEngine(), isKept()]).toEqual([engine, false]);
  chooseEngine(engine, true);
  expect(sessionStorage.getItem('asistente-motor')).toBeNull();
  expect([chosenEngine(), isKept()]).toEqual([engine, true]);
  chooseEngine();
  expect(chosenEngine()).toBeUndefined();
});

test('what another version left is nobody chosen', () => {
  for (const text of ['no es JSON', '{"by":"otra","key":"x"}', '{"by":"groq"}', 'null']) {
    sessionStorage.setItem('asistente-motor', text);
    expect(chosenEngine()).toBeUndefined();
  }
});

test('Puter says no in several shapes', () => {
  expect(reasonFrom({ error: { code: 'insufficient_funds', message: 'x' } })).toBe('credit');
  expect(reasonFrom({ code: 'subscription_required' })).toBe('credit');
  expect(reasonFrom({ status: 429 })).toBe('busy');
  expect(reasonFrom({ code: 'token_auth_failed' })).toBe('session');
  expect(reasonFrom({ status: 401, message: 'Unauthorized' })).toBe('session');
  expect(reasonFrom(new Error('otra cosa'))).toBe('failed');
  expect(reasonFrom(undefined)).toBe('failed');
});

const withPuter = async (chat: (messages: object[], options: { model: string }) => Promise<object>, isSignedIn = true) => {
  vi.stubGlobal('puter', { auth: { isSignedIn: () => isSignedIn }, ai: { chat } });
  return (await import('@/lib/puter')).askPuter({ messages: [], tools: [] });
};
test('the pictures are put in their place here, and nowhere else', async () => {
  const chat = vi.fn(async (_: object[]) => ({ message: { content: 'hola' } }));
  vi.stubGlobal('puter', { auth: { isSignedIn: () => true }, ai: { chat } });
  const { askPuter, placesOf } = await import('@/lib/puter');
  const pictures = ['data:image/jpeg;base64,UNO', 'data:image/jpeg;base64,DOS'];
  const ask = (urls: string[]) => ({
    messages: [{ role: 'user', content: urls.map((url) => ({ type: 'image_url', image_url: { url } })) }],
    tools: [],
  });
  expect(placesOf(pictures)).toEqual(['foto:0', 'foto:1']);
  await askPuter(ask(placesOf(pictures)), pictures);
  expect(chat.mock.calls[0]![0]).toEqual(ask(pictures).messages);
});
test('when the account does not reach for a model, the next one is asked', async () => {
  const tried: string[] = [];
  const answer = await withPuter(async (_, { model }) => {
    tried.push(model);
    if (tried.length < 2) throw { error: { code: 'insufficient_funds' } };
    return { message: { content: 'hola' } };
  });
  expect(answer).toEqual({ message: { content: 'hola' } });
  expect(tried).toEqual(PUTER_MODELS.slice(0, 2));
});
test('without a session nobody is asked', async () => {
  const chat = vi.fn(async () => Promise.reject({ status: 429 }));
  expect(await withPuter(chat, false)).toEqual({ error: 'session' });
  expect(chat).not.toHaveBeenCalled();
});
test('when it asks to wait, the other models are not tried', async () => {
  const chat = vi.fn(async () => Promise.reject({ status: 429 }));
  expect(await withPuter(chat)).toEqual({ error: 'busy' });
  expect(chat).toHaveBeenCalledTimes(1);
});
