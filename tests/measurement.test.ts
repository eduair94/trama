import { existsSync, readdirSync } from 'node:fs';
import { expect, test } from 'vitest';
import { NextRequest } from 'next/server';
import { answerCookies, cameFromPrivate, companies, hasAnswered, mayMeasure, withoutClickIds } from '@/lib/measurement';
import { cameFrom } from '@/lib/requests';
import { SITE } from '@/lib/site';
import { proxy } from '@/proxy';

const HERE = 'https://trama.example';
const may = (address: string) => mayMeasure(address, HERE);

test('the news and the sections are measured, with their filters', () => {
  for (const address of [
    '/',
    '/noticias',
    '/noticias?tema=normas&pagina=2',
    '/noticias/una-nota?para=profesionales',
    '/seguimiento/vilardebo',
  ])
    expect(may(address), address).toBe(true);
  expect(may(`${HERE}/noticias/una-nota?utm_source=whatsapp&fbclid=abc`)).toBe(true);
  expect(may('/boletin/2026-12-25')).toBe(true);
  expect(may('/boletin?estado=pendiente')).toBe(true);
  expect(may('/trabajo')).toBe(true);
  expect(may('/trabajo/psicologa-o-en-salto-3')).toBe(true);
});
test('what tells something about a person is not', () => {
  for (const address of [
    '/ayuda',
    '/servicios',
    '/servicios/alguno',
    '/guia',
    '/ley-de-salud-mental',
    '/adicciones',
    '/adicciones/videojuegos',
    '/trastornos',
    '/trastornos/depresion',
    '/beneficios',
    '/beneficios/con-tu-psiquiatra',
    '/consulta',
    '/familias',
    '/apps',
    '/indice',
    '/apps?para=crisis',
    '/psiquiatras',
    '/psiquiatras/alguien',
    '/tratamientos',
    '/tratamientos/medicamentos',
    '/profesionales/novedades',
    '/profesionales/salud-mental',
    '/contacto?sobre=/ayuda',
    '/revision',
    '/noticias?q=depresion',
    '/noticias?tema=normas&q=litio',
    '/boletin/confirmar?t=clave',
    '/boletin/baja?t=clave',
    '/noticias/una-nota?algo=nuevo',
    '/boletin?estado=confirmada',
    '/boletin?estado=baja',
    '/boletin?estado=vencida',
    '/boletin?estado=pendiente&estado=baja',
    '/trabajo?profesion=psiquiatria&donde=Artigas',
    '/trabajo/publicar',
    '/trabajo/confirmar?t=clave',
    '/trabajo/baja?t=clave',
    'https://otro.example/',
  ])
    expect(may(address), address).toBe(false);
});
test('a section nobody has thought about yet is not measured', () => {
  const decided = [
    'noticias',
    'seguimiento',
    'boletin',
    'datos',
    'profesionales',
    'trabajo',
    'como-trabajamos',
    'correcciones',
    'privacidad',
  ];
  const sections = readdirSync('app', { withFileTypes: true }).filter(
    (entry) => entry.isDirectory() && existsSync(`app/${entry.name}/page.tsx`),
  );
  expect(sections.length).toBeGreaterThan(decided.length);
  expect(
    sections
      .map((entry) => entry.name)
      .filter((name) => may(`/${name}`))
      .sort(),
  ).toEqual(decided.sort());
});
test('a visit that comes from one of those pages is not measured either', () => {
  expect(cameFromPrivate(`${HERE}/noticias?q=litio`, HERE)).toBe(true);
  expect(cameFromPrivate(`${HERE}/boletin?estado=baja`, HERE)).toBe(true);
  expect(cameFromPrivate(`${HERE}/noticias`, HERE)).toBe(false);
  expect(cameFromPrivate('https://www.google.com/', HERE)).toBe(false);
  expect(cameFromPrivate('', HERE)).toBe(false);
});
test('the marks other sites add to a link are not passed on', () => {
  expect(withoutClickIds(`${HERE}/?utm_source=x&fbclid=abc&gclid=d`)).toBe(`${HERE}/?utm_source=x`);
  expect(withoutClickIds(`${HERE}/noticias?tema=a%20b`)).toBe(`${HERE}/noticias?tema=a%20b`);
});
test('a no also ends the cookies a yes had left', () => {
  const tools = { gaId: 'G-ABC123' };
  expect(answerCookies('si', tools)).toEqual(['medicion=si-2; Path=/; Secure; SameSite=Lax; Max-Age=15552000']);
  expect(answerCookies('no', tools).slice(1)).toEqual(['trama_ga=; Path=/; Max-Age=0', 'trama_ga_ABC123=; Path=/; Max-Age=0']);
});
test('the question names only the companies in use', () => {
  expect([companies({}), companies({ gaId: 'G-1' }), companies({ gaId: 'G-1', clarityId: 'x' })]).toEqual([
    '',
    'Google',
    'Google y Microsoft',
  ]);
});
test('pages may reach another site only for a reader who agreed', () => {
  const refusing = new NextRequest(`${HERE}/`, { headers: { cookie: 'medicion=si', 'sec-gpc': '1' } });
  expect(proxy(refusing).headers.getSetCookie()[0]).toMatch(/^medicion=no;/);
  expect(proxy(new NextRequest(`${HERE}/`, { headers: { cookie: 'medicion=si-2' } })).headers.getSetCookie()).toEqual([]);
  const policy = (cookie?: string, more = {}) =>
    proxy(new NextRequest(`${HERE}/`, { headers: { ...(cookie && { cookie }), ...more } })).headers.get('Content-Security-Policy')!;
  for (const cookie of [undefined, 'medicion=no', 'medicion=otra', 'medicion=si']) expect(policy(cookie)).not.toContain('https:');
  expect(policy('medicion=si-2', { 'sec-gpc': '1' })).not.toContain('https:');
  const agreed = policy('medicion=si-2');
  expect(agreed).toMatch(/connect-src 'self' https:\/\/www\.googletagmanager\.com.*clarity\.ms/);
  // Clarity's image leaves Microsoft's advertising cookie.
  expect(agreed.match(/img-src[^;]*/)![0]).not.toContain('clarity');
});
test('a yes given before Microsoft was named is asked again, and a no is not', () => {
  expect([undefined, 'si', 'si-2', 'no'].map(hasAnswered)).toEqual([false, false, true, true]);
});
test('an answer goes back to the page it was given on, never to another site', () => {
  const from = (referer?: string) => cameFrom(new Request('https://interno.local/api/medicion', { headers: referer ? { referer } : {} }));
  expect(from(`${SITE.url}/noticias/una-nota?para=profesionales`)).toBe('/noticias/una-nota?para=profesionales');
  expect([from('https://otro.uy/x'), from(`${SITE.url}//otro.uy`), from('basura'), from()]).toEqual(['/', '/', '/', '/']);
});
