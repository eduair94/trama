import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { visit } from './ready';
import { sideways } from './sideways';

const lens = (page: Page) => page.getByRole('banner').getByRole('link', { name: 'Buscar' });
const finder = (page: Page) => page.getByRole('dialog', { name: 'Buscar en Trama' });
const box = (page: Page) => finder(page).getByRole('combobox', { name: 'Buscar en todo el sitio' });
const rows = (page: Page) => finder(page).getByRole('option');

test('the lens opens it, it finds while one types, and Enter goes to what is marked', async ({ page }) => {
  await visit(page, '/datos');
  await lens(page).click();
  await expect(box(page)).toBeFocused();
  // Before a word, where most people go.
  await expect(rows(page).first()).toHaveText(/^Pedir ayuda/);
  const answered = page.waitForResponse(
    (response) => response.url().endsWith('/api/buscar') && Boolean(response.request().postData()?.includes('"invalidez"')),
  );
  await box(page).pressSequentially('invalidez', { delay: 20 });
  await answered;
  const found = rows(page)
    .filter({ hasText: /Pensión por invalidez/i })
    .first();
  await expect(found).toBeVisible();
  // The arrows go down and come back; the first is the one that opens.
  const first = await rows(page).first().getAttribute('href');
  await page.keyboard.press('ArrowDown');
  await expect(rows(page).nth(1)).toHaveAttribute('data-highlighted');
  await page.keyboard.press('ArrowUp');
  await expect(rows(page).first()).toHaveAttribute('data-highlighted');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`${first}$`));
  await expect(finder(page)).toBeHidden();
});

test('Enter before the answer goes to the whole search, not to what was found for other words', async ({ page }) => {
  await page.route('**/api/buscar', () => {});
  await visit(page, '/datos');
  await page.keyboard.press('Control+k');
  await box(page).fill('ansiedad');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/buscar\?q=ansiedad$/);
  await expect(finder(page)).toBeHidden();
});

test('from far down a page, Enter opens the answer at its top', async ({ page }) => {
  await visit(page, '/noticias');
  await page.evaluate(() => window.scrollTo({ top: 1_200, behavior: 'instant' }));
  await page.keyboard.press('Control+k');
  await box(page).fill('pensión por invalidez');
  await expect(rows(page).first()).toHaveAttribute('href', '/beneficios/pension-por-invalidez');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/beneficios\/pension-por-invalidez$/);
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(0);
});

test('Ctrl+K opens it anywhere, and Esc gives the keyboard back', async ({ page }) => {
  await visit(page, '/guia');
  await lens(page).focus();
  await page.keyboard.press('Control+k');
  await expect(box(page)).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(finder(page)).toBeHidden();
  await expect(lens(page)).toBeFocused();
});

test('what is typed goes in no address, and whoever may be in danger sees the phone first', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (request) => asked.push(request.url()));
  await visit(page, '/noticias');
  await page.keyboard.press('Control+k');
  await box(page).fill('me quiero morir');
  const line = finder(page).locator('a[href="tel:08000767"]');
  await expect(line).toBeVisible();
  expect((await line.boundingBox())!.y).toBeLessThan((await rows(page).first().boundingBox())!.y);
  await expect(rows(page).first()).toHaveAttribute('href', '/ayuda');
  await expect(finder(page).getByText('«me quiero morir»')).toHaveCount(0);
  expect(asked.filter((address) => /morir/.test(address))).toEqual([]);
});

test('help stays first when the last words of a long question signal danger', async ({ page }) => {
  const q = 'Quería saber si el tratamiento que me están dando es adecuado para mí porque tengo muchas dudas. Tomé de más clonazepam';
  await visit(page, '/guia');
  await page.keyboard.press('Control+k');
  await box(page).fill(q);
  // Wait for actual suggestions. The first row alone can be the local fallback.
  await expect(finder(page).getByRole('status')).toHaveText(/[1-8] resultados/);
  await expect(rows(page).first()).toHaveAttribute('href', '/ayuda');
  await rows(page).filter({ hasText: 'Ver todo lo que encontramos' }).click();
  await expect(page.locator('main [role="status"]')).toContainText('Acá hay quien puede ayudar');
  await expect(page.locator('main a[href="/que-hacer/consumio-de-mas"]').first()).toBeVisible();
  await expect(page.locator('main h1')).toHaveText('Buscar en Trama');
  await expect(page).not.toHaveTitle(/Quería saber/);
  await expect(page.getByRole('button', { name: 'Compartir' })).toHaveCount(0);
});

test('an old response cannot replace urgent help with a medicine', async ({ page }) => {
  const medicine = { href: '/tratamientos/medicamentos', title: 'Medicamentos', text: '' };
  await page.route('**/api/buscar', (route) => route.fulfill({ json: { help: true, found: [medicine] } }));
  await visit(page, '/guia');
  await page.keyboard.press('Control+k');
  await box(page).fill(
    'Quería saber si el tratamiento que me están dando es adecuado para mí porque tengo muchas dudas. Ahora soy una carga',
  );
  await expect(finder(page).getByRole('status')).not.toBeEmpty();
  await expect(rows(page).first()).toHaveAttribute('href', '/ayuda');
  await expect(rows(page).filter({ hasText: 'Medicamentos' })).toHaveCount(0);
  await box(page).press('Enter');
  await expect(page).toHaveURL(/\/ayuda$/);
});

test('an ordinary question still opens the assistant when the first suggestion is a help page', async ({ page }) => {
  const help = { href: '/ayuda', title: 'Pedir ayuda', text: '' };
  await page.route('**/api/buscar', (route) => route.fulfill({ json: { help: true, found: [help] } }));
  await visit(page, '/guia');
  await page.keyboard.press('Control+k');
  await box(page).fill('¿Cómo me atiendo con mi prestador?');
  await expect(finder(page).getByRole('status')).not.toBeEmpty();
  await expect(rows(page).first()).toHaveAttribute('href', '/asistente');
  await expect(rows(page).nth(1)).toHaveAttribute('href', '/ayuda');
});

test('early Enter on a question in danger opens help without putting the question in an address', async ({ page }) => {
  await page.route('**/api/buscar', () => {});
  await visit(page, '/guia');
  await page.keyboard.press('Control+k');
  await box(page).fill(
    'Quería saber si el tratamiento que me están dando es adecuado para mí porque tengo muchas dudas. Ahora me quiero morir',
  );
  await box(page).press('Enter');
  await expect(page).toHaveURL(/\/ayuda$/);
});

test('a late sign with a typo replaces the previous suggestions even when the connection fails', async ({ page }) => {
  await visit(page, '/guia');
  await page.keyboard.press('Control+k');
  await box(page).fill('ansiedad');
  await expect(rows(page).first()).toHaveAttribute('href', '/trastornos/ansiedad');
  await page.route('**/api/buscar', (route) => route.abort());
  const failed = page.waitForEvent('requestfailed', (request) => request.url().endsWith('/api/buscar'));
  await box(page).fill(
    'Quería preguntar por el tratamiento que me están dando en la policlínica hace varias semanas. Ahora me quiero morri',
  );
  await expect(rows(page).first()).toHaveAttribute('href', '/ayuda');
  await failed;
  await expect(rows(page).first()).toHaveAttribute('href', '/ayuda');
  const more = rows(page).filter({ hasText: 'Ver todo lo que encontramos' });
  await expect(more).toBeVisible();
  expect((await more.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await box(page).press('Enter');
  await expect(page).toHaveURL(/\/ayuda$/);
});

test('with nothing found there is still a way on', async ({ page }) => {
  await visit(page, '/guia');
  await page.keyboard.press('Control+k');
  await box(page).fill('xyzxyz');
  await expect(finder(page).getByText('No encontramos nada con esas palabras.')).toBeVisible();
  await rows(page).filter({ hasText: 'Ver todo sobre' }).click();
  await expect(page).toHaveURL(/\/buscar\?q=xyzxyz$/);
});

test('a question goes to the assistant, which answers it at once', async ({ page }) => {
  await visit(page, '/guia');
  await page.keyboard.press('Control+k');
  await box(page).fill('¿Quién cobra la pensión por invalidez?');
  await expect(rows(page).first()).toHaveText(/^Preguntarle a la IA/);
  await rows(page).first().click();
  await expect(page).toHaveURL(/\/asistente$/);
  await expect(page.getByRole('region', { name: 'Conversación' })).toContainText('Respuesta 1');
  // Also from the assistant itself: another conversation, and the first one stays as it was.
  await page.keyboard.press('Control+k');
  await box(page).fill('¿Y la jubilación por incapacidad?');
  await rows(page).first().click();
  await expect(page.getByRole('region', { name: 'Conversación' })).toContainText('¿Y la jubilación por incapacidad?');
  await expect(page.getByRole('list', { name: 'Tus conversaciones' }).getByRole('listitem')).toHaveCount(2);
});

for (const scheme of ['light', 'dark'] as const)
  test(`it can be used by everybody, ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await visit(page, '/guia');
    await page.keyboard.press('Control+k');
    await box(page).fill('suicidio');
    await expect(finder(page).locator('a[href="tel:08000767"]')).toBeVisible();
    await page.screenshot({ path: `e2e/shots/buscador-${scheme}.png` });
    const { violations } = await new AxeBuilder({ page }).include('.finder').analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(' | ')}`)).toEqual([]);
    for (const [width, text] of [
      [640, ''],
      [844, ''],
      [640, '200%'],
    ] as const) {
      await page.setViewportSize({ width, height: 480 });
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), text);
      expect(await page.evaluate(sideways, '.finder'), `${width} ${text}`).toEqual([]);
    }
  });
