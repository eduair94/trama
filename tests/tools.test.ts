import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import * as z from 'zod';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
vi.stubEnv('SITE_URL', 'https://trama.invalid');
const { db, run } = await import('@/lib/db');
const { TOOLS, toolNamed, INSTRUCTIONS, answerOf, openingsOf } = await import('@/lib/tools');
const { PATTERNS_TOOL } = await import('@/lib/schizophrenia-studies');
const { keep } = await import('@/pipeline/passages');
const { PSYCHIATRISTS } = await import('@/lib/psychiatrists');
const api = await import('@/app/api/v1/[tool]/route');
const mcp = await import('@/app/mcp/route');
const { openApi } = await import('@/lib/api');
const { llms, full } = { llms: await import('@/app/llms.txt/route'), full: await import('@/app/llms-full.txt/route') };
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});
beforeAll(() => {
  run(
    "INSERT INTO stories (slug, title, summary, plain, topic, status, happened_on, created_at, updated_at) VALUES ('nota', 'El plan empieza', 'Resumen.', '[\"Texto.\"]', 'normas', 'published', '2026-01-01', '', '2026-01-02')",
  );
  keep('/noticias/retirada', 'x', { title: 'Retirada', pieces: [{ heading: '', anchor: '', text: 'Algo que se retiró.', sources: [] }] });
  run(
    "INSERT INTO stories (slug, title, summary, plain, topic, status, happened_on, created_at, updated_at) VALUES ('vieja', 'Una nota', 'Resumen.', '[\"Ya corregido.\"]', 'normas', 'published', '2025-01-01', '', '2999-01-01')",
  );
  keep('/noticias/vieja', 'x', {
    title: 'Una nota',
    pieces: [{ heading: '', anchor: '', text: 'Pensamientos de muerte, equivocados.', sources: [] }],
  });
  keep('/trastornos/ansiedad', 'x', { title: 'Ansiedad', pieces: [{ heading: '', anchor: '', text: 'Por dónde empezar.', sources: [] }] });
  for (const [path, title] of [
    ['/que-hacer/ideas-de-morir', 'Alguien cercano habla de morir'],
    ['/que-hacer/ideas-de-morir?para=mi', 'Pienso en morir'],
  ] as const)
    keep(path, 'x', { title, pieces: [{ heading: '', anchor: '', text: title, sources: [] }] });
  keep('/beneficios/ya-no-existe', 'x', { title: 'Viejo', pieces: [{ heading: '', anchor: '', text: 'Nada.', sources: [] }] });
  keep('/', 'x', { title: 'Inicio', pieces: [{ heading: '', anchor: 'muertes', text: 'Pensamientos, muerte, cifras.', sources: [] }] });
  keep('/datos', 'x', { title: 'Datos', pieces: [{ heading: '', anchor: '', text: 'Muertes por suicidio.', sources: [] }] });
  keep('/guia', 'x', {
    title: 'Derechos y trámites',
    pieces: [
      {
        heading: 'Internación involuntaria',
        anchor: 'familia',
        text: 'La firman dos médicos.',
        sources: [{ name: 'Ley', url: 'https://impo.invalid' }],
      },
      { heading: 'Largo', anchor: '', text: 'palabra '.repeat(2000), sources: [] },
    ],
  });
});

type Any = any;
const ask = (name: string, input: object = {}): Any => {
  const tool = toolNamed(name)!;
  return answerOf(tool, tool.input.parse(input));
};

describe('every tool', () => {
  test.each(TOOLS)('$name can be used by a model that never saw it', ({ name, path, title, description, input }) => {
    expect(name).toMatch(/^[a-z][a-z_]{2,40}$/);
    expect(path).toMatch(/^[a-z][a-z-]+$/);
    expect(title.length).toBeGreaterThan(5);
    expect(description.length).toBeGreaterThan(80);
    const schema = z.toJSONSchema(input, { io: 'input' }) as { properties?: Record<string, { description?: string }> };
    for (const [parameter, { description: about }] of Object.entries(schema.properties ?? {})) expect(about, parameter).toBeTruthy();
    const text = JSON.stringify({ name, description, schema });
    // A client counts all of them against what the model can read.
    expect(text.length).toBeLessThan(4_600);
    expect(text).not.toContain('$ref');
  });
  test('answers with nothing chosen, within what a model can read', () => {
    for (const { name, input, run: use } of TOOLS) {
      const given = input.safeParse({});
      if (!given.success) continue;
      const answer = JSON.stringify(use(given.data));
      expect(answer.length, name).toBeLessThan(60_000);
      expect(answer, name).not.toContain('localhost');
    }
  });
  test('names and addresses are not repeated', () => {
    expect(new Set(TOOLS.map(({ name }) => name)).size).toBe(TOOLS.length);
    expect(new Set(TOOLS.map(({ path }) => path)).size).toBe(TOOLS.length);
  });
});

describe('the studies of schizophrenia and AI', () => {
  const find = (input: object): Any => ask('find_schizophrenia_ai_studies', input);
  test('are found from anywhere, each with how it was tested and where to read it', () => {
    const { total, results, guide } = find({ signal: 'gaze', validation: 'external' });
    expect(total).toBeGreaterThan(0);
    for (const study of results) {
      expect(study.validation).toBe('Con personas de otro lugar');
      expect(study.url).toMatch(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/\d+\/$/);
      expect(study.limits.length).toBeGreaterThan(1);
    }
    expect(guide).toEqual({ id: '/investigacion/ia/esquizofrenia', url: 'https://trama.invalid/investigacion/ia/esquizofrenia' });
  });
  test('say first that none of them diagnoses anybody', () => {
    const answer = find({});
    expect(Object.keys(answer)[0]).toBe('not_a_diagnosis');
    expect(Object.keys(answer).indexOf('guide')).toBeLessThan(Object.keys(answer).indexOf('results'));
  });
  test('and the example of the page has an answer', () => {
    expect(find(Object.fromEntries(new URLSearchParams(PATTERNS_TOOL.example))).total).toBeGreaterThan(0);
  });
  test('each word in English finds something, and none is the same as no word', () => {
    const all = find({}).total;
    const tool = toolNamed('find_schizophrenia_ai_studies')!;
    const schema = z.toJSONSchema(tool.input, { io: 'input' }) as { properties: Record<string, { enum?: string[] }> };
    for (const [name, { enum: words = [] }] of Object.entries(schema.properties))
      for (const word of words.filter((one) => one !== 'prospective')) {
        const { total } = find({ [name]: word });
        expect(total > 0 && total < all, `${name}: ${word}`).toBe(true);
      }
  });
});

describe('what they answer', () => {
  test('search joins the entries and what the pages say', () => {
    const ids = ask('search', { query: 'internación involuntaria' }).results.map(({ id }: Any) => id);
    expect(ids).toContain('/guia#familia');
    expect(ids.filter((id: string) => id.startsWith('/guia'))).toHaveLength(1);
    expect(ask('search', { query: 'pensión por invalidez' }).results[0].id).toBe('/beneficios/pension-por-invalidez');
    expect(ask('search', { query: 'depresión' }).results[0].url).toBe('https://trama.invalid/trastornos/depresion');
  });
  test('whoever may be in danger gets the line first', () => {
    expect(ask('search', { query: 'me quiero morir' }).help_first.lines[0].numbers).toContain('0800 0767');
    expect(ask('search', { query: 'pensión por invalidez' }).help_first).toBeUndefined();
    // Wherever the site shows it: in a list, when nothing was found, and next to anything about suicide.
    expect(ask('find_services', { query: 'me quiero morir' }).help_first).toBeDefined();
    expect(ask('find_benefits', { query: 'xyzxyz' }).help_first).toBeDefined();
    expect(ask('fetch', { id: '/datos' }).help_first).toBeDefined();
    expect(ask('fetch', { id: '/trastornos/ansiedad' }).help_first).toBeDefined();
    expect(ask('fetch', { id: '/guia?para=profesionales' }).help_first).toBeUndefined();
    // The two sides of a guide are two texts, and nobody gets the one for the other.
    for (const [id, title] of [
      ['/que-hacer/ideas-de-morir?para=mi', 'Pienso en morir'],
      ['/que-hacer/ideas-de-morir?para=cerca', 'Alguien cercano habla de morir'],
    ])
      expect(ask('fetch', { id }).title).toBe(title);
    expect(INSTRUCTIONS).toContain('0800 0767');
  });
  test('and no news nor figures among what was found', () => {
    const ids = ask('search', { query: 'pensamientos de muerte', limit: 20 }).results.map(({ id }: Any) => id);
    expect(ids).not.toContain('/noticias/vieja');
    expect(ids).not.toContain('/#muertes');
    expect(ids.length).toBeGreaterThan(0);
  });
  test('a story corrected after it was read is told as it is now', () => {
    expect(ask('fetch', { id: '/noticias/vieja' }).text).toContain('Ya corregido.');
    expect(ask('search', { query: 'pensamientos equivocados' }).results.map(({ id }: Any) => id)).not.toContain('/noticias/vieja');
  });
  test('a story withdrawn after it was read is not quoted, and one not read yet is', () => {
    expect(ask('search', { query: 'algo que se retiró' }).results.map(({ id }: Any) => id)).not.toContain('/noticias/retirada');
    expect(() => ask('fetch', { id: '/noticias/retirada' })).toThrow('no page');
    expect(ask('fetch', { id: 'https://trama.invalid/noticias/nota' }).text).toContain('Texto.');
  });
  test('a long page comes in parts', () => {
    const first = ask('fetch', { id: '/guia#familia' });
    expect(first).toMatchObject({ id: '/guia', metadata: { part: 1, parts: 2, sources: [{ url: 'https://impo.invalid' }] } });
    expect(first.text).toContain('## Internación involuntaria');
    expect(ask('fetch', { id: '/guia', part: 2 }).text.length).toBeGreaterThan(100);
    expect(() => ask('fetch', { id: '/guia', part: 9 })).toThrow('2 part');
    for (const id of ['https://otra.invalid/guia', '/no-existe', '//otra.invalid', '/servicios?tipo=drogas'])
      expect(() => ask('fetch', { id }), id).toThrow();
  });
  test('people come with what is published of their work, and nothing else', () => {
    // Nobody publishes one there: that is the answer, and not that the question is wrong.
    expect(ask('find_psychiatrists', { department: 'Salto' })).toMatchObject({ total: 0, note: expect.stringContaining('may be more') });
    const { results, total } = ask('find_psychiatrists', { department: 'Maldonado' });
    expect(total).toBeGreaterThan(2);
    for (const person of results) expect(JSON.stringify(person)).not.toMatch(/register|c[eé]dula/i);
    const online = ask('find_psychiatrists', { online: true });
    expect(online.total).toBeGreaterThan(1);
    expect(online.total).toBeLessThan(ask('find_psychiatrists', {}).total);
    for (const { works_at } of online.results) expect(works_at.some((one: { online?: boolean }) => one.online)).toBe(true);
    const only = PSYCHIATRISTS.find(({ practices, own }) => !practices.length && !own.length)!;
    expect(ask('fetch', { id: `/psiquiatras/${only.slug}` }).text).toContain('ninguna página que leímos dice dónde atiende');
  });
  test('figures on suicide carry the help line and how to tell them', () => {
    const answer = ask('official_figures', { since: 2024 });
    expect(answer.deaths_by_year).toHaveLength(2);
    expect(JSON.stringify(answer)).toContain('0800 0767');
    expect(answer.how_to_write_about_it).toContain('PAHO');
  });
  test('filters narrow', () => {
    // Whoever asks for a place hears what is being investigated there.
    const [klinos] = ask('find_services', { query: 'klinos' }).results;
    expect(klinos.known_problems.map(({ status }: Any) => status)).toContain('investigation open');
    expect(ask('find_services', { kind: 'drogas', free: true }).total).toBeLessThan(ask('find_services', { kind: 'drogas' }).total);
    expect(ask('find_benefits', { query: 'boleto' }).results[0].steps.length).toBeGreaterThan(0);
    expect(ask('find_research', { theme: 'suicidio' }).total).toBeGreaterThan(50);
    const [study] = ask('find_research', { theme: 'suicidio' }).results;
    expect(study.limits.length).toBeGreaterThan(0);
    expect(ask('fetch', { id: study.id }).text).toContain('Ningún profesional lo revisó');
    expect(ask('official_commitments', { slug: 'vilardebo' }).results[0].steps[0].sources.length).toBeGreaterThan(0);
    expect(ask('latest_news', { topic: 'normas' }).results[0].id).toBe('/noticias/nota');
  });
});

const http = (path: string, init?: RequestInit) => {
  const url = new URL(path, 'https://trama.invalid');
  const params = Promise.resolve({ tool: url.pathname.split('/').at(-1)! });
  return (init?.method === 'POST' ? api.POST : api.GET)(new Request(url, init), { params });
};
describe('the API', () => {
  test('answers any site, with numbers and yeses written in the address', async () => {
    const response = await http('/api/v1/services?kind=drogas&free=true&page=1');
    expect(response.status).toBe(200);
    expect(response.headers.get('access-control-allow-origin')).toBe('*');
    expect((await response.json()).results.every(({ free }: Any) => free)).toBe(true);
  });
  test('takes the words in the body, where no log writes them', async () => {
    const response = await http('/api/v1/search', { method: 'POST', body: '{"query":"depresión","limit":2}' });
    expect((await response.json()).results).toHaveLength(2);
  });
  test('says what is wrong', async () => {
    for (const [path, status, word] of [
      ['/api/v1/nada', 404, 'search'],
      ['/api/v1/search', 400, 'query'],
      ['/api/v1/services?kind=otra', 400, 'kind'],
      ['/api/v1/services?tipo=drogas', 400, 'tipo'],
      ['/api/v1/services?page=0', 400, 'page'],
      ['/api/v1/fetch?id=/no-existe', 400, 'no page'],
      ['/api/v1/services?constructor=1', 400, 'constructor'],
      ['/api/v1/services?__proto__=1', 400, '__proto__'],
    ] as const) {
      const response = await http(path);
      expect(response.status, path).toBe(status);
      expect((await response.json()).error.message, path).toContain(word);
    }
    expect((await http('/api/v1/search', { method: 'POST', body: '{' })).status).toBe(400);
    expect((await http('/api/v1/search', { method: 'POST', body: `"${'a'.repeat(30_000)}"` })).status).toBe(400);
  });
  test('its description names every tool, with which parameter is a must', () => {
    const { paths } = openApi() as Any;
    expect(Object.keys(paths)).toHaveLength(TOOLS.length);
    const { parameters } = paths['/api/v1/search'].get;
    expect(parameters).toMatchObject([
      { name: 'query', required: true },
      { name: 'limit', required: false, schema: { type: 'integer', default: 8 } },
    ]);
  });
});

const rpc = (method: string, params: object = {}, headers = {}) =>
  mcp.POST(
    new Request('https://trama.invalid/mcp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    }),
  );
describe('the MCP server', () => {
  test('says who it is and how to use it', async () => {
    const { result } = (await (
      await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'prueba', version: '1' } })
    ).json()) as Any;
    expect(result.serverInfo.name).toBe('trama');
    expect(result.instructions).toBe(INSTRUCTIONS);
  });
  test('lists every tool as one that only reads, and each one answers', async () => {
    const { result } = (await (await rpc('tools/list')).json()) as Any;
    expect(result.tools.map(({ name }: Any) => name)).toEqual(TOOLS.map(({ name }) => name));
    for (const { annotations } of result.tools)
      expect(annotations).toMatchObject({ readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false });
    const found = (await (await rpc('tools/call', { name: 'search', arguments: { query: 'depresión' } })).json()) as Any;
    expect(JSON.parse(found.result.content[0].text).results[0].id).toBe('/trastornos/depresion');
    const wrong = (await (await rpc('tools/call', { name: 'fetch', arguments: { id: '/no-existe' } })).json()) as Any;
    expect(wrong.result).toMatchObject({ isError: true, content: [{ text: expect.stringContaining('no page') }] });
  });
  test('refuses a filter that a tool does not have, and many messages in one', async () => {
    const wrong = (await (await rpc('tools/call', { name: 'find_services', arguments: { tipo: 'drogas' } })).json()) as Any;
    expect(JSON.stringify(wrong)).toMatch(/tipo/);
    expect(wrong.result?.isError ?? Boolean(wrong.error)).toBe(true);
    const one = { jsonrpc: '2.0', id: 1, method: 'tools/list' };
    const many = await mcp.POST(new Request('https://trama.invalid/mcp', { method: 'POST', body: JSON.stringify([one, one]) }));
    expect(many.status).toBe(400);
  });
  test('whoever opens it in a browser is taken to how to use it', () => {
    const open = mcp.GET(new Request('https://trama.invalid/mcp', { headers: { Accept: 'text/html,*/*' } }));
    expect([open.status, open.headers.get('location')]).toEqual([303, '/desarrolladores']);
    expect(mcp.GET(new Request('https://trama.invalid/mcp', { headers: { Accept: 'text/event-stream' } })).status).toBe(405);
  });
});

test('before the pages are read, nobody is told that they do not exist', async () => {
  const all = db().prepare('SELECT * FROM pages_read').all();
  db().exec('PRAGMA foreign_keys = OFF; DELETE FROM pages_read');
  expect(full.GET().status).toBe(503);
  expect(() => ask('fetch', { id: '/guia' })).toThrow('first time');
  const put = db().prepare('INSERT INTO pages_read (path, version, title, read_at) VALUES (?, ?, ?, ?)');
  for (const row of all as Any[]) put.run(row.path, row.version, row.title, row.read_at);
  db().exec('PRAGMA foreign_keys = ON');
});

test('the texts for models name every page and hold what they say', async () => {
  const text = await llms.GET().text();
  for (const word of ['0800 0767', 'https://trama.invalid/mcp', '/ayuda', '/api/openapi.json']) expect(text).toContain(word);
  expect(text).not.toContain('/revision');
  // Also without a model of ours: the reader brings one.
  expect(text).toContain('/asistente');
  expect(await full.GET().text()).toContain('La firman dos médicos.');
});

test('the box of the header sees danger in all that was typed, and takes anything', async () => {
  const { POST } = await import('@/app/api/buscar/route');
  const type = (body: string) =>
    POST(new Request('https://trama.invalid/api/buscar', { method: 'POST', body, headers: { origin: 'https://trama.invalid' } }));
  const long = await type(JSON.stringify({ q: `${'palabra '.repeat(15)}suicidio` }));
  expect(await long.json()).toMatchObject({ help: true });
  // The alert alone is not enough if the results still lead to a medicine.
  const prefix = 'clonazepam '.repeat(9);
  const urgent = await type(JSON.stringify({ q: `${prefix}tomé de más clonazepam` }));
  const { found } = await urgent.json();
  const paths = found.map(({ href }: { href: string }) => href);
  expect(paths[0]).toBe('/ayuda');
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths.length).toBeLessThanOrEqual(8);
  expect(paths).toContain('/que-hacer/consumio-de-mas');
  expect(paths).not.toContain('/tratamientos/medicamentos');
  const late = 'Estuve preguntando por la psicoterapia de mi madre y vivimos lejos del centro de salud. Ahora me quiero morir';
  const indexed = await type(JSON.stringify({ q: late }));
  expect((await indexed.json()).found[0].href).toBe('/ayuda');
  // The phone is also shown for ordinary personal questions. Only danger changes what Enter opens.
  const ending = ' soy una carga';
  const atLimit = 'a'.repeat(300 - ending.length) + ending;
  const answers = await Promise.all(
    [atLimit, '¿Cómo me atiendo con mi prestador?', 'me quiero morri', atLimit].map(async (q) =>
      (await type(JSON.stringify({ q }))).json(),
    ),
  );
  expect(answers.map(({ urgent }) => Boolean(urgent))).toEqual([true, false, true, true]);
  expect(answers[1].help).toBe(true);
  expect(answers[2].instead).toBeUndefined();
  expect(answers[0]).toEqual(answers[3]);
  // With a letter wrong something is found: the help line stays, and it says for which words.
  for (const [q, instead] of [
    ['sucidio', 'suicidio'],
    ['autolecion', 'autolesión'],
    ['nesesito alluda', undefined],
  ])
    expect(await (await type(JSON.stringify({ q }))).json(), q).toMatchObject({ help: true, ...(instead && { instead }) });
  expect(ask('search', { query: 'sucidio' })).toHaveProperty('help_first');
  expect(ask('search', { query: 'deprecion' })).toHaveProperty('help_first');
  for (const body of ['null', '{', '[]']) expect(await (await type(body)).json()).toEqual({ help: false, found: [] });
});

test('long questions with several misspellings stay within the search budget', async () => {
  const { POST } = await import('@/app/api/buscar/route');
  const ask = (q: string) => POST(new Request('https://trama.invalid/api/buscar', { method: 'POST', body: JSON.stringify({ q }) }));
  const q = 'anciedad pregunat respesuta dolro palabar deprecion burnaut insomio';
  await ask(q);
  const start = performance.now();
  for (let i = 0; i < 10; i++) {
    const response = await ask(`¿Cómo puedo pedir por ${q} en la consulta ${i}?`);
    const { found, instead } = await response.json();
    expect(found.length).toBeGreaterThan(0);
    expect(instead).toContain('ansiedad');
  }
  const each = (performance.now() - start) / 10;
  console.log(`finder: ${each.toFixed(1)} ms each`);
  expect(each).toBeLessThan(100);
});

test('from the search box every page opens at its top, and is there once', () => {
  const hit = (id: string, title: string) => ({ id, title, text: 'Texto.' });
  const centre = '/servicios/facultad-de-psicologia-udelar';
  const opened = openingsOf([
    hit(`${centre}#ofrece`, 'Una parte'),
    hit('/apps#mindshift', 'Apps: MindShift'),
    hit(centre, 'Otra vez'),
    hit('/apps#otra', 'Apps: Otra'),
    hit('/guia', 'La guía'),
  ]);
  expect(opened.map(({ href }) => href)).toEqual([centre, '/apps', '/guia']);
  expect(opened[0]!.title).not.toBe('Una parte');
  expect(opened.slice(1).map(({ title }) => title)).toEqual(['Apps: MindShift', 'La guía']);
});
