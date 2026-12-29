import { expect, test } from '@playwright/test';
import { PAGES } from '../lib/pages';

/** What a page says to search engines and to whoever shares it, without opening it in a browser. */
const read = (html: string) => {
  const meta = (name: string) => new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`).exec(html)?.[1];
  const data = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(([, text]) => JSON.parse(text!));
  return {
    meta,
    canonical: /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1],
    nodes: data.flatMap((one) => one['@graph'] ?? [one]) as Record<string, unknown>[],
  };
};

test('every page has its image to share and says what it is, with the address it asks to keep', async ({ request, baseURL }) => {
  for (const path of [
    ...Object.keys(PAGES),
    '/servicios?tipo=drogas',
    '/beneficios?tema=transporte',
    '/psiquiatras?depto=Montevideo',
    '/trastornos/ansiedad',
    '/que-hacer/crisis-de-enojo',
  ]) {
    const { meta, canonical, nodes } = read(await (await request.get(path)).text());
    expect.soft(meta('og:image'), path).toMatch(/\/og\/.*\.png/);
    expect.soft(meta('twitter:card'), path).toBe('summary_large_image');
    expect.soft(meta('description')?.length, path).toBeLessThanOrEqual(180);
    const page = nodes.find((node) => node['@id'] === canonical);
    expect.soft(page, path).toMatchObject({ url: canonical, inLanguage: 'es-UY', isPartOf: { '@id': `${baseURL}/#web` } });
    expect.soft(page?.['@type'], path).toMatch(/Page$/);
  }
});

test('what is not for search engines still has an image, and no data', async ({ request }) => {
  for (const path of ['/no-existe', '/admin', '/boletin/confirmar?t=x', '/trabajo/baja?t=x']) {
    const { meta, nodes } = read(await (await request.get(path)).text());
    expect.soft(meta('og:image'), path).toMatch(/\/og\/.*\.png/);
    expect.soft(nodes, path).toEqual([]);
  }
});
