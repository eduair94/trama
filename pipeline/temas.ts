import { setTimeout as sleep } from 'node:timers/promises';
import * as cheerio from 'cheerio';
import type { ArticleSource } from '@/lib/articles';
import { quotesNotIn } from './article-check';
import { check, fromFolder, loadArticles } from './articles';
import { fetchDocument, mapLimit } from './http';
import { pdfText } from './pdf';
import { NCBI } from './readers';

/**
 * For whoever writes a page of /temas:
 *   npm run temas                        checks every file, as GitHub and the server will
 *   npm run temas -- --fuentes <slug>…   also reads each source and looks for its quotes, word for word
 *   npm run temas -- --cargar            puts them in the local database, to look at them with `npm run dev`
 */
/** A quote can be on any page of a guide. */
const PDF_PAGES = 300;
/** Guides of many pages come slowly, and one that does not answer often does a moment later. */
const TIMEOUT = 60_000;
/** PubMed and PMC show their pages to browsers only, and give programs the same record in an address of its own. */
function recordOf(url: string) {
  const [, paper, abstract] =
    /^https:\/\/(?:pmc\.ncbi\.nlm\.nih\.gov\/articles\/PMC(\d+)|pubmed\.ncbi\.nlm\.nih\.gov\/(\d+))\/?$/.exec(url) ?? [];
  if (!paper && !abstract) return undefined;
  return `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?tool=trama&retmode=xml&db=${paper ? 'pmc' : 'pubmed'}&id=${paper ?? abstract}`;
}
/** NCBI answers three times a second to whoever asks without a key. */
let turn: Promise<unknown> = Promise.resolve();
const inTurn = () => (turn = turn.then(() => sleep(400)));
async function textOf(url: string) {
  const record = recordOf(url);
  const read = async () => {
    if (record) await inTurn();
    return fetchDocument(record ?? url, record ? NCBI : {}, TIMEOUT);
  };
  const { bytes, text } = await read().catch(read);
  // Some addresses answer with a PDF without saying so in their name.
  if (new TextDecoder().decode(bytes.slice(0, 5)) === '%PDF-') return pdfText(bytes, PDF_PAGES);
  if (record) return cheerio.load(text(), { xml: true }).root().text();
  const $ = cheerio.load(text());
  $('script, style, noscript').remove();
  return $('body').text();
}
async function problemOf({ id, url, quotes }: ArticleSource) {
  try {
    return quotesNotIn(await textOf(url), quotes).map((quote) => `${id}: la cita «${quote.slice(0, 100)}» no está en ${url}`);
  } catch (error) {
    return [
      `${id}: no se pudo leer ${url} (${(error as Error).message}). Probá más tarde; si no abre, buscá otra: lo que no se puede comprobar no sirve.`,
    ];
  }
}

const args = process.argv.slice(2);
const wanted = args.filter((arg) => !arg.startsWith('--')).map((name) => name.replace(/^.*\//, '').replace(/\.json$/, ''));
const files = fromFolder();
const { articles, problems } = await check(files);
for (const slug of wanted) if (!files.list.some(({ path }) => path === `${slug}.json`)) problems.set(`${slug}.json`, ['no existe']);
if (args.includes('--fuentes'))
  for (const article of articles.filter(({ slug }) => !wanted.length || wanted.includes(slug))) {
    const found = (await mapLimit(article.sources, 4, problemOf)).flat();
    if (found.length) problems.set(`${article.slug}.json`, [...(problems.get(`${article.slug}.json`) ?? []), ...found]);
    else
      console.log(
        `${article.slug}: ${article.sources.flatMap(({ quotes }) => quotes).length} citas comprobadas en ${article.sources.length} fuentes`,
      );
  }
for (const [path, list] of problems) console.log([`${path}:`, ...list.map((problem) => `  - ${problem}`)].join('\n'));
if (args.includes('--cargar')) console.log((await loadArticles(files)).join('\n') || 'nada nuevo');
console.log(`${articles.length} temas, ${problems.size} archivos con problemas`);
if (problems.size) process.exitCode = 1;
