import { expect, test, type Page } from '@playwright/test';

/** Holds what the router asks for until it is let go: a slow connection. */
async function slow(page: Page) {
  let go = () => {};
  const held = new Promise<void>((resolve) => (go = resolve));
  await page.route(
    (url) => url.searchParams.has('_rsc'),
    async (route) => {
      await held;
      await route.continue().catch(() => {});
    },
  );
  return () => go();
}
const sheet = (page: Page) => page.locator('[data-arriving]');
const news = (page: Page) => page.getByRole('contentinfo').getByRole('link', { name: 'Noticias', exact: true });

test('a page on its way says so, to who looks and to who listens, and then goes away', async ({ page }) => {
  await page.goto('/adicciones');
  await page.waitForLoadState('networkidle');
  const go = await slow(page);
  await news(page).click();
  await expect(sheet(page).getByText('Cargando')).toBeVisible();
  await expect(page.locator('[aria-live=polite]').filter({ hasText: 'Cargando la página' })).toHaveCount(1);
  // The header stays on top: whoever changes their mind can still ask for help.
  await expect(page.getByRole('banner').getByRole('link', { name: 'Pedir ayuda' })).toBeInViewport();
  go();
  await expect(page).toHaveURL(/\/noticias$/);
  await expect(sheet(page)).toHaveCount(0);
});

test('a search says so too, and what does not leave the page says nothing', async ({ page }) => {
  await page.goto('/noticias');
  await page.waitForLoadState('networkidle');
  const go = await slow(page);
  // The page where the reader already is, a file, and a new tab.
  await page.evaluate(() => document.addEventListener('click', (event) => event.preventDefault(), { once: true }));
  await page.getByRole('contentinfo').getByRole('link', { name: 'RSS' }).click();
  await expect(sheet(page)).toHaveCount(0);
  await news(page).click();
  await expect(sheet(page)).toHaveCount(0);
  await page.getByRole('searchbox').fill('protocolo');
  await page.getByRole('searchbox').press('Enter');
  await expect(sheet(page)).toHaveCount(1);
  go();
  await expect(page).toHaveURL(/q=protocolo/);
  await expect(sheet(page)).toHaveCount(0);

  // The same search again, which the address writes in another way.
  await page.goto('/noticias?q=un%20plan');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await page.waitForTimeout(200);
  await expect(sheet(page)).toHaveCount(0);
});

test('a department of the map is a link like any other', async ({ page }) => {
  await page.goto('/psiquiatras/mapa');
  await page.waitForLoadState('networkidle');
  await slow(page);
  await page.getByRole('link', { name: /^Colonia: \d+ psiquiatras/ }).click();
  await expect(sheet(page)).toHaveCount(1);
});

test('an entry of a list is pressed anywhere', async ({ page }) => {
  await page.goto('/adicciones');
  const entry = page.locator('main li.entry').filter({ hasText: 'Videojuegos' }).first();
  const box = (await entry.boundingBox())!;
  await entry.click({ position: { x: box.width - 12, y: box.height - 8 } });
  await expect(page).toHaveURL(/\/adicciones\/videojuegos$/);
});
