import { afterEach, beforeEach, expect, it, test, vi } from 'vitest';
import { pageOf, pressedLink } from '@/lib/pressed';

/** Only what `pressedLink` asks of the page. */
class FakeElement {
  constructor(readonly attributes: Record<string, string>) {}
  closest = () => this;
  getAttribute = (name: string) => this.attributes[name] ?? null;
  hasAttribute = (name: string) => name in this.attributes;
}
const click = (attributes: Record<string, string>, more = {}) =>
  pressedLink({ type: 'click', button: 0, target: new FakeElement(attributes), ...more } as unknown as Event);

beforeEach(() => {
  vi.stubGlobal('Element', FakeElement);
  vi.stubGlobal('window', { location: { href: 'https://tramasalud.uy/noticias' } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('a link is understood in a browser without URL.parse (Safari before 18)', () => {
  vi.spyOn(URL, 'parse').mockImplementation(() => {
    throw new TypeError('URL.parse is not a function');
  });
  expect(click({ href: '/ayuda' })).toMatchObject({ leaves: true, to: { href: 'https://tramasalud.uy/ayuda' } });
});
test('a new tab and a file do not leave the page, and an address that is none is no link', () => {
  expect(click({ href: '/ayuda' }, { ctrlKey: true })?.leaves).toBe(false);
  expect(click({ href: '/ayuda', target: '_blank' })?.leaves).toBe(false);
  expect(click({ href: '/feed.csv', download: '' })?.leaves).toBe(false);
  expect(click({ href: 'https://[mal' })).toBeUndefined();
});

const HERE = 'https://tramasalud.uy';

it('knows the same page by any of its addresses', () => {
  const page = pageOf(new URL(`${HERE}/noticias?q=a+b`));
  expect(pageOf(new URL(`${HERE}/noticias?q=a%20b#lista`))).toBe(page);
  expect(pageOf(new URL(`${HERE}/noticias?q=a+b&fbclid=x`))).toBe(page);
  expect(pageOf(new URL(`${HERE}/noticias`))).not.toBe(page);
  expect(pageOf(new URL(`${HERE}/noticias?fbclid=x`))).toBe(pageOf(new URL(`${HERE}/noticias`)));
});
