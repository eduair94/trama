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

const card = (page: Page) => page.locator('main section').filter({ hasText: 'Te contesta' });
/** Stands for Puter: a guest gets in at once, and the model says the same to everybody. */
const withPuter = (page: Page) =>
  page.addInitScript(() => {
    let inside = Boolean(localStorage.getItem('puter.auth.token'));
    const answer = { answer: 'Respuesta de Puter: se pide en el **BPS**.', pages: ['/beneficios'], next: [], danger: false };
    Object.assign(window, {
      puter: {
        auth: {
          signIn: async () => {
            inside = true;
            localStorage.setItem('puter.auth.token', 'x');
          },
          isSignedIn: () => inside,
          signOut: () => (inside = false),
        },
        ai: {
          chat: async (_: object[], { tools }: { tools?: object[] }) => ({
            message: tools
              ? { tool_calls: [{ id: 'c1', type: 'function', function: { name: 'responder', arguments: JSON.stringify(answer) } }] }
              : { content: 'NO' },
          }),
        },
      },
    });
  });

test('Puter answers in the browser, and leaving it leaves nothing', async ({ page }) => {
  await withPuter(page);
  await visit(page, '/asistente');
  await button(page, 'Cambiar').click();
  await button(page, 'Usar Puter, sin clave').click();
  await expect(card(page)).toContainText('Te contesta Puter');
  await expect(box(page)).toBeFocused();
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta de Puter: se pide en el BPS.');
  await expect(talk(page)).toContainText('Escrita con Puter');
  // It is still chosen in another visit, and words of danger do not get to it.
  await page.reload();
  await expect(card(page)).toContainText('Te contesta Puter');
  await ask(page, 'me quiero morir');
  await expect(talk(page)).toContainText('Lo que contás puede ser urgente');
  await button(page, 'Cambiar').click();
  await button(page, 'Salir de Puter').click();
  await expect(card(page)).toContainText('Te contesta la IA de Trama');
  expect(await page.evaluate(() => Object.keys(localStorage).filter((place) => /puter|motor/.test(place)))).toEqual([]);
});

test('a key of the reader is tried, answers what was waiting and is forgotten', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, 'Si se cae, ¿dónde leo de la pensión por invalidez?');
  await expect(talk(page)).toContainText('Esto es lo que encontré en el sitio');
  // Nobody has to look for who else can answer.
  await page.getByText('Usar tu propia clave').click();
  await page.getByLabel('Empresa').selectOption('Google Gemini');
  await page.getByLabel('Clave', { exact: true }).fill('una-equivocada');
  await button(page, 'Usar esta clave').click();
  await expect(page.getByText('Google Gemini no aceptó esa clave')).toBeVisible();
  await page.getByLabel('Clave', { exact: true }).fill('clave-de-prueba');
  await button(page, 'Usar esta clave').click();
  await expect(talk(page)).toContainText('Respuesta con tu clave');
  await expect(talk(page)).toContainText('Escrita con Google Gemini');
  const kept = () => page.evaluate(() => [localStorage, sessionStorage].map((store) => Boolean(store.getItem('asistente-motor'))));
  expect(await kept()).toEqual([false, true]);
  await button(page, 'Cambiar').click();
  await button(page, 'Elegir otro modelo').click();
  await page.getByLabel('Modelo').selectOption('gemini-3.5-pro');
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('asistente-motor'))).toContain('gemini-3.5-pro');
  await button(page, 'Borrar la clave').click();
  expect(await kept()).toEqual([false, false]);
});

test('choosing takes a while: what was asked meanwhile stays, and Puter is left behind', async ({ page }) => {
  await withPuter(page);
  await visit(page, '/asistente');
  await button(page, 'Cambiar').click();
  // Nothing sends the key in an address, not even a page that is not ready.
  await page.getByText('Usar tu propia clave').click();
  await expect(page.getByLabel('Clave', { exact: true })).not.toHaveAttribute('name');
  await button(page, 'Usar Puter, sin clave').click();
  await expect(card(page)).toContainText('Te contesta Puter');
  await button(page, 'Cambiar').click();
  let go = () => {};
  const held = new Promise<void>((done) => (go = done));
  await page.route('**/api/asistente/clave', async (route) => {
    await held;
    await route.fallback();
  });
  await page.getByText('Usar tu propia clave').click();
  await page.getByLabel('Empresa').selectOption('Google Gemini');
  await page.getByLabel('Clave', { exact: true }).fill('clave-de-prueba');
  await button(page, 'Usar esta clave').click();
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta de Puter');
  go();
  await expect(card(page)).toContainText('Te contesta Google Gemini');
  await expect(talk(page)).toContainText('Respuesta de Puter');
  await expect.poll(() => page.evaluate(() => Object.keys(localStorage).filter((place) => place.startsWith('puter.')))).toEqual([]);
});

test('a conversation can be taken away as a file', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta 1');
  await page.getByText('Tus conversaciones (1)').click();
  const [file] = await Promise.all([page.waitForEvent('download'), button(page, 'Descargar').click()]);
  expect(file.suggestedFilename()).toBe('conversacion-con-trama.txt');
});

test('only the page of the assistant may talk to Puter, and it is always a document of its own', async ({ page, request }) => {
  const policyOf = async (path: string) => (await request.get(path)).headers();
  expect((await policyOf('/asistente'))['content-security-policy']).toContain('https://api.puter.com');
  expect((await policyOf('/asistente'))['cross-origin-opener-policy']).toBe('same-origin-allow-popups');
  expect((await policyOf('/guia'))['content-security-policy']).not.toContain('puter');
  expect((await policyOf('/guia'))['cross-origin-opener-policy']).toBe('same-origin');
  await visit(page, '/guia');
  await page.locator('footer').getByRole('link', { name: 'Preguntarle a la IA' }).click();
  await expect(page).toHaveURL(/\/asistente$/);
  const began = () => page.evaluate(() => performance.getEntriesByType('navigation')[0]!.name);
  expect(await began()).toMatch(/\/asistente$/);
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
    await button(page, 'Cambiar').click();
    await page.getByText('Usar tu propia clave').click();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: `e2e/shots/conversacion-${name}.png`, fullPage: true });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(' | ')}`)).toEqual([]);
    for (const text of ['', '200%']) {
      await page.evaluate((value) => (document.documentElement.style.fontSize = value), text);
      expect(await page.evaluate(sideways, 'main'), text).toEqual([]);
    }
  });
