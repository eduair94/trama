import { expect, test, type Locator, type Page } from '@playwright/test';
import { visit } from './ready';

/** What opens over the page on a phone, under a finger. */
const PHONE = { width: 390, height: 780 };
test.use({ viewport: PHONE, hasTouch: true, isMobile: true, contextOptions: { reducedMotion: 'no-preference' } });

const department = (page: Page) => page.locator('main .picker').filter({ hasText: /^Departamento / });
const topOf = async (node: Locator) => Math.round((await node.boundingBox())!.y);

/** A finger that goes from one place to another in a quarter of a second. */
async function drag(page: Page, from: [number, number], to: [number, number]) {
  const finger = await page.context().newCDPSession(page);
  const touch = (type: string, points: [number, number][]) =>
    finger.send('Input.dispatchTouchEvent', { type: type as 'touchStart', touchPoints: points.map(([x, y]) => ({ x, y })) });
  await touch('touchStart', [from]);
  for (let step = 1; step <= 12; step++) {
    await touch('touchMove', [[from[0] + ((to[0] - from[0]) * step) / 12, from[1] + ((to[1] - from[1]) * step) / 12]]);
    await page.waitForTimeout(20);
  }
  await touch('touchEnd', []);
}

test('a long question goes over the header, and the page behind is out of focus', async ({ page }) => {
  await visit(page, '/psiquiatras');
  await department(page).tap();
  const sheet = page.getByRole('dialog', { name: 'Departamento' });
  await expect.poll(() => topOf(sheet)).toBe(28);
  expect((await page.getByRole('banner', { includeHidden: true }).boundingBox())!.height).toBeGreaterThan(50);
  const onTop = await page.evaluate(() =>
    [10, 40].map((y) => document.elementFromPoint(195, y)!.closest('header, .veil, .sheet, .fixed')!.className),
  );
  expect(onTop.join(' ')).not.toContain('sticky');
  expect(await page.locator('.veil').evaluate((node) => getComputedStyle(node).backdropFilter)).toContain('blur');
});

test('opened with a finger, neither the keyboard nor a ring around a button comes up', async ({ page }) => {
  await visit(page, '/psiquiatras');
  await department(page).tap();
  await expect(page.getByRole('dialog', { name: 'Departamento' })).toBeFocused();
  await expect(page.locator(':focus-visible:is(button, input)')).toHaveCount(0);
});

test('a finger takes the sheet away downwards, and nothing is chosen', async ({ page }) => {
  await visit(page, '/psiquiatras');
  await department(page).tap();
  const sheet = page.getByRole('dialog', { name: 'Departamento' });
  await expect.poll(() => topOf(sheet)).toBe(28);
  await sheet.getByRole('checkbox', { name: /Colonia/ }).tap();
  await drag(page, [190, 50], [190, 560]);
  await expect(sheet).toBeHidden();
  await expect(department(page)).toHaveText('Departamento Todo el país');
  await expect(page).toHaveURL(/\/psiquiatras$/);
});

test('the answers of a sheet move under the finger without closing it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await visit(page, '/psiquiatras');
  await department(page).tap();
  const sheet = page.getByRole('dialog', { name: 'Departamento' });
  await expect.poll(() => topOf(sheet)).toBe(28);
  const answers = sheet.locator('[data-answers]');
  await drag(page, [190, 460], [190, 220]);
  await expect.poll(() => answers.evaluate((list) => list.scrollTop)).toBeGreaterThan(60);
  await drag(page, [190, 300], [190, 330]);
  await expect(sheet).toBeVisible();
  expect(await topOf(sheet)).toBe(28);
});

test('a finger takes the menu away to its side', async ({ page }) => {
  await visit(page, '/noticias');
  await page.getByRole('button', { name: 'Menú' }).tap();
  const menu = page.getByRole('dialog', { name: 'Menú' });
  await expect.poll(async () => (await menu.boundingBox())!.x).toBe(0);
  await drag(page, [280, 600], [20, 600]);
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/\/noticias$/);
});

test('what is chosen comes in and goes out little by little', async ({ page }) => {
  await visit(page, '/psiquiatras?depto=Colonia&depto=Montevideo');
  // What moves them comes after the page.
  await page.waitForLoadState('networkidle');
  const list = page.getByRole('list', { name: 'Elegido' });
  await expect(list.getByRole('listitem')).toHaveCount(3);
  const heights = await list.evaluate(async (node) => {
    const around = node.parentElement!;
    const seen = new Set<number>();
    [...node.querySelectorAll('a')].at(-1)!.click();
    for (let frame = 0; frame < 90 && around.isConnected; frame++) {
      seen.add(Math.round(around.getBoundingClientRect().height));
      await new Promise(requestAnimationFrame);
    }
    return [...seen];
  });
  expect(heights.length).toBeGreaterThan(4);
  await expect(list).toHaveCount(0);
});

test('without what moves them, new cards and what is chosen are in sight all the same', async ({ page }) => {
  // Whatever the page asks for by itself later on, as the engine of the movement.
  const html = await (await page.request.get('/psiquiatras')).text();
  let blocked = 0;
  await page.route('**/_next/static/**/*.js*', (route) => {
    const file = new URL(route.request().url()).pathname.split('/').at(-1)!;
    if (html.includes(file)) return route.continue();
    blocked++;
    return route.abort();
  });
  await visit(page, '/psiquiatras');
  await department(page).tap();
  const sheet = page.getByRole('dialog', { name: 'Departamento' });
  await sheet.getByRole('checkbox', { name: /Colonia/ }).tap();
  await sheet.getByRole('button', { name: 'Ver resultados' }).tap();
  await expect(page.getByRole('heading', { name: '12 psiquiatras en Colonia' })).toBeVisible();
  // Until it is gone, the sheet gives the focus back to what opened it.
  await expect(sheet).toHaveCount(0);
  expect(blocked).toBeGreaterThan(0);
  const cards = page.locator('#lista ~ ul > li');
  await expect(cards).toHaveCount(12);
  expect(new Set(await cards.evaluateAll((all) => all.map((card) => getComputedStyle(card).opacity)))).toEqual(new Set(['1']));
  const all = page.getByRole('link', { name: 'Quitar filtros' });
  await expect(all).toBeVisible();
  expect(await all.evaluate((link) => Math.round(link.closest('ul')!.parentElement!.getBoundingClientRect().height))).toBeGreaterThan(44);
  await all.tap();
  await expect(cards).toHaveCount(24);
  await expect(page.locator('main .picker').first()).toBeFocused();
});
