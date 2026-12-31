import { afterEach, describe, expect, test, vi } from 'vitest';
import { NoAnswer, NoRoom, Refused } from '@/pipeline/ai';
import {
  giveUpOnText,
  isTimeToRead,
  keep,
  plainStoredPosts,
  readObservatorioAgain,
  readPicturesOfOldAnswers,
  saveItem,
  withoutRepeats,
} from '@/pipeline/collect';
import {
  articleText,
  cleanUrl,
  parseAsse,
  parseGub,
  parseInstagram,
  parseNorms,
  parseObservatorio,
  parseRss,
  parseWordPress,
  readBody,
  readSource,
  spanishDate,
} from '@/pipeline/readers';
import { mentionsSubject } from '@/pipeline/subject';
import { fetchText } from '@/pipeline/http';
import { all, get, run } from '@/lib/db';
import { SOURCES } from '@/lib/sources';

/** What each model reads in each picture of a document. */
let seen: (tier: string, picture: Uint8Array) => string[] = () => [];
let isRoomLeft = true;
vi.mock('@/pipeline/ai', async (original) => ({
  ...(await original<typeof import('@/pipeline/ai')>()),
  roomForPictures: () => isRoomLeft,
  ask: async (_purpose: string, tier: string, _schema: unknown, _system: string, _prompt: string, pictures: Uint8Array[]) => ({
    pictures: pictures.map((picture) => ({ rows: seen(tier, picture) })),
  }),
}));

test('tracking parameters and anchors do not make a new address', () => {
  expect(cleanUrl('/nota?id=3&utm_source=x&fbclid=y#z', 'https://a.uy/')).toBe('https://a.uy/nota?id=3');
});
test('an RSS item without a date or an address is left out', () => {
  const xml = `<rss><channel>
    <item><title>Salud &amp;amp; mente</title><link>https://a.uy/1?utm_medium=rss</link><pubDate>Mon, 21 Dec 2026 10:00:00 -0300</pubDate><description>&lt;p&gt;Texto&lt;/p&gt;</description></item>
    <item><title>Sin fecha</title><link>https://a.uy/2</link></item></channel></rss>`;
  expect(parseRss(xml)).toEqual([
    { url: 'https://a.uy/1', title: 'Salud & mente', excerpt: 'Texto', published: '2026-12-21T13:00:00.000Z' },
  ]);
});
test('gub.uy dates come in digits or in words', () => {
  expect(spanishDate('21/12/2026')).toBe('2026-12-21T12:00:00.000Z');
  expect(spanishDate('24 de Septiembre, 2026')).toBe('2026-09-24T12:00:00.000Z');
  expect(spanishDate('1.º de enero de 2027')).toBe('2027-01-01T12:00:00.000Z');
  for (const none of ['pronto', '45/13/2026', '31 de febrero de 2026', '3 de nada de 2026']) expect(spanishDate(none)).toBeUndefined();
});
test('a gub.uy list gives title, day and first lines', () => {
  const html = `<article about="/n"><h3><a href="/ministerio/noticias/plan">Plan  nuevo</a></h3><div class="Box-info">21/12/2026</div><div class="Media-body">Primeras líneas</div></article>`;
  expect(parseGub(html, 'https://www.gub.uy/x')).toEqual([
    {
      url: 'https://www.gub.uy/ministerio/noticias/plan',
      title: 'Plan nuevo',
      excerpt: 'Primeras líneas',
      published: '2026-12-21T12:00:00.000Z',
    },
  ]);
});
test('ASSE: menu pages are not news', () => {
  const html = `<a href="/contenido/Historia-de-la-institucion-120">Historia de la institución</a><a href="/contenido/Nueva-unidad-de-salud-mental-15900">Nueva unidad de salud mental</a>`;
  expect(parseAsse(html, '2026-12-24T00:00:00.000Z').map((item) => item.title)).toEqual(['Nueva unidad de salud mental']);
});
test('the Observatorio gives title and day of each card, and a card without a day is left out', () => {
  const card = (slug: string, title: string, byline: string) =>
    `<article><a href="/articulo/${slug}"><div></div><div><p>Noticias</p><p>${title}</p><p>${byline}</p></div></a></article>`;
  const html = `<a href="/articulo/menu">Destacado</a>${card('plan', 'Marcha del 13 de octubre de 2026 ', 'Por OSS • 24 de diciembre de 2026')}${card('sin-dia', 'Sin día', 'Por OSS')}`;
  expect(parseObservatorio(html, 'https://observatoriosalud.org.uy/buscar?q=salud+mental')).toEqual([
    {
      url: 'https://observatoriosalud.org.uy/articulo/plan',
      title: 'Marcha del 13 de octubre de 2026',
      excerpt: 'Sección: Noticias',
      published: '2026-12-24T12:00:00.000Z',
    },
  ]);
});
test('a note of the Observatorio is read without the titles of the other notes under it', async () => {
  const body = 'El Observatorio sostiene que la red tiene que existir antes que el cierre. '.repeat(6).trim();
  const other =
    '<article><a href="/articulo/otra"><p>Noticias</p><p>Otra nota, con un título bastante largo</p><p>Por OSS • 24 de diciembre de 2026</p></a></article>';
  vi.stubGlobal('fetch', async () => new Response(`<article><p>${body}</p><h3>Seguir leyendo</h3>${other}</article>`));
  const source = SOURCES.find((candidate) => candidate.reader === 'observatorio')!;
  expect(await readBody('https://observatoriosalud.org.uy/articulo/plan', source)).toBe(body);
  vi.unstubAllGlobals();
});
test('notes of the Observatorio set aside before their text was read are sorted again, once, and the linked ones stay', () => {
  const add = (title: string, body: string, note: string, source = 'observatorio-salud', state = 'off') => {
    saveItem(source, { url: `https://a.uy/${title}`, title, excerpt: '', body, published: '2026-12-24T12:00:00.000Z' });
    run("UPDATE items SET state = ?, note = ?, seen_at = '2026-01-01T00:00:00Z' WHERE title = ?", state, note, title);
  };
  add('sólo título', '', 'opinión');
  add('ya leída', 'Texto', 'opinión');
  add('sin texto', '', 'sin un texto que se pueda leer');
  add('de otra fuente', '', 'opinión', 'ladiaria');
  add('ya enlazada', '', '', 'observatorio-salud', 'used');
  const waiting = () => all<{ title: string; seen_at: string }>("SELECT title, seen_at FROM items WHERE state = 'new'");
  readObservatorioAgain();
  expect(waiting().map((item) => item.title)).toEqual(['sólo título']);
  // Its text is asked for as that of a new one.
  expect(Date.now() - Date.parse(waiting()[0]!.seen_at)).toBeLessThan(60_000);
  run("UPDATE items SET state = 'off', body = 'Texto', note = 'opinión' WHERE title = 'sólo título'");
  readObservatorioAgain();
  expect(waiting()).toEqual([]);
  run('DELETE FROM items');
});
test('WordPress brings the whole text, Instagram skips empty captions', () => {
  const [post] = parseWordPress([
    {
      date_gmt: '2026-12-23T10:00:00',
      link: 'https://smu.uy/a/',
      title: { rendered: 'A &#8211; B' },
      content: { rendered: '<p>Hola</p><p>mundo</p>' },
    },
  ]);
  expect(post).toMatchObject({ title: 'A – B', published: '2026-12-23T10:00:00.000Z' });
  expect(parseInstagram([{ code: 'x', caption: null, takenAt: 1 }])).toEqual([]);
});
describe('one broken item does not cost the rest of its list', () => {
  const rss = (link: string) => `<item><title>Una nota</title><link>${link}</link><pubDate>Wed, 30 Dec 2026 10:00:00 GMT</pubDate></item>`;
  const gub = (link: string) => `<article about="x"><h3><a href="${link}">Una nota</a></h3><p class="Box-info">30/12/2026</p></article>`;
  const norm = (link: string) => `<li class="Media"><h3><a href="${link}">Ordenanza</a></h3><p class="Box-info">30/12/2026</p></li>`;
  const card = (link: string) => `<article><a href="${link}"><p>Salud</p><p>Una nota</p><p>Por OSS • 1º de enero de 2027</p></a></article>`;
  const post = (takenAt: number) => ({ code: 'x', caption: 'Una publicación con el largo que hace falta.', takenAt });
  const wordpress = (link: string) => ({ link, title: { rendered: 'T' }, content: { rendered: 'x' }, date_gmt: '2026-12-30T10:00:00' });
  const asse = (link: string) => `<a href="${link}">Una nota con título largo</a>`;
  const lists: Record<string, [good: () => unknown[], mixed: () => unknown[], broken: () => unknown[]]> = {
    rss: [() => parseRss(rss('https://a.uy/1')), () => parseRss(rss('http://') + rss('https://a.uy/1')), () => parseRss(rss('http://'))],
    gub: [
      () => parseGub(gub('/1'), 'https://a.uy'),
      () => parseGub(gub('http://') + gub('/1'), 'https://a.uy'),
      () => parseGub(gub('http://'), 'https://a.uy'),
    ],
    norms: [
      () => parseNorms(norm('/1'), 'https://a.uy'),
      () => parseNorms(norm('http://') + norm('/1'), 'https://a.uy'),
      () => parseNorms(norm('http://'), 'https://a.uy'),
    ],
    observatorio: [
      () => parseObservatorio(card('/articulo/1'), 'https://a.uy'),
      () => parseObservatorio(card('/articulo/1') + card('/articulo/2'), 'https://a.uy').slice(1),
      () => parseObservatorio(card('/articulo/1'), 'a.uy'),
    ],
    instagram: [() => parseInstagram([post(1)]), () => parseInstagram([post(NaN), post(1)]), () => parseInstagram([post(NaN)])],
    asse: [
      () => parseAsse(asse('/contenido/una-nota-16000')),
      () => parseAsse(asse('http://[/contenido/') + asse('/contenido/una-nota-16000')),
      () => parseAsse(asse('http://[/contenido/')),
    ],
    wordpress: [
      () => parseWordPress([wordpress('https://a.uy/1')]),
      () => parseWordPress([wordpress(''), wordpress('https://a.uy/1')]),
      () => parseWordPress([wordpress('')]),
    ],
  };
  test.each(Object.keys(lists))('%s', (name) => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const [good, mixed, broken] = lists[name]!;
    expect(good()).toHaveLength(1);
    expect(mixed()).toHaveLength(1);
    // Nothing could be read: that is a source that fails, and must say so.
    expect(broken).toThrow();
  });
});
test('the styled letters of Instagram become plain ones: a figure in them is a figure', () => {
  const caption = 'En 2025 hubo 𝟐𝟏.𝟗𝟓𝟎 consultas, 𝟗𝟕𝟗 de adolescentes. 𝗔𝘁𝗲𝗻𝗰𝗶𝗼́𝗻 en todo el país, ½ hora, 1.º de enero, 𝐴𝑦𝑒𝑟 ℎ𝑜𝑦 💛';
  const [post] = parseInstagram([{ code: 'x', caption, takenAt: 1 }]);
  expect(post!.body).toBe(
    'En 2025 hubo 21.950 consultas, 979 de adolescentes. Atención en todo el país, ½ hora, 1.º de enero, Ayer hoy 💛',
  );
});
test('a post stored with styled letters gets plain ones, and only the story they stopped is written again', () => {
  const add = (slug: string, status: string, body: string) => {
    const story = Number(
      run(
        "INSERT INTO stories (slug, title, topic, status, hold_reason, happened_on, written_from, attempts, created_at, updated_at) VALUES (?, ?, 'normas', ?, 'x', '2026-12-29', 1, 1, '', '')",
        slug,
        slug,
        status,
      ).lastInsertRowid,
    );
    saveItem('ig-msp', { url: `https://a.uy/${slug}`, title: body, excerpt: body, body, published: '2026-12-29T12:00:00Z' });
    run("UPDATE items SET state = 'used', story_id = ? WHERE url = ?", story, `https://a.uy/${slug}`);
  };
  add('frenada', 'held', '𝟐𝟏.𝟗𝟓𝟎 💬Adolescentes');
  add('publicada', 'published', '𝐂𝐞𝐧𝐭𝐫𝐨');
  add('frenada por otra cosa', 'held', '979 adolescentes');
  plainStoredPosts();
  expect(
    all<{ title: string; excerpt: string; body: string }>('SELECT title, excerpt, body FROM items ORDER BY id').map((row) => ({ ...row })),
  ).toEqual(['21.950 💬Adolescentes', 'Centro', '979 adolescentes'].map((text) => ({ title: text, excerpt: text, body: text })));
  const stories = () =>
    all<{ status: string; written_from: number }>('SELECT status, written_from FROM stories ORDER BY id').map((row) => [
      row.status,
      row.written_from,
    ]);
  expect(stories()).toEqual([
    ['draft', 0],
    ['published', 1],
    ['held', 1],
  ]);
  // What is stopped again, for another reason, waits for a person.
  run("UPDATE stories SET status = 'held', written_from = 1");
  plainStoredPosts();
  expect(stories()).toEqual([
    ['held', 1],
    ['held', 1],
    ['held', 1],
  ]);
  run('DELETE FROM items');
  run('DELETE FROM stories');
});
test('the text of an article prefers its structured data', () => {
  const body = 'Oración de la nota. '.repeat(30).trim();
  expect(articleText(`<script type="application/ld+json">{"articleBody":"${body}"}</script><p>menú</p>`)).toBe(body);
  expect(articleText('<p>corto</p>')).toBe('');
});
test('the text of the official gazette comes with its day of publication', () => {
  const decree = 'Las recetas de psicofármacos tienen un máximo de días de tratamiento. '.repeat(6).trim();
  const html = `<body><h5>Fecha de Publicación: 13/04/2026 </h5><h5>Página: 3</h5><pre>${decree}</pre></body>`;
  expect(articleText(html)).toBe(`Fecha de Publicación: 13/04/2026\n${decree}`);
  expect(articleText('<p>Acceso no válido. En este momento no posee ningún servicio vigente.</p>')).toBe('');
});
test('only recent notes that name the subject go on', () => {
  const source = SOURCES.find((candidate) => candidate.reader === 'rss' && !candidate.all)!;
  const note = (title: string, published: string) => ({ url: `https://a.uy/${title}`, title, excerpt: '', published });
  const found = [
    note('Salud mental', '2026-12-20T12:00:00Z'),
    note('Fútbol', '2026-12-20T12:00:00Z'),
    note('Psiquiatría', '2026-11-01T12:00:00Z'),
  ];
  expect(keep(source, found, '2026-12-24').map((item) => item.title)).toEqual(['Salud mental']);
  expect(mentionsSubject({ title: 'Psicología en el liceo', excerpt: '' })).toBe(true);
  for (const drug of ['Clonazepam', 'Alprazolam', 'Citalopram', 'Escitalopram', 'Esketamina', 'Escetamina', 'Vareniclina', 'Zolpidem'])
    expect(mentionsSubject({ title: drug, excerpt: '' }), drug).toBe(true);
});

describe('norms of the ministry', () => {
  const norm = (day: string, href: string, title: string) =>
    `<li class="Media"><div class="Media-body"><div><span class="Box-info">${day}</span></div><h3> <a href="${href}"> ${title}</a></h3><div><p>De qué trata...</p></div></div></li>`;
  const read = (...norms: string[]) =>
    parseNorms(`<ul>${norms.join('')}</ul>`, 'https://www.gub.uy/ministerio-salud-publica/institucional/normativa');

  test('an ordinance keeps its page', () => {
    expect(
      read(norm('30/04/2026', '/ministerio-salud-publica/institucional/normativa/ordenanza-n-426026', 'Ordenanza N° 426/026 Cambio')),
    ).toEqual([
      {
        url: 'https://www.gub.uy/ministerio-salud-publica/institucional/normativa/ordenanza-n-426026',
        title: 'Ordenanza N° 426/026 Cambio',
        excerpt: 'De qué trata...',
        published: '2026-04-30T12:00:00.000Z',
      },
    ]);
  });
  test('a decree is read in the official gazette, as it was first printed, whatever the list links to', () => {
    const urls = read(
      norm('29/04/2026', 'https://medios.presidencia.gub.uy/legal/2026/decretos/04/msp_110.pdf', 'Decreto N° 87/026 Concepto'),
      norm('19/03/2026', 'https://www.impo.com.uy/bases/decretos/66-2026', 'Decreto N° 66/026 Se modifica'),
      norm('24/10/2025', 'https://www.impo.com.uy/bases/leyes/20431-2025', 'Ley N° 20.431 de fecha 24/10/2025'),
    ).map((found) => found.url);
    expect(urls).toEqual([
      'https://www.impo.com.uy/bases/decretos-originales/87-2026',
      'https://www.impo.com.uy/bases/decretos-originales/66-2026',
      'https://www.impo.com.uy/bases/leyes-originales/20431-2025',
    ]);
  });
  test('a scan nobody can read is left out', () => {
    expect(read(norm('30/04/2026', 'https://medios.presidencia.gub.uy/x/msp_114.pdf', 'Resolución del Poder Ejecutivo N° 26/026'))).toEqual(
      [],
    );
  });
});

describe('a source read by its whole text', () => {
  const source = SOURCES.find((candidate) => candidate.reader === 'norms')!;
  const found = (title: string, day: string, url = title) => ({
    url: `https://a.uy/${url}`,
    title,
    excerpt: '',
    published: `${day}T12:00:00.000Z`,
  });
  const add = (title: string, seen = '2026-12-24') => {
    saveItem(source.id, found(title, '2026-04-30'));
    run('UPDATE items SET seen_at = ? WHERE title = ?', seen, title);
    return get<{ id: number; source: string; title: string; seen_at: string }>('SELECT * FROM items WHERE title = ?', title)!;
  };
  const state = (id: number) => get<{ state: string }>('SELECT state FROM items WHERE id = ?', id)!.state;
  afterEach(() => void run('DELETE FROM items'));

  test('waits for a text that is not printed yet, but not for ever', () => {
    const [recent, old] = [add('Decreto nuevo', '2026-12-10'), add('Decreto viejo', '2026-10-10')];
    for (const item of [recent, old]) giveUpOnText(item, '2026-12-24');
    expect([state(recent.id), state(old.id)]).toEqual(['new', 'off']);
  });
  test('a norm listed twice is one, on the day it was signed, also when it is listed again later', () => {
    const signed = found('Ordenanza N° 384/026 Actualización (FTM)', '2026-04-17', 'a');
    const again = found('Ordenanza N° 384/026 Actualización', '2026-09-28', 'b');
    const other = found('Ordenanza N° 1.384/026 Otra', '2026-09-28', 'c');
    expect(withoutRepeats(source, [again, other, signed])).toEqual([signed, other]);
    saveItem(source.id, again);
    expect(withoutRepeats(source, [again, other, signed])).toEqual([other]);
  });
  test('reads every page of its window each time: some norms are put up months after their day', async () => {
    const asked: string[] = [];
    vi.stubGlobal('fetch', async (url: string) => {
      asked.push(url);
      const year = asked.length < 3 ? new Date().getFullYear() : 2020;
      return new Response(
        `<li class="Media"><span class="Box-info">01/01/${year}</span><h3><a href="/n${asked.length}">Ordenanza N° ${asked.length}/026</a></h3></li>`,
      );
    });
    await readSource({ ...source, days: 400 }, new Date().toISOString());
    vi.unstubAllGlobals();
    expect(asked.map((url) => url.split('?')[1])).toEqual(['page=0', 'page=1', 'page=2']);
  });
});

/** The text of a page that also has a big picture. */
const PICTURE = 'Tabla en imagen';
/** A PDF with one page per text, enough for the reader. */
function pdf(...pages: string[]) {
  const picture =
    '<< /Type /XObject /Subtype /Image /Width 1 /Height 1 /ColorSpace /DeviceGray /BitsPerComponent 8 /Length 1 >>\nstream\n0\nendstream';
  const kids = pages.map((_, n) => `${4 + n * 2} 0 R`).join(' ');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    ...pages.flatMap((page, n) => {
      const stream = `BT /F1 12 Tf 20 700 Td (${page}) Tj ET${page === PICTURE ? ' q 500 0 0 600 20 50 cm /Im Do Q' : ''}`;
      return [
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> /XObject << /Im ${4 + pages.length * 2} 0 R >> >> /Contents ${5 + n * 2} 0 R >>`,
        `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
      ];
    }),
    picture,
  ];
  let file = '%PDF-1.4\n';
  const places = objects.map((object, n) => {
    const place = file.length;
    file += `${n + 1} 0 obj\n${object}\nendobj\n`;
    return `${String(place).padStart(10, '0')} 00000 n \n`;
  });
  const table = file.length;
  file += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${places.join('')}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${table}\n%%EOF`;
  return new TextEncoder().encode(file);
}

describe('answers of the ministry to requests for information', () => {
  const source = SOURCES.find((candidate) => candidate.reader === 'answers')!;
  const listed = (day: string, title: string, excerpt = '') =>
    `<li class="Media"><div class="Box-info">${day}</div><h3><a href="/r/${encodeURIComponent(title)}">${title}</a></h3><div><p>${excerpt}</p></div></li>`;
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  /** Answers every address with what `page` gives, and tells which were asked. */
  const site = (page: (url: string) => string | Uint8Array<ArrayBuffer>) => {
    const asked: string[] = [];
    vi.stubGlobal('fetch', async (url: string) => {
      asked.push(url.split('/').at(-1)!.replace('informes-sobre-solicitudes-acceso-informacion-publica-', ''));
      return new Response(page(url));
    });
    return asked;
  };

  test('every one inside the window goes on, whatever its title names: the model sorts them by their text', () => {
    const at = (title: string, day = '2026-07-06') => ({
      url: `https://a.uy/${title}`,
      title,
      excerpt: '',
      published: `${day}T12:00:00Z`,
    });
    const inside = ['Uso de Clozapina en Uruguay', 'Unidades vendidas de zuranolona', 'Listado de productos', 'Cantidad de suicidios'].map(
      (title) => at(title),
    );
    expect(keep(source, [...inside, at('Registro de zuranolona', '2025-07-06')], '2026-12-24')).toEqual(inside);
  });
  test('the first read goes back a year, across lists; the next ones stop where the last one was', async () => {
    vi.useFakeTimers({ now: new Date('2026-01-10T12:00:00Z'), toFake: ['Date'] });
    const page = (url: string) =>
      url.includes('2026?page=0')
        ? listed('05/01/2026', 'A')
        : url.includes('2025?page=0')
          ? listed('01/12/2025', 'B')
          : url.includes('2025?page=1')
            ? listed('02/01/2025', 'C')
            : '';
    const first = site(page);
    expect((await readSource(source)).map((item) => item.title)).toEqual(['A', 'B', 'C']);
    expect(first).toEqual(['2026?page=0', '2026?page=1', '2025?page=0', '2025?page=1']);
    const next = site(page);
    await readSource(source, '2026-01-09T12:00:00Z');
    expect(next).toEqual(['2026?page=0', '2026?page=1', '2025?page=0']);
  });
  test('its text is the request and the report, without the resolution that "authorises" the access', async () => {
    const report = ['Aprobadas sin lanzamiento: 47669.', ...Array<string>(14).fill('Informe del Departamento.')];
    const files = `<a class="Download" href='https://www.gub.uy/f/r.pdf'>r</a><a class="Download" href="https://otro.uy/x.pdf">x</a>`;
    const asked = site((url) =>
      url.endsWith('.pdf')
        ? pdf(...report, 'VISTO: la solicitud. Autorizase el acceso.')
        : `<main><p class="Page-description">Si hay productos con lisdexanfetamina</p>${files}</main>`,
    );
    const body = await readBody('https://www.gub.uy/r/1', source);
    expect(asked).toEqual(['1', 'r.pdf']);
    expect(body).toMatch(/^Pedido: Si hay productos con lisdexanfetamina\n\nAprobadas sin lanzamiento: 47669\./);
    expect(body).not.toMatch(/VISTO|Autorizase|imagen|Documento largo/);
  });
  const report = Array<string>(29).fill('Informe del Departamento.');
  const read = (pages: string[], wait?: boolean) => {
    site((url) => (url.endsWith('.pdf') ? pdf(...pages) : `<main><a class="Download" href="https://www.gub.uy/f/r.pdf">r</a></main>`));
    return readBody('https://www.gub.uy/r/1', source, wait);
  };
  const withPicture = [...report.slice(0, 14), PICTURE, 'VISTO: la solicitud.'];
  test('a long document says how much of it was read', async () => {
    expect(await read([...report, 'Hoja 30', 'Hoja 31'])).toMatch(/se leyeron 30 de 31 páginas.*Hoja 30$/s);
  });
  test('of a table in a picture only the rows two models read alike count, and what is in doubt is said', async () => {
    seen = (tier, picture) => {
      expect([...picture.slice(1, 4)]).toEqual([...Buffer.from('PNG')]);
      return [
        'Paliperidona | 47224 | PRODUCTO SIN COMERCIALIZACIÓN',
        tier === 'opus' ? 'Otra | 47225 | EN TRÁMITE' : 'Otra | 47225 | APROBADA',
        'Va | 47226 | [ilegible]',
        'Aprobados',
        'VISTO: la solicitud de una persona.',
        'Autorízase el acceso.',
      ];
    };
    const body = await read(withPicture);
    expect(body).toMatch(
      /sin leer: 2\.\]\n\nInforme.*Tabla en imagen\n\[Imagen de la página 15, pasada a texto:\]\nPaliperidona \| 47224 \| PRODUCTO SIN COMERCIALIZACIÓN\nAprobados\n\[Fin de la imagen\.\]$/s,
    );
    expect(body).not.toMatch(/Otra|ilegible|VISTO|Autorízase/);
  });
  test('a picture that gives nothing, or that the model refuses, is said to be unread', async () => {
    seen = () => [];
    expect(await read(withPicture)).toMatch(/partes en imagen sin leer: 1\.\]/);
    seen = () => {
      throw new Refused('demasiado grande');
    };
    expect(await read(withPicture)).toMatch(/partes en imagen sin leer: 1\.\]/);
  });
  test('from a heading only one model saw, nothing that follows counts, in that picture or in the next ones', async () => {
    let picture = 0;
    seen = (tier) => {
      const rows = [[`Litio | 1`, ...(tier === 'opus' ? [] : ['Solicitudes en trámite']), 'Zuranolona | 2'], ['Esketamina | 3']];
      return rows[picture++ % 2]!;
    };
    const body = await read([...report.slice(0, 14), PICTURE, PICTURE]);
    expect(body).toMatch(/sin leer: 3\.\]/);
    expect(body).toMatch(/Litio \| 1/);
    expect(body).not.toMatch(/Zuranolona|Esketamina/);
  });
  test('what was read before the model stopped answering stands, once the text waits no more', async () => {
    let asked = 0;
    seen = () => {
      // Two readings of the first six pictures; then nothing.
      if (asked++ < 12) return ['Litio | 1'];
      throw new NoAnswer('sin respuesta');
    };
    const body = await read([...report.slice(0, 14), ...Array<string>(8).fill(PICTURE)], false);
    expect(body.match(/Litio/g)).toHaveLength(6);
    expect(body).toMatch(/sin leer: 2\.\]/);
  });
  test('a table after a scanned resolution is not read, and it is said', async () => {
    seen = () => ['VISTO: la solicitud.'];
    expect(await read([...report.slice(0, 14), PICTURE, PICTURE])).toMatch(/sin leer: 1\.\]/);
  });
  test('the pictures after the first one that is not read are left aside, and it is said', async () => {
    seen = () => ['Litio | 1'];
    const body = await read([...report.slice(0, 14), ...Array<string>(14).fill(PICTURE)]);
    expect(body.match(/Litio/g)).toHaveLength(12);
    expect(body).toMatch(/sin leer: 2\.\]/);
  });
  test('when a run has read all it may, the text waits for the next one, without downloading it', async () => {
    isRoomLeft = false;
    const asked = site(() => '<main><a class="Download" href="https://www.gub.uy/f/r.pdf">r</a></main>');
    await expect(readBody('https://www.gub.uy/r/1', source, false)).rejects.toThrow(NoRoom);
    expect(asked).toEqual(['1']);
    isRoomLeft = true;
  });
  test('a long table leaves room for the report that comes after it', async () => {
    seen = () => Array.from({ length: 400 }, (_, n) => `Producto ${n} | ${'a'.repeat(60)}`);
    const body = await read([PICTURE, ...report]);
    expect(body.indexOf('Informe del Departamento')).toBeLessThan(9_000);
    expect(body).toMatch(/partes en imagen sin leer: \d{3}\.\]/);
  });
  test('without the model the text waits, and in the end goes on saying what is missing', async () => {
    seen = () => {
      throw new NoAnswer('sin respuesta');
    };
    await expect(read(withPicture)).rejects.toThrow(NoAnswer);
    expect(await read(withPicture, false)).toMatch(/partes en imagen sin leer: 1\.\]\n\nInforme del Departamento/);
  });
  test('an answer set aside before its pictures could be read is read again, once', () => {
    const add = (url: string, body: string) =>
      saveItem(source.id, { url: `https://a.uy/${url}`, title: url, excerpt: '', body, published: '2026-07-06T12:00:00Z' });
    add('vieja', '[Páginas con tablas o texto en imagen, que no se pudieron leer: 3.]\nInforme');
    add('nueva', '[Quedaron partes en imagen sin leer: 1.]\nInforme');
    run("UPDATE items SET state = 'off', seen_at = '2026-01-01T00:00:00Z'");
    readPicturesOfOldAnswers();
    // It waits for its pictures as a new one does.
    expect(Date.now() - Date.parse(get<{ seen_at: string }>("SELECT seen_at FROM items WHERE title = 'vieja'")!.seen_at)).toBeLessThan(
      60_000,
    );
    expect(all("SELECT title, state, body = '' AS bare FROM items ORDER BY title").map((row) => ({ ...(row as object) }))).toEqual([
      { title: 'nueva', state: 'off', bare: 0 },
      { title: 'vieja', state: 'new', bare: 1 },
    ]);
    run('DELETE FROM items');
  });
  test('a text that does not come is asked for on every run for a day, and then once a day', () => {
    const item = { id: 26, seen_at: '2026-12-20T10:00:00Z' };
    const at = (moment: string) => isTimeToRead(item, new Date(moment));
    expect([at('2026-12-21T09:30:00Z'), at('2026-12-22T09:30:00Z'), at('2026-12-22T02:10:00Z')]).toEqual([true, false, true]);
  });
});

test('a page in Latin-1 keeps its accents', async () => {
  const bytes = Uint8Array.from([0x50, 0xfa, 0x62, 0x6c, 0x69, 0x63, 0x61]);
  vi.stubGlobal('fetch', async () => new Response(bytes, { headers: { 'content-type': 'text/html; charset=ISO-8859-1' } }));
  expect(await fetchText('https://a.uy/')).toBe('Pública');
  vi.unstubAllGlobals();
});
