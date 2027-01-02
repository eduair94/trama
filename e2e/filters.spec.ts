import { expect, test, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { visit } from './ready';

/** Every page with a list to narrow, and one of its questions. */
const PAGES = {
  '/apps': 'Para qué',
  '/beneficios': 'Qué necesitás',
  '/servicios': 'Dónde',
  '/noticias': 'Tema',
  '/recursos': 'Para qué',
  '/tratamientos': 'Tipo de decisión',
  '/tratamientos/medicamentos': 'Grupo',
  '/profesionales/novedades': 'Tipo',
  '/profesionales': 'Tipo',
  '/investigacion/trabajos': 'Tema',
  '/investigacion/ia/estudios': 'Condición',
  '/investigacion/ia/esquizofrenia/estudios': 'Señal',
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
      await visit(page, path);
      const opener = openerOf(page, title);
      const sheet = sheetOf(page, title);
      const none = await opener.innerText();
      await expect(sheet).toBeHidden();
      // All the questions of the page together leave most of a phone for the list.
      const taken = await page.locator('main .filters .picker').evaluateAll((all) => {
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
      await visit(page, path);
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
  await visit(page, '/servicios?tipo=drogas&gratis=si&q=grupo');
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
  await visit(page, '/servicios');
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
    expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest('[role=dialog]'))).toBe(
      true,
    );
  }
  await sheet.getByRole('button', { name: 'Ver resultados' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/para=/);
  await expect(opener).toBeFocused();
});

test('Enter on an answer sends this question, and closes it', async ({ page }) => {
  await visit(page, '/servicios');
  await openerOf(page, 'Para quién').click();
  const sheet = sheetOf(page, 'Para quién');
  await sheet.getByRole('checkbox').first().check();
  await sheet.getByRole('checkbox').first().press('Enter');
  await expect(sheet).toBeHidden();
  await expect(page).toHaveURL(/para=/);
});

test('a press that begins inside and ends outside does not close it', async ({ page }) => {
  await visit(page, '/servicios');
  await openerOf(page, 'Dónde').click();
  const sheet = sheetOf(page, 'Dónde');
  const box = (await sheet.getByRole('searchbox').boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(1200, 10);
  await page.mouse.up();
  await page.waitForTimeout(200);
  await expect(sheet).toBeVisible();
});

test('a choice whose page never came is not left written in the question', async ({ page }) => {
  await visit(page, '/servicios?tipo=drogas');
  // The page with Montevideo stays on its way.
  await page.route(/donde=Montevideo/, () => {});
  await openerOf(page, 'Dónde').click();
  await sheetOf(page, 'Dónde').getByRole('checkbox', { name: 'Montevideo' }).check();
  await apply(sheetOf(page, 'Dónde'));
  await expect(openerOf(page, 'Dónde')).toHaveText('Dónde Montevideo');
  await page.getByRole('link', { name: 'Quitar filtros' }).click();
  await expect(page).toHaveURL(/\/servicios$/);
  await expect(openerOf(page, 'Dónde')).toHaveText('Dónde Todo el país');
});

test('wherever the question is in the window, its panel is whole and the page does not move', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 844 });
  await visit(page, '/beneficios');
  const opener = openerOf(page, 'Dónde');
  const sheet = sheetOf(page, 'Dónde');
  for (const place of [90, 250, 380, 440, 520, 700]) {
    // Until it is there: on a wide screen the button is changed for another as the page starts, and one that left cannot be placed.
    await expect
      .poll(() =>
        opener.evaluate((node, y) => {
          window.scrollBy({ top: node.getBoundingClientRect().top - y, behavior: 'instant' });
          return Math.abs(node.getBoundingClientRect().top - y);
        }, place),
      )
      .toBeLessThan(1);
    const before = await page.evaluate(() => window.scrollY);
    await opener.click();
    await expect(sheet).toBeVisible();
    const box = (await sheet.boundingBox())!;
    expect(box.y, `the top, with the question at ${place}`).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height, `the bottom, with the question at ${place}`).toBeLessThanOrEqual(844);
    expect(await page.evaluate(() => window.scrollY), `the page, with the question at ${place}`).toBe(before);
    await sheet.getByRole('button', { name: 'Cerrar' }).click();
    await expect(sheet).toBeHidden();
  }
});

for (const colorScheme of ['light', 'dark'] as const)
  for (const width of [1280, 320])
    test(`an open question meets the accessibility rules, ${colorScheme} at ${width}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width, height: 844 });
      await visit(page, '/psiquiatras?depto=Montevideo&depto=Salto');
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
  await visit(page, '/servicios');
  await page.addStyleTag({ content: 'html { font-size: 200% }' });
  await openerOf(page, 'Dónde').click();
  const sheet = sheetOf(page, 'Dónde');
  await expect(sheet.getByRole('button', { name: 'Ver resultados' })).toBeInViewport({ ratio: 1 });
  const seen = await sheet.evaluate((dialog) => {
    const list = dialog.querySelector('[data-answers]')!;
    return { room: list.clientHeight, wide: dialog.scrollWidth - dialog.clientWidth, list: list.scrollWidth - list.clientWidth };
  });
  expect(seen.room).toBeGreaterThanOrEqual(88);
  expect([seen.wide, seen.list]).toEqual([0, 0]);
});
