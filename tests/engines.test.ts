import { mkdtempSync, rmSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';
import type { Engine } from '@/lib/engines';

const folder = mkdtempSync(join(tmpdir(), 'trama-motores-'));
vi.stubEnv('TRAMA_DATA', folder);
vi.stubEnv('SITE_URL', 'https://trama.example');
vi.stubEnv('OPENAI_API_KEY', '');

/** Stands for the company of a key: what it was asked, and what it answers in turn. */
const asked: { url: string; key?: string; body: Record<string, any> }[] = [];
let script: (object | number)[] = [];
/** To every question: one that is stopped halfway may arrive late, and must not take the answer of the next. */
let always: object | undefined;
let danger = 'NO';
/** What each of the two takes, in milliseconds. */
let slow = { danger: 0, answer: 0 };
const KEY = 'sk-clave-secreta-de-quien-lee';
const calls = (...all: [string, object][]) => ({
  role: 'assistant',
  content: null,
  tool_calls: all.map(([name, input], at) => ({
    id: `c${at}_${name}`,
    type: 'function',
    function: { name, arguments: JSON.stringify(input) },
    extra_content: { google: { thought_signature: 'firma' } },
  })),
});
const answers = (answer: string, rest = {}) => calls(['responder', { answer, pages: [], next: [], danger: false, ...rest }]);
let server: Server;
beforeAll(async () => {
  server = createServer(async (request, response) => {
    let text = '';
    for await (const part of request) text += part;
    const key = request.headers.authorization ?? (request.headers['x-api-key'] as string);
    const body = text ? JSON.parse(text) : {};
    response.setHeader('Content-Type', 'application/json');
    const say = (value: object, status = 200) => {
      response.statusCode = status;
      response.end(JSON.stringify(value));
    };
    if (!key?.includes(KEY)) return say({ error: { message: `mala: ${key}`, code: 'invalid_api_key' } }, 401);
    if (request.url!.endsWith('/key')) return say({ data: {} });
    if (request.url!.includes('/models'))
      return say({ data: ['models/gemini-flash-latest', 'models/gemini-3.5-pro', 'models/gemini-embedding-2'].map((id) => ({ id })) });
    await new Promise((done) => setTimeout(done, body.tools ? slow.answer : slow.danger));
    if (!body.tools) return say({ choices: [{ message: { role: 'assistant', content: danger } }] });
    asked.push({ url: request.url!, key, body });
    const next = script.shift() ?? always ?? 500;
    if (typeof next === 'number') return say({ error: { message: 'secreto de quien pregunta' } }, next);
    say({ choices: [{ message: next }] });
  });
  await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready));
  const address = server.address();
  vi.stubEnv('ASSISTANT_KEYS_URL', `http://127.0.0.1:${typeof address === 'object' ? address!.port : 0}`);
});
const { db } = await import('@/lib/db');
const { reply } = await import('@/lib/assistant');
const { eventsOf } = await import('@/lib/conversation');
const endpoint = await import('@/app/api/asistente/route');
const keys = await import('@/app/api/asistente/clave/route');
afterAll(() => {
  server.close();
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});
beforeEach(() => {
  asked.length = 0;
  script = [];
  always = undefined;
  danger = 'NO';
  slow = { danger: 0, answer: 0 };
});

const gemini: Engine = { by: 'gemini', key: KEY };
const ask = async (text: string, engine: Engine = gemini) => {
  const events: any[] = [];
  await reply([{ by: 'reader', text }], (event) => events.push(event), new AbortController().signal, false, engine);
  return events.findLast(({ type }) => type === 'reply');
};

describe('with a key of the reader', () => {
  test('the model gets the same tools, and its answer the same checks', async () => {
    script = [
      calls(['help_lines', {}]),
      answers('Llamá al 099 123 456.'),
      answers('Llamá al 0800 0767.\n\nTambién al 099 123 456.', { pages: ['/ayuda'], next: ['¿Quién atiende?'] }),
    ];
    const said = await ask('¿A qué línea llamo?');
    expect(said.text).toContain('0800 0767');
    expect(said.text).not.toContain('099 123 456');
    expect(said).toMatchObject({ next: ['¿Quién atiende?'] });
    expect(said.choose).toBeUndefined();
    const [first, second, third] = asked.map(({ body }) => body);
    expect(asked[0]).toMatchObject({ url: '/gemini/chat/completions', key: `Bearer ${KEY}` });
    expect(first!.tools.map((one: any) => one.function.name)).toContain('search');
    // What it asked goes back as it came, with what some companies sign, and with its answer.
    expect(second!.messages.at(-2).tool_calls[0].extra_content.google.thought_signature).toBe('firma');
    expect(second!.messages.at(-1)).toMatchObject({ role: 'tool', tool_call_id: 'c0_help_lines' });
    // What was wrong is told to it as the answer to its call: none stays open.
    expect(third!.messages.at(-1)).toMatchObject({ role: 'tool', tool_call_id: 'c0_responder' });
    expect(third!.tools).toHaveLength(1);
  });

  test('an answer written without the function counts too, as text or as JSON', async () => {
    script = [{ role: 'assistant', content: 'No lo tenemos.' }];
    expect((await ask('¿Hay algo de esto?')).text).toBe('No lo tenemos.');
    script = [{ role: 'assistant', content: '```json\n{"answer":"Tampoco."}\n```' }];
    expect((await ask('¿Hay algo de esto?')).text).toBe('Tampoco.');
  });

  test('danger that the words do not show is seen by the model, asked apart or while it answers', async () => {
    always = answers('Una respuesta.');
    for (danger of ['Sí.', 'SI', '**sí**']) {
      expect(await ask('Ya regalé mis cosas'), danger).toMatchObject({ only: 'phones' });
    }
    danger = 'NO';
    always = answers('Una respuesta.', { danger: true });
    expect(await ask('Ya regalé mis cosas')).toMatchObject({ only: 'phones' });
  });

  test('danger seen in a first writing is not forgotten in the second, however it is written', async () => {
    script = [answers('Llamá al 099 123 456.', { danger: true }), answers('Hay ayuda.')];
    expect(await ask('Ya regalé mis cosas')).toMatchObject({ only: 'phones' });
    script = [answers('Hay ayuda.', { danger: 'true', pages: null })];
    expect(await ask('Ya regalé mis cosas')).toMatchObject({ only: 'phones' });
    // Its text would not be shown, so it may leave it out.
    for (always of [calls(['responder', { danger: true }]), { role: 'assistant', content: '{"danger":true}' }])
      expect(await ask('Ya regalé mis cosas')).toMatchObject({ only: 'phones' });
    always = undefined;
    script = [answers('Llamá al 099 123 456.'), answers('', { danger: true })];
    expect(await ask('Ya regalé mis cosas')).toMatchObject({ only: 'phones' });
    script = [answers('Hay ayuda.', { danger: 'false', next: 'nada' })];
    expect(await ask('Ya regalé mis cosas')).toMatchObject({ text: 'Hay ayuda.', next: [] });
  });

  test('a slow yes counts while the answer is written; a ready answer waits for it only a while', async () => {
    danger = 'SI';
    slow = { danger: 300, answer: 600 };
    always = answers('Una respuesta.');
    expect(await ask('Ya regalé mis cosas')).toMatchObject({ only: 'phones' });
    slow = { danger: 20_000, answer: 0 };
    expect(await ask('¿Qué es el BPS?')).toMatchObject({ text: 'Una respuesta.' });
    // What the model saw needs nobody else.
    always = answers('', { danger: true });
    const start = Date.now();
    expect(await ask('Ya regalé mis cosas')).toMatchObject({ only: 'phones' });
    expect(Date.now() - start).toBeLessThan(5_000);
  }, 15_000);

  test('what is wrong with the account is said to the reader, with the pages, and nothing of it is written', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    for (const [status, words] of [
      [402, 'Se terminó el saldo'],
      [429, 'límite'],
      [404, 'modelo no está disponible'],
      [500, 'Ahora no puedo'],
    ] as const) {
      script = [status];
      const said = await ask('pensión por invalidez');
      expect(said).toMatchObject({ only: 'pages', choose: true });
      expect(said.text).toContain(words);
    }
    expect((await ask('pensión', { by: 'groq', key: 'otra-clave-mala' })).text).toContain('Groq no aceptó tu clave');
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/secreto|clave|pensión/);
    log.mockRestore();
  });
});

test('without a model of Trama nor one chosen, there are the pages and who to choose; danger still gets the phones', async () => {
  expect(await ask('pensión por invalidez', { by: 'trama' })).toMatchObject({ only: 'pages', choose: true });
  expect(await ask('me quiero morir', { by: 'trama' })).toMatchObject({ only: 'phones' });
  expect(asked).toEqual([]);
});

const request = (method: string, body: object, path = '') =>
  new Request(`https://trama.example/api/asistente${path}`, {
    method,
    headers: { origin: 'https://trama.example', 'content-type': 'application/json', 'cf-connecting-ip': crypto.randomUUID() },
    body: JSON.stringify(body),
  });

describe('with a model that runs in the browser', () => {
  /** Answers like a browser would, and gives the last thing it was told. */
  const talk = async (text: string, answerTo: (ask: any) => object) => {
    const response = await endpoint.POST(request('POST', { said: [{ by: 'reader', text }], engine: { by: 'puter' } }));
    let last: any;
    const sent: Promise<Response>[] = [];
    for await (const event of eventsOf(response)) {
      if (event.type === 'model') sent.push(endpoint.PUT(request('PUT', { id: event.id, ...answerTo(event.ask) })));
      else last = event;
    }
    return { last, sent: await Promise.all(sent) };
  };
  const looksForDanger = (ask: any) => !ask.tools.length;

  test('the server asks it, looks up what it wants and checks what it writes', async () => {
    const turns = [calls(['find_benefits', { query: 'pensión' }]), answers('Se pide en el BPS.', { pages: ['/beneficios'] })];
    const { last, sent } = await talk('¿Cómo pido la pensión?', (ask) => ({
      message: looksForDanger(ask) ? { content: 'NO' } : turns.shift(),
    }));
    expect(last).toMatchObject({ type: 'reply', text: 'Se pide en el BPS.' });
    expect(sent.map(({ status }) => status)).toEqual([204, 204, 204]);
  });

  test('what the browser could not do is told with its way out', async () => {
    const { last } = await talk('¿Cómo pido la pensión?', () => ({ error: 'session' }));
    expect(last).toMatchObject({ only: 'pages', choose: true });
    expect(last.text).toContain('volver a entrar en Puter');
  });

  test('words of danger never get to it', async () => {
    const { last, sent } = await talk('me quiero morir', () => ({ error: 'failed' }));
    expect(last).toMatchObject({ only: 'phones' });
    expect(sent).toEqual([]);
  });

  test('nobody answers a question that was not asked, nor from another site', async () => {
    expect((await endpoint.PUT(request('PUT', { id: crypto.randomUUID(), message: { content: 'x' } }))).status).toBe(404);
    const other = new Request('https://trama.example/api/asistente', {
      method: 'PUT',
      headers: { origin: 'https://otro.example' },
      body: '{}',
    });
    expect((await endpoint.PUT(other)).status).toBe(403);
  });
});

describe('a key is tried before it is used', () => {
  const tryKey = async (body: object) => {
    const response = await keys.POST(request('POST', body, '/clave'));
    return { status: response.status, ...((await response.json()) as { models?: string[]; error?: string }) };
  };
  test('and tells which models it opens, ours first and only those that talk', async () => {
    expect(await tryKey({ by: 'gemini', key: KEY })).toEqual({ status: 200, models: ['gemini-flash-latest', 'gemini-3.5-pro'] });
  });
  test('or that it does not work, without repeating it', async () => {
    const bad = await tryKey({ by: 'claude', key: 'sk-equivocada' });
    expect(bad).toMatchObject({ status: 400, error: expect.stringContaining('no aceptó esa clave') });
    expect(bad.error).not.toContain('sk-equivocada');
    expect((await tryKey({ by: 'openrouter', key: 'sk-equivocada' })).status).toBe(400);
    expect((await tryKey({ by: 'gemini', key: 'con espacios adentro' })).status).toBe(400);
    expect((await tryKey({ by: 'otra', key: KEY })).status).toBe(400);
  });
});
