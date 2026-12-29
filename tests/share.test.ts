import { globSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { addressToShare, isPrivate, waysToSend } from '@/lib/share';

test('the address to send keeps what was chosen, and nothing about who sends it', () => {
  expect(addressToShare('https://tramasalud.uy/servicios?tipo=drogas&donde=Salto&donde=Rivera')).toBe(
    'https://tramasalud.uy/servicios?tipo=drogas&donde=Salto&donde=Rivera',
  );
  expect(addressToShare('https://tramasalud.uy/noticias/algo?para=profesionales&fbclid=x1&utm_source=wa#fuentes')).toBe(
    'https://tramasalud.uy/noticias/algo?para=profesionales',
  );
  expect(addressToShare('https://tramasalud.uy/boletin?estado=pendiente')).toBe('https://tramasalud.uy/boletin');
  expect(addressToShare('https://tramasalud.uy/contacto?sobre=%2Fayuda')).toBe('https://tramasalud.uy/contacto');
});

test('a page of one person, or whose address carries a key, is never offered', () => {
  for (const path of [
    '/cuenta',
    '/cuenta/enlace',
    '/admin',
    '/revision',
    '/boletin/confirmar',
    '/boletin/baja',
    '/trabajo/confirmar',
    '/trabajo/baja',
  ])
    expect(isPrivate(path), path).toBe(true);
  for (const path of ['/', '/boletin', '/boletin/2026-12-25', '/ayuda', '/cuentas']) expect(isPrivate(path), path).toBe(false);
});

test('every page that reads a key of the address is private', () => {
  const withKey = globSync('app/**/page.tsx').filter((file) => /\b(oobCode|t\?: string)\b|\bt\?: string/.test(readFileSync(file, 'utf8')));
  const paths = withKey.map((file) => file.replaceAll('\\', '/').replace(/^app|\/page\.tsx$/g, ''));
  expect(paths.length).toBeGreaterThanOrEqual(2);
  expect(paths.filter((path) => !isPrivate(path))).toEqual([]);
});

test('the title and the address reach the message whole', () => {
  const { whatsapp, mail } = waysToSend('¿Qué cambió? 50 % & más', 'https://tramasalud.uy/servicios?tipo=drogas&donde=Salto');
  const message = '¿Qué cambió? 50 % & más\nhttps://tramasalud.uy/servicios?tipo=drogas&donde=Salto';
  expect(new URL(whatsapp).searchParams.get('text')).toBe(message);
  expect(new URL(mail).searchParams.get('body')).toBe(message);
});
