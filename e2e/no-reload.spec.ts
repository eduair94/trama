import { expect, test, type Page } from '@playwright/test';

/** Leaves a mark in the document: a page that loads again loses it. */
const mark = (page: Page) => page.evaluate(() => void Object.assign(window, { sameDocument: true }));
const isSame = (page: Page) => page.evaluate(() => 'sameDocument' in window);
const department = (page: Page) => page.locator('.picker').filter({ hasText: 'Departamento' });
async function choose(page: Page, name: string) {
  await department(page).click();
  const sheet = page.locator('#elegir-depto');
  await sheet.getByRole('checkbox', { name: new RegExp(`^${name}`) }).check();
  await sheet.getByRole('button', { name: 'Ver resultados' }).click();
}
const cards = (page: Page) => page.locator('#lista ~ ul > li');

test('the directory filters, searches and grows in place, and the address can be shared', async ({ page }) => {
  await page.goto('/psiquiatras');
  await mark(page);
  await expect(cards(page)).toHaveCount(24);
  await page.getByRole('link', { name: /^Mostrar 24 más/ }).click();
  await expect(cards(page)).toHaveCount(48);
  await expect(page).toHaveURL(/\/psiquiatras\?pagina=2$/);
  // The keyboard goes on from the first new card.
  await expect(cards(page).nth(24).getByRole('link')).toBeFocused();

  await choose(page, 'Colonia');
  await expect(page).toHaveURL(/\/psiquiatras\?depto=Colonia$/);
  await expect(page.getByRole('heading', { name: /^\d+ psiquiatras en Colonia$/ })).toBeVisible();
  const total = Number((await page.locator('#lista').innerText()).match(/\d+/)![0]);
  await expect(cards(page)).toHaveCount(Math.min(total, 24));

  const [surname] = (await cards(page).first().getByRole('link').innerText()).split(' ').slice(-1);
  await page.getByLabel('Nombre o apellido').pressSequentially(surname!, { delay: 20 });
  await expect(page).toHaveURL(new RegExp(`depto=Colonia&q=`));
  await expect(cards(page).first()).toContainText(surname!);
  expect(await isSame(page)).toBe(true);

  // The same address, opened anew, says the same.
  const shown = await cards(page).allInnerTexts();
  await page.reload();
  expect(await cards(page).allInnerTexts()).toEqual(shown);

  await mark(page);
  await page.getByRole('link', { name: 'Quitar filtros' }).click();
  await expect(page).toHaveURL(/\/psiquiatras$/);
  await expect(cards(page)).toHaveCount(24);
  await expect(page.getByLabel('Nombre o apellido')).toHaveValue('');
  expect(await isSame(page)).toBe(true);
});

test('the cards ask for nobody until one is opened: it held up the filters', async ({ page }) => {
  const ahead: string[] = [];
  page.on('request', (request) => {
    const { pathname, searchParams } = new URL(request.url());
    if (searchParams.has('_rsc')) ahead.push(pathname);
  });
  await page.goto('/psiquiatras');
  await page.getByRole('link', { name: /^Mostrar 24 más/ }).click();
  await expect(cards(page)).toHaveCount(48);
  await cards(page).nth(47).scrollIntoViewIfNeeded();
  await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
  // The footer's links do ask ahead: by then the cards had their turn.
  await expect.poll(() => ahead).toContain('/contacto');
  await page.waitForLoadState('networkidle');
  expect(ahead.filter((path) => /^\/psiquiatras\/(?!mapa$)/.test(path))).toEqual([]);
});

const topOf = (page: Page) => page.locator('#lista').evaluate((node) => Math.round(node.getBoundingClientRect().top));

test('a search from far down the list goes up to its answer', async ({ page }) => {
  await page.goto('/psiquiatras');
  await page.getByRole('link', { name: /^Mostrar 24 más/ }).click();
  await expect(cards(page)).toHaveCount(48);
  await cards(page).nth(40).scrollIntoViewIfNeeded();
  expect(await topOf(page)).toBeLessThan(-500);
  await page.getByLabel('Nombre o apellido').pressSequentially('tamara', { delay: 20 });
  await expect(cards(page).first()).toContainText('Tamara');
  await expect(page.locator('#lista')).toBeInViewport();
  await expect(cards(page).first()).toBeInViewport();
  // Under the header, not behind it.
  expect(await topOf(page)).toBeGreaterThan(59);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true });

  test('the box stays in sight while the reader types, and to send it shows the answer', async ({ page }) => {
    await page.goto('/psiquiatras');
    const box = page.getByLabel('Nombre o apellido');
    await box.tap();
    const before = await page.evaluate(() => window.scrollY);
    await box.pressSequentially('tamara', { delay: 20 });
    await expect(cards(page).first()).toContainText('Tamara');
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
    // Nothing new to ask for: the answer was already there, further down.
    await box.press('Enter');
    await expect.poll(() => topOf(page)).toBeLessThan(664 / 2);
    await expect(cards(page).first()).toBeInViewport({ ratio: 1 });
    await expect(box).not.toBeFocused();

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await choose(page, 'Montevideo');
    await expect(page).toHaveURL(/depto=Montevideo&q=tamara$/);
    await expect.poll(() => topOf(page)).toBeLessThan(664 / 2);
    await expect(cards(page).first()).toBeInViewport({ ratio: 1 });
  });
});

test('back from a person, the list is as it was left', async ({ page }) => {
  await page.goto('/psiquiatras');
  await mark(page);
  await choose(page, 'Montevideo');
  await page.getByRole('link', { name: /^Mostrar 24 más/ }).click();
  await expect(cards(page)).toHaveCount(48);
  await cards(page).nth(30).getByRole('link').click();
  await expect(page).toHaveURL(/\/psiquiatras\/[a-z-]+$/);
  await page.goBack();
  await expect(page).toHaveURL(/depto=Montevideo&pagina=2$/);
  await expect(cards(page)).toHaveCount(48);
  await expect(department(page)).toHaveText('Departamento Montevideo');
  expect(await isSame(page)).toBe(true);
  // A link to the page without filters, from the header, clears them.
  await page.getByRole('banner').getByRole('link', { name: 'Psiquiatras', exact: true }).click();
  await expect(cards(page)).toHaveCount(24);
  await expect(department(page)).toHaveText('Departamento Todo el país');
});

test('a list that cannot be brought says so and offers another way', async ({ page }) => {
  await page.goto('/psiquiatras');
  await page.route('**/api/psiquiatras*', (route) => route.abort());
  await choose(page, 'Colonia');
  await expect(page.getByRole('alert').filter({ hasText: 'No pudimos traer la lista' })).toBeVisible();
  await page.getByRole('link', { name: 'Cargar la página de nuevo' }).click();
  await expect(page.getByRole('heading', { name: /en Colonia$/ })).toBeVisible();
});

test('a department of the map opens its list', async ({ page }) => {
  await page.goto('/psiquiatras/mapa');
  await mark(page);
  await page.getByRole('link', { name: /^Colonia: \d+ psiquiatras/ }).click();
  await expect(page).toHaveURL(/\/psiquiatras\?depto=Colonia$/);
  await expect(page.getByRole('heading', { name: /en Colonia$/ })).toBeVisible();
  expect(await isSame(page)).toBe(true);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the directory still filters and shows more', async ({ page }) => {
    await page.goto('/psiquiatras');
    await choose(page, 'Montevideo');
    await expect(page).toHaveURL(/depto=Montevideo/);
    await page.getByRole('link', { name: /^Mostrar/ }).click();
    await expect(cards(page)).toHaveCount(48);
  });
});

test('news: search and themes do not load the site again', async ({ page }) => {
  await page.goto('/noticias');
  await mark(page);
  await page.getByRole('searchbox').fill('protocolo');
  await page.getByRole('searchbox').press('Enter');
  await expect(page).toHaveURL(/q=protocolo/);
  await expect(page.locator('main h2 a, main h3 a').first()).toContainText(/protocolo/i);
  await page.goBack();
  await expect(page).toHaveURL(/\/noticias$/);
  await expect(page.getByRole('searchbox')).toHaveValue('');
  expect(await isSame(page)).toBe(true);
});

test('a message is sent in place, and one that fails is not lost', async ({ page }) => {
  await page.goto('/contacto');
  await mark(page);
  const message = page.getByRole('textbox', { name: /mensaje/i });
  await message.fill('La dirección de un centro juvenil cambió.');
  await page.route('**/api/contacto', (route) => route.abort());
  const send = page.locator('main form').last().getByRole('button');
  await send.click();
  await expect(page.locator('main').getByRole('alert')).toContainText('No se pudo enviar');
  await expect(message).toHaveValue(/centro juvenil/);
  await page.unroute('**/api/contacto');
  await send.click();
  const thanks = page.locator('main').getByRole('status');
  await expect(thanks).toContainText('Recibimos tu mensaje');
  await expect(thanks).toBeFocused();
  await expect(message).toHaveValue('');
  expect(await isSame(page)).toBe(true);
});

test('a wrong address of the newsletter is explained with the address still there', async ({ page }) => {
  await page.goto('/boletin');
  await mark(page);
  const mail = page.getByLabel('Tu correo');
  await mail.fill('ana@mal');
  await page.getByRole('button', { name: 'Suscribirme' }).click();
  await expect(mail).toHaveAttribute('aria-invalid', 'true');
  await expect(mail).toBeFocused();
  await expect(mail).toHaveValue('ana@mal');
  expect(await isSame(page)).toBe(true);
});
