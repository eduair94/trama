import { expect, test, type Page } from '@playwright/test';
import { visit } from './ready';

const opener = (page: Page) => page.locator('main').getByRole('button', { name: 'Compartir' });
const sheet = (page: Page) => page.getByRole('dialog', { name: 'Compartir esta página' });
const address = (page: Page) => sheet(page).getByLabel('Dirección de esta página');

test('the link is copied with what was chosen, and without the marks of other sites', async ({ page, context, baseURL }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await visit(page, '/servicios?tipo=drogas&utm_source=x&fbclid=y');
  await opener(page).click();
  await expect(address(page)).toHaveValue(`${baseURL}/servicios?tipo=drogas`);
  await sheet(page).getByRole('button', { name: 'Copiar el enlace' }).click();
  await expect(sheet(page).getByRole('button', { name: 'Enlace copiado' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(`${baseURL}/servicios?tipo=drogas`);
});

test('when the browser does not let it copy, the address is left marked and the reader is told', async ({ page }) => {
  await page.addInitScript(() => (navigator.clipboard.writeText = () => Promise.reject(new Error('no'))));
  await visit(page, '/ayuda');
  await opener(page).click();
  await sheet(page).getByRole('button', { name: 'Copiar el enlace' }).click();
  await expect(sheet(page).getByText('no nos dejó copiarlo')).toBeVisible();
  const marked = await address(page).evaluate((box: HTMLInputElement) => box.value.slice(box.selectionStart!, box.selectionEnd!));
  expect(marked).toBe(await address(page).inputValue());
});

test('WhatsApp and mail get the title and the address, and nothing leaves before a press', async ({ page, baseURL }) => {
  const outside: string[] = [];
  page.on('request', (request) => !request.url().startsWith(baseURL!) && !request.url().startsWith('data:') && outside.push(request.url()));
  await visit(page, '/beneficios/pension-por-invalidez');
  await opener(page).click();
  const whatsapp = new URL((await sheet(page).getByRole('link', { name: 'WhatsApp' }).getAttribute('href'))!);
  expect(whatsapp.origin).toBe('https://wa.me');
  expect(whatsapp.searchParams.get('text')).toMatch(new RegExp(`^.{10,}\\n${baseURL}/beneficios/pension-por-invalidez$`));
  expect(whatsapp.searchParams.get('text')).not.toContain('| Trama');
  await expect(sheet(page).getByRole('link', { name: 'correo' })).toHaveAttribute('href', /^mailto:\?subject=.+&body=.+/);
  expect(outside).toEqual([]);
});

test('Esc closes it and the keyboard is back at its button', async ({ page }) => {
  await visit(page, '/guia');
  await opener(page).focus();
  await page.keyboard.press('Enter');
  await expect(sheet(page)).toBeVisible();
  await expect(sheet(page).locator(':focus')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(sheet(page)).toBeHidden();
  await expect(opener(page)).toBeFocused();
});

test('it is not in the pages of one person, nor where there is no page', async ({ page }) => {
  for (const path of [
    '/cuenta',
    '/cuenta/enlace?oobCode=x',
    '/boletin/confirmar?t=x',
    '/boletin/baja?t=x',
    '/admin',
    '/revision',
    '/no-existe',
  ]) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(opener(page), path).toHaveCount(0);
  }
});

test('on paper, what was folded can be read and the buttons are gone', async ({ page }) => {
  await page.goto('/servicios');
  await page.emulateMedia({ media: 'print' });
  await expect(opener(page)).toBeHidden();
  const folded = await page
    .locator('main details:not([open]) > .fold-in')
    .evaluateAll((parts) => parts.map((part) => part.getBoundingClientRect().height));
  expect(folded.length).toBeGreaterThan(0);
  expect(Math.min(...folded)).toBeGreaterThan(20);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText('Compartir', { exact: true })).toBeHidden();
  await page.goto('/servicios');
  const ink = await page.locator('h1').evaluate((title) => getComputedStyle(title).color);
  expect(ink).toBe('rgb(20, 26, 46)');
});

test('the window has left the page before it is printed', async ({ page }) => {
  await page.addInitScript(() => {
    window.print = () => Object.assign(window, { onPaper: document.querySelectorAll('[role=dialog], .veil').length });
  });
  await visit(page, '/guia');
  await opener(page).click();
  await sheet(page).getByRole('button', { name: 'Imprimir' }).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { onPaper?: number }).onPaper)).toBe(0);
});

test('without JavaScript there is no button that does nothing', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of ['/', '/servicios']) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByText('Compartir', { exact: true }), path).toBeHidden();
  }
  await context.close();
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });
  test('it opens from the lower edge, whole, and every way is as tall as a finger', async ({ page }) => {
    await visit(page, '/trastornos/depresion');
    await opener(page).tap();
    await expect.poll(async () => Math.round((await sheet(page).boundingBox())!.y + (await sheet(page).boundingBox())!.height)).toBe(780);
    for (const way of await sheet(page).getByRole('listitem').all()) {
      await expect(way).toBeInViewport({ ratio: 1 });
      expect((await way.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  });
});
