import { expect, test, type Page } from '@playwright/test';

/** Answers for Google and Microsoft with an empty script, and notes what the page asked of anybody outside. */
async function watch(page: Page) {
  const outside: string[] = [];
  await page.route(
    (url) => url.hostname !== '127.0.0.1',
    (route) => {
      outside.push(route.request().url());
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    },
  );
  return outside;
}
/** What was handed to Analytics, in order. */
const sent = (page: Page) =>
  page.evaluate(() =>
    (window.dataLayer ?? [])
      .map((entry) => [...(entry as IArguments)] as [string, string, Record<string, string>?])
      .filter(([kind]) => kind === 'event')
      .map(([, name, data]) => [name, data?.page_location ? new URL(data.page_location).pathname : (data?.link_domain ?? '')]),
  );
const off = (page: Page) => page.evaluate(() => (window as unknown as Record<string, unknown>)['ga-disable-G-PRUEBA']);
const clarity = (page: Page) => page.evaluate(() => (window.clarity?.q ?? []).map((call) => (call as string[])[0]));
const question = (page: Page) => page.getByRole('complementary', { name: 'Medición' });

test('nobody outside hears of a reader who has not answered, or said no', async ({ page }) => {
  const outside = await watch(page);
  await page.goto('/noticias');
  await expect(question(page)).toBeVisible();
  await question(page).getByRole('button', { name: 'No, gracias' }).click();
  await expect(page).toHaveURL(/\/noticias$/);
  await expect(question(page)).toHaveCount(0);
  await page.goto('/');
  await expect(question(page)).toHaveCount(0);
  expect(outside).toEqual([]);
});

test('a yes measures the news and stops before the help page', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  const outside = await watch(page);
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toEqual([['page_view', '/noticias']]);
  expect(outside.map((address) => new URL(address).hostname).sort()).toEqual(['www.clarity.ms', 'www.googletagmanager.com']);
  expect(await clarity(page)).toEqual(['consentv2']);

  await page.locator('main h2 a, main h3 a').first().click();
  await expect.poll(async () => (await sent(page)).length).toBe(2);
  expect((await sent(page))[1]![1]).toMatch(/^\/noticias\/./);

  // Without loading the site again: the scripts are still there and must not see it.
  await page.getByRole('link', { name: 'Pedir ayuda' }).click();
  await expect(page).toHaveURL(/\/ayuda$/);
  expect(await off(page)).toBe(true);
  expect(await clarity(page)).toEqual(['consentv2', 'stop']);
  await page.waitForTimeout(500);
  expect(await sent(page)).toHaveLength(2);

  await page.getByRole('link', { name: 'Trama', exact: true }).first().click();
  await expect.poll(async () => (await sent(page))[2]).toEqual(['page_view', '/']);
  expect(await off(page)).toBe(false);
  expect(await clarity(page)).toEqual(['consentv2', 'stop', 'start', 'consentv2']);
  expect(errors).toEqual([]);
});

test('a yes does not reach searches, help, or the answer changed in Privacidad', async ({ page }) => {
  const outside = await watch(page);
  await page.goto('/privacidad');
  await page.locator('main').getByRole('button', { name: 'Acepto' }).click();
  await expect(page.getByText('Hoy la medición está aceptada')).toBeVisible();
  outside.length = 0;
  for (const path of ['/ayuda', '/psiquiatras', '/tratamientos', '/noticias?q=protocolo']) {
    await page.goto(path);
    await page.waitForTimeout(400);
    expect(await sent(page), path).toEqual([]);
  }
  expect(outside).toEqual([]);
  await page.goto('/privacidad');
  await page.locator('main').getByRole('button', { name: 'No, gracias' }).click();
  await expect(page.getByText('Hoy la medición está rechazada')).toBeVisible();
  outside.length = 0;
  await page.goto('/');
  expect(outside).toEqual([]);
});

test('a source that is opened counts, by its site only', async ({ page }) => {
  await watch(page);
  await page.goto('/como-trabajamos');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  await page.evaluate(() => document.addEventListener('click', (event) => event.preventDefault()));
  await page.locator('main a[href^="https://iris.paho.org"]').click();
  expect((await sent(page))[1]).toEqual(['source_open', 'iris.paho.org']);
});

test('nobody is asked for anything on the pages for asking for help, nor when the browser already said no', async ({ page, browser }) => {
  for (const path of ['/ayuda', '/psiquiatras', '/tratamientos', '/contacto']) {
    await page.goto(path);
    await expect(question(page), path).toHaveCount(0);
  }
  const context = await browser.newContext({ extraHTTPHeaders: { 'Sec-GPC': '1' } });
  const other = await context.newPage();
  await other.goto('/');
  await expect(question(other)).toHaveCount(0);
  await context.close();
});
