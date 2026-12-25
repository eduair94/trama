import { expect, test, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Every page with a list to narrow, and one of its questions. */
const PAGES = {
  '/apps': 'Para qué',
  '/beneficios': 'Qué necesitás',
  '/servicios': 'Dónde',
  '/noticias': 'Tema',
  '/recursos': 'Para qué',
  '/tratamientos': 'Tipo de decisión',
  '/profesionales': 'Tipo',
  '/investigacion/trabajos': 'Tema',
  '/psiquiatras': 'Dónde trabaja',
};
const openerOf = (page: Page, title: string) => page.locator('main .picker').filter({ hasText: new RegExp(`^${title} `) });
const sheetOf = (page: Page, title: string) => page.getByRole('dialog', { name: title, exact: true });
const labelOf = async (option: Locator) => (await option.locator('span').first().innerText()).trim();
const apply = (sheet: Locator) => sheet.getByRole('button', { name: 'Ver resultados' }).click();

for (const width of [1280, 390, 320])
  for (const [path, title] of Object.entries(PAGES))
    test(`${path} at ${width}: several answers at once, in the address and one by one out`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      const opener = openerOf(page, title);
      const sheet = sheetOf(page, title);
      const none = await opener.innerText();
      await expect(sheet).toBeHidden();
      // All the questions of the page together leave most of a phone for the list.
      const taken = await page.locator('main .picker').evaluateAll((all) => {
        const boxes = all.map((node) => node.getBoundingClientRect());
        return Math.max(...boxes.map((box) => box.bottom)) - Math.min(...boxes.map((box) => box.top));
      });
      expect(taken).toBeLessThan(844 / 2);

      await opener.click();
      await expect(sheet).toBeVisible();
      const box = (await sheet.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      // On a phone it rests on the lower edge of the screen, and the button that applies it is in sight.
      if (width < 800) expect(Math.round(box.y + box.height)).toBe(844);
      await expect(sheet.getByRole('button', { name: 'Ver resultados' })).toBeInViewport({ ratio: 1 });

      const options = sheet.locator('.pick');
      const chosen = [await labelOf(options.nth(0)), await labelOf(options.nth(1))];
      await options.nth(0).click();
      await options.nth(1).click();
      await apply(sheet);
      await expect(sheet).toBeHidden();
      const several = chosen.join(' y ');
      await expect(opener).toHaveText(`${title} ${several}`);
      await expect.poll(() => new Set(new URL(page.url()).searchParams.keys()).size).toBe(1);
      expect(new URL(page.url()).searchParams.size).toBe(2);
      await expect(opener).toBeFocused();

      // The same address, opened anew, says the same.
      await page.reload();
      await expect(opener).toHaveText(`${title} ${several}`);
      for (const label of chosen.toReversed()) {
        await page
          .getByRole('list', { name: 'Elegido' })
          .getByRole('link', { name: `Quitar ${label}`, exact: true })
          .click();
        await expect(page.getByRole('link', { name: `Quitar ${label}`, exact: true })).toHaveCount(0);
      }
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      expect(await opener.innerText()).toBe(none);
    });

for (const [path, title] of [
  ['/servicios', 'Dónde'],
  ['/psiquiatras', 'Departamento'],
] as const)
  for (const width of [1280, 390])
    test(`${path} at ${width}: the answers are looked for by their letters, and leaving changes nothing`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      const opener = openerOf(page, title);
      const sheet = sheetOf(page, title);
      await opener.click();
      const search = sheet.getByRole('searchbox');
      await search.fill('MONTEVÍ');
      await expect(sheet.locator('.pick:visible')).toHaveCount(1);
      // Enter looks for answers: it does not send the form.
      await search.press('Enter');
      await expect(sheet).toBeVisible();
      await sheet.getByRole('checkbox', { name: /Montevideo/ }).check();
      await search.fill('xyz');
      await expect(sheet.getByText('No hay opciones con esas letras.')).toBeVisible();

      await page.keyboard.press('Escape');
      if (await sheet.isVisible()) await page.keyboard.press('Escape');
      await expect(sheet).toBeHidden();
      await expect(opener).toHaveText(`${title} Todo el país`);
      await expect(opener).toBeFocused();
      await expect(page).toHaveURL(new RegExp(`${path}$`));

      // Neither does pressing outside of it.
      await opener.click();
      await expect(search).toHaveValue('');
      await sheet.getByRole('checkbox', { name: /Montevideo/ }).check();
      await page.mouse.click(width - 30, 4);
      await expect(sheet).toBeHidden();
      await opener.click();
      await expect(sheet.getByRole('checkbox', { name: /Montevideo/ })).not.toBeChecked();
    });

test('what was chosen in one question stays while another one changes, and so do the words', async ({ page }) => {
  await page.goto('/servicios?tipo=drogas&gratis=si&q=grupo');
  await openerOf(page, 'Dónde').click();
  await sheetOf(page, 'Dónde').getByRole('checkbox', { name: 'Montevideo' }).check();
  await apply(sheetOf(page, 'Dónde'));
  await expect(page).toHaveURL(/donde=Montevideo/);
  const search = new URL(page.url()).searchParams;
  expect(Object.fromEntries(search)).toEqual({ q: 'grupo', tipo: 'drogas', donde: 'Montevideo', gratis: 'si' });
  await page.getByRole('link', { name: 'Quitar filtros' }).click();
  await expect(page).toHaveURL(/\/servicios$/);
  await expect(openerOf(page, 'Dónde')).toHaveText('Dónde Todo el país');
});

test('the keyboard opens, chooses, applies and stays inside', async ({ page }) => {
  await page.goto('/servicios');
  const opener = openerOf(page, 'Para quién');
  const sheet = sheetOf(page, 'Para quién');
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(sheet.getByRole('button', { name: 'Cerrar' })).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(sheet.getByRole('checkbox').first()).toBeChecked();
  for (let step = 0; step < 14; step++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest('dialog'))).toBe(true);
  }
  await sheet.getByRole('button', { name: 'Ver resultados' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/para=/);
  await expect(opener).toBeFocused();
});

for (const colorScheme of ['light', 'dark'] as const)
  for (const width of [1280, 320])
    test(`an open question meets the accessibility rules, ${colorScheme} at ${width}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/psiquiatras?depto=Montevideo&depto=Salto');
      await openerOf(page, 'Departamento').click();
      await expect(sheetOf(page, 'Departamento')).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`)).toEqual([]);
      const low = await sheetOf(page, 'Departamento')
        .locator('.pick, button, input[type=search]')
        .evaluateAll((all) => all.filter((node) => node.getBoundingClientRect().height < 44).map((node) => node.outerHTML));
      expect(low).toEqual([]);
      await page.screenshot({ path: `e2e/shots/picker-${colorScheme}-${width}.png` });
    });

test('with letters twice as big on a small phone, the answers and the button still fit', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/servicios');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });
  await openerOf(page, 'Dónde').click();
  const sheet = sheetOf(page, 'Dónde');
  await expect(sheet.getByRole('button', { name: 'Ver resultados' })).toBeInViewport({ ratio: 1 });
  const seen = await sheet.evaluate((dialog) => {
    const list = dialog.querySelector('fieldset')!.parentElement!;
    return { room: list.clientHeight, wide: dialog.scrollWidth - dialog.clientWidth, list: list.scrollWidth - list.clientWidth };
  });
  expect(seen.room).toBeGreaterThanOrEqual(88);
  expect([seen.wide, seen.list]).toEqual([0, 0]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const width of [1280, 390])
    test(`the questions open, take several answers and send them, at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/servicios');
      await openerOf(page, 'Dónde').click();
      const sheet = page.locator('#elegir-donde');
      await expect(sheet).toBeVisible();
      await expect(sheet.getByRole('searchbox')).toBeHidden();
      await sheet.getByRole('checkbox', { name: 'Montevideo' }).check();
      await sheet.getByRole('checkbox', { name: 'Salto' }).check();
      await apply(sheet);
      await expect(page).toHaveURL(/donde=Montevideo&donde=Salto/);
      await expect(openerOf(page, 'Dónde')).toHaveText('Dónde Montevideo y Salto');
    });
});
