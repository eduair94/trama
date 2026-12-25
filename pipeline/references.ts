import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import * as cheerio from 'cheerio';
import { ARTICLES, REGISTER } from '@/content/treatments';
import { fetchText } from './http';

/*
 * Watches what a person wrote by hand for /tratamientos: the articles its explanations rest on, and the ministry's
 * online register, which answered nobody in December 2026. `.github/workflows/references.yml` runs it every week. A line
 * that starts with REVISAR turns that run red, until somebody does what it says.
 */
const FILE = 'content/references.json';

/** An article as the official gazette has it in force, with the notes that say who changed it. */
export function articleInForce(html: string) {
  const $ = cheerio.load(html);
  const title = $('h4.resultado').first();
  return [title, ...title.nextAll('pre').toArray()]
    .map((node) => $(node).text().replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

export function compare(known: Record<string, string>, read: Record<string, string | undefined>) {
  return Object.entries(read).flatMap(([url, text]) => {
    if (!text) return [`REVISAR ${url}: no se pudo leer el artículo`];
    if (!known[url]) return [`REVISAR ${url}: es la primera lectura, falta guardar content/references.json`];
    return known[url] === text
      ? []
      : [`REVISAR ${url}: cambió. Leelo, corregí lo que haga falta en content/treatments.ts y guardá content/references.json`];
  });
}

/** The search, not a page that says it is being repaired. */
export const isSearch = (html: string) => /<(?:input|select)\b/i.test(html) && /principio|medicamento|especialidad/i.test(html);

const TRIES = 3;
async function read(url: string) {
  for (let attempt = 1; attempt <= TRIES; attempt++) {
    try {
      return await fetchText(url);
    } catch {
      if (attempt < TRIES) await new Promise((resolve) => setTimeout(resolve, attempt * 5_000));
    }
  }
  return undefined;
}

export async function references() {
  const known = existsSync(FILE) ? (JSON.parse(readFileSync(FILE, 'utf8')) as Record<string, string>) : {};
  const found: Record<string, string | undefined> = {};
  for (const url of ARTICLES) {
    const html = await read(url);
    found[url] = html && articleInForce(html);
  }
  const register = await read(REGISTER.url);
  // An article that did not come keeps the text it had.
  writeFileSync(FILE, `${JSON.stringify(Object.fromEntries(ARTICLES.map((url) => [url, found[url] || known[url] || ''])), null, 2)}\n`);
  return [
    ...compare(known, found),
    register && isSearch(register)
      ? `REVISAR ${REGISTER.url}: el buscador del MSP volvió a responder. Se puede leer como una fuente más (lib/sources.ts)`
      : 'el buscador de medicamentos del MSP no responde desde esta máquina',
    `${ARTICLES.length} artículos leídos`,
  ];
}
