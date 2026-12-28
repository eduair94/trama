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
/** What is read in a picture, or how it fails. */
let reading: string | number = '';
/** What each of them takes, in milliseconds. */
let slow: { danger: number; answer: number; look?: number } = { danger: 0, answer: 0 };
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
    const looks = JSON.stringify(body.messages).includes('image_url');
    await new Promise((done) => setTimeout(done, looks ? (slow.look ?? 0) : body.tools ? slow.answer : slow.danger));
    if (looks) {
      asked.push({ url: request.url!, key, body });
      if (typeof reading === 'number') return say({ error: { message: 'secreto de la foto' } }, reading);
      return say({ choices: [{ message: { role: 'assistant', content: reading } }] });
    }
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
const { Conversation, reply } = await import('@/lib/assistant');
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
  reading = '';
  slow = { danger: 0, answer: 0 };
});

const gemini: Engine = { by: 'gemini', key: KEY };
const ask = async (text: string, engine: Engine = gemini) => {
  const events: any[] = [];
  await reply([{ by: 'reader', text }], (event) => events.push(event), new AbortController().signal, { engine });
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

  test('a doubt of the detector puts the phones first, and the answer goes out', async () => {
    danger = 'CUIDADO.';
    script = [answers('Podés hablar con tu médico.')];
    const events: any[] = [];
    const said = [{ by: 'reader' as const, text: 'Mi sobrina se hace cosas en los brazos, ¿cómo la ayudo?' }];
    await reply(said, (event) => events.push(event), new AbortController().signal, { engine: gemini });
    // No word of it is in our lists: without the detector there would be no phones.
    expect(events.map(({ type }) => type).filter((type) => type !== 'step')).toEqual(['help', 'reply']);
    expect(events.at(-1)).toMatchObject({ text: 'Podés hablar con tu médico.' });
    expect(events.at(-1).only).toBeUndefined();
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

describe('a picture', () => {
  const PHOTO = 'data:image/jpeg;base64,/9j/4AAQ';
  const LETTER = 'PELIGRO: NO\nTRATA DE: pensión por invalidez BPS\nCarta del BPS. Presentarse antes del 15/3/2031 con $ 4.321.';
  const show = async (text: string, engine: Engine = gemini) => {
    const events: any[] = [];
    await reply([{ by: 'reader', text }], (event) => events.push(event), new AbortController().signal, { engine, pictures: [PHOTO] });
    return { events, said: events.findLast(({ type }) => type === 'reply'), seen: events.find(({ type }) => type === 'seen')?.text };
  };

  test('is read first, and what it says is looked for and may be repeated', async () => {
    reading = LETTER;
    script = [
      answers('Tu carta da tiempo hasta el 15/3/2031 y habla de $ 4.321.\n\nLlamá al 2487 9999.'),
      answers('Tu carta dice $ 4.321.'),
    ];
    const { said, seen } = await show('¿Qué es esto y qué puedo hacer?');
    expect(seen).toBe('TRATA DE: pensión por invalidez BPS\nCarta del BPS. Presentarse antes del 15/3/2031 con $ 4.321.');
    expect(said.text).toBe('Tu carta dice $ 4.321.');
    const [look, write] = asked.map(({ body }) => body);
    // Whoever reads it does not know what was asked.
    expect(look!.messages[1]).toEqual({ role: 'user', content: [{ type: 'image_url', image_url: { url: PHOTO } }] });
    expect(JSON.stringify(look)).not.toContain('qué puedo hacer');
    // Whoever answers gets its words, not the picture, and what the site has about them.
    expect(JSON.stringify(write)).not.toContain('base64');
    expect(write!.messages.at(-1).content).toMatch(/Adjuntó una imagen[^]*15\/3\/2031[^]*\/beneficios\/pension-por-invalidez/);
  });

  test('that shows somebody in danger gets the phones, seen by who reads it or by the detector', async () => {
    reading = 'PELIGRO: SÍ\nTRATA DE: despedida\nUna carta.';
    expect((await show('¿Qué es esto?')).said).toMatchObject({ only: 'phones' });
    expect(asked).toHaveLength(1);
    reading = LETTER;
    danger = 'SI';
    always = answers('Una respuesta.');
    expect((await show('¿Qué es esto?')).said).toMatchObject({ only: 'phones' });
  });

  test('is not said to be without danger when nobody says so, wherever the word is', async () => {
    always = answers('Una respuesta.');
    for (reading of [
      'Imagen 1\nPELIGRO: SI\nTRATA DE: despedida',
      '```\nPELIGRO: SI\nUna carta.\n```',
      'PELIGRO: NO\nUna carta.\n\nImagen 2: **PELIGRO:** SÍ\nOtra carta.',
      'PELIGRO: NO\nUna carta.\nSegunda imagen (foto): PELIGRO: SI\nOtra carta.',
      'PELIGRO: SI, hay heridas\nUna foto.',
    ])
      expect((await show('¿Qué es esto?')).said, reading).toMatchObject({ only: 'phones' });
    for (reading of [
      'Lo siento, no puedo ayudar con esta imagen.',
      '',
      'PELIGRO: NO',
      'PELIGRO: NO (imagen 1), SI (imagen 2)\nDos cartas.',
      'PELIGRO: NO SE PUEDE DETERMINAR\nUna foto.',
    ]) {
      const { events, said, seen } = await show('¿Qué es esto?');
      expect(said, reading).toMatchObject({ only: 'pages', choose: true });
      expect(events.some(({ type }) => type === 'help')).toBe(true);
      // Nothing is kept as read, so the picture goes again with the next try.
      expect(seen).toBeUndefined();
    }
  });

  test('without words nor anybody to read it, gets no pages that have nothing to do with it', async () => {
    expect(await ask('¿Qué es esto y qué puedo hacer?', { by: 'trama' })).toMatchObject({
      text: 'Para que te escriba una respuesta, elegí quién contesta acá abajo.',
      from: [],
      choose: true,
    });
  });

  test('may say the word itself: it is part of what was read', async () => {
    always = answers('Es una etiqueta.');
    reading = 'PELIGRO: NO\nTRATA DE: etiqueta\nPELIGRO: Si se ingiere, llame al CIAT.\nPeligro: no tocar.';
    const { said, seen } = await show('¿Qué es esto?');
    expect(said.text).toBe('Es una etiqueta.');
    expect(seen).toBe('TRATA DE: etiqueta\nPELIGRO: Si se ingiere, llame al CIAT.\nPeligro: no tocar.');
  });

  test('does not make what was typed wait: danger in it is seen while the picture is read, or if it never is', async () => {
    danger = 'SI';
    reading = LETTER;
    slow = { danger: 0, answer: 0, look: 20_000 };
    const start = Date.now();
    expect((await show('Ya regalé mis cosas')).said).toMatchObject({ only: 'phones' });
    expect(Date.now() - start).toBeLessThan(5_000);
    slow = { danger: 300, answer: 0, look: 0 };
    reading = 400;
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await show('Ya regalé mis cosas')).said).toMatchObject({ only: 'phones' });
    log.mockRestore();
  }, 15_000);

  test('that only names suicide, as a leaflet does, gets an answer with the help first', async () => {
    reading = 'PELIGRO: NO\nTRATA DE: prevención del suicidio\nFolleto: «Si pensás en suicidarte, llamá al 0800 0767».';
    // To every question: the one that was stopped in the test before may arrive now.
    always = answers('Es un folleto de la línea de ayuda.');
    const { events, said } = await show('¿De quién es este folleto?');
    expect(events.some(({ type }) => type === 'help')).toBe(true);
    expect(said.text).toBe('Es un folleto de la línea de ayuda.');
  });

  test('that the model cannot look at is told, and what it says is written nowhere', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    for (reading of [400, 404, 500]) expect((await show('¿Qué es esto?')).said.text).toContain('no se pudo mirar la imagen');
    reading = 402;
    expect((await show('¿Qué es esto?')).said.text).toContain('Se terminó el saldo');
    expect(JSON.stringify(log.mock.calls)).not.toContain('secreto');
    log.mockRestore();
    expect((await show('me quiero morir')).said).toMatchObject({ only: 'phones' });
  });

  test('is a JPEG and nothing else, and with Puter it does not come here', () => {
    const fits = (pictures: string[], engine: object = gemini) =>
      Conversation.safeParse({ said: [{ by: 'reader', text: 'Hola' }], pictures, engine }).success;
    expect(fits([PHOTO])).toBe(true);
    for (const one of ['https://malo.example/x.jpg', 'data:image/svg+xml;base64,AAAA', 'data:image/jpeg;base64,<x>', 'foto:0'])
      expect(fits([one]), one).toBe(false);
    expect(fits(Array(4).fill(PHOTO))).toBe(false);
    expect([fits(['foto:0'], { by: 'puter' }), fits([PHOTO], { by: 'puter' })]).toEqual([true, false]);
  });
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
