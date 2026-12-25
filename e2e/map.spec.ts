import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { sideways } from './sideways';

const PAGE = '/psiquiatras/mapa';
const windowOf = (page: Page) => page.getByRole('dialog', { name: 'Mapa de psiquiatras por departamento' });
const shape = (page: Page, name: string) => windowOf(page).locator(`use[data-place="${name}"]`);
const boxOf = async (page: Page, name: string) => (await shape(page, name).boundingBox())!;
const list = (page: Page) => windowOf(page).getByLabel('Departamento', { exact: true });
/** Where its shape is: over it there are its letters, which answer too. */
const tap = async (page: Page, name: string) => {
  const box = await boxOf(page, name);
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
};
async function open(page: Page) {
  await page.goto(PAGE);
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Ver el mapa en pantalla completa' }).click();
  await expect(shape(page, 'Colonia')).toBeVisible();
}

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true });

  test('the map takes the whole window, with the names and how to use it', async ({ page }) => {
    await open(page);
    expect(await windowOf(page).boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 664 });
    for (const name of ['Artigas', 'Tacuarembó', 'Montevideo'])
      await expect(windowOf(page).locator('text', { hasText: name })).toBeInViewport();
    await expect(windowOf(page).getByText('Mové el mapa con un dedo')).toBeVisible();
    await windowOf(page).getByText('Cómo se usa el mapa').tap();
    await expect(windowOf(page).getByText('Dos dedos, o + y −:')).toBeVisible();
    await windowOf(page).getByText('Cómo se usa el mapa').tap();
    await expect(windowOf(page).getByText('La rueda, o + y −:')).toBeHidden();
    // The whole country is in sight, over the panel.
    const [north, east] = [await boxOf(page, 'Artigas'), await boxOf(page, 'Rocha')];
    expect(north.y).toBeGreaterThan(60);
    expect(east.x + east.width).toBeLessThan(390);
  });

  test('a tap says what we know of a department, and its list opens', async ({ page }) => {
    await open(page);
    await tap(page, 'Flores');
    await expect(windowOf(page).getByRole('heading', { name: 'Flores' })).toBeVisible();
    await expect(windowOf(page).getByText('No quiere decir que no haya psiquiatras')).toBeVisible();
    const before = await boxOf(page, 'Colonia');
    await tap(page, 'Colonia');
    await expect(windowOf(page).getByText(/^\d+ psiquiatras, [\d,]+ cada 100\.000 habitantes/)).toBeVisible();
    await expect(list(page)).toHaveValue('Colonia');
    // The map does not jump under the finger.
    expect(Math.abs((await boxOf(page, 'Colonia')).y - before.y)).toBeLessThan(25);
    await windowOf(page).getByRole('link', { name: 'Ver quiénes son' }).tap();
    await expect(page).toHaveURL(/\/psiquiatras\?depto=Colonia$/);
    await expect(page.getByRole('heading', { name: /en Colonia$/ })).toBeVisible();
    // One step back is the page of the map, with nothing over it.
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
    await expect(windowOf(page)).toBeHidden();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('¿Alcanzan');
  });

  test('back closes it and stays on the page, and closing it leaves nothing to go back through', async ({ page }) => {
    await page.goto('/psiquiatras');
    await page.waitForLoadState('networkidle');
    await page.getByRole('main').getByRole('link', { name: /^Mapa/ }).first().click();
    await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
    const opener = page.getByRole('button', { name: 'Ver el mapa en pantalla completa' });
    await opener.click();
    await expect(windowOf(page)).toBeVisible();
    await page.goBack();
    await expect(windowOf(page)).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
    await opener.click();
    await windowOf(page).getByRole('button', { name: 'Cerrar' }).click();
    await expect(windowOf(page)).toBeHidden();
    await expect(opener).toBeFocused();
    await expect.poll(() => page.evaluate(() => document.querySelector('h1')!.textContent)).toContain('¿Alcanzan');
    await page.goBack();
    await expect(page).toHaveURL(/\/psiquiatras$/);
  });

  test('two fingers bring it closer, and one moves it without choosing', async ({ page }) => {
    await open(page);
    const before = await boxOf(page, 'Durazno');
    const [x, y] = [before.x + before.width / 2, before.y + before.height / 2];
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: [number, number][]) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([px, py], id) => ({ x: px, y: py, id })) });
    await touch('touchStart', [
      [x - 20, y],
      [x + 20, y],
    ]);
    for (const by of [30, 40, 50, 60])
      await touch('touchMove', [
        [x - by, y],
        [x + by, y],
      ]);
    await touch('touchEnd', []);
    await expect.poll(async () => (await boxOf(page, 'Durazno')).width / before.width).toBeCloseTo(3, 0);
    // The page behind did not grow.
    expect(await page.evaluate(() => window.visualViewport!.scale)).toBe(1);

    const closer = await boxOf(page, 'Durazno');
    await touch('touchStart', [[x, y]]);
    for (const by of [15, 30, 45]) await touch('touchMove', [[x + by, y]]);
    await touch('touchEnd', []);
    await expect.poll(async () => Math.round((await boxOf(page, 'Durazno')).x - closer.x)).toBe(45);
    await expect(list(page)).toHaveValue('');
  });
});

test('with the keyboard: a department by its name, closer, farther and out', async ({ page }) => {
  await open(page);
  const sheet = windowOf(page);
  await expect(sheet.getByText('La rueda, o + y −:')).toBeVisible();
  await expect(sheet.getByRole('button', { name: 'Alejar' })).toHaveAttribute('aria-disabled', 'true');
  const before = await boxOf(page, 'Rocha');
  await list(page).selectOption('Rocha');
  await expect(sheet.getByRole('heading', { name: 'Rocha' })).toBeVisible();
  expect((await boxOf(page, 'Rocha')).width).toBeGreaterThan(before.width * 2);
  await sheet.getByRole('button', { name: 'Ver todo el país' }).press('Enter');
  await expect.poll(async () => Math.round((await boxOf(page, 'Rocha')).width)).toBe(Math.round(before.width));
  await sheet.getByRole('button', { name: 'Acercar' }).press('Enter');
  await expect.poll(async () => (await boxOf(page, 'Rocha')).width / before.width).toBeCloseTo(1.6, 1);
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
});

test('the wheel brings closer what is under the mouse', async ({ page }) => {
  await open(page);
  const middle = async () => {
    const box = await boxOf(page, 'Salto');
    return [box.x + box.width / 2, box.y + box.height / 2] as const;
  };
  const [x, y] = await middle();
  const { width } = await boxOf(page, 'Salto');
  await page.mouse.move(x, y);
  await page.mouse.wheel(0, -400);
  await expect.poll(async () => (await boxOf(page, 'Salto')).width).toBeGreaterThan(width * 2);
  const [nowX, nowY] = await middle();
  expect(Math.abs(nowX - x) + Math.abs(nowY - y)).toBeLessThan(4);
});

const SIZES = { phone: [390, 664], small: [320, 568], lying: [740, 340], desktop: [1440, 900] } as const;
for (const [name, [width, height]] of Object.entries(SIZES))
  for (const colorScheme of ['light', 'dark'] as const)
    test(`the full map is accessible and nothing is cut, ${name} ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width, height });
      await open(page);
      for (const step of ['open', 'chosen']) {
        if (step === 'chosen') await list(page).selectOption('Canelones');
        const { violations } = await new AxeBuilder({ page })
          .include('#mapa-completo')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.html).join(' ')}`)).toEqual([]);
        expect(await page.evaluate(sideways, '#mapa-completo')).toEqual([]);
        // Whatever the panel says, there is a map to look at.
        const stage = await windowOf(page).locator('svg[role="img"]').boundingBox();
        expect(stage!.height).toBeGreaterThan(height * 0.45);
        await page.screenshot({ path: `e2e/shots/map-${name}-${colorScheme}-${step}.png` });
      }
    });

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the map of the page is enough: no button that would do nothing', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('button', { name: 'Ver el mapa en pantalla completa' })).toBeHidden();
    await page.getByRole('link', { name: /^Colonia: \d+ psiquiatras/ }).click();
    await expect(page).toHaveURL(/depto=Colonia$/);
  });
});
