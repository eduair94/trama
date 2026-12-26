import { beforeEach, expect, test, vi } from 'vitest';
import { z } from 'zod';

const Answer = z.object({ rows: z.array(z.string()) });
const PNG = new Uint8Array([137, 80, 78, 71]);

/** What the gateway answers to each question, and what it was sent. */
let reply: () => { status?: number; text?: string; stop?: string };
let sent: { messages: { content: { type: string }[] }[]; output_config: { format: { type: string } } }[];

/** A run of its own: the module counts what the process asked. */
async function newRun() {
  vi.resetModules();
  return import('@/pipeline/ai');
}

beforeEach(() => {
  vi.stubEnv('CLAUDE_CLI_API_KEY', 'made-up');
  sent = [];
  reply = () => ({ text: '{"rows":["Litio | 1"]}' });
  vi.stubGlobal('fetch', async (url: string | URL, init?: { body?: string }) => {
    if (!String(url).includes('/messages')) return Response.json({ data: [], has_more: false });
    sent.push(JSON.parse(init!.body!) as (typeof sent)[number]);
    const { status = 200, text, stop = 'end_turn' } = reply();
    if (status !== 200) return Response.json({ type: 'error', error: { type: 'x', message: 'no' } }, { status });
    return Response.json({
      id: 'm',
      type: 'message',
      role: 'assistant',
      model: 'x',
      content: text === undefined ? [] : [{ type: 'text', text }],
      stop_reason: stop,
      usage: { input_tokens: 1, output_tokens: 1 },
    });
  });
});

test('the pictures go before the question, the shape is asked for, and the same question is not paid for twice', async () => {
  const { ask } = await newRun();
  const question = () => ask('read', 'sonnet', Answer, 's', 'p', [PNG]);
  expect(await question()).toEqual({ rows: ['Litio | 1'] });
  expect(await question()).toEqual({ rows: ['Litio | 1'] });
  expect(sent).toHaveLength(1);
  expect(sent[0]!.messages[0]!.content.map(({ type }) => type)).toEqual(['image', 'text']);
  expect(sent[0]!.output_config.format.type).toBe('json_schema');
});
test('another turn asks the same question again, once', async () => {
  const { ask } = await newRun();
  for (const turn of [undefined, '2026-12-25', '2026-12-26', '2026-12-26']) await ask('write', 'sonnet', Answer, 's', 'turns', [], turn);
  expect(sent).toHaveLength(3);
});

test.each([
  ['an answer cut short', { text: '{"rows":["Li', stop: 'max_tokens' }, true],
  ['a request that is too big', { status: 413 }, true],
  ['a rejected request', { status: 400 }, false],
  ['an empty answer', {}, false],
  ['an answer with another shape', { text: '{"filas":[]}' }, false],
])('%s: is it final?', async (name, answer, isFinal) => {
  const { ask, NoAnswer, Refused } = await newRun();
  reply = () => answer;
  const error: unknown = await ask('read', 'sonnet', Answer, 's', name, [PNG]).catch((reason: unknown) => reason);
  expect(error).toBeInstanceOf(NoAnswer);
  expect(error instanceof Refused).toBe(isFinal);
});

test('pictures use a part of the questions of a run; the rest is for the news', async () => {
  const { ask, NoRoom, roomForPictures } = await newRun();
  for (let n = 0; n < 20; n++) await ask('read', 'sonnet', Answer, 's', `cap ${n}`, [PNG]);
  expect(roomForPictures()).toBe(false);
  await expect(ask('read', 'sonnet', Answer, 's', 'one more', [PNG])).rejects.toThrow(NoRoom);
  // What was already answered does not need room, and the news still has its own.
  expect(await ask('read', 'sonnet', Answer, 's', 'cap 3', [PNG])).toEqual({ rows: ['Litio | 1'] });
  expect(await ask('write', 'sonnet', Answer, 's', 'news')).toEqual({ rows: ['Litio | 1'] });
});
