import { describe, expect, test } from 'vitest';
import { CHECKED_ON, SITES } from '@/content/sites';
import { addressOf, filtersFrom, findSites, originKeys, placeOf, useKeys } from '@/lib/sites';
import { harmfulWords } from '@/pipeline/check';

describe('sites', () => {
  test('each one once, and every use and every part has at least one', () => {
    expect(CHECKED_ON).toMatch(/^\d{4}-\d\d-\d\d$/);
    for (const key of ['slug', 'name', 'url'] as const) expect(new Set(SITES.map((site) => site[key])).size, key).toBe(SITES.length);
    for (const para of useKeys) expect(findSites({ para }).length, para).toBeGreaterThan(0);
    for (const cuales of originKeys) expect(findSites({ cuales }).length, cuales).toBeGreaterThan(0);
  });
  test.each(SITES.map((site) => [site.name, site] as const))('%s', (_, site) => {
    expect(site.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    // The page uses the names of its parts as addresses too.
    expect([...originKeys, 'buscar'] as string[]).not.toContain(site.slug);
    expect(site.uses.length).toBeGreaterThan(0);
    const links = [site.url, ...(site.sources ?? []).map((source) => source.url)];
    expect(links.filter((url) => !/^https:\/\/\S+$/.test(url))).toEqual([]);
    expect(new Set(links).size).toBe(links.length);
    expect(site.summary).toMatch(/\.$/);
    // The page writes the full stop after it.
    expect(site.maker).not.toMatch(/\.$/);
    const text = [site.name, site.summary, site.maker, site.note ?? ''];
    expect(text.filter((line) => /[—–!¡]/.test(line))).toEqual([]);
    // The check looks for harmful words only in a text about suicide: the title makes this one such a text.
    expect(
      harmfulWords({ title: 'Sobre el suicidio', summary: '', plain: text, pro: [], unknowns: [], disagreement: '', claims: [] }),
    ).toEqual([]);
  });
  test('the filters add up, and an unknown value is no filter', () => {
    expect(filtersFrom({ para: 'datos', cuales: 'ingles' })).toEqual({ para: 'datos', cuales: 'ingles' });
    expect(filtersFrom({ para: 'constructor', cuales: ['marciana'] })).toEqual({});
    expect(findSites({ cuales: ['oficial', 'uruguay'] })).toHaveLength(
      findSites({ cuales: 'oficial' }).length + findSites({ cuales: 'uruguay' }).length,
    );
    expect(addressOf({ para: 'datos', cuales: 'ingles' })).toBe('/recursos?para=datos&cuales=ingles');
    expect(findSites({})).toHaveLength(SITES.length);
    expect(findSites({ para: 'redes', cuales: 'uruguay' }).map((site) => site.slug)).toEqual(['sociedad-de-psiquiatria-del-uruguay']);
  });
  test('the link says where it goes', () => {
    const named = Object.fromEntries(SITES.map((site) => [site.slug, placeOf(site)]));
    expect(named['portal-salud-mental']).toBe('gub.uy/salud-mental');
    expect(named.medlineplus).toBe('medlineplus.gov');
  });
});
