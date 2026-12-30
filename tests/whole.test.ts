import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { allows, essence, fromCentral, isAbout, wholeOf } from '@/pipeline/whole';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

/** Answers each address by the first part that it has, and tells which ones were asked for. */
function web(answers: Record<string, () => Response>) {
  const asked: string[] = [];
  vi.stubGlobal('fetch', (input: string | URL) => {
    asked.push(String(input));
    const [, answer] = Object.entries(answers).find(([part]) => String(input).includes(part)) ?? [];
    return Promise.resolve(answer?.() ?? new Response('', { status: 404 }));
  });
  return asked;
}
const work = (rest: Partial<Parameters<typeof wholeOf>[0]> = {}) => ({
  id: 'openalex:W1',
  title: 'Internación prolongada en un hospital',
  authors: ['Ana Prueba'],
  url: 'https://doi.org/10.1/abc',
  ...rest,
});
const central = (words: string) =>
  `<article><front><abstract><p>Resumen.</p></abstract></front><body><sec><title>Resultados</title><p>${words}<xref>12</xref></p></sec></body><back><ref-list><ref>Otro hallazgo de otros</ref></ref-list></back></article>`;

describe('the whole document of a work', () => {
  test('a file belongs to a title when it says most of its words', () => {
    expect(isAbout('INTERNACIÓN prolongada en el hospital, por Ana Prueba', 'Internación prolongada en un hospital')).toBe(true);
    expect(isAbout('Cartas al editor sobre otra cosa', 'Internación prolongada en un hospital')).toBe(false);
  });
  test('loses the works it cites, and of a long one stays how it begins and how it ends', () => {
    expect(essence(`${'Lo que hallamos. '.repeat(20)}Referencias Un hallazgo de otros.`)).not.toContain('de otros');
    // The index of a thesis names them at the beginning.
    expect(essence(`Índice Referencias 90 ${'Lo que hallamos. '.repeat(20)}`)).toContain('hallamos');
    // Some files print the word at the top of each page of the list, and the key of a table begins with it.
    const cited = 'Prueba, A. (2001). Un hallazgo de otros. '.repeat(20);
    const body = `Lo primero. ${'Lo que hallamos. '.repeat(200)}Referencias: (a), dosis. Lo último. `;
    expect(essence(`${body}Referencias ${cited}Referencias ${cited}`).trim()).toBe(body.trim());
    // Its two points do not hide the list, and the one of a chapter does not end the book.
    expect(essence(`${body}REFERENCES: ${cited}`).trim()).toBe(body.trim());
    const book = `${body.repeat(4)}Referencias ${cited}${body.repeat(3)}`;
    expect(essence(`${book}Referencias ${cited}`).trim()).toBe(book.trim());
    const long = essence(`COMIENZO ${'a '.repeat(60_000)}FINAL`);
    expect(long.startsWith('COMIENZO')).toBe(true);
    expect(long.endsWith('FINAL')).toBe(true);
    expect(long.length).toBeLessThan(60_100);
  });
  test('of PubMed Central, its text without the marks and the list of what it cites', () =>
    expect(fromCentral(central('Hubo 40 altas.'))).toBe('Resumen. Resultados Hubo 40 altas.'));

  test.each([
    ['', '/a.pdf', true],
    ['User-agent: *\nDisallow: /bitstream', '/bitstream/1.pdf', false],
    ['User-agent: *\nDisallow: /bitstream\nAllow: /bitstream/abierto', '/bitstream/abierto/1.pdf', true],
    ['User-agent: *\nDisallow: /*.pdf$', '/a.pdf', false],
    ['User-agent: *\nDisallow: /*.pdf$', '/a.pdf?x=1', true],
    ['User-agent: otro\nDisallow: /', '/a.pdf', true],
    ['User-agent: otro\nUser-agent: *\nDisallow: /', '/a.pdf', false],
    ['User-agent: TramaBot\nDisallow: /\n\nUser-agent: *\nAllow: /', '/a.pdf', false],
    ['User-agent: *\nDisallow:', '/a.pdf', true],
    ['User-agent: *\nContent-Signal: search=yes, ai-input=no\nAllow: /', '/a.pdf', false],
    ['User-agent: *\nContent-Signal: use=reference', '/a.pdf', false],
    ['User-agent: *\nContent-Signal: ai-train=no\nAllow: /', '/a.pdf', true],
  ])('robots.txt %j says of %s: %s', (robots, path, is) => expect(allows(robots, path)).toBe(is));

  test('is read once and kept', async () => {
    const folder = mkdtempSync(join(tmpdir(), 'trama-'));
    vi.stubEnv('TRAMA_DATA', folder);
    const asked = web({ 'db=pmc': () => new Response(central('Hubo 40 altas. '.repeat(200))) });
    const whole = await wholeOf(work({ pmc: 'PMC77' }));
    expect(whole).toMatchObject({ file: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC77/' });
    expect(await wholeOf(work({ pmc: 'PMC77' }))).toEqual(whole);
    expect(asked).toHaveLength(1);
    rmSync(folder, { recursive: true });
  });
  test('a site that turns programs away is not asked for its file, not even through another address', async () => {
    const closed = ['https://www.researchgate.net/a.pdf', 'https://www.colibri.udelar.edu.uy/a.pdf', 'https://prohibido.example/a.pdf'];
    const asked = web({ 'prohibido.example/robots.txt': () => new Response('User-agent: *\nDisallow: /') });
    expect(await wholeOf(work({ copies: closed }))).toBeNull();
    expect(asked).toEqual(['https://prohibido.example/robots.txt']);
  });
  test('a file that is sent to a closed site is not asked for there', async () => {
    const to = (location: string) => () => new Response(null, { status: 302, headers: { location } });
    const asked = web({
      'abierto.example/a.pdf': to('https://revista.example/b.pdf'),
      'revista.example/b.pdf': to(Buffer.from('/artículo.pdf').toString('latin1')),
      'revista.example/art%C3%ADculo.pdf': to('https://vedado.example/d.pdf'),
      'vedado.example/robots.txt': () => new Response('User-agent: *\nDisallow: /'),
    });
    expect(await wholeOf(work({ copies: ['https://abierto.example/a.pdf'] }))).toBeNull();
    expect(asked).toContain('https://revista.example/art%C3%ADculo.pdf');
    expect(asked).not.toContain('https://vedado.example/d.pdf');
  });
  test('its text goes to the folder that the machine names, away from the rest of the data', async () => {
    const [data, texts] = [mkdtempSync(join(tmpdir(), 'trama-')), mkdtempSync(join(tmpdir(), 'trama-'))];
    vi.stubEnv('TRAMA_DATA', data);
    vi.stubEnv('TRAMA_TEXTS', texts);
    web({ 'db=pmc': () => new Response(central('Hubo 40 altas. '.repeat(200))) });
    await wholeOf(work({ pmc: 'PMC77' }));
    expect([readdirSync(data).length, readdirSync(texts).length]).toEqual([0, 1]);
    for (const folder of [data, texts]) rmSync(folder, { recursive: true });
  });
  test('what nobody has open is looked for in Colibrí, with the key of the owner', async () => {
    const asked = web({ '/colibri/search': () => Response.json({ data: { items: [] } }) });
    vi.stubEnv('RESEARCHGATE_API_KEY', '');
    expect(await wholeOf(work())).toBeNull();
    // A file that is known to be there waits for the key.
    expect(await wholeOf(work({ url: 'https://hdl.handle.net/20.500.12008/9902' }))).toBeUndefined();
    expect(await wholeOf(work({ researchgate: { id: '1', file: true } }))).toBeUndefined();
    expect(asked).toEqual([]);
    vi.stubEnv('RESEARCHGATE_API_KEY', 'clave');
    expect(await wholeOf(work())).toBeNull();
    expect(asked).toHaveLength(1);
    web({ '/colibri/search': () => new Response('', { status: 401 }) });
    expect(await wholeOf(work())).toBeUndefined();
  });
  test('nobody has it open, or somebody did not answer: only the second waits for another day', async () => {
    expect(await wholeOf(work())).toBeNull();
    web({});
    expect(await wholeOf(work({ copies: ['https://uno.example/a.pdf'] }))).toBeNull();
    web({ 'a.pdf': () => new Response('', { status: 503 }) });
    expect(await wholeOf(work({ copies: ['https://dos.example/a.pdf'] }))).toBeUndefined();
    // A page where a file should be: the notice of a wall.
    web({ 'a.pdf': () => new Response('<html>Verificá que sos una persona</html>') });
    expect(await wholeOf(work({ copies: ['https://tres.example/a.pdf'] }))).toBeNull();
  });
});
