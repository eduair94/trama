import { expect, test } from 'vitest';
import { keep } from '@/pipeline/collect';
import { articleText, cleanUrl, parseAsse, parseGub, parseInstagram, parseRss, parseWordPress, spanishDate } from '@/pipeline/readers';
import { mentionsSubject } from '@/pipeline/subject';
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
});
