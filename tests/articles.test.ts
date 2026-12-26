import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { cellOf, written } from '@/components/articles/charts';
import {
  ARTICLES_READ,
  articleBySlug,
  articleMovedTo,
  articlesAbout,
  countByCategory,
  findArticles,
  imageOf,
  type Article,
} from '@/lib/articles';
import { all, get, run } from '@/lib/db';
import { isMissing } from '@/lib/missing';
import { mayMeasure } from '@/lib/measurement';
import { problemsOfArticle, quotesNotIn, readArticle } from '@/pipeline/article-check';
import { check, fromFolder, gitSha, loadArticles, webpSize, type Files } from '@/pipeline/articles';

const SLUG = 'ejemplo-con-todas-las-piezas';
const TEXT = readFileSync(`e2e/temas/${SLUG}.json`, 'utf8');
const IMAGE = readFileSync('e2e/temas/imagenes/un-circulo.webp');
const example = (): Article => readArticle(SLUG, TEXT).article!;
const AROUND = { slugs: new Set([SLUG]), images: new Set(['un-circulo.webp']), others: [] };
const problems = (change: (article: Article) => void, around = {}) => {
  const article = example();
  change(article);
  return problemsOfArticle(article, { ...AROUND, ...around }).join('\n');
};
const addText = (text: string) => (article: Article) => void article.sections[0]!.blocks.push({ type: 'text', text: [text] });

describe('the pages of the repository', () => {
  test('every one passes its checks', async () => {
    const { articles, problems } = await check(fromFolder());
    expect(Object.fromEntries(problems)).toEqual({});
    expect(articles.length).toBeGreaterThan(0);
  });
  test('the example has every kind of block and passes too', async () => {
    const { articles, problems } = await check(fromFolder('e2e/temas'));
    expect(Object.fromEntries(problems)).toEqual({});
    const used = new Set(articles.flatMap(({ sections }) => sections.flatMap(({ blocks }) => blocks.map(({ type }) => type))));
    const source = readFileSync('lib/articles.ts', 'utf8');
    expect(
      [...source.matchAll(/type: z\.literal\('(\w+)'\)/g)].map((match) => match[1]).filter((type) => !used.has(type as never)),
    ).toEqual([]);
  });
});

describe('what stops a page', () => {
  test.each<[string, (article: Article) => void, RegExp]>([
    ['a figure that no quote has', addText('Son 987 personas.[^plan]'), /«987» no está en ninguna cita/],
    [
      'a figure of a chart that is in another source',
      ({ sections }) =>
        sections[2]!.blocks.push({
          type: 'bars',
          caption: 'Otra',
          rows: [
            { label: 'a', value: 700 },
            { label: 'b', value: 19 },
          ],
          source: 'plan',
        }),
      /700 no está en las citas de «plan»/,
    ],
    ['a dose', addText('Se toman 20 mg por día.[^plan]'), /da una dosis/],
    ['an order about the medicine', addText('Dejá de tomar las pastillas.[^plan]'), /diagnóstico o una indicación/],
    ['a diagnosis of the reader', addText('Si te pasa esto, tenés depresión.[^plan]'), /diagnóstico o una indicación/],
    ['a link to nowhere', addText('Mirá [esto](/no-existe).'), /\/no-existe no lleva/],
    ['a link outside that nobody read', addText('Mirá [esto](https://otro.example/x).'), /no está entre las fuentes/],
    ['a link that only looks like ours', addText('Mirá [esto](//otro.example/ayuda).'), /otro\.example\/ayuda no lleva/],
    ['the same with the other bar', addText('Mirá [esto](/\\otro.example/ayuda).'), /otro\.example\/ayuda no lleva/],
    ['an address that is none', addText('Mirá [esto](//).'), /no lleva/],
    [
      'a chart of doses',
      ({ sections }) =>
        sections[2]!.blocks.push({
          type: 'bars',
          caption: 'Mal',
          rows: [
            { label: 'a', value: 12 },
            { label: 'b', value: 19 },
          ],
          unit: ' mg',
          source: 'informe',
        }),
      /Mide en dosis: «mg»/,
    ],
    ['a mark without its source', addText('Algo.[^otra]'), /No hay ninguna fuente «otra»/],
    ['a method', addText('Un suicidio por sobredosis.[^plan]'), /menciona un método/],
    ['an exclamation', addText('¡Pedí ayuda!'), /signos de exclamación/],
    [
      'parts that are not a whole',
      ({ sections }) =>
        sections[2]!.blocks.push({
          type: 'share',
          caption: 'Mal',
          parts: [
            { label: 'a', value: 30 },
            { label: 'b', value: 8 },
          ],
          source: 'informe',
        }),
      /suman 38/,
    ],
    [
      'a department that does not exist',
      ({ sections }) => sections[2]!.blocks.push({ type: 'map', caption: 'Mal', values: { Rosario: 12 }, source: 'informe' }),
      /«Rosario»/,
    ],
    [
      'a picture that is not there',
      ({ sections }) =>
        sections[2]!.blocks.push({ type: 'image', file: 'otra.webp', alt: 'Una imagen que no está en ningún lado.', credit: 'Nadie' }),
      /Falta la imagen/,
    ],
    ['a page of a few words', (article) => void (article.sections = article.sections.slice(0, 1)), /palabras: van de/],
    ['a date to come', (article) => void (article.checkedOn = '2999-01-01'), /todavía no llegó/],
  ])('%s', (_, change, why) => expect(problems(change)).toMatch(why));

  test('suicide without the help line first', () => {
    expect(
      problems((article) => {
        addText('Hablar de suicidio ayuda.[^plan]')(article);
        delete article.sensitive;
      }),
    ).toMatch(/falta «sensitive»/);
  });
  test('two pages for the same search', () => {
    const others = [{ slug: 'otra', title: 'Otra', searches: ['Ejemplo de prueba'] }];
    expect(problems(() => undefined, { others })).toMatch(/ya lo responde otra/);
  });
  test('a file that is not a page says where it is wrong', () => {
    expect(readArticle('x', '{').problems[0]).toMatch(/no es JSON/);
    const broken = { ...JSON.parse(TEXT), title: undefined, extra: 1 };
    expect(readArticle('x', JSON.stringify(broken)).problems.join()).toMatch(/title.*extra/s);
  });
});

test('a quote is found across the marks and line ends of its page, and one that was changed is not', () => {
  const page = 'La conﬁdencialidad\n   de la «histo-\nria» se cuida.';
  expect(quotesNotIn(page, ['La confidencialidad de la historia se cuida'])).toEqual([]);
  expect(quotesNotIn(page, ['La confidencialidad de la historia no se cuida'])).toHaveLength(1);
});

test('a figure is not found in another one that has the same digits', () => {
  expect(quotesNotIn('Llegó al 15 % de las personas.', ['Llegó al 1,5 % de las personas'])).toHaveLength(1);
  expect(quotesNotIn('Llegó al 1,5 %\nde las personas.', ['Llegó al 1,5 % de las personas'])).toEqual([]);
  const page = 'Fue el 1,5 % de los casos en 2022, 15 personas de 2.500 consultas; se internaron 150 mil.';
  expect(quotesNotIn(page, ['5 % de los casos', '500 consultas', 'se internaron 15', 'en 202'])).toHaveLength(4);
  expect(quotesNotIn(page, ['1,5 % de los casos', '15 personas', '2.500 consultas', 'de los casos en 2022'])).toEqual([]);
});

test('a map without departments and an address with the other bar are not the shape of a page', () => {
  const wrong = (change: (doc: Article) => void) => {
    const doc = JSON.parse(TEXT) as Article;
    change(doc);
    return readArticle(SLUG, JSON.stringify(doc)).problems.join();
  };
  expect(wrong(({ sections }) => sections[0]!.blocks.push({ type: 'map', caption: 'Mal', values: {}, source: 'informe' }))).toMatch(
    /tres departamentos/,
  );
  expect(wrong((doc) => (doc.related = ['/\\otro.example/ayuda']))).toMatch(/related/);
});

test('a figure is shown as its source says it, with all its decimals', () => {
  expect([1436, 21.8, 12.34, 0.04, -0.5, 14360].map((value) => written(value))).toEqual([
    '1.436',
    '21,8',
    '12,34',
    '0,04',
    '-0,5',
    '14.360',
  ]);
  expect(written(21.8, { digits: 0, unit: ' %' })).toBe('21,8\u00a0%');
  expect(written(21, { digits: 1 })).toBe('21,0');
  expect([cellOf(2024), cellOf('Hasta 16'), cellOf(21.8)]).toEqual([2024, 'Hasta 16', { show: '21,8', value: 21.8 }]);
});

test('the size of a picture is read from its header', () => {
  expect(webpSize(IMAGE)).toEqual({ width: 960, height: 540 });
  expect(webpSize(new Uint8Array(40))).toBeUndefined();
  expect(webpSize(IMAGE.subarray(0, 20))).toBeUndefined();
  expect(gitSha(new Uint8Array())).toBe('e69de29bb2d1d6434b8b29ae775ad8c2e48c5391');
});

describe('bringing them to the database', () => {
  beforeEach(() => {
    for (const table of ['articles', 'article_images', 'article_files']) run(`DELETE FROM ${table}`);
  });
  const files = (contents: Record<string, string | Uint8Array>): Files => {
    const bytes = new Map(
      Object.entries(contents).map(([path, content]) => [path, typeof content === 'string' ? new TextEncoder().encode(content) : content]),
    );
    return { list: [...bytes].map(([path, content]) => ({ path, sha: gitSha(content) })), read: (path) => bytes.get(path)! };
  };
  const ALL = { [`${SLUG}.json`]: TEXT, 'imagenes/un-circulo.webp': IMAGE };
  const edited = (change: (doc: Record<string, unknown>) => void) => {
    const doc = JSON.parse(TEXT) as Record<string, unknown>;
    change(doc);
    return JSON.stringify(doc);
  };

  test('a page is published with its picture, listed, and only read again when it changes', async () => {
    expect(await loadArticles(files(ALL))).toEqual([`${SLUG}.json: publicada`]);
    expect(articleBySlug(SLUG)).toEqual(example());
    expect(imageOf('un-circulo.webp')).toMatchObject({ width: 960, height: 540 });
    expect(findArticles({ category: 'entender' }).total).toBe(1);
    expect(findArticles({ category: 'datos' })).toMatchObject({ total: 0, pages: 1 });
    expect(countByCategory()).toEqual(new Map([['entender', 1]]));
    expect(articlesAbout('/trastornos/ansiedad').map(({ slug }) => slug)).toEqual([SLUG]);
    expect(articleMovedTo('ejemplo-anterior')).toBe(SLUG);

    const again = files(ALL);
    const read = vi.fn(again.read);
    expect(await loadArticles({ ...again, read })).toEqual([]);
    expect(read).not.toHaveBeenCalled();
  });

  test('an address of a page that does not exist leads nowhere, and an old one does', async () => {
    await loadArticles(files(ALL));
    expect([SLUG, 'ejemplo-anterior', 'otra'].map((slug) => isMissing(`/temas/${slug}`))).toEqual([false, false, true]);
  });

  test('a version that fails leaves the one before, and is tried again', async () => {
    await loadArticles(files(ALL));
    const bad = files({ ...ALL, [`${SLUG}.json`]: edited((doc) => (doc.summary = ['Son 987.'])) });
    expect((await loadArticles(bad)).join()).toMatch(/NO SE PUBLICA.*987/);
    expect(articleBySlug(SLUG)).toEqual(example());
    expect((await loadArticles(bad)).join()).toMatch(/NO SE PUBLICA/);
    expect(all('SELECT path FROM article_files WHERE error <> ?', '')).toHaveLength(1);
    expect(await loadArticles(files(ALL))).toEqual([`${SLUG}.json: publicada`]);
    expect(all('SELECT path FROM article_files WHERE error <> ?', '')).toHaveLength(0);
  });

  test('bytes that are not the ones git named wait for the next run', async () => {
    const late = files(ALL);
    const lines = await loadArticles({
      ...late,
      read: (path) => (path.endsWith('.json') ? new TextEncoder().encode('{}') : late.read(path)),
    });
    expect(lines.join()).toMatch(/versión anterior/);
    expect(all('SELECT path FROM article_files WHERE path LIKE ?', '%.json')).toEqual([]);
  });

  test('a file that breaks a check is refused, and the others are published', async () => {
    const lines = await loadArticles(
      files({
        ...ALL,
        'imagenes/cortada.webp': IMAGE.subarray(0, 20),
        'rota.json': edited((doc) => (doc.summary = ['Mirá [esto](//).'])),
      }),
    );
    expect(lines.join('\n')).toMatch(/cortada\.webp: NO SE PUBLICA/);
    expect(lines.join('\n')).toMatch(/rota\.json: NO SE PUBLICA/);
    expect(articleBySlug(SLUG)).toBeDefined();
    expect(all('SELECT path FROM article_files WHERE error <> ?', '')).toHaveLength(2);
  });

  test('of two pages for the same search, the one that readers already have stays', async () => {
    await loadArticles(files(ALL));
    const both = files({
      ...ALL,
      [`${SLUG}.json`]: edited((doc) => (doc.checkedOn = doc.publishedOn)),
      'antes.json': edited((doc) => (doc.formerly = [])),
    });
    const lines = (await loadArticles(both)).join('\n');
    expect(lines).toMatch(/antes\.json: NO SE PUBLICA.*mismo título/);
    expect(lines).not.toMatch(new RegExp(`${SLUG}\\.json: NO`));
  });

  test('a page keeps its search while its new version is refused', async () => {
    await loadArticles(files(ALL));
    const rival = edited((doc) => Object.assign(doc, { title: 'Rival', formerly: [] }));
    const lines = await loadArticles(
      files({ ...ALL, [`${SLUG}.json`]: edited((doc) => (doc.summary = ['Son 987.'])), 'rival.json': rival }),
    );
    expect(lines.join('\n')).toMatch(new RegExp(`rival\\.json: NO SE PUBLICA.*ya lo responde ${SLUG}`));
  });

  test('a page withdrawn on purpose goes, whatever a refused one says, and nobody is led to it', async () => {
    const other = (change: object) => edited((doc) => Object.assign(doc, { title: 'Otra', searches: ['otra'], formerly: [], ...change }));
    await loadArticles(files({ ...ALL, 'otra.json': other({}) }));
    const image = { 'imagenes/un-circulo.webp': IMAGE };
    const lines = await loadArticles(files({ ...image, 'otra.json': other({ related: [`/temas/${SLUG}`] }) }));
    expect(lines.join('\n')).toMatch(/otra\.json: NO SE PUBLICA.*no lleva/);
    expect(articleBySlug(SLUG)).toBeUndefined();
  });

  test('a page that changes its address keeps the old one until the new one is here', async () => {
    await loadArticles(files(ALL));
    const image = { 'imagenes/un-circulo.webp': IMAGE };
    const renamed = (change: (doc: Record<string, unknown>) => void = () => undefined) =>
      files({ ...image, 'nueva.json': edited((doc) => change(Object.assign(doc, { formerly: [SLUG] }))) });

    expect((await loadArticles(renamed((doc) => (doc.summary = ['Son 987.'])))).join()).toMatch(/sigue publicada/);
    expect(findArticles().articles.map(({ slug }) => slug)).toEqual([SLUG]);

    const down = renamed();
    const late = await loadArticles({
      ...down,
      read: (path) => {
        if (path.endsWith('.json')) throw new Error('503');
        return down.read(path);
      },
    });
    expect(late.join()).toMatch(/no se pudo bajar.*sigue publicada/);
    expect(articleBySlug(SLUG)).toBeDefined();

    expect((await loadArticles(renamed())).join()).toMatch(/nueva\.json: publicada.*retirada/);
    expect(findArticles().articles.map(({ slug }) => slug)).toEqual(['nueva']);
    expect(articleMovedTo(SLUG)).toBe('nueva');
  });

  test('a picture stays while a page that is published shows it', async () => {
    await loadArticles(files(ALL));
    const wrong = edited((doc) => (doc.summary = ['Son 987.']));
    await loadArticles(files({ [`${SLUG}.json`]: wrong, 'imagenes/otra.webp': IMAGE }));
    expect(imageOf('un-circulo.webp')).toBeDefined();
    const other = TEXT.replaceAll('un-circulo.webp', 'otra.webp');
    expect((await loadArticles(files({ [`${SLUG}.json`]: other, 'imagenes/otra.webp': IMAGE }))).join()).toMatch(
      /un-circulo\.webp: retirada/,
    );
  });

  test('nobody is led to a page that was refused', async () => {
    const leads = edited((doc) => Object.assign(doc, { title: 'Otra', searches: ['otra'], formerly: [], related: [`/temas/${SLUG}`] }));
    const wrong = edited((doc) => (doc.summary = ['Son 987.']));
    const both = (text: string) => files({ ...ALL, [`${SLUG}.json`]: text, 'otra.json': leads });
    expect((await loadArticles(both(wrong))).join('\n')).toMatch(/otra\.json: NO SE PUBLICA.*no lleva/);
    expect(await loadArticles(both(TEXT))).toHaveLength(2);
    expect(findArticles().total).toBe(2);
  });

  // The time limit of a test is what this one checks: two pages a day are over 700 a year.
  test('hundreds of pages are compared in a moment', async () => {
    const many = Object.fromEntries(
      Array.from({ length: 800 }, (_, index) => {
        const name = [...String(index)].map((digit) => 'abcdefghij'[Number(digit)]).join('');
        return [
          `pagina-${name}.json`,
          edited((doc) => Object.assign(doc, { title: `Tema ${name}`, searches: [`busca ${name}`], formerly: [] })),
        ];
      }),
    );
    const { problems: found } = await check(files({ ...many, 'imagenes/un-circulo.webp': IMAGE }));
    expect(found.size).toBe(0);
  });

  test('the last time that everything came is written down', async () => {
    const last = () => get<{ value: string }>('SELECT value FROM settings WHERE name = ?', ARTICLES_READ)?.value;
    run('DELETE FROM settings WHERE name = ?', ARTICLES_READ);
    const { list } = files(ALL);
    await loadArticles({ list, read: () => Promise.reject(new Error('503')) });
    expect(last()).toBeUndefined();
    await loadArticles(files(ALL));
    expect(last()).toBeDefined();
  });

  test('a file that is gone takes its page away, but half a list does not', async () => {
    const many = Object.fromEntries(
      Array.from({ length: 6 }, (_, index) => [
        `pagina-${index}.json`,
        edited((doc) => Object.assign(doc, { title: `Página ${'abcdef'[index]}`, searches: [`busca ${'abcdef'[index]}`], formerly: [] })),
      ]),
    );
    const image = { 'imagenes/un-circulo.webp': IMAGE };
    await loadArticles(files({ ...many, ...image }));
    expect(findArticles().total).toBe(6);
    const { ['pagina-0.json']: _, ...rest } = many;
    expect(await loadArticles(files({ ...rest, ...image }))).toEqual(['pagina-0.json: retirada']);
    await expect(loadArticles(files(image))).rejects.toThrow(/perdió 5 de 6/);
    expect(findArticles().total).toBe(5);
  });
});

test('what somebody reads here says something about their health: it is never measured', () => {
  expect(['/temas', `/temas/${SLUG}`].map((path) => mayMeasure(path, 'https://trama.example'))).toEqual([false, false]);
});
