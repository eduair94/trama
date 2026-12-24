import { expect, test } from 'vitest';
import { isOwnForm, sameSecret, tooMany } from '@/lib/requests';
import { SITE } from '@/lib/site';

const request = (headers: Record<string, string> = {}) => new Request('https://interno.local/api/x', { method: 'POST', headers });

test('a form of another site is refused', () => {
  expect(isOwnForm(request({ origin: SITE.url, 'sec-fetch-site': 'same-origin' }))).toBe(true);
  expect(isOwnForm(request({ origin: 'https://otro.uy' }))).toBe(false);
  expect(isOwnForm(request({ 'sec-fetch-site': 'cross-site' }))).toBe(false);
});
test('without a configured secret nothing matches, not even an empty one', () => {
  const secret = 'x'.repeat(32);
  expect(sameSecret(secret, secret)).toBe(true);
  expect(sameSecret('otra', secret)).toBe(false);
  expect(sameSecret('', undefined)).toBe(false);
  expect(sameSecret('corta', 'corta')).toBe(false);
});
test('tries are counted per visitor', () => {
  const from = (ip: string) => tooMany(request({ 'cf-connecting-ip': ip }), 'prueba', 2);
  expect([from('1'), from('1'), from('1'), from('2')]).toEqual([false, false, true, false]);
});
