import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { sideways } from './sideways';

const PAGE = '/servicios/sanatorio-villa-carmen';
const windowOf = (page: Page) => page.getByRole('dialog', { name: 'Fotos' });
const links = (page: Page) => page.getByRole('link', { name: /^Ampliar la foto/ });
const button = (page: Page, name: string) => windowOf(page).getByRole('button', { name });
const count = (page: Page, text: string) => expect(windowOf(page).getByText(text, { exact: true })).toBeVisible();
/** The one in sight. */
const shown = (page: Page) => windowOf(page).locator('img:not([aria-hidden])');
const width = async (page: Page) => (await shown(page).boundingBox())!.width;
async function open(page: Page, at = 0) {
  await page.goto(PAGE);
  await page.waitForLoadState('networkidle');
  await links(page).nth(at).click();
  await expect(shown(page)).toBeVisible();
}
/** Drags the picture to a side, as a finger does. */
async function drag(page: Page, by: number) {
  const box = (await shown(page).boundingBox())!;
  const [x, y] = [195, box.y + box.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + by, y, { steps: 5 });
  await page.mouse.up();
}

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 }, hasTouch: true });

  test('a picture opens over the whole window, and the next one comes with a finger or a button', async ({ page }) => {
    await open(page);
    expect(await windowOf(page).boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 664 });
    // The page behind the window is not there for who listens.
    const total = await page.locator('main a[href^="/fotos/"]').count();
    await count(page, `Foto 1 de ${total}`);
    const first = await shown(page).getAttribute('alt');
    await drag(page, -120);
    await count(page, `Foto 2 de ${total}`);
    expect(await shown(page).getAttribute('alt')).not.toBe(first);
    // A little is not enough to leave it, and before the first one there is none.
    await drag(page, 25);
    await count(page, `Foto 2 de ${total}`);
    await button(page, 'Foto anterior').click();
    await drag(page, 120);
    await count(page, `Foto 1 de ${total}`);
    await expect(button(page, 'Foto anterior')).toHaveAttribute('aria-disabled', 'true');
  });

  test('it comes closer, and then a finger moves it instead of changing it', async ({ page }) => {
    await open(page);
    const whole = await width(page);
    await button(page, 'Acercar').click();
    await expect.poll(() => width(page)).toBeGreaterThan(whole * 1.5);
    const before = (await shown(page).boundingBox())!;
    await drag(page, -60);
    await expect.poll(async () => Math.round((await shown(page).boundingBox())!.x - before.x)).toBe(-60);
    await expect(windowOf(page).getByText(/^Foto 1 de/)).toBeVisible();
    await shown(page).dblclick({ position: { x: 200, y: 100 } });
    await expect.poll(() => width(page)).toBeCloseTo(whole, 0);
    await shown(page).dblclick();
    await expect.poll(() => width(page)).toBeGreaterThan(whole * 2);
  });

  test('back closes it and stays on the page', async ({ page }) => {
    await open(page);
    await page.goBack();
    await expect(windowOf(page)).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
  });

  test('two phones share a line', async ({ page }) => {
    await page.goto(PAGE);
    const [one, two] = await page.getByRole('main').locator('ul a[href^="tel:"]').all();
    const [first, second] = [(await one!.boundingBox())!, (await two!.boundingBox())!];
    expect(second.y).toBe(first.y);
    expect(second.x).toBeGreaterThan(first.x + first.width);
  });
});

for (const [name, size, colorScheme] of [
  ['a phone', { width: 390, height: 664 }, 'dark'],
  ['the narrowest', { width: 320, height: 568 }, 'light'],
  ['a wide screen', { width: 1440, height: 900 }, 'light'],
] as const)
  test(`the keyboard goes through them, and nothing is out of place on ${name}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await open(page);
    await page.keyboard.press('ArrowRight');
    await expect(windowOf(page).getByText(/^Foto 2 de/)).toBeVisible();
    expect((await new AxeBuilder({ page }).include('[role=dialog]').analyze()).violations).toEqual([]);
    // The pictures at the sides wait out of sight, on purpose.
    expect(await page.evaluate(sideways, '[role=dialog] > div > :not([data-stage])')).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(windowOf(page)).toBeHidden();
    await expect(links(page).nth(1)).toBeFocused();
  });

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a picture leads to the large one', async ({ page }) => {
    await page.goto(PAGE);
    await expect(links(page).first()).toHaveAttribute('href', /^\/fotos\/.+-960\.webp$/);
  });
});
