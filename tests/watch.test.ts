import { expect, test } from 'vitest';
import { GET } from '@/app/api/health/route';
import { now, run } from '@/lib/db';
import { noticeOf, problemsOf, remember, type Health } from '@/deploy/watch';

const at = new Date('2026-12-25T12:00:00Z');
const health = (change: Partial<Health> = {}, waiting: Partial<Health['waiting']> = {}): Health => ({
  ok: true,
  lastRead: '2026-12-25T11:37:00Z',
  failingSources: 0,
  ...change,
  waiting: { messages: 0, held: 0, unsorted: 0, ...waiting },
});

test('a site that works has nothing to tell', () => {
  expect(problemsOf(health(), at)).toEqual({});
  expect(noticeOf({}, {})).toBeUndefined();
});

test('no answer is a site that is down, and no recent reading a site that stopped', () => {
  expect(problemsOf(undefined, at)).toEqual({ down: 1 });
  expect(problemsOf(health({ lastRead: '2026-12-25T08:00:00Z' }), at)).toEqual({ reading: 1 });
  expect(problemsOf(health({ lastRead: null }), at)).toEqual({ reading: 1 });
  expect(problemsOf(health({ failingSources: 2 }, { messages: 1, unsorted: 4 }), at)).toEqual({ sources: 2, messages: 1, unsorted: 4 });
});

test('a problem is told once, again when it grows, and when it is solved', () => {
  expect(noticeOf({}, { sources: 1 })?.text).toBe('Trama\nFuentes que dejaron de responder: 1.');
  expect(noticeOf({ sources: 1 }, { sources: 1 })).toBeUndefined();
  expect(noticeOf({ sources: 1 }, { sources: 2 })?.subject).toBe('Trama: Fuentes que dejaron de responder: 2.');
  expect(noticeOf({ sources: 2 }, { sources: 1 })).toBeUndefined();
  expect(noticeOf({ sources: 1 }, {})?.text).toBe('Trama\nTodas las fuentes responden.');
});

test('what waits for a person brings the address of the panel, and nothing when that person solved it', () => {
  expect(noticeOf({}, { messages: 1 })?.text).toBe('Trama\nMensajes sin leer: 1.\nPanel: https://trama.cambio-uruguay.com/revision');
  expect(noticeOf({ messages: 1, held: 1 }, {})).toBeUndefined();
});

test('while the site is down the rest is not taken for solved, nor told again afterwards', () => {
  const before = { sources: 1, messages: 2 };
  expect(noticeOf(before, { down: 1 })?.text).toBe('Trama\nEl sitio no responde.');
  const during = remember(before, { down: 1 });
  expect(noticeOf(during, { down: 1 })).toBeUndefined();
  expect(noticeOf(during, before)?.text).toBe('Trama\nEl sitio volvió a responder.');
  expect(remember(during, before)).toEqual(before);
});

test('the site tells what the watch asks for: only what the model should have sorted by now is late', async () => {
  const add = (url: string, body: string, seen: string) =>
    run("INSERT INTO items (source, url, title, body, published_at, seen_at) VALUES ('msp', ?, 't', ?, ?, ?)", url, body, seen, seen);
  add('https://a.uy/tarde', 'texto', '2026-01-01T00:00:00Z');
  add('https://a.uy/sin-texto', '', '2026-01-01T00:00:00Z');
  add('https://a.uy/recién', 'texto', now());
  const answer = (await GET().json()) as Health;
  expect(answer).toMatchObject({ ok: true, failingSources: 0, waiting: { messages: 0, held: 0, unsorted: 1 } });
  run('DELETE FROM items');
});
