import { readFileSync, writeFileSync } from 'node:fs';
import { addDays, today } from '@/lib/dates';
import { CON_LA_TUYA, MEDLINE, medlineUrl, type Bought, type MedicinePages } from '@/lib/medicine-pages';
import { MEDICINES } from '@/content/medicines';
import { NOVELTIES } from '@/content/novelties';
import { fetchJson, fetchText, mapLimit, patiently } from './http';

/*
 * Keeps `content/medicine-pages.json`: looks that every medicine still has its page in MedlinePlus, under the same name,
 * and reads again what the State bought of each one. `.github/workflows/references.yml` runs it every week. A line that
 * starts with REVISAR turns that run red, until somebody does what it says.
 */
const FILE = 'content/medicine-pages.json';
/** After this time the prices of the site are old: somebody has to run the job and commit the file. */
const OLD_DAYS = 180;
/** With fewer purchases than this, the one in the middle says nothing. */
const ENOUGH = 5;
/** Nor when the cheapest quarter and the dearest are this many times apart: two forms were noted as one. */
const APART = 10;
/** How many pages at a time: nobody's site has to notice. */
const TOGETHER = 6;

/** The pages that the index of MedlinePlus has under one letter, by their id. */
export const pagesIn = (html: string) =>
  new Map([...html.matchAll(/href="[^"]*?meds\/(a\d+)-es\.html"[^>]*>([^<]+)</g)].map(([, id, title]) => [id!, title!.trim()]));

interface Product {
  canonicalName: string;
  lineCount: number;
  buyerCount: number;
  firstYear: number;
  lastYear: number;
  priceUnits?: { currency: string; unitName: string; n: number; p25: number; p50: number; p75: number }[];
}
export function boughtFrom(code: string, product: Product): Bought {
  const price = product.priceUnits
    ?.filter(({ currency, n, p25, p75 }) => currency === 'UYU' && n >= ENOUGH && p75 <= p25 * APART)
    .reduce<{ unitName: string; n: number; p50: number } | undefined>((most, one) => (most && most.n >= one.n ? most : one), undefined);
  return {
    code,
    name: product.canonicalName,
    times: product.lineCount,
    buyers: product.buyerCount,
    from: product.firstYear,
    to: product.lastYear,
    ...(price && { price: { middle: Math.round(price.p50 * 100) / 100, unit: price.unitName.replace(/\s*\(.*$/, ''), of: price.n } }),
  };
}

interface Listed {
  code: string;
  canonicalName: string;
  lineCount: number;
  isService?: boolean;
}
const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
/** The product bought most often of the ones that are this medicine: not a test of it, a sample for a laboratory, nor what is for animals. */
export const mostOften = (name: string, products: Listed[]) =>
  products
    .filter(
      ({ canonicalName, isService }) =>
        !isService &&
        !/veterinari|^estandar/i.test(canonicalName) &&
        new RegExp(`(?<![a-z])${plain(name)}(?![a-z])`).test(plain(canonicalName)),
    )
    .reduce<Listed | undefined>((most, one) => (most && most.lineCount >= one.lineCount ? most : one), undefined);

/** The ones that the catalogue of the State has under another name. */
const LISTED: Record<string, string> = {
  periciazina: 'propericiazina',
  'valproato-y-divalproato': 'divalproatos',
  'nicotina-en-parches-o-chicles': 'nicotina',
};
const API = `${CON_LA_TUYA}/api/analytics/products`;
const ask = <T>(url: string) => patiently(() => fetchJson<{ data: T }>(url)).then(({ data }) => data);

/** Every medicine with its page, and what to do about the ones that changed. */
async function pagesToCheck(known: MedicinePages) {
  const indexes = await mapLimit(Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ'), TOGETHER, (letter) =>
    patiently(() => fetchText(`${MEDLINE}/drug_${letter}a.html`)),
  );
  const index = new Map(indexes.flatMap((html) => [...pagesIn(html)]));
  const pages = [
    ...Object.entries(known.medline).map(([slug, page]) => ({ slug, page, file: FILE })),
    ...NOVELTIES.flatMap(({ slug, medline }) => (medline ? [{ slug, page: medline, file: 'content/novelties.ts' }] : [])),
  ];
  const lines: string[] = [];
  for (const { slug, page, file } of pages) {
    // A supplement is in another index: it is enough that its page says the name.
    const title = page.id.startsWith('a')
      ? index.get(page.id)
      : (await patiently(() => fetchText(medlineUrl(page))).catch(() => '')).includes(page.title)
        ? page.title
        : undefined;
    if (title !== page.title)
      lines.push(`REVISAR ${slug}: ${medlineUrl(page)} ${title ? `ahora se llama «${title}»` : 'ya no está'}. Corregilo en ${file}`);
  }
  return [...lines, `${pages.length} páginas de MedlinePlus miradas`];
}

/** What was bought of each one, and the products that somebody has to add by their number. */
async function purchases(known: MedicinePages) {
  const bought = await mapLimit(
    Object.entries(known.bought),
    TOGETHER,
    async ([slug, { code }]) => [slug, boughtFrom(code, await ask<Product>(`${API}/${code}`))] as const,
  );
  const own = new Map(bought);
  const better = await mapLimit(MEDICINES, TOGETHER, async ({ slug, name: ours }) => {
    const name = LISTED[slug] ?? ours;
    const { products } = await ask<{ products: Listed[] }>(`${API}?search=${encodeURIComponent(plain(name))}&limit=50`);
    const most = mostOften(name, products);
    return most && most.lineCount > (own.get(slug)?.times ?? 0)
      ? [`REVISAR ${slug}: lo que más se compra es «${most.canonicalName}», ${most.code}. Ponelo en ${FILE} y corré medicines otra vez`]
      : [];
  });
  return { bought: Object.fromEntries(bought), lines: [...better.flat(), `compras de ${bought.length} medicamentos leídas`] };
}

export async function medicines() {
  const known = JSON.parse(readFileSync(FILE, 'utf8')) as MedicinePages;
  const lines = await pagesToCheck(known).catch((error: unknown) => [
    `REVISAR MedlinePlus no contestó (${String(error)}). Corré el trabajo medicines más tarde. Si sigue, mirá si cambió ${MEDLINE}`,
  ]);
  try {
    const { bought, lines: found } = await purchases(known);
    writeFileSync(FILE, `${JSON.stringify({ ...known, readOn: today(), bought }, null, 2)}\n`);
    lines.push(...found);
  } catch (error) {
    // The purchases stay as they were: the age below says when that is too long.
    lines.push(`Con la tuya no contestó (${String(error)}): las compras quedan como estaban`);
  }
  if (known.readOn < addDays(today(), -OLD_DAYS))
    lines.push(`REVISAR ${FILE}: las compras son del ${known.readOn}. Corré el trabajo medicines y guardá el archivo`);
  return lines;
}
