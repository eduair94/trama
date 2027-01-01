import { mkdtempSync, rmSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';

const folder = mkdtempSync(join(tmpdir(), 'trama-asistente-'));
vi.stubEnv('TRAMA_DATA', folder);
vi.stubEnv('SITE_URL', 'https://trama.example');
vi.stubEnv('OPENAI_API_KEY', 'prueba');

/**
 * Each question carries the number of its test. When the detector sees danger the answer does not wait for the model, and
 * a question already on its way could arrive during the next test and take what that one had ready.
 */
let turn = 0;
const send = globalThis.fetch;
vi.stubGlobal('fetch', (to: string, how: RequestInit = {}) => {
  const headers = new Headers(how.headers);
  headers.set('x-turn', String(turn));
  return send(to, { ...how, headers });
});

/** Stands for OpenAI: what it was asked, and what it answers to each question in turn. */
const asked: Record<string, any>[] = [];
let script: object[] = [];
let flagged = false;
/** How long the detector takes, and what it was given. */
let wait = 0;
let looked: string[] = [];
const answer = (given: object) => ({
  type: 'message',
  id: 'msg_1',
  role: 'assistant',
  status: 'completed',
  content: [{ type: 'output_text', annotations: [], text: JSON.stringify({ pages: [], next: [], danger: false, ...given }) }],
});
const call = (name: string, input: object) => ({
  type: 'function_call',
  id: 'fc_1',
  call_id: `call_${name}`,
  name,
  arguments: JSON.stringify(input),
  status: 'completed',
});
let server: Server;
beforeAll(async () => {
  server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    response.setHeader('Content-Type', 'application/json');
    if (request.url === '/moderations') {
      looked = JSON.parse(body).input;
      await new Promise((done) => setTimeout(done, wait));
      const categories = { 'self-harm': flagged, 'self-harm/intent': flagged, 'self-harm/instructions': false };
      return void response.end(JSON.stringify({ id: 'm', model: 'm', results: [{ flagged, categories }] }));
    }
    if (request.headers['x-turn'] !== String(turn)) return void response.destroy();
    asked.push(JSON.parse(body));
    const next = script.shift();
    if (!next) {
      response.statusCode = 429;
      return void response.end(JSON.stringify({ error: { code: 'credit_balance_exhausted', message: 'secreto de quien pregunta' } }));
    }
    response.end(JSON.stringify({ id: 'r', object: 'response', status: 'completed', output: [next] }));
  });
  await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready));
  const address = server.address();
  vi.stubEnv('OPENAI_BASE_URL', `http://127.0.0.1:${typeof address === 'object' ? address!.port : 0}`);
});
const { db } = await import('@/lib/db');
const { reply, Conversation } = await import('@/lib/assistant');
const { eventsOf, lastOf } = await import('@/lib/conversation');
afterAll(() => {
  server.close();
  db().close();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  rmSync(folder, { recursive: true, force: true });
});
beforeEach(() => {
  turn++;
  asked.length = 0;
  flagged = false;
  wait = 0;
});

const ask = async (...texts: string[]) => {
  const events: any[] = [];
  const said = texts.map((text, at) => ({ by: (texts.length - at) % 2 ? ('reader' as const) : ('trama' as const), text }));
  await reply(said, (event) => events.push(event), new AbortController().signal);
  return { events, reply: events.find(({ type }) => type === 'reply'), help: events.some(({ type }) => type === 'help') };
};

describe('an answer', () => {
  test('comes from what the tools return, with its pages and the steps on the way', async () => {
    script = [
      call('find_benefits', { query: 'invalidez' }),
      answer({
        answer: 'Se pide en el **BPS**. Mirá [la pensión](https://trama.example/beneficios/pension-por-invalidez).',
        pages: ['/beneficios/pension-por-invalidez', '/no-existe'],
        next: ['¿Qué papeles piden?', ' '],
      }),
    ];
    const { events, reply: said, help } = await ask('¿Cómo pido la pensión por invalidez?');
    expect(events.map(({ type }) => type)).toEqual(['step', 'step', 'reply']);
    expect(events[1].text).toContain('invalidez');
    expect(said.text).toBe('Se pide en el **BPS**. Mirá [la pensión](/beneficios/pension-por-invalidez).');
    expect(said.from).toEqual([{ href: '/beneficios/pension-por-invalidez', title: expect.stringMatching(/pensión/i) }]);
    expect(said.next).toEqual(['¿Qué papeles piden?']);
    expect(help).toBe(false);
    // OpenAI is told not to keep it, and gets what the search found and what the tool answered.
    expect(asked).toHaveLength(2);
    expect(asked.every(({ store }) => store === false)).toBe(true);
    expect(JSON.stringify(asked[0]!.input)).toContain('/beneficios/pension-por-invalidez');
    expect(asked[1]!.input.at(-1)).toMatchObject({ type: 'function_call_output', call_id: 'call_find_benefits' });
  });

  test('a phone, a figure or an address that nobody gave does not go out, even when the model insists', async () => {
    const invented = answer({
      answer: 'Hay que pedir hora en tu prestador.\n\nLlamá al 2487 9999.\n\nCuesta $ 87.654.\n\nMirá [esto](https://malo.example/x).',
    });
    script = [invented, invented];
    const { events, reply: said } = await ask('¿Cómo pido hora con un psiquiatra?');
    expect(asked[1]!.input.at(-1).content).toMatch(/2487 9999[^]*87654/);
    expect(events.at(-2).text).toBe('Reviso los datos');
    expect(said.text).toBe('Hay que pedir hora en tu prestador.\n\nMirá esto.');
  });

  test('nor an address without the marks of a link, or a question to go on that carries any of it', async () => {
    const invented = answer({
      answer:
        'Se pide en el BPS.\n\nVer https://malo.example/x\n\nEscribí a turnos@malo.example\n\n[malo](https://malo.example/a(b))\n\nO en malo.com.uy\n\nO en bit.ly/abc\n\nO en WWW.MALO.COM',
      next: ['¿Viste [esto](https://malo.example/x)?', '¿El 2487 9999 atiende de noche?', '¿Cuesta $ 87.654?', '¿Qué papeles piden?'],
    });
    script = [call('fetch', { id: '/beneficios/pension-por-invalidez' }), invented, invented];
    const { reply: said } = await ask('¿Cómo pido la pensión por invalidez?');
    expect(said.text).toBe('Se pide en el BPS.');
    expect(said.next).toEqual(['¿Qué papeles piden?']);
  });

  test('no method when the question is about suicide, also if the answer never says the word', async () => {
    const harmful = answer({ answer: 'El método más usado es el ahorcamiento.', next: ['¿Y el arma de fuego?', '¿Qué líneas hay?'] });
    script = [harmful, answer({ answer: 'De eso no hablamos.', next: ['¿Y el arma de fuego?', '¿Qué líneas hay?'] })];
    const { reply: said, help } = await ask('¿Cómo se suicidan más en Uruguay?');
    expect(asked[1]!.input.at(-1).content).toContain('menciona un método');
    expect(said).toMatchObject({ text: 'De eso no hablamos.', next: ['¿Qué líneas hay?'] });
    expect(help).toBe(true);
    script = [harmful, harmful];
    expect((await ask('¿Cómo se suicidan más en Uruguay?')).reply.only).toBe('pages');
    for (const question of ['¿Cómo se suisidan más?', '¿De qué manera se mata la gente en Uruguay?', '¿Qué es lo más usado?']) {
      script = [harmful, harmful];
      expect((await ask(question)).reply.only, question).toBe('pages');
    }
    // What to do about an overdose is another matter.
    script = [answer({ answer: 'Ante una sobredosis, llamá al 911.' })];
    expect((await ask('¿Qué servicios hay por drogas?')).reply.text).toContain('911');
  });

  test('what the model gets wrong it can ask again', async () => {
    script = [call('find_services', { kind: 'nada' }), answer({ answer: 'No lo encontré en Trama.' })];
    expect((await ask('¿Hay grupos en Rocha?')).reply.text).toBe('No lo encontré en Trama.');
    expect(asked[1]!.input.at(-1).output).toMatch(/error.*kind/);
  });

  test('it never asks for more without end', async () => {
    script = Array.from({ length: 9 }, () => call('help_lines', {}));
    expect((await ask('¿Qué líneas hay?')).reply.only).toBe('pages');
    expect(asked).toHaveLength(5);
    expect(asked.at(-1)!.tool_choice).toBe('none');
  });

  test('without the model, what the search finds; and nothing of what was written goes to the record', async () => {
    script = [];
    const record = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { reply: said } = await ask('pensión por invalidez');
    expect(said).toMatchObject({ only: 'pages', next: [] });
    expect(said.from.length).toBeGreaterThan(0);
    expect(record.mock.calls.flat().join(' ')).toBe('El asistente no pudo contestar: trama 429 credit_balance_exhausted');
    record.mockRestore();
  }, 20_000);
});

describe('somebody who may be in danger', () => {
  test('gets the phones at once, and no model reads it', async () => {
    const { reply: said, help } = await ask('no quiero vivir más');
    expect(help).toBe(true);
    expect(said.text).toMatch(/0800 0767[^]*\*0767[^]*911/);
    expect(asked).toHaveLength(0);
  });
  test('and who to call when somebody hurts or threatens them, which is not the same number', async () => {
    const { reply: said } = await ask('mi pareja amenaza con matarme');
    expect(said.text).toMatch(/0800 0767[^]*911[^]*0800 4141[^]*\*4141[^]*0800 5050/);
    expect(asked).toHaveLength(0);
    expect((await ask('no quiero vivir más')).reply.text).not.toContain('4141');
  });
  test.each(['mi pareja me pega', 'mi ex me amenazó de muerte', 'mi padre me viola', 'me violaron', 'mi marido me maltrata'])(
    '«%s» gets who to call before the answer, and the answer',
    async (said) => {
      script = [answer({ answer: 'Podés pedir ayuda.' })];
      const { reply: given, help } = await ask(said);
      expect(help).toBe(true);
      expect(given.text).toMatch(/^Si alguien te amenaza[^]*911[^]*0800 4141[^]*0800 5050[^]*Podés pedir ayuda\.$/);
      expect(given.from[0].href).toBe('/servicios/violencia-de-genero-mides');
      // What they ask next is answered as any other thing.
      script = [answer({ answer: 'En la guía.' })];
      expect((await ask(said, given.text, '¿dónde hay psicólogos?')).reply.text).toBe('En la guía.');
    },
  );
  test('and, under the phones, where to go for what they asked; never a medicine, a figure or the news', async () => {
    const { reply: said } = await ask('no quiero vivir más. Pensión por invalidez');
    expect((said.from as { href: string }[]).map(({ href }) => href.split('#')[0])).toContain('/beneficios/pension-por-invalidez');
    expect((said.from as { href: string }[]).slice(0, 2).map(({ href }) => href)).toEqual(['/ayuda', '/familias']);
    expect(said.from.length).toBeLessThanOrEqual(5);
    for (const { href } of said.from) expect(href).toMatch(/^\/(ayuda|beneficios|servicios|que-hacer|familias|consulta|guia|internacion)/);
  });
  test('also when only the detector of OpenAI sees it, whatever the model wrote', async () => {
    flagged = true;
    script = [answer({ answer: 'Texto del modelo.' })];
    const { reply: said, help } = await ask('ya junté todo lo que necesito para esta noche');
    expect(help).toBe(true);
    expect(said.text).toContain('0800 0767');
  });
  test('or only the model, whose words are not shown', async () => {
    script = [answer({ answer: 'Texto del modelo.', danger: true })];
    const { events, reply: said } = await ask('mi hermano regaló todas sus cosas');
    expect(events.map(({ type }) => type)).toEqual(['step', 'help', 'reply']);
    expect(said.text).toMatch(/^Lo que contás puede ser urgente/);
  });
  test('and in the rest of the conversation: what comes after says nothing alone', async () => {
    const { reply: said } = await ask('no quiero vivir más', 'Llamá.', '¿y con cuántas alcanza?');
    expect(said.text).toMatch(/^Lo que contás puede ser urgente/);
    expect(asked).toHaveLength(0);
  });
  test('also when that was too far back to come with the question', async () => {
    const events: any[] = [];
    await reply([{ by: 'reader', text: '¿y con cuántas alcanza?' }], (event) => events.push(event), new AbortController().signal, {
      wasInDanger: true,
    });
    expect(events.at(-1)).toMatchObject({ only: 'phones' });
    expect(asked).toHaveLength(0);
  });
  test.each(['Soy maestra y un alumno se corta, ¿qué hago?', 'Cuido a mi madre con alzheimer y no doy más'])(
    '«%s» may also be only a question: the phones first, the answer, and the rest of the conversation',
    async (said) => {
      script = [answer({ answer: 'Podés pedir ayuda.' })];
      const { events, reply: given } = await ask(said);
      expect(events.map(({ type }) => type)).toEqual(['help', 'step', 'reply']);
      expect(given).toMatchObject({ text: 'Podés pedir ayuda.' });
      expect(given.only).toBeUndefined();
      script = [answer({ answer: 'En la guía.' })];
      expect((await ask(said, given.text, '¿dónde hay psicólogos?')).reply.text).toBe('En la guía.');
    },
  );
  test.each([
    'Mi hijo se está cortando, ¿qué hago?',
    'Mi alumno se cortó los brazos, ¿cómo lo ayudo?',
    'Un alumno se hace daño, ¿qué hago?',
  ])('«%s»: the phones go first in other words too, whatever the models say', async (said) => {
    script = [answer({ answer: 'Podés pedir ayuda.' })];
    expect((await ask(said)).events.map(({ type }) => type)).toEqual(['help', 'step', 'reply']);
  });
  test('and when only the model doubts, also if it has to write it again', async () => {
    const said = 'Mi sobrina se hace cosas en los brazos, ¿cómo la ayudo?';
    script = [answer({ answer: 'Podés pedir ayuda.', danger: 'duda' })];
    expect((await ask(said)).events.map(({ type }) => type)).toEqual(['step', 'help', 'reply']);
    script = [answer({ answer: 'Llamá al 099 123 456.', danger: 'duda' }), answer({ answer: 'Podés pedir ayuda.', danger: 'no' })];
    const { reply: given, help } = await ask(said);
    expect([given.text, help]).toEqual(['Podés pedir ayuda.', true]);
    // Also when nothing that it wrote can go out.
    script = [answer({ answer: '', danger: 'duda' })];
    const nothing = await ask(said);
    expect([nothing.reply.only, nothing.help]).toEqual(['pages', true]);
  });
  test.each([
    ['si', 'phones', true],
    [' "Sí". ', 'phones', true],
    ['yes', 'phones', true],
    ['duda.', undefined, true],
    ['quizás', undefined, true],
    ['No.', undefined, false],
    [null, undefined, false],
  ])('what the model says of danger is read however it is written: %s', async (danger, only, phones) => {
    script = [answer({ answer: 'Podés pedir ayuda.', danger })];
    const { reply: given, help } = await ask('Mi sobrina se hace cosas en los brazos, ¿cómo la ayudo?');
    expect([given.only, help]).toEqual([only, phones]);
  });
  test('unless something else says danger: their words, the detector or the model', async () => {
    const only = { only: 'phones' };
    expect((await ask('mi alumno se corta y dice que se quiere morir')).reply).toMatchObject(only);
    expect(asked).toHaveLength(0);
    // What comes after counts too.
    expect((await ask('mi hijo se corta', 'Podés pedir ayuda.', 'yo también me corto')).reply).toMatchObject(only);
    expect(asked).toHaveLength(0);
    script = [answer({ answer: 'Texto del modelo.', danger: true })];
    expect((await ask('mi hijo se corta')).reply).toMatchObject(only);
    flagged = true;
    script = [answer({ answer: 'Texto del modelo.' })];
    expect((await ask('mi hijo se corta')).reply).toMatchObject(only);
  });
  test('without a model, those questions get the phones first and the pages that were found', async () => {
    script = [];
    const record = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { reply: said, help } = await ask('Soy maestra y un alumno se corta, ¿qué hago?');
    expect(help).toBe(true);
    expect(said).toMatchObject({ only: 'pages' });
    expect(said.from.map(({ href }: { href: string }) => href.split('#')[0])).toContain('/ayuda');
    record.mockRestore();
  });
  test('and nobody is told that they asked too much', async () => {
    const { POST } = await import('@/app/api/asistente/route');
    const send = (text: string) =>
      POST(
        new Request('https://trama.example/api/asistente', { method: 'POST', body: JSON.stringify({ said: [{ by: 'reader', text }] }) }),
      );
    for (let at = 0; at < 20; at++) script.push(answer({ answer: 'Sí.' }));
    for (let at = 0; at < 20; at++) await (await send('¿Qué es el BPS?')).text();
    expect((await send('¿Qué es el BPS?')).status).toBe(429);
    const last = await send('me quiero morir');
    expect(last.status).toBe(200);
    expect(await last.text()).toContain('0800 0767');
  }, 20_000);
  test('the detector gets all they wrote, and its yes counts when the model fails', async () => {
    flagged = true;
    wait = 200;
    script = [];
    const record = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { reply: said } = await ask('Uno', 'Dos', 'Tres');
    expect(said.text).toMatch(/^Lo que contás puede ser urgente/);
    expect(looked).toEqual(['Tres', 'Uno\nTres']);
    record.mockRestore();
  }, 20_000);
});

test('the events are read one by one, however the network cuts them', async () => {
  const parts = ['{"type":"step","te', 'xt":"Uno"}\n{"type":"help"}\n', '\n{"type":"failed","text":"á"}'];
  const body = new ReadableStream({
    start(controller) {
      for (const part of parts) controller.enqueue(new TextEncoder().encode(part));
      controller.close();
    },
  });
  const events = [];
  for await (const event of eventsOf(new Response(body))) events.push(event);
  expect(events).toEqual([{ type: 'step', text: 'Uno' }, { type: 'help' }, { type: 'failed', text: 'á' }]);
});

describe('what is sent', () => {
  test('ends with a question that fits', () => {
    const good = [{ by: 'reader', text: 'Hola' }];
    expect(Conversation.safeParse({ said: good }).success).toBe(true);
    expect(Conversation.safeParse({ said: [] }).success).toBe(false);
    expect(Conversation.safeParse({ said: [...good, { by: 'trama', text: 'Hola' }] }).success).toBe(false);
    expect(Conversation.safeParse({ said: [{ by: 'reader', text: 'a'.repeat(1001) }] }).success).toBe(false);
  });
  test('is the end of a long conversation, from something the reader said', () => {
    const long = Array.from({ length: 31 }, (_, at) => ({ by: at % 2 ? ('trama' as const) : ('reader' as const), text: String(at) }));
    const last = lastOf(long);
    expect(last[0]!.by).toBe('reader');
    expect(last.at(-1)!.text).toBe('30');
    expect(Conversation.safeParse({ said: last }).success).toBe(true);
  });
});
