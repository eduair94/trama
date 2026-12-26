import { expect, test } from '@playwright/test';
import { piecesOf } from '@/pipeline/passages';

/* What a program reads: the real server, with its proxy and its headers. */

test('an assistant connects, lists what it can ask and gets an answer', async ({ request }) => {
  const rpc = async (method: string, params: object) => {
    const response = await request.post('/mcp', {
      headers: { Accept: 'application/json, text/event-stream' },
      data: { jsonrpc: '2.0', id: 1, method, params },
    });
    expect(response.status(), method).toBe(200);
    return (await response.json()).result;
  };
  const start = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'prueba', version: '1' } });
  expect(start.serverInfo.name).toBe('trama');
  expect((await rpc('tools/list', {})).tools.length).toBeGreaterThan(10);
  const found = await rpc('tools/call', { name: 'search', arguments: { query: 'depresión' } });
  expect(JSON.parse(found.content[0].text).results[0].id).toBe('/trastornos/depresion');
});

test('the API and the texts for models answer any site', async ({ request }) => {
  for (const path of ['/api/v1', '/api/v1/services?kind=drogas', '/api/openapi.json']) {
    const response = await request.get(path, { headers: { Origin: 'https://otro.example' } });
    expect(response.status(), path).toBe(200);
    expect(response.headers()['access-control-allow-origin'], path).toBe('*');
  }
  expect(await (await request.get('/llms.txt')).text()).toContain('/mcp');
  expect(await (await request.get('/llms-full.txt')).text()).toContain('Internación involuntaria');
});

test('of the real pages, the index reads what they say under the title it is in', async ({ request }) => {
  for (const [path, heading, words] of [
    ['/guia', /internar a alguien sin su acuerdo/, /interna/i],
    ['/beneficios/pension-por-invalidez', /Qué llevar/, /\w{4}/],
    ['/trastornos/depresion', /Por dónde empezar/, /prestador|consult/i],
    ['/datos', /Intentos registrados/, /5\.704/],
    ['/ayuda', /./, /0800/],
  ] as const) {
    const { title, pieces } = piecesOf(await (await request.get(path)).text());
    expect(title.length, path).toBeGreaterThan(3);
    const piece = pieces.filter((one) => heading.test(one.heading));
    expect(piece.map(({ text }) => text).join('\n'), path).toMatch(words);
    expect(pieces.map(({ text }) => text).join('\n'), path).not.toMatch(/Compartir|En esta página|Saltar al contenido/);
    expect(
      pieces.some(({ sources }) => sources.length > 0),
      path,
    ).toBe(true);
  }
});
