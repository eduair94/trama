import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { ADMIN, enter } from './enter';
import { sideways } from './sideways';

test('the account of whoever runs the site opens the panels, from the menu', async ({ page }) => {
  await page.goto('/admin');
  await expect(page.getByLabel('Clave')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('Notas frenadas');
  await enter(page, '/admin', ADMIN);
  await expect(page.getByRole('heading', { name: 'Para revisar' })).toBeVisible();

  await page.goto('/');
  await page.getByRole('button', { name: 'Mi cuenta' }).filter({ visible: true }).click();
  await page.getByRole('menuitem', { name: 'Administración' }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await page.getByRole('link', { name: /^Mensajes sin atender: \d+$/ }).click();
  await expect(page).toHaveURL(/\/revision#mensajes$/);
  await expect(page.getByRole('heading', { name: /^Mensajes \(\d+\)$/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Salir', exact: true })).toHaveCount(0);
  // The endpoint takes the account too: this message left no address, so the answer is about the message, not the session.
  const answer = await page.request.post('/api/revision', { form: { accion: 'responder', id: '0' }, maxRedirects: 0 });
  expect(answer.headers().location).toBe('/revision?estado=ya-atendido');

  await page.goto('/admin');
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(sideways, 'body'), String(width)).toEqual([]);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`)).toEqual([]);
    await page.screenshot({ path: `e2e/shots/admin-${width}.png`, fullPage: true });
  }
});

test('on a phone the panels are in the menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await enter(page, '/', ADMIN);
  await page.getByRole('button', { name: 'Menú' }).click();
  const group = page.getByRole('list', { name: 'Administración' });
  await expect(group.getByRole('link')).toHaveText(['Panel general', 'Revisión']);
  await page.screenshot({ path: 'e2e/shots/admin-menu.png' });
  await group.getByRole('link', { name: 'Panel general' }).click();
  await expect(page).toHaveURL(/\/admin$/);
});

test('any other account sees no panel, no link to one, and can do nothing there', async ({ page }) => {
  await enter(page);
  await expect(page.getByRole('link', { name: 'Abrir el panel' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Mi cuenta' }).filter({ visible: true }).click();
  await expect(page.getByRole('menuitem', { name: 'Ir a mi cuenta' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'Administración' })).toHaveCount(0);
  for (const panel of ['/admin', '/revision']) {
    await page.goto(panel);
    await expect(page.locator('main')).toContainText('no abre este panel');
    await expect(page.locator('main')).not.toContainText(/Notas frenadas|Mensajes \(/);
  }
  const answer = await page.request.post('/api/revision', { form: { accion: 'responder', id: '0' }, maxRedirects: 0 });
  expect(answer.headers().location).toBe('/revision?estado=sesion');
});

test('the key opens the panel it was typed on, and a wrong one says so there', async ({ page }) => {
  await page.route('**/api/revision', (route) =>
    route.fallback({ headers: { ...route.request().headers(), 'cf-connecting-ip': crypto.randomUUID() } }),
  );
  await page.goto('/admin');
  for (const key of ['otra-clave', 'solo-para-pruebas-0123456789']) {
    await page.getByLabel('Clave').fill(key);
    await page.getByRole('button', { name: 'Entrar', exact: true }).click();
    if (key === 'otra-clave') await expect(page.locator('main')).toContainText('esa clave no es correcta');
  }
  await expect(page.getByRole('heading', { name: 'Para revisar' })).toBeVisible();
  await expect(page).toHaveURL(/\/admin$/);
});
