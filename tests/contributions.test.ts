import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, expect, test, vi } from 'vitest';
import { PAGES } from '@/lib/pages';
import { SITE } from '@/lib/site';
import { pageData, WEBSITE_ID } from '@/lib/trail';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { all, db } = await import('@/lib/db');
const { POST } = await import('@/app/api/aportar/route');
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

let visitor = 0;
const send = async (fields: Record<string, string>, ip = `v${++visitor}`) => {
  const response = await POST(
    new Request('https://interno.local/api/aportar', {
      method: 'POST',
      body: new URLSearchParams(fields),
      headers: { 'cf-connecting-ip': ip },
    }),
  );
  return response.headers.get('location');
};
const kept = () => all<{ kind: string; body: string; reply_to: string }>('SELECT kind, body, reply_to FROM messages ORDER BY id');

test('a contribution is kept with what is needed to use it', async () => {
  expect(
    await send({
      tipo: 'trabajo',
      mensaje: 'Falta mi tesis.',
      enlace: 'https://colibri.udelar.edu.uy/1',
      trabajo: 'Enfermería',
      nombre: 'Ana P.',
      correo: 'ana@ejemplo.uy',
    }),
  ).toBe('/profesionales/aportar?estado=enviado&tipo=trabajo');
  expect(await send({ tipo: 'constructor', mensaje: 'Un dato sin tipo.' })).toMatch(/estado=enviado&tipo=otra/);
  expect(kept()).toEqual([
    {
      kind: 'aporte: una tesis o un artículo',
      body: 'Falta mi tesis.\n\nEnlace: https://colibri.udelar.edu.uy/1\nTrabaja en: Enfermería\nQuiere figurar como: Ana P.',
      reply_to: 'ana@ejemplo.uy',
    },
    { kind: 'aporte: otra cosa', body: 'Un dato sin tipo.\n\nNo pidió figurar.', reply_to: '' },
  ]);
});

test('what cannot be used is not kept, and says why', async () => {
  const before = kept().length;
  expect(await send({ tipo: 'tema', mensaje: 'corto' })).toMatch(/estado=mensaje&tipo=tema/);
  expect(await send({ tipo: 'tema', mensaje: 'Un tema que falta.', correo: 'ana' })).toMatch(/estado=correo/);
  // The box no person sees: whoever fills it is told it went well.
  expect(await send({ tipo: 'tema', mensaje: 'Un tema que falta.', sitio: 'x' })).toMatch(/estado=enviado/);
  expect(kept()).toHaveLength(before);
  for (let time = 0; time < 5; time++) await send({ tipo: 'tema', mensaje: 'Un tema que falta.' }, 'uno');
  expect(await send({ tipo: 'tema', mensaje: 'Un tema que falta.' }, 'uno')).toMatch(/estado=limite/);
  expect(kept()).toHaveLength(before + 5);
});

test('the data of a page is what its heading shows', () => {
  const alone = pageData({ path: '/contacto', title: PAGES['/contacto'].title });
  expect(alone['@graph']).toEqual([
    {
      '@type': 'ContactPage',
      '@id': `${SITE.url}/contacto`,
      url: `${SITE.url}/contacto`,
      name: PAGES['/contacto'].title,
      inLanguage: 'es-UY',
      isPartOf: expect.objectContaining({ '@id': WEBSITE_ID }),
    },
  ]);
  const trail = { section: '/trastornos', label: 'Trastornos', path: '/trastornos/toc' } as const;
  const [page, way] = pageData({ path: trail.path, title: 'TOC', trail })['@graph'] as Record<string, unknown>[];
  expect(page!.breadcrumb).toEqual({ '@id': way!['@id'] });
  expect(way!.itemListElement).toHaveLength(2);
  expect(pageData({ path: '/servicios?tipo=drogas', title: 'x' })['@graph'][0]).toMatchObject({ '@type': 'CollectionPage' });
});
