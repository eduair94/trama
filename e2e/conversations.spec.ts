import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Browser, type Page } from '@playwright/test';
import { enter } from './enter';
import { ready } from './ready';
import { sideways } from './sideways';

const talk = (page: Page) => page.getByRole('region', { name: 'Conversación' });
const button = (page: Page, name: string) => page.locator('main').getByRole('button', { name, exact: true });
const list = (page: Page) => page.getByRole('list', { name: 'Tus conversaciones' }).getByRole('listitem');
const ask = async (page: Page, question: string, answer: string) => {
  await page.getByRole('textbox', { name: /pregunta$/i }).fill(question);
  await button(page, 'Preguntar').click();
  await expect(talk(page)).toContainText(answer);
};
const choose = async (page: Page, what: string) => {
  await list(page)
    .first()
    .getByRole('button', { name: /^Opciones de/ })
    .click();
  await page.getByRole('menuitem', { name: what }).click();
};
/** The conversations that the browser has, on the device and in the tab. In the tab each account has its place. */
const left = (page: Page) =>
  page.evaluate(() =>
    [localStorage, sessionStorage].map((store) =>
      Object.entries(store)
        .filter(([place, value]) => /^asistente(-\d+)?$/.test(place) && value !== '[]')
        .map(([, value]) => value as string)
        .join(),
    ),
  );
/** A device where somebody signs in, with the assistant open. */
const device = async (browser: Browser, baseURL: string, as?: string) => {
  const page = await (await browser.newContext({ baseURL })).newPage();
  const name = await enter(page, '/asistente', as);
  await ready(page);
  return { page, name };
};
const comeBack = (page: Page) => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
const QUESTION = '¿Cómo pido la pensión por invalidez?';

test('whoever says yes goes on from another device, and nothing stays in the browser', async ({ browser, baseURL }) => {
  const { page: phone, name } = await device(browser, baseURL!);
  await ask(phone, QUESTION, 'Respuesta 1');
  // Nobody said yes yet.
  expect((await left(phone))[1]).toContain('invalidez');
  await button(phone, 'Guardar en mi cuenta').click();
  await expect(phone.getByText('Están en tu cuenta')).toBeVisible();
  await expect(phone.getByRole('heading', { name: /tus conversaciones en tu cuenta/ })).toHaveCount(0);
  await expect.poll(() => left(phone)).toEqual(['', '']);

  const { page: desk } = await device(browser, baseURL!, name);
  await expect(list(desk)).toHaveCount(1);
  await list(desk).getByRole('button', { name: QUESTION }).first().click();
  await expect(talk(desk)).toContainText('Respuesta 1');
  await ask(desk, '¿Y qué papeles piden?', 'Respuesta 2');
  await expect.poll(() => left(desk)).toEqual(['', '']);

  await comeBack(phone);
  await expect(talk(phone)).toContainText('Respuesta 2');
  await phone.reload();
  await expect(talk(phone)).toContainText('Respuesta 2');

  // Said no in one of them: it is over in both.
  await button(desk, 'Dejar de guardarlas en mi cuenta').click();
  await button(desk, 'Sí, borrarlas').click();
  await expect(list(desk)).toHaveCount(0);
  await comeBack(phone);
  await expect(phone.getByText('Elegiste no guardar conversaciones en tu cuenta.')).toBeVisible();
  await expect(list(phone)).toHaveCount(0);
});

test('two devices at once: both conversations stay', async ({ browser, baseURL }) => {
  const { page: phone, name } = await device(browser, baseURL!);
  await ask(phone, QUESTION, 'Respuesta 1');
  await button(phone, 'Guardar en mi cuenta').click();
  await expect.poll(() => left(phone)).toEqual(['', '']);
  const { page: desk } = await device(browser, baseURL!, name);
  await list(desk).getByRole('button', { name: QUESTION }).first().click();
  await ask(desk, 'Desde la mesa', 'Respuesta 2');
  await expect.poll(() => left(desk)).toEqual(['', '']);
  await ask(phone, 'Desde el teléfono', 'Respuesta 2');
  await expect(phone.getByText('Quedaron las dos en tu cuenta.')).toBeVisible();
  await expect(talk(phone)).toContainText('Desde el teléfono');
  await comeBack(desk);
  await expect(list(desk)).toHaveCount(2);
  await expect(talk(desk)).toContainText('Desde la mesa');
});

test('what could not be saved waits in the tab, and is saved later', async ({ browser, baseURL }) => {
  const { page, name } = await device(browser, baseURL!);
  await ask(page, QUESTION, 'Respuesta 1');
  await button(page, 'Guardar en mi cuenta').click();
  await expect.poll(() => left(page)).toEqual(['', '']);
  await page.route('**/api/cuenta/conversaciones*', (route) => route.abort());
  await ask(page, '¿Y qué papeles piden?', 'Respuesta 2');
  await expect(page.getByText('No pudimos llegar a tu cuenta.')).toBeVisible();
  await page.reload();
  await expect(talk(page)).toContainText('Respuesta 2');
  // One of its tries still on its way would arrive once there is a network, and then there is nothing to press.
  await page.waitForLoadState('networkidle');
  await expect(page.getByText('No pudimos llegar a tu cuenta.')).toBeVisible();
  await page.unroute('**/api/cuenta/conversaciones*');
  await button(page, 'Probar de nuevo').click();
  await expect(page.getByText('No pudimos llegar a tu cuenta.')).toHaveCount(0);
  await expect.poll(() => left(page)).toEqual(['', '']);
  const { page: desk } = await device(browser, baseURL!, name);
  await list(desk).getByRole('button', { name: QUESTION }).first().click();
  await expect(talk(desk)).toContainText('Respuesta 2');
});

test('one is renamed, deleted and brought back; all of them go only after a second yes', async ({ browser, baseURL }) => {
  const { page, name } = await device(browser, baseURL!);
  await ask(page, QUESTION, 'Respuesta 1');
  await button(page, 'Guardar en mi cuenta').click();
  await expect.poll(() => left(page)).toEqual(['', '']);
  // From one that did not read it.
  const { page: desk } = await device(browser, baseURL!, name);
  await choose(desk, 'Cambiar el nombre');
  await desk.getByLabel('Nombre nuevo').fill('Mi trámite');
  await desk.keyboard.press('Enter');
  await expect(list(desk)).toContainText('Mi trámite');
  const [file] = await Promise.all([desk.waitForEvent('download'), choose(desk, 'Descargar')]);
  expect(file.suggestedFilename()).toBe('conversacion-con-trama.txt');
  await choose(desk, 'Borrar');
  await expect(list(desk)).toHaveCount(0);
  await button(desk, 'Deshacer').click();
  await expect(list(desk)).toHaveCount(1);
  await expect.poll(() => left(desk)).toEqual(['', '']);
  await desk.reload();
  await list(desk)
    .getByRole('button', { name: /^Mi trámite/ })
    .click();
  await expect(talk(desk)).toContainText('Respuesta 1');
  await button(desk, 'Borrar todas').click();
  await expect(button(desk, 'No')).toBeFocused();
  await button(desk, 'No').click();
  await expect(list(desk)).toHaveCount(1);
  await button(desk, 'Borrar todas').click();
  await button(desk, 'Sí, borrarlas').click();
  await expect(list(desk)).toHaveCount(0);
  await desk.reload();
  await expect(desk.getByText('Todavía no hay ninguna.')).toBeVisible();
});

test('whoever says no is not asked again, and one kept on the device goes to the account only when asked', async ({ browser, baseURL }) => {
  const { page } = await device(browser, baseURL!);
  await ask(page, QUESTION, 'Respuesta 1');
  await button(page, 'Ahora no').click();
  await expect(button(page, 'Ahora no')).toHaveCount(0);
  await page.getByLabel('Guardarlas en este aparato').check();
  await page.reload();
  await ask(page, '¿Y qué papeles piden?', 'Respuesta 2');
  await expect(button(page, 'Ahora no')).toHaveCount(0);
  await button(page, 'Guardarlas en mi cuenta').click();
  await expect(page.getByText('Están en tu cuenta')).toBeVisible();
  await expect.poll(() => left(page)).toEqual(['', '']);
  await page.evaluate(() => {
    const chat = { id: crypto.randomUUID(), title: 'De antes', at: 1, turns: [{ by: 'reader', text: 'De antes' }] };
    localStorage.setItem('asistente', JSON.stringify([chat]));
  });
  await page.reload();
  await expect(page.getByText('En este aparato hay una conversación guardada.')).toBeVisible();
  await expect(list(page)).toHaveCount(1);
  await button(page, 'Pasar a mi cuenta').click();
  await expect(list(page)).toHaveCount(2);
  await expect.poll(() => left(page)).toEqual(['', '']);
});

test('whoever goes out leaves nothing on the screen of another tab', async ({ browser, baseURL }) => {
  const { page } = await device(browser, baseURL!);
  await ask(page, QUESTION, 'Respuesta 1');
  await button(page, 'Guardar en mi cuenta').click();
  await expect.poll(() => left(page)).toEqual(['', '']);
  const other = await page.context().newPage();
  await other.goto('/cuenta');
  await ready(other);
  await other.locator('main').getByRole('button', { name: 'Cerrar sesión' }).click();
  await expect(other.getByText('Cerraste la sesión.')).toBeVisible();
  await comeBack(page);
  await expect(page.getByText('Se cerró tu sesión.')).toBeVisible();
  await expect(talk(page)).toHaveCount(0);
  await expect(list(page)).toHaveCount(0);
  await expect(page.locator('main').getByRole('link', { name: 'Entrar de nuevo' })).toBeVisible();
});

for (const { name, width, dark } of [
  { name: 'escritorio', width: 1440, dark: false },
  { name: 'telefono', width: 390, dark: true },
  { name: 'angosto', width: 320, dark: false },
])
  test(`the question about the account, and where they are, can be used: ${name}`, async ({ browser, baseURL }) => {
    const { page } = await device(browser, baseURL!);
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' });
    const look = async (what: string) => {
      await page.screenshot({ path: `e2e/shots/cuenta-${name}-${what}.png` });
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect.soft(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(' | ')}`)).toEqual([]);
      expect.soft(await page.evaluate(sideways, 'body')).toEqual([]);
    };
    await ask(page, QUESTION, 'Respuesta 1');
    await look('pregunta');
    await button(page, 'Guardar en mi cuenta').click();
    await expect.poll(() => left(page)).toEqual(['', '']);
    if (width < 768) await button(page, 'Historial').click();
    await page.getByRole('button', { name: 'Borrar todas' }).click();
    await look('historial');
  });
