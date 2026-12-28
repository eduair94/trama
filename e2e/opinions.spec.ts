import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('an opinion shows once a person approved it, one by one and without names, and the page asks nothing of Trustpilot', async ({
  page,
}) => {
  const outside: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('trustpilot')) outside.push(request.url());
  });
  // The first page that asks starts the reading and does not wait for it.
  await expect(async () => {
    await page.goto('/como-trabajamos');
    await expect(page.getByRole('heading', { name: 'Qué opinan de Trama' })).toBeVisible({ timeout: 1000 });
  }).toPass();
  const said = page.getByRole('group', { name: 'Opiniones en Trustpilot' });
  await expect(page.locator('main')).toContainText('hay 3 opiniones');
  await expect(said).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('ya leyó una persona del sitio');

  await page.goto('/revision');
  await page.getByLabel('Clave').fill('solo-para-pruebas-0123456789');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  for (const [text, button] of [
    ['qué papeles pedir', 'Mostrar en el sitio'],
    ['Me costó encontrar', 'Mostrar en el sitio'],
    ['Mi psiquiatra me lo recomendó', 'No mostrar'],
  ] as const) {
    const one = page.getByRole('listitem').filter({ hasText: text });
    await one.getByRole('button', { name: button, exact: true }).click();
    await expect(one.getByRole('button', { name: button, exact: true })).toHaveCount(0);
  }

  await page.goto('/como-trabajamos');
  await expect(said).toContainText('qué papeles pedir');
  await expect(said).toContainText('1 de 2');
  await said.getByRole('button', { name: 'Siguiente' }).click();
  await expect(said).toContainText('2 estrellas de 5');
  await said.getByRole('button', { name: 'Siguiente' }).click();
  await expect(said).toContainText('1 de 2');
  await expect(page.locator('main')).not.toContainText('Nombre Inventado');
  await expect(page.locator('main')).not.toContainText('Mi psiquiatra me lo recomendó');
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Opiniones sobre Trama' })).toHaveAttribute(
    'href',
    '/como-trabajamos#opiniones',
  );

  await page.setViewportSize({ width: 320, height: 700 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const { violations } = await new AxeBuilder({ page }).include('main').analyze();
  expect(violations).toEqual([]);

  // A yes can be taken back.
  await page.goto('/revision');
  const shown = page.getByRole('listitem').filter({ hasText: 'qué papeles pedir' });
  await shown.getByRole('button', { name: 'Sacar del sitio' }).click();
  await expect(shown).toHaveCount(0);
  await page.goto('/como-trabajamos');
  await expect(said).not.toContainText('qué papeles pedir');
  expect(outside).toEqual([]);
});
