import { beforeEach, describe, expect, test, vi } from 'vitest';
import { accountBy, dataOf, deleteAccount, signIn } from '@/lib/account';
import { chatOf, chatsOf, deleteChat, Given, keepChatsOf, keepsChats, MAX_IN_ACCOUNT, renameChat, saveChat } from '@/lib/account-chats';
import type { Chat } from '@/lib/chats';
import { get, run } from '@/lib/db';

const reader = vi.hoisted(() => ({ token: '' }));
vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => ({ value: reader.token }) }) }));
vi.mock('@/lib/identity', async (original) => ({ ...(await original<object>()), accountsOpen: () => true }));
const endpoint = await import('@/app/api/cuenta/conversaciones/route');

const id = (at: number) => `00000000-0000-4000-8000-${String(at).padStart(12, '0')}`;
const chat = (at = 1, text = '¿Cómo pido hora?'): Chat => ({ id: id(at), title: 'Hora', at, turns: [{ by: 'reader', text }] });
const enter = (email = 'ana@example.org') => {
  const reader = accountBy(signIn(email))!;
  keepChatsOf(reader.id, true);
  return reader;
};
const save = (account: number, one: Chat) => saveChat(account, Given.parse(one));

beforeEach(() => void run('DELETE FROM accounts'));

describe('what an account holds', () => {
  test('is of one reader, and goes with the account; its file has it', () => {
    const [ana, beto] = [enter(), enter('beto@example.org')];
    save(ana.id, chat());
    save(beto.id, chat(1, 'Otra cosa'));
    expect(chatOf(ana.id, id(1))).toEqual({ ...chat(), version: expect.any(Number) });
    deleteChat(beto.id, id(1));
    expect(dataOf(ana)).toMatchObject({ conversaciones: [{ title: 'Hora', turns: chat().turns }] });
    expect(chatsOf(beto.id)).toEqual([]);
    deleteAccount(ana);
    expect(get('SELECT count(*) n FROM chats')).toEqual({ n: 0 });
  });

  test('is never written over by somebody who had not read it', () => {
    const { id: account } = enter();
    const first = Number(save(account, chat()));
    const longer = { ...chat(), turns: [...chat().turns, { by: 'trama' as const, text: 'Llamando.' }] };
    const second = Number(save(account, { ...longer, version: first }));
    expect(second).not.toBe(first);
    // The answer was lost, and it is sent again.
    expect(save(account, { ...longer, version: first })).toBe(second);
    for (const version of [undefined, first, second + 1]) expect(save(account, { ...chat(1, 'Vieja'), version })).toBe('behind');
    expect(chatOf(account, id(1))!.turns).toHaveLength(2);
    renameChat(account, id(1), 'Mi trámite');
    const version = save(account, { ...chat(1, 'Sigue'), version: second });
    expect(chatsOf(account)).toEqual([{ id: id(1), title: 'Mi trámite', at: 1, version }]);
  });

  test('has an end: the oldest leave, and never the one that arrives', () => {
    const { id: account } = enter();
    for (let at = 2; at < MAX_IN_ACCOUNT + 4; at++) save(account, chat(at));
    save(account, chat(1));
    const there = chatsOf(account).map(({ at }) => at);
    expect(there).toHaveLength(MAX_IN_ACCOUNT);
    expect([there[0], there.at(-1)]).toEqual([MAX_IN_ACCOUNT + 3, 1]);
  });

  test('is not dated ahead by a device with a wrong clock', () => {
    const { id: account } = enter();
    save(account, { ...chat(), at: 9_999_999_999_999 });
    expect(chatsOf(account)[0]!.at).toBeLessThanOrEqual(Date.now());
  });
});

test('from a browser come only words, small pictures and pages of this site', () => {
  const fits = (turn: object, rest = {}) =>
    Given.safeParse({ ...chat(), turns: [{ by: 'reader', text: 'Hola', ...turn }], ...rest }).success;
  expect(fits({ pictures: ['data:image/jpeg;base64,/9j/4AAQ'], from: [{ title: 'Ayuda', href: '/ayuda' }] })).toBe(true);
  for (const href of ['https://malo.example', '//malo.example', '/\\malo.example', 'javascript:alert(1)'])
    expect(fits({ from: [{ title: 'x', href }] }), href).toBe(false);
  expect(fits({ pictures: ['https://malo.example/x.jpg'] })).toBe(false);
  expect(fits({}, { id: 'a' })).toBe(false);
  expect(fits({}, { turns: Array(110).fill({ by: 'trama', text: 'x'.repeat(3_900) }) })).toBe(false);
});

describe('the endpoint', () => {
  /** The account that the page was opened with. */
  const mine = () => String(accountBy(reader.token)?.id ?? 0);
  const ask = async (query = '', cuenta = mine()) => {
    const response = await endpoint.GET(new Request(`https://trama.example/api/cuenta/conversaciones?cuenta=${cuenta}${query}`));
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    return { status: response.status, ...((await response.json()) as { chats?: object[]; chat?: Chat }) };
  };
  const send = async (given: Record<string, string>, origin = 'https://trama.example') => {
    const body = new FormData();
    const fields = { cuenta: mine(), ...given };
    for (const [name, value] of Object.entries(fields)) body.set(name, value);
    const headers = {
      origin,
      'sec-fetch-site': origin === 'https://trama.example' ? 'same-origin' : 'cross-site',
      accept: 'application/json',
    };
    const response = await endpoint.POST(new Request('https://trama.example/api/cuenta/conversaciones', { method: 'POST', body, headers }));
    return { status: response.status, body: response.status === 403 ? {} : ((await response.json()) as Record<string, any>) };
  };
  const conversacion = JSON.stringify(chat());

  test('keeps nothing before a yes, and nothing after a no', async () => {
    reader.token = signIn('ana@example.org');
    expect(keepsChats(accountBy(reader.token)!)).toBeUndefined();
    expect((await send({ hacer: 'guardar', conversacion })).status).toBe(409);
    expect((await ask()).status).toBe(409);
    await send({ hacer: 'si' });
    expect(await send({ hacer: 'guardar', conversacion })).toEqual({ status: 200, body: { version: expect.any(Number) } });
    expect((await ask()).chats).toEqual([{ id: id(1), title: 'Hora', at: 1, version: expect.any(Number) }]);
    expect((await ask(`&id=${id(1)}`)).chat!.turns).toEqual(chat().turns);
    await send({ hacer: 'no' });
    expect(keepsChats(accountBy(reader.token)!)).toBe(false);
    expect(get('SELECT count(*) n FROM chats')).toEqual({ n: 0 });
  });

  test('gives back what it erases, and refuses what is not a conversation', async () => {
    reader.token = signIn('ana@example.org');
    await send({ hacer: 'si' });
    await send({ hacer: 'guardar', conversacion });
    await send({ hacer: 'nombre', id: id(1), nombre: 'Mi trámite' });
    expect((await send({ hacer: 'borrar', id: id(1) })).body.chat).toMatchObject({ title: 'Mi trámite', turns: chat().turns });
    expect((await send({ hacer: 'borrar', id: id(1) })).body.chat).toBeUndefined();
    for (const wrong of ['', '{', '{"id":1}']) expect((await send({ hacer: 'guardar', conversacion: wrong })).status).toBe(400);
    expect((await send({ hacer: 'otra' })).status).toBe(400);
  });

  test('answers nobody else', async () => {
    const ana = enter();
    save(ana.id, chat());
    reader.token = 'otra';
    expect((await ask(`&id=${id(1)}`)).status).toBe(401);
    expect((await send({ hacer: 'todas' })).body).toMatchObject({ to: '/cuenta?estado=entrar' });
    reader.token = signIn('beto@example.org');
    await send({ hacer: 'si' });
    expect((await ask(`&id=${id(1)}`)).chat).toBeUndefined();
    await send({ hacer: 'todas' });
    // Nor a page that was opened with another account.
    expect((await ask('', String(ana.id))).status).toBe(401);
    expect((await send({ hacer: 'todas', cuenta: String(ana.id) })).status).toBe(401);
    expect((await send({ hacer: 'todas' }, 'https://otro.example')).status).toBe(403);
    expect(chatsOf(ana.id)).toHaveLength(1);
  });
});
