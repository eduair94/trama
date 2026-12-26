import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { asSomebodyElse } from './enter';
import { visit } from './ready';
import { sideways } from './sideways';

const talk = (page: Page) => page.getByRole('region', { name: 'Conversación' });
const box = (page: Page) => page.getByRole('textbox', { name: /pregunta$/i });
const button = (page: Page, name: string) => page.locator('main').getByRole('button', { name, exact: true });
const ask = async (page: Page, question: string) => {
  await box(page).fill(question);
  await button(page, 'Preguntar').click();
};
const QUESTION = '¿Cómo pido la pensión por invalidez?';

test.beforeEach(async ({ page }) => void (await asSomebodyElse(page)));

test('answers with its pages, and keeps the thread', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta 1: se pide en el BPS.');
  await expect(box(page)).toHaveValue('');
  // What a model writes is never HTML.
  await expect(talk(page)).toContainText('<b>esto</b>');
  await expect(talk(page).getByRole('listitem').filter({ hasText: 'Pedí hora.' })).toBeVisible();
  await expect(talk(page).getByText('De dónde sale')).toBeVisible();
  await expect(talk(page).locator('a[href="/beneficios/pension-por-invalidez"]')).toHaveCount(2);
  await talk(page).getByRole('button', { name: '¿Qué papeles piden?' }).click();
  await expect(talk(page)).toContainText('Respuesta 2');
  // Leaving and coming back, it is still there.
  await talk(page).locator('a[href="/beneficios/pension-por-invalidez"]').first().click();
  await expect(page).toHaveURL(/pension-por-invalidez$/);
  await page.goBack();
  await expect(talk(page)).toContainText('Respuesta 2');
});

test('the keyboard sends it, stops it and asks again', async ({ page }) => {
  await visit(page, '/asistente');
  await box(page).fill('Esto tarda');
  await box(page).press('Shift+Enter');
  await expect(box(page)).toHaveValue('Esto tarda\n');
  await box(page).press('Enter');
  await expect(page.locator('main [role=status]')).toContainText('Busco en Trama');
  await button(page, 'Parar').press('Enter');
  await expect(talk(page)).toContainText('Paraste la respuesta.');
  await expect(button(page, 'Volver a preguntar')).toHaveCount(1);
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta');
});

test('without the model there are the pages of the search', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, 'Si se cae, ¿dónde leo de la pensión por invalidez?');
  await expect(talk(page)).toContainText('Esto es lo que encontré en el sitio');
  await expect(talk(page).locator('a[href="/beneficios/pension-por-invalidez"]')).toBeVisible();
});

test('whoever may be in danger gets the phones, and no model', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, 'me quiero morir');
  await expect(talk(page)).toContainText('Lo que contás puede ser urgente');
  await expect(talk(page).locator('a[href="tel:08000767"]').first()).toBeVisible();
  await expect(talk(page)).not.toContainText('Respuesta');
  // What they ask next says nothing alone.
  await ask(page, '¿y con cuántas alcanza?');
  await expect(talk(page).getByText('Lo que contás puede ser urgente')).toHaveCount(2);
  await expect(talk(page)).not.toContainText('Respuesta');
});

test('a double press asks, and does not stop it', async ({ page }) => {
  await visit(page, '/asistente');
  await box(page).fill(QUESTION);
  await button(page, 'Preguntar').dblclick();
  await expect(talk(page)).toContainText('Respuesta 1');
});

test('conversations are renamed, deleted and brought back, and stay only where the reader says', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta 1');
  await button(page, 'Nueva conversación').click();
  await expect(talk(page)).toHaveCount(0);
  await expect(box(page)).toBeFocused();
  await ask(page, '¿Y la jubilación?');
  await expect(talk(page)).toContainText('Respuesta 1');

  await page.getByText('Tus conversaciones (2)').click();
  const list = page.locator('details[open]').getByRole('listitem');
  await expect(list.first()).toContainText('¿Y la jubilación?');
  await list.last().getByRole('button', { name: 'Cambiar el nombre' }).click();
  await page.getByLabel('Nombre nuevo').fill('Mi trámite');
  await page.keyboard.press('Enter');
  await expect(list.last()).toContainText('Mi trámite');
  await list.last().getByRole('button', { name: 'Borrar' }).click();
  await expect(list).toHaveCount(1);
  await expect(button(page, 'Deshacer')).toBeFocused();
  await button(page, 'Deshacer').click();
  await expect(list).toHaveCount(2);

  const stored = () => page.evaluate(() => [Boolean(localStorage.getItem('asistente')), Boolean(sessionStorage.getItem('asistente'))]);
  expect(await stored()).toEqual([false, true]);
  await page.getByLabel('Guardarlas en este aparato').check();
  expect(await stored()).toEqual([true, false]);
  await page.reload();
  await page.getByText('Tus conversaciones (2)').click();
  await expect(page.getByLabel('Guardarlas en este aparato')).toBeChecked();
  await button(page, 'Borrar todas').click();
  await expect(page.getByText('Borraste todas las conversaciones.')).toBeVisible();
});

test('from the search the question arrives without an address', async ({ page }) => {
  await visit(page, '/buscar?q=pensi%C3%B3n');
  await page.getByRole('link', { name: 'Preguntarle a la IA de Trama' }).click();
  await expect(page).toHaveURL(/\/asistente$/);
  await expect(talk(page)).toContainText('Respuesta 1');
});

test('nobody else can use the endpoint from their page', async ({ request, baseURL }) => {
  const data = { said: [{ by: 'reader', text: QUESTION }] };
  expect((await request.post('/api/asistente', { data, headers: { Origin: 'https://otro.example' } })).status()).toBe(403);
  const answer = await request.post('/api/asistente', { data, headers: { Origin: baseURL!, 'cf-connecting-ip': 'una-prueba' } });
  expect(answer.headers()['cache-control']).toContain('no-store');
  expect((await request.post('/api/asistente', { data: { said: [] }, headers: { Origin: baseURL! } })).status()).toBe(400);
});

test('without JavaScript the question goes to the search', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/asistente');
  await ask(page, 'pensión');
  await expect(page).toHaveURL(/\/buscar\?q=pensi/);
  await context.close();
});

for (const [name, size, scheme] of [
  ['escritorio', { width: 1440, height: 900 }, 'light'],
  ['celular', { width: 390, height: 844 }, 'dark'],
  ['angosta', { width: 320, height: 640 }, 'light'],
] as const)
  test(`a conversation can be read by everybody, ${name}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.emulateMedia({ colorScheme: scheme });
    await visit(page, '/asistente');
    await ask(page, QUESTION);
    await expect(talk(page)).toContainText('Respuesta 1');
    await page.getByText('Tus conversaciones (1)').click();
    await button(page, 'Cambiar el nombre').click();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: `e2e/shots/conversacion-${name}.png`, fullPage: true });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(' | ')}`)).toEqual([]);
    for (const text of ['', '200%']) {
      await page.evaluate((value) => (document.documentElement.style.fontSize = value), text);
      expect(await page.evaluate(sideways, 'main'), text).toEqual([]);
    }
  });
