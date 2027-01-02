import { readFileSync, writeFileSync } from 'node:fs';
import { addDays, today } from '@/lib/dates';
import { CON_LA_TUYA, MEDLINE, medlineUrl, type Bought, type MedicinePages } from '@/lib/medicine-pages';
import { fetchJson, fetchText } from './http';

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
  priceUnits?: { currency: string; unitName: string; n: number; p50: number }[];
}
export function boughtFrom(code: string, product: Product): Bought {
  const price = product.priceUnits
    ?.filter(({ currency, n }) => currency === 'UYU' && n >= ENOUGH)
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

/** A few at a time: nobody's site has to notice. */
async function each<Item, Result>(items: Item[], work: (item: Item) => Promise<Result>) {
  const results: Result[] = [];
  for (let at = 0; at < items.length; at += TOGETHER) results.push(...(await Promise.all(items.slice(at, at + TOGETHER).map(work))));
  return results;
}

export async function medicines() {
  const known = JSON.parse(readFileSync(FILE, 'utf8')) as MedicinePages;
  const lines: string[] = [];
  if (known.readOn < addDays(today(), -OLD_DAYS))
    lines.push(`REVISAR ${FILE}: las compras son del ${known.readOn}. Corré el trabajo medicines y guardá el archivo`);

  const letters = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  const index = new Map(
    (await each(letters, (letter) => fetchText(`${MEDLINE}/drug_${letter}a.html`))).flatMap((html) => [...pagesIn(html)]),
  );
  for (const [slug, page] of Object.entries(known.medline)) {
    // A supplement is in another index: it is enough that its page says the name.
    const title = page.id.startsWith('a')
      ? index.get(page.id)
      : (await fetchText(medlineUrl(page)).catch(() => '')).includes(page.title)
        ? page.title
        : undefined;
    if (title !== page.title)
      lines.push(`REVISAR ${slug}: ${medlineUrl(page)} ${title ? `ahora se llama «${title}»` : 'ya no está'}. Corregilo en ${FILE}`);
  }

  const bought = await each(Object.entries(known.bought), async ([slug, { code }]) => {
    const { data } = await fetchJson<{ data: Product }>(`${CON_LA_TUYA}/api/analytics/products/${code}`);
    return [slug, boughtFrom(code, data)] as const;
  });
  writeFileSync(FILE, `${JSON.stringify({ ...known, readOn: today(), bought: Object.fromEntries(bought) }, null, 2)}\n`);
  return [...lines, `${Object.keys(known.medline).length} páginas de MedlinePlus miradas, compras de ${bought.length} medicamentos leídas`];
}
