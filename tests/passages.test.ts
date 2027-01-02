import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { Comments } from '@/components/centre';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { all, db } = await import('@/lib/db');
const { findPassages, readPage } = await import('@/lib/passages');
const { index, piecesOf } = await import('@/pipeline/passages');
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

const page = (title: string, body: string) => `<html><body>
  <header data-chrome><a href="/x">Menú</a></header>
  <main id="contenido"><header><nav>Inicio</nav><h1>${title}</h1><p>De qué trata.</p></header>
  <details><summary>En esta página</summary><nav>Índice</nav></details>
  ${body}
  <section><h2>Si este tema te toca de cerca</h2><p>0800 0767</p></section></main>
  <footer data-chrome>Pie</footer></body></html>`;

const GUIDE = page(
  'Derechos y trámites',
  `<section aria-labelledby="familia"><h2 id="familia">Si es por un familiar</h2>
     <li><h3>Cuándo se puede internar a alguien sin su acuerdo</h3>
       <p>Es la internación involuntaria. <b>Dos</b> médicos la firman.</p>
       <p><a rel="noopener external" href="https://www.impo.com.uy/bases/leyes/19529-2017">Ley 19.529</a></p></li>
     <li><h3>Quién la controla</h3><p>La comisión.</p></li></section>
   <ul><li class="entry"><a href="/otra">Otra página</a></li></ul>
   <form><button>Buscar</button></form>
   <table><tr><th>Año</th><th>Plazo</th></tr><tr><td>2025</td><td><span>Plazo</span><span>24 horas</span></td></tr></table>`,
);

describe('what is read of a page', () => {
  const { title, pieces } = piecesOf(GUIDE);
  const all = pieces.map(({ text }) => text).join('\n');
  test('its title, and each part under its own with the place and the sources', () => {
    expect(title).toBe('Derechos y trámites');
    expect(pieces.find(({ heading }) => heading.includes('sin su acuerdo'))).toEqual({
      heading: 'Si es por un familiar: Cuándo se puede internar a alguien sin su acuerdo',
      anchor: '',
      text: 'Es la internación involuntaria. Dos médicos la firman.\nLey 19.529',
      sources: [{ name: 'Ley 19.529', url: 'https://www.impo.com.uy/bases/leyes/19529-2017' }],
    });
  });
  test('neither menus, forms, cards of other pages nor what every page repeats', () =>
    expect(all).not.toMatch(/Menú|Inicio|Pie|En esta página|Índice|Buscar|Otra página|0800/));
  test('nor a comment that nobody confirmed, as its page shows it', () => {
    const comment = createElement(Comments, { comments: [{ received: '2026-01', says: ['Dice algo.'] }], about: '/servicios/x' });
    const shown = renderToStaticMarkup(comment);
    expect(shown).toContain('Dice algo.');
    const { pieces } = piecesOf(page('Clínica', `<section><h2 id="a">Qué hace</h2><p>Interna.</p></section>${shown}`));
    expect(pieces.map(({ heading }) => heading)).toContain('Qué hace');
    expect(JSON.stringify(pieces)).not.toMatch(/Comentarios|Dice algo/);
  });
  test('a table keeps its cells apart', () => {
    expect(all).toContain('Año | Plazo');
    expect(all).toContain('2025 | Plazo 24 horas');
  });
  test('the mark of a source counts as its proof and is not read as text', () => {
    const { pieces } = piecesOf(
      page(
        'Tema',
        `<section><h2 id="que">Qué es</h2><p>Es un derecho.<a href="#fuente-ley" aria-label="Fuente 1">[1]</a></p></section>
         <section><h2 id="fuentes">Fuentes</h2><ol><li id="fuente-ley"><a rel="noopener external" href="https://a.uy/ley">La ley</a></li></ol></section>`,
      ),
    );
    expect(pieces.find(({ heading }) => heading === 'Qué es')).toMatchObject({
      text: 'Es un derecho.',
      sources: [{ name: 'La ley', url: 'https://a.uy/ley' }],
    });
  });
  test('a long part is cut in pieces, at the end of a sentence', () => {
    const long = `<section><h2 id="a">Largo</h2><p>${'Una frase que dice algo de la ley 19.529. '.repeat(120)}</p></section>`;
    const { pieces } = piecesOf(page('Largo', long));
    const parts = pieces.filter(({ heading }) => heading === 'Largo');
    expect(parts.length).toBeGreaterThan(2);
    for (const { text, anchor } of parts) {
      expect(text.length).toBeLessThan(1400);
      expect(text).toMatch(/^Una frase[^]*19\.529\.$/);
      expect(anchor).toBe('a');
    }
  });
});

describe('the job that reads them', () => {
  let commit = 'uno';
  const asked: string[] = [];
  const pages: Record<string, string> = {
    '/guia': GUIDE,
    '/beneficios/pension-por-invalidez': page(
      'Pensión por invalidez',
      '<section><h2 id="papeles">Papeles</h2><p>Informe médico.</p></section>',
    ),
    '/como-trabajamos': page('Cómo trabajamos', '<section><h2>Quién responde</h2><p>Una persona.</p></section>'),
  };
  const get = async (path: string) => {
    if (path === '/api/health') return JSON.stringify({ commit });
    if (path === '/sitemap.xml')
      return `<urlset>${[...Object.keys(pages), '/psiquiatras/ana-perez', '/servicios?tipo=drogas', '/boletin/2026-12-18']
        .map((one) => `<url><loc>https://trama.invalid${one.replaceAll('&', '&amp;')}</loc></url>`)
        .join('')}</urlset>`;
    asked.push(path);
    if (!pages[path]) throw new Error('HTTP 404');
    return pages[path];
  };
  beforeAll(async () => void (await index(get)));

  test('reads each page once and no person', async () => {
    expect(asked.toSorted()).toEqual(Object.keys(pages).toSorted());
    await index(get);
    expect(asked).toHaveLength(3);
  });
  test('what they say is found by other forms of the word, and the piece that has more of them goes first', () => {
    expect(findPassages('¿pueden internar a alguien?')[0]).toMatchObject({ href: '/guia', title: 'Derechos y trámites' });
    expect(findPassages('papeles pensión invalidez')[0]!.href).toBe('/beneficios/pension-por-invalidez#papeles');
    expect(findPassages('xyzxyz')).toEqual([]);
    // «Responde» names no page: it weighs less than the word that does.
    expect(findPassages('¿quién responde por la invalidez?')[0]!.href).toMatch(/^\/beneficios\/pension-por-invalidez/);
    for (const q of ['', '"*(', 'a" OR 1=1 --', 'NEAR(', 'title:x']) expect(() => findPassages(q), q).not.toThrow();
  });
  test('a whole page comes in its order', () => {
    expect(readPage('/guia')!.passages.map(({ text }) => text)[0]).toBe('De qué trata.');
    expect(readPage('/nada')).toBeUndefined();
  });
  test('a new version reads them again, and a page that is gone is forgotten', async () => {
    commit = 'dos';
    delete pages['/como-trabajamos'];
    await index(get);
    expect(asked).toHaveLength(5);
    expect(findPassages('quién responde una persona').map(({ href }) => href)).not.toContain('/como-trabajamos');
    expect(all("SELECT rowid FROM passages_fts WHERE passages_fts MATCH 'responde'")).toEqual([]);
  });
  test('when the site does not answer, what was known stays', async () => {
    commit = 'tres';
    await expect(
      index(async (path) => (/health|sitemap/.test(path) ? get(path) : Promise.reject(new Error('HTTP 502')))),
    ).resolves.toBeDefined();
    expect(readPage('/guia')).toBeDefined();
    await expect(index(async (path) => (path === '/sitemap.xml' ? '<urlset/>' : get(path)))).rejects.toThrow('sin páginas');
    expect(readPage('/guia')).toBeDefined();
  });
  test('the same section of many pages of one kind does not take every place', async () => {
    commit = 'cuatro';
    for (const slug of ['alcohol', 'cannabis', 'cocaina-y-pasta-base', 'tabaco-y-vapeo'])
      pages[`/adicciones/${slug}`] = page(
        slug,
        `<section><h2 id="senales">Cuándo consultar</h2><p>Me siento mal por ${slug}.</p></section>`,
      );
    pages['/que-hacer/recaida'] = page(
      'Recaída',
      `<section><h2 id="ahora">Qué hacer</h2><p>${'Otra cosa que se dice antes. '.repeat(12)}Si alguien se siente mal.</p></section>`,
    );
    await index(get);
    const found = findPassages('me siento mal').map(({ href }) => href);
    expect(found).toHaveLength(5);
    expect(found.indexOf('/que-hacer/recaida#ahora')).toBe(2);
  });
});

test('a link to read more about a medicine is not a source of what the page says', () => {
  const { pieces } = piecesOf(
    page(
      'Guía',
      `<section><h2 id="a">Litio</h2><p>El <a href="https://medlineplus.gov/x" rel="noopener external" data-aside="true">litio</a> está en <a href="https://www.gub.uy/y" rel="noopener external">la lista</a>.</p></section>`,
    ),
  );
  expect(pieces.flatMap(({ sources }) => sources.map(({ url }) => url))).toEqual(['https://www.gub.uy/y']);
  expect(pieces.map(({ text }) => text).join(' ')).toContain('litio');
});
