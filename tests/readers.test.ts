import { afterEach, describe, expect, test, vi } from 'vitest';
import { filterByText, isTimeToRead, keep, saveItem, withoutRepeats } from '@/pipeline/collect';
import {
  articleText,
  cleanUrl,
  parseAsse,
  parseGub,
  parseInstagram,
  parseNorms,
  parseRss,
  parseWordPress,
  readBody,
  readSource,
  spanishDate,
} from '@/pipeline/readers';
import { aroundSubject, mentionsSubject } from '@/pipeline/subject';
import { fetchText } from '@/pipeline/http';
import { get, run } from '@/lib/db';
import { SOURCES } from '@/lib/sources';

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
  expect(spanishDate('pronto')).toBeUndefined();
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

describe('a source filtered by its whole text', () => {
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

  test('goes on when the text names a treatment its title does not, or changes the formulary', () => {
    const texts = [
      'Autorízase la sertralina.',
      'Modificación al Formulario Terapéutico de Medicamentos: litio, vía oral.',
      'Apruébase el uso de bacitracina.',
    ];
    const states = texts.map((text, n) => {
      const item = add(`Norma ${n}`);
      filterByText(item, text);
      return state(item.id);
    });
    expect(states).toEqual(['new', 'new', 'off']);
  });
  test('waits for a text that is not printed yet, but not for ever', () => {
    const [recent, old] = [add('Decreto nuevo', '2026-12-10'), add('Decreto viejo', '2026-10-10')];
    for (const item of [recent, old]) filterByText(item, '', '2026-12-24');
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
  test('the model sees the part that names the subject', () => {
    const text = `${'Visto lo dispuesto. '.repeat(400)}Incorporar clozapina.${' Comuníquese.'.repeat(400)}`;
    const part = aroundSubject(text, 900);
    expect(part).toContain('Incorporar clozapina');
    expect(part.length).toBeLessThanOrEqual(902);
    expect(aroundSubject('Salud mental, desde el principio.', 900)).toBe('Salud mental, desde el principio.');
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

  test('only those on medicines count', () => {
    const at = (title: string, excerpt = '') => ({ url: `https://a.uy/${title}`, title, excerpt, published: '2026-07-06T12:00:00Z' });
    const medicine = at('Productos en registro', 'Con el principio activo lisdexanfetamina');
    const drug = at('Uso de Clozapina en Uruguay');
    expect(keep(source, [medicine, drug, at('Farmacias de El Pinar'), at('Cantidad de suicidios')], '2026-12-24')).toEqual([
      medicine,
      drug,
    ]);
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
  test('says what it could not read, before the part that gets cut', async () => {
    const read = (...pages: string[]) => {
      site((url) => (url.endsWith('.pdf') ? pdf(...pages) : `<main><a class="Download" href="https://www.gub.uy/f/r.pdf">r</a></main>`));
      return readBody('https://www.gub.uy/r/1', source);
    };
    const report = Array<string>(29).fill('Informe del Departamento.');
    expect(await read(...report.slice(0, 14), PICTURE, 'VISTO: la solicitud.')).toMatch(
      /en imagen, que no se pudieron leer: 1\.\]\n(?!.*VISTO)/s,
    );
    expect(await read(...report, 'Hoja 30', 'Hoja 31')).toMatch(/se leyeron 30 de 31 páginas.*Hoja 30$/s);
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
