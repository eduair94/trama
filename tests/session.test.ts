import { beforeEach, expect, test, vi } from 'vitest';
import { adminMark, hasKey, isAdmin, isReviewer, sessionCookie } from '@/lib/session';

const state = vi.hoisted(() => ({ email: undefined as string | undefined, cookie: '' }));
vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => ({ value: state.cookie }) }) }));
vi.mock('@/lib/visitor', () => ({ visitorIfKnown: async () => state.email && { email: state.email } }));

const KEY = 'k'.repeat(32);
beforeEach(() => {
  Object.assign(state, { email: undefined, cookie: '' });
  vi.stubEnv('REVIEW_TOKEN', KEY);
  vi.stubEnv('ADMINS', `${adminMark('otra@example.org')},${adminMark('Ana@example.org')}`);
});

test('an account of the list opens the panels, and no other', async () => {
  expect(await isReviewer()).toBe(false);
  state.email = 'ana@example.org';
  expect([await isAdmin(), await isReviewer(), await hasKey()]).toEqual([true, true, false]);
  state.email = 'ana@example.org.uy';
  expect([await isAdmin(), await isReviewer()]).toEqual([false, false]);
});

test('without a list, without a key or with another key, no account opens them', async () => {
  state.email = 'ana@example.org';
  vi.stubEnv('REVIEW_TOKEN', 'z'.repeat(32));
  expect(await isReviewer()).toBe(false);
  vi.stubEnv('REVIEW_TOKEN', '');
  expect(await isReviewer()).toBe(false);
  vi.stubEnv('REVIEW_TOKEN', KEY);
  for (const list of ['', ',', 'ana@example.org']) {
    vi.stubEnv('ADMINS', list);
    expect(await isReviewer(), list).toBe(false);
  }
});

test('the key still opens them, for its hours, and a mark of the list is no session', async () => {
  const valueOf = (cookie: string) => cookie.split(';')[0]!.replace(/^[^=]+=/, '');
  state.cookie = valueOf(sessionCookie());
  expect([await hasKey(), await isReviewer(), await isAdmin()]).toEqual([true, true, false]);
  state.cookie = `${Date.now() + 60_000}.${adminMark('ana@example.org')}`;
  expect(await isReviewer()).toBe(false);
});
