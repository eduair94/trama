import { expect, test } from '@playwright/test';
import { visit } from './ready';

test('from the front page to the page of a topic', async ({ page }) => {
  await visit(page, '/');
  await page.getByRole('searchbox', { name: 'Buscar en todo el sitio' }).fill('ansiedad');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/buscar\?q=ansiedad$/);
  await expect(page.getByRole('status')).toContainText(/\d+ resultados con «ansiedad»/);
  await page.getByRole('link', { name: 'Ansiedad', exact: false }).first().click();
  await expect(page).toHaveURL(/\/trastornos\/ansiedad/);
});

test('the header leads to it from any page, and on a phone its menu', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await visit(page, '/datos');
  await page.getByRole('banner').getByRole('link', { name: 'Buscar' }).click();
  await expect(page).toHaveURL(/\/buscar$/);
  await page.setViewportSize({ width: 390, height: 780 });
  await visit(page, '/datos');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Buscar' })).toBeHidden();
  await page.getByRole('button', { name: 'Menú' }).click();
  await page.getByRole('dialog', { name: 'Menú' }).getByRole('link', { name: 'Buscar' }).click();
  await expect(page).toHaveURL(/\/buscar$/);
});

test('whoever may be in danger sees the help line before any answer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto('/buscar?q=me+quiero+morir');
  const line = await page.locator('main a[href="tel:08000767"]').first().boundingBox();
  const answer = await page.locator('main .entry').first().boundingBox();
  expect(line!.y).toBeLessThan(780);
  expect(line!.y).toBeLessThan(answer!.y);
});

test('with no good answer the help line goes first too: no list has every way to ask for help', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  for (const [path, answer] of [
    ['/buscar?q=xyzxyz', 'No encontramos nada con «xyzxyz».'],
    ['/buscar?q=soy+una+carga', /\d resultados? con|lo que más se acerca/],
    ['/servicios?q=xyzxyz', 'Ninguno con esos filtros'],
  ] as const) {
    await page.goto(path);
    const line = await page.locator('main a[href="tel:08000767"]').first().boundingBox();
    const said = await page.locator('main').getByText(answer).first().boundingBox();
    expect(line!.y, path).toBeLessThan(said!.y);
  }
});

test('to somebody in danger the page does not repeat their words nor count', async ({ page }) => {
  await page.goto('/buscar?q=me+quiero+morir');
  await expect(page).not.toHaveTitle(/morir/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Buscar en Trama');
  await expect(page.locator('main [role=status]')).not.toContainText(/\d|resultado/);
  await expect(page.locator('main .entry a').first()).toHaveAttribute('href', '/ayuda');
});

test('a search is not for search engines, and the box alone is', async ({ page }) => {
  await page.goto('/buscar?q=ansiedad');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
  await page.goto('/buscar');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /^index/);
});

test('the way back over the title leads to the list, and search engines read the same', async ({ page }) => {
  await page.goto('/beneficios/pension-por-invalidez');
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  const trail = data.map((text) => JSON.parse(text)).find((one) => one['@type'] === 'BreadcrumbList');
  expect(trail.itemListElement.map((step: { name: string }) => step.name)).toEqual([
    'Beneficios',
    (await page.getByRole('heading', { level: 1 }).textContent())!,
  ]);
  await page.getByRole('navigation', { name: 'Dónde estás' }).getByRole('link', { name: 'Beneficios' }).click();
  await expect(page).toHaveURL(/\/beneficios$/);
});
