import { expect, test } from 'vitest';
import { GET } from '@/app/api/health/route';
import { now, run } from '@/lib/db';
import { noticeOf, problemsOf, remember, type Health, type Problems } from '@/deploy/watch';

const at = new Date('2026-12-25T12:00:00Z');
const health = (change: Partial<Health> = {}, waiting: Partial<Health['waiting']> = {}): Health => ({
  ok: true,
  lastRead: '2026-12-25T11:37:00Z',
  failingSources: 0,
  newest: { messages: null, held: null, unwritten: null },
  ...change,
  waiting: { messages: 0, held: 0, unwritten: 0, unsorted: 0, unsent: 0, ...waiting },
});
const sources = (count: number): Problems => ({ sources: { count } });
const messages = (count: number, last: number): Problems => ({ messages: { count, last } });
const down: Problems = { down: { count: 1 } };

/** What is told over several looks, one after the other. */
function told(...looks: Problems[]) {
  let before: Problems = {};
  return looks.map((look) => {
    const notice = noticeOf(before, look);
    before = remember(before, look);
    return notice?.text.split('\n').slice(1).join(' ');
  });
}

test('a site that works has nothing to tell', () => {
  expect(problemsOf(health(), at)).toEqual({});
  expect(noticeOf({}, {})).toBeUndefined();
});

test('no answer is a site that is down, and no recent reading a site that stopped', () => {
  expect(problemsOf(undefined, at)).toEqual(down);
  expect(problemsOf(health({ lastRead: '2026-12-25T08:00:00Z' }), at)).toEqual({ reading: { count: 1 } });
  expect(problemsOf(health({ lastRead: null }), at)).toEqual({ reading: { count: 1 } });
  expect(problemsOf(health({ lastArticles: '2026-12-25T05:00:00Z' }), at)).toEqual({ pages: { count: 1 } });
  expect(problemsOf(health({ lastArticles: null }), at)).toEqual({ pages: { count: 1 } });
  expect(problemsOf(health({ lastArticles: '2026-12-25T11:37:00Z' }), at)).toEqual({});
  const busy = health({ failingSources: 2, newest: { messages: 7, held: null, unwritten: null } }, { messages: 1, unsorted: 4 });
  expect(problemsOf(busy, at)).toEqual({ ...sources(2), ...messages(1, 7), unsorted: { count: 4 } });
});

test('a problem is told once, again when there is twice as much, and when it is solved', () => {
  const looks = [1, 1, 2, 3, 2, 3, 4, 0, 0, 1].map((count) => (count ? sources(count) : {}));
  const says = (count: number) => `Fuentes que dejaron de responder: ${count}.`;
  const fine = 'Todas las fuentes responden.';
  expect(told(...looks)).toEqual([says(1), undefined, says(2), undefined, undefined, undefined, says(4), fine, undefined, says(1)]);
});

test('people without their newsletter are told, and a new issue does not make it sound solved', () => {
  const unsent = (count: number) => problemsOf(health({}, { unsent: count }), at);
  const [first, same, none] = told(unsent(2), unsent(2), unsent(0));
  expect(first).toMatch(/^Personas que todavía no recibieron el boletín del viernes: 2\./);
  expect([same, none]).toEqual([undefined, undefined]);
});

test('each new message is told with the address of the panel, also when it takes the place of one just closed', () => {
  const says = (count: number) => `Mensajes sin leer: ${count}. Panel: https://tramasalud.uy/revision`;
  expect(told(messages(1, 5), messages(1, 5), messages(1, 6), messages(1, 3), messages(3, 8), messages(2, 7), {})).toEqual([
    says(1),
    undefined,
    says(1),
    says(1),
    says(3),
    undefined,
    undefined,
  ]);
});

test('while the site is down the rest is not taken for solved, nor told again afterwards', () => {
  const before = { ...sources(1), ...messages(2, 4) };
  expect(told(before, down, down, before, before).slice(1)).toEqual([
    'El sitio no responde.',
    undefined,
    'El sitio volvió a responder.',
    undefined,
  ]);
});

test('the site tells what the watch asks for: what the model or the writing left behind', async () => {
  const old = '2026-01-01T00:00:00Z';
  const add = (url: string, body: string, seen: string, textAt: string | null = null) =>
    run(
      "INSERT INTO items (source, url, title, body, published_at, seen_at, text_at) VALUES ('msp', ?, 't', ?, ?, ?, ?)",
      url,
      body,
      seen,
      seen,
      textAt,
    );
  add('https://a.uy/tarde', 'texto', old);
  add('https://a.uy/sin-texto', '', old);
  add('https://a.uy/texto-de-hoy', 'texto', old, now());
  add('https://a.uy/recién', 'texto', now());
  const story =
    "INSERT INTO stories (id, slug, title, topic, attempts, happened_on, created_at, updated_at) VALUES (?, ?, 't', 'x', ?, ?, ?, ?)";
  run(story, 8, 'se-puede-escribir', 2, old, old, old);
  run(story, 9, 'no-se-pudo', 3, old, old, old);
  expect((await GET().json()) as Health).toMatchObject({
    ok: true,
    failingSources: 0,
    waiting: { messages: 0, held: 0, unwritten: 1, unsorted: 1 },
    newest: { messages: null, held: null, unwritten: 9 },
  });
  run('DELETE FROM items');
  run('DELETE FROM stories');
});
