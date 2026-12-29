import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, expect, test, vi } from 'vitest';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { db } = await import('@/lib/db');
const robots = (await import('@/app/robots')).default;
const sitemap = (await import('@/app/sitemap')).default;
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

/** RFC 9309: the longest rule that matches decides, and a tie allows. */
function crawlable(path: string) {
  const { allow, disallow } = robots().rules as { allow: string[]; disallow: string[] };
  const longest = (rules: string[]) =>
    Math.max(
      -1,
      ...rules
        .filter((rule) => new RegExp(`^${rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replaceAll('*', '.*')}`).test(path))
        .map((rule) => rule.length),
    );
  return longest(allow) >= longest(disallow);
}

test('a crawler may read every page of the sitemap', () => {
  const blocked = sitemap()
    .map(({ url }) => new URL(url))
    .map(({ pathname, search }) => pathname + search)
    .filter((path) => !crawlable(path));
  expect(blocked).toEqual([]);
});

test('a crawler does not get lost in mixes of filters', () => {
  for (const path of [
    '/investigacion/trabajos?tema=trauma',
    '/investigacion/trabajos?depto=R%C3%ADo+Negro&grupo=familiares&tema=trauma',
    '/servicios?tipo=drogas&donde=Montevideo',
    '/psiquiatras?depto=Salto&edad=ninos',
    '/contacto?sobre=%2Fservicios%3Ftipo%3Ddrogas',
    '/profesionales/aportar?tipo=trabajo',
    '/trabajo?profesion=psicologia',
    '/admin',
    '/revision',
    '/cuenta',
    '/cuenta/enlace?oobCode=x',
  ])
    expect(crawlable(path), path).toBe(false);
  for (const path of [
    '/investigacion/trabajos',
    '/contacto',
    '/ayuda',
    '/noticias?tema=normas',
    '/noticias?tema=normas&pagina=2',
    '/tratamientos?tipo=medicamento&pagina=2',
  ])
    expect(crawlable(path), path).toBe(true);
});
