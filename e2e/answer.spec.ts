import { expect, test, type Page } from '@playwright/test';
import { cards, choose } from './directory';
import { visit } from './ready';

/** With scroll bars that take room, as in Windows: there a window over the page holds it in another way. */
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } });

const topOf = (page: Page) => page.locator('#lista').evaluate((node) => Math.round(node.getBoundingClientRect().top));

test('a search from far down the list goes up to its answer', async ({ page }) => {
  await visit(page, '/psiquiatras');
  await page.getByRole('link', { name: /^Mostrar 24 más/ }).click();
  await expect(cards(page)).toHaveCount(48);
  await cards(page).nth(40).scrollIntoViewIfNeeded();
  expect(await topOf(page)).toBeLessThan(-500);
  await page.getByLabel('Nombre, apellido o ciudad').pressSequentially('tamara', { delay: 20 });
  await expect(cards(page).first()).toContainText('Tamara');
  await expect(page.locator('#lista')).toBeInViewport();
  await expect(cards(page).first()).toBeInViewport();
  // Under the header, not behind it.
  expect(await topOf(page)).toBeGreaterThan(59);
});

test('a question answered from far down goes up too, also when its answer was already known', async ({ page }) => {
  await visit(page, '/psiquiatras');
  for (const time of ['new', 'known']) {
    await page.getByRole('link', { name: /^Mostrar 24 más/ }).click();
    await expect(cards(page)).toHaveCount(48);
    await cards(page).nth(40).scrollIntoViewIfNeeded();
    await choose(page, 'Colonia');
    await expect(page.locator('#lista'), time).toHaveText(/en Colonia$/);
    // Still there once everything has settled.
    await page.waitForTimeout(400);
    await expect(page.locator('#lista'), time).toBeInViewport();
    await expect(cards(page).first(), time).toBeInViewport();
    await page.getByRole('link', { name: 'Quitar filtros' }).click();
    await expect(cards(page)).toHaveCount(24);
  }
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true });

  test('the box stays in sight while the reader types, and to send it shows the answer', async ({ page }) => {
    await visit(page, '/psiquiatras');
    const box = page.getByLabel('Nombre, apellido o ciudad');
    await box.tap();
    const before = await page.evaluate(() => window.scrollY);
    await box.pressSequentially('tamara', { delay: 20 });
    await expect(cards(page).first()).toContainText('Tamara');
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
    // Nothing new to ask for: the answer was already there, further down.
    await box.press('Enter');
    await expect.poll(() => topOf(page)).toBeLessThan(664 / 2);
    await expect(cards(page).first()).toBeInViewport({ ratio: 1 });
    await expect(box).not.toBeFocused();

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await choose(page, 'Montevideo');
    await expect(page).toHaveURL(/depto=Montevideo&q=tamara$/);
    await expect.poll(() => topOf(page)).toBeLessThan(664 / 2);
    await expect(cards(page).first()).toBeInViewport({ ratio: 1 });
  });
});
