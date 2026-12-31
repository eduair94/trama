import * as cheerio from 'cheerio';
import { addDays, isDay, today } from '@/lib/dates';
import { oldestDay, type SourceConfig } from '@/lib/sources';
import { clip } from '@/lib/text';
import { fetchBytes, fetchJson, fetchText } from './http';
import { readParliament } from './parliament';
import { NoRoom, roomForPictures, startPictures } from './ai';
import { readPdf, type PdfContent } from './pdf';
import { readPictures } from './pictures';

export interface Found {
  url: string;
  title: string;
  excerpt: string;
  /** Full text when the list already brings it; otherwise read later, only for relevant items. */
  body?: string;
  /** ISO moment. */
  published: string;
}

const text = (html: string) => cheerio.load(`<div>${html}</div>`)('div').first().text().replace(/\s+/g, ' ').trim();
const moment = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};
/** One item with a broken address or date must not cost the rest of its list. With nothing to show and a failure, the source failed. */
export function eachOf<Item, Read>(items: Item[], read: (item: Item) => Read[]): Read[] {
  const failures: unknown[] = [];
  const found = items.flatMap((item) => {
    try {
      return read(item);
    } catch (error) {
      failures.push(error);
      return [];
    }
  });
  if (failures.length)
    console.warn(`[fuentes] ${failures.length} of ${items.length} items could not be read:`, String(failures[0]).slice(0, 200));
  if (failures.length && !found.length) throw failures[0];
  return found;
}
/** Feeds add tracking parameters; the same note must keep the same address. */
export function cleanUrl(raw: string, base?: string) {
  const url = new URL(raw, base);
  for (const name of [...url.searchParams.keys()]) if (/^(utm_|fbclid|gclid)/.test(name)) url.searchParams.delete(name);
  url.hash = '';
  return url.toString();
}

export function parseRss(xml: string): Found[] {
  const $ = cheerio.load(xml, { xml: true });
  return eachOf($('item').toArray(), (node) => {
    const item = $(node);
    const url = item.children('link').text().trim() || item.children('guid').text().trim();
    const published = moment(item.children('pubDate').text().trim());
    const title = text(item.children('title').text());
    if (!/^https?:/.test(url) || !published || !title) return [];
    return [{ url: cleanUrl(url), title, excerpt: clip(text(item.children('description').text()), 700), published }];
  });
}

const MONTHS = 'enero febrero marzo abril mayo junio julio agosto setiembre octubre noviembre diciembre'.split(' ');
/** "21/12/2026", "24 de Diciembre, 2026" and "1º de enero de 2027" as an ISO moment at noon. */
export function spanishDate(text: string) {
  const digits = /(\d{2})\/(\d{2})\/(\d{4})/.exec(text);
  const words = /(\d{1,2})(?:\.?[º°])? de ([a-z]+),? (?:de )?(\d{4})/i.exec(text);
  const month = MONTHS.indexOf((words?.[2] ?? '').toLowerCase().replace('septiembre', 'setiembre')) + 1;
  const day = digits
    ? `${digits[3]}-${digits[2]}-${digits[1]}`
    : words && `${words[3]}-${String(month).padStart(2, '0')}-${words[1]!.padStart(2, '0')}`;
  return day && isDay(day) ? `${day}T12:00:00.000Z` : undefined;
}

/** News and publication lists of gub.uy: a title, a day and the first lines, with a different markup per ministry. */
export function parseGub(html: string, base: string): Found[] {
  const $ = cheerio.load(html);
  return eachOf($('article[about]').toArray(), (node) => {
    const article = $(node);
    const link = article.find('h3 a').first();
    const href = link.attr('href');
    const published = spanishDate(article.find('.Box-info').text() || article.text());
    if (!href || !published) return [];
    article.find('.Box-info').remove();
    return [
      {
        url: cleanUrl(href, base),
        title: link.text().replace(/\s+/g, ' ').trim(),
        excerpt: article.find('.Media-body').text().replace(/\s+/g, ' ').trim(),
        published,
      },
    ];
  });
}

/**
 * Where the text of a norm can be read. The ministry links decrees as scanned images; the official gazette has
 * the same ones as text, by number and year. Its "originales" keep the words that later norms replace.
 */
function readableNorm(title: string, href: string) {
  const [, number, year] = /^Decreto N\S* ([\d.]+)\/0?(\d{2})\b/.exec(title) ?? [];
  if (number) return `https://www.impo.com.uy/bases/decretos-originales/${number.replaceAll('.', '')}-20${year}`;
  if (/\.pdf$/i.test(href)) return undefined;
  return href.replace(/(impo\.com\.uy\/bases\/(?:decretos|leyes))\//, '$1-originales/');
}

/** The ministry's list of laws, decrees and ordinances. Scans without a readable twin are left out. */
export function parseNorms(html: string, base: string): Found[] {
  const $ = cheerio.load(html);
  return eachOf($('li.Media').toArray(), (node) => {
    const norm = $(node);
    const link = norm.find('h3 a').first();
    const title = link.text().replace(/\s+/g, ' ').trim();
    const published = spanishDate(norm.find('.Box-info').text());
    const url = readableNorm(title, link.attr('href') ?? '');
    if (!title || !published || !url) return [];
    return [{ url: cleanUrl(url, base), title, excerpt: norm.find('p').text().replace(/\s+/g, ' ').trim(), published }];
  });
}

const NORM_PAGES = 12;

/** The whole window every time: norms are listed by the day they were signed, and some are put up months later. */
async function readNorms(source: SourceConfig) {
  const from = oldestDay(source);
  const found: Found[] = [];
  for (let page = 0; page < NORM_PAGES; page++) {
    const norms = parseNorms(await fetchText(`${source.url}?page=${page}`), source.url);
    found.push(...norms);
    if (!norms.length || norms.at(-1)!.published.slice(0, 10) < from) break;
  }
  return found;
}

/** A year fills some 38 pages. */
const ANSWER_PAGES = 60;
/** Answers are listed by the day they were put up, so what was read before stays behind; this is the margin, long enough to
 * reach the list of last year while the new one is still empty. */
const ANSWERS_AGAIN_DAYS = 30;

/** What the ministry answered to requests for information: one list per year, with the markup of its norms. */
async function readAnswers(source: SourceConfig, lastRead?: string) {
  const oldest = oldestDay(source);
  const again = lastRead ? addDays(lastRead.slice(0, 10), -ANSWERS_AGAIN_DAYS) : oldest;
  const from = again > oldest ? again : oldest;
  const found: Found[] = [];
  for (let year = Number(today().slice(0, 4)); year >= Number(from.slice(0, 4)); year--) {
    for (let page = 0; page < ANSWER_PAGES; page++) {
      const answers = parseNorms(await fetchText(`${source.url}-${year}?page=${page}`), source.url);
      found.push(...answers);
      if (!answers.length || answers.at(-1)!.published.slice(0, 10) < from) break;
    }
  }
  return found;
}

interface WordPressPost {
  date_gmt: string;
  link: string;
  title: { rendered: string };
  excerpt?: { rendered: string };
  content: { rendered: string };
}
export const parseWordPress = (posts: WordPressPost[]): Found[] =>
  eachOf(posts, (post) => {
    const body = text(post.content.rendered);
    const published = moment(`${post.date_gmt}Z`);
    if (!published) throw new Error(`no date: ${post.link}`);
    return [
      {
        url: cleanUrl(post.link),
        title: text(post.title.rendered),
        excerpt: clip(text(post.excerpt?.rendered ?? '') || body, 700),
        body,
        published,
      },
    ];
  });

/** ASSE's front page lists its last notes without a date: the day they are first seen stands in for it. */
export function parseAsse(html: string, seen = new Date().toISOString()): Found[] {
  const $ = cheerio.load(html);
  const found = new Map<string, Found>();
  eachOf($('a[href*="/contenido/"]').toArray(), (node) => {
    const link = $(node);
    const url = cleanUrl(link.attr('href')!, 'https://www.asse.com.uy/');
    const title = link.text().replace(/\s+/g, ' ').trim();
    // Notes carry an id over 15,000; lower ones are the permanent pages of the menu.
    if (Number(/-(\d+)$/.exec(url)?.[1] ?? 0) < 15_000 || title.length < 12) return [];
    if ((found.get(url)?.title.length ?? 0) < title.length) found.set(url, { url, title, excerpt: '', published: seen });
    return [url];
  });
  return [...found.values()];
}

/** A card that links to a note of the Observatorio: in its lists, and under "Seguir leyendo" at the end of every note. */
const OBSERVATORIO_CARD = 'article a[href^="/articulo/"]';

/** The Observatorio has no feed: each card of its search gives a section, a title and "Por OSS • 24 de diciembre de 2026". */
export function parseObservatorio(html: string, base: string): Found[] {
  const $ = cheerio.load(html);
  return eachOf($(OBSERVATORIO_CARD).toArray(), (node) => {
    const [section, title, byline = ''] = $(node)
      .find('p')
      .toArray()
      .map((line) => $(line).text().replace(/\s+/g, ' ').trim());
    const published = spanishDate(byline);
    return title && published ? [{ url: cleanUrl($(node).attr('href')!, base), title, excerpt: `Sección: ${section}`, published }] : [];
  });
}

function observatorioText(html: string) {
  const $ = cheerio.load(html);
  $(OBSERVATORIO_CARD).remove();
  return articleText($.html());
}

export function parsePubmed(xml: string): Found[] {
  const $ = cheerio.load(xml, { xml: true });
  return eachOf($('PubmedArticle').toArray(), (node) => {
    const article = $(node);
    const id = article.find('MedlineCitation > PMID').first().text();
    const title = article.find('ArticleTitle').first().text().replace(/\s+/g, ' ').trim();
    const abstract = article
      .find('Abstract AbstractText')
      .toArray()
      .map((part) => $(part).text().trim())
      .join(' ');
    const entered = article.find('PubMedPubDate[PubStatus="entrez"], PubMedPubDate[PubStatus="pubmed"]').first();
    const [year, month, day] = ['Year', 'Month', 'Day'].map((name) => entered.children(name).text().padStart(2, '0'));
    if (!id || !title || !abstract || !year) return [];
    const journal = article.find('Journal > Title').first().text().trim();
    const kinds = article
      .find('PublicationType')
      .toArray()
      .map((kind) => $(kind).text());
    return [
      {
        url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
        title,
        excerpt: clip(abstract, 700),
        body: `Revista: ${journal}. Tipo: ${kinds.join(', ')}. ${title} ${abstract}`,
        published: `${year}-${month}-${day}T12:00:00.000Z`,
      },
    ];
  });
}

const PUBMED_TERM =
  '(Uruguay[Affiliation] OR Uruguay[Title/Abstract]) AND ("mental health"[Title/Abstract] OR psychiatr*[Title/Abstract] OR suicid*[Title/Abstract] OR psychotherap*[Title/Abstract] OR depressi*[Title/Abstract] OR anxiety[Title/Abstract] OR schizophren*[Title/Abstract])';

/** NCBI turns away agents that call themselves bots, and asks clients to name their tool. */
export const NCBI = { headers: { 'User-Agent': 'trama/1.0' } };

async function readPubmed(base: string) {
  const query = new URLSearchParams({
    tool: 'trama',
    db: 'pubmed',
    retmode: 'json',
    retmax: '30',
    datetype: 'edat',
    reldate: '45',
    term: PUBMED_TERM,
  });
  const search = await fetchJson<{ esearchresult: { idlist: string[] } }>(`${base}esearch.fcgi?${query}`, NCBI);
  const ids = search.esearchresult.idlist;
  return ids.length ? parsePubmed(await fetchText(`${base}efetch.fcgi?tool=trama&db=pubmed&retmode=xml&id=${ids.join(',')}`, NCBI)) : [];
}

interface InstagramPost {
  code: string;
  caption: string | null;
  /** Seconds. */
  takenAt: number;
}
/** Bold and italic on Instagram are other characters (𝟗𝟕𝟗, 𝗦𝗮𝗹𝘂𝗱): the checks would find no figure in the source. The italic h lives apart. */
export const plainLetters = (text: string) =>
  text.replace(/[\u210E\u{1D400}-\u{1D7FF}\uFF01-\uFF5E]/gu, (letter) => letter.normalize('NFKC')).normalize('NFC');

export const parseInstagram = (posts: InstagramPost[]): Found[] =>
  eachOf(posts, (post) => {
    const caption = plainLetters(post.caption ?? '')
      .replace(/\s+/g, ' ')
      .trim();
    if (caption.length < 40) return [];
    const published = new Date(post.takenAt * 1000).toISOString();
    return [
      {
        url: `https://www.instagram.com/p/${post.code}/`,
        title: clip(caption, 110),
        excerpt: clip(caption, 700),
        body: caption,
        published,
      },
    ];
  });

async function readInstagram(account: string) {
  const answer = await fetchJson<{ data: { items: InstagramPost[] } }>(`https://igapi.checkleaked.com/api/user/posts?username=${account}`, {
    headers: { Authorization: `Bearer ${process.env.IGAPI_TOKEN}` },
  });
  return parseInstagram(answer.data.items);
}

/** `lastRead` is the last time the source answered well, for the readers that only ask for what is new. */
export async function readSource(source: SourceConfig, lastRead?: string): Promise<Found[]> {
  switch (source.reader) {
    case 'rss':
      return parseRss(await fetchText(source.url));
    case 'gub':
      return parseGub(await fetchText(source.url), source.url);
    case 'wordpress':
      return parseWordPress(await fetchJson<WordPressPost[]>(source.url));
    case 'asse':
      return parseAsse(await fetchText(source.url));
    case 'pubmed':
      return readPubmed(source.url);
    case 'instagram':
      return readInstagram(source.url);
    case 'parliament':
      return readParliament(source.url, oldestDay(source), lastRead);
    case 'norms':
      return readNorms(source);
    case 'answers':
      return readAnswers(source, lastRead);
    case 'observatorio':
      return parseObservatorio(await fetchText(source.url), source.url);
    case 'push':
      return [];
  }
}

/** The text a reader without a subscription sees, for checking facts. It is never published. */
export function articleText(html: string) {
  const $ = cheerio.load(html);
  for (const node of $('script[type="application/ld+json"]').toArray()) {
    const body = /"articleBody"\s*:\s*("(?:[^"\\]|\\.)*")/.exec($(node).text())?.[1];
    if (body) {
      try {
        const clean = text(JSON.parse(body.replace(/[\n\r\t]/g, ' ')) as string);
        if (clean.length > 300) return clean;
      } catch {
        // A malformed block: the visible paragraphs below are the fallback.
      }
    }
  }
  $('script, style, noscript, nav, header, footer, aside, form, figure').remove();
  // The official gazette prints its texts in `pre` and the day of publication, from which many norms count, in `h5`.
  const best = ['article', '[itemprop="articleBody"]', 'main', 'body']
    .map((selector) =>
      $(selector)
        .first()
        .find('p, li, h2, h3, h5, pre')
        .toArray()
        .map((node) => $(node).text().replace(/\s+/g, ' ').trim()),
    )
    .map((parts) => parts.filter((part) => part.length > 30).join('\n'))
    .find((candidate) => candidate.length > 300);
  return best ?? '';
}

/** The report comes first; the resolution after it "authorises" the access to information, not a medicine. */
const withoutResolution = (answer: string) => {
  const end = answer.search(/\bVISTO:/);
  return end > 300 ? answer.slice(0, end).trim() : answer;
};

/** What the tables in pictures may take of the text of an answer, which gets cut further on. */
const MAX_ROWS_TEXT = 8_000;
/** The text of a PDF, with what its pictures say at the end of their page, and how much was left unread. */
async function reportText({ pages, lost }: PdfContent, wait: boolean) {
  const read = await readPictures(
    pages.flatMap((page) => page.pictures),
    wait,
  );
  let unread = lost + read.unread;
  let room = MAX_ROWS_TEXT;
  let next = 0;
  const parts = pages.flatMap(({ text, pictures: own }, index) => {
    const tables = own.flatMap(() => {
      const rows = read.rows[next++] ?? [];
      const fit = rows.findIndex((row) => (room -= row.length + 1) < 0);
      const shown = fit < 0 ? rows : rows.slice(0, fit);
      unread += rows.length - shown.length;
      return shown.length ? [`[Imagen de la página ${index + 1}, pasada a texto:]\n${shown.join('\n')}\n[Fin de la imagen.]`] : [];
    });
    return [text, ...tables];
  });
  return { text: withoutResolution(parts.filter(Boolean).join('\n')), unread };
}

/**
 * An answer of the ministry: what was asked is on its page, what it said is in the attached PDF, often in a table
 * pasted as a picture.
 */
async function answerText(html: string, base: string, wait: boolean) {
  const $ = cheerio.load(html);
  const asked = $('main .Page-description').first().text().replace(/\s+/g, ' ').trim();
  const files = $('main a.Download')
    .toArray()
    .map((link) => new URL($(link).attr('href') ?? '', base))
    .filter((file) => file.hostname === 'www.gub.uy' && /\.pdf$/i.test(file.pathname));
  if (!files.length) return '';
  // Taking the pictures out is slow, and nobody knows whether there are any before doing it.
  if (!roomForPictures()) throw new NoRoom('tope de imágenes de esta corrida');
  startPictures();
  const notices: string[] = [];
  const answers: string[] = [];
  let unread = 0;
  for (const file of files) {
    const pdf = await readPdf(await fetchBytes(file.href));
    const report = await reportText(pdf, wait);
    unread += report.unread;
    if (pdf.cut) notices.push(pdf.cut);
    answers.push(report.text);
  }
  if (unread) notices.unshift(`[Quedaron partes en imagen sin leer: ${unread}.]`);
  // The notices go first: the end gets cut further on, and a table nobody read must not pass for one that says nothing.
  return [`Pedido: ${asked}`, notices.join('\n'), ...answers].filter(Boolean).join('\n\n');
}

/** The text of an item whose list did not bring it. With `wait` it fails, to be asked again, while its pictures cannot be read. */
export async function readBody(url: string, source?: SourceConfig, wait = true) {
  const html = await fetchText(url);
  switch (source?.reader) {
    case 'answers':
      return answerText(html, url, wait);
    case 'observatorio':
      return observatorioText(html);
    default:
      return articleText(html);
  }
}
