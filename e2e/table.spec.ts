import { expect, test } from '@playwright/test';

const PAGE = '/psiquiatras/mapa';

test('a table is put in order from its headings, with the keyboard too', async ({ page }) => {
  await page.goto(PAGE);
  await page.getByText('Ver la tabla por departamento').click();
  const table = page.getByRole('table', { name: 'Psiquiatras que encontramos atendiendo' });
  const first = table.getByRole('rowheader').first();
  const people = table.getByRole('columnheader', { name: 'Personas' });
  await people.getByRole('button').click();
  await expect(people).toHaveAttribute('aria-sort', 'descending');
  await expect(first).toHaveText('Montevideo');
  await page.keyboard.press('Enter');
  await expect(people).toHaveAttribute('aria-sort', 'ascending');
  await expect(first).not.toHaveText('Montevideo');
  // Whoever has no data stays at the end, whatever the order.
  await expect(table.getByRole('row').last()).toContainText('Sin datos');
  await table.getByRole('button', { name: 'Lugar' }).click();
  await expect(first).toHaveText('Artigas');
  await expect(people).not.toHaveAttribute('aria-sort');
});

test('on a phone each row is a card with its labels, and the order comes from a list', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(PAGE);
  await page.getByText('Ver la tabla por departamento').click();
  const table = page.getByRole('table', { name: 'Psiquiatras que encontramos atendiendo' });
  await expect(table.getByRole('columnheader')).toHaveCount(0);
  // The button is for who has no JavaScript: here the list is enough.
  await expect(page.getByRole('button', { name: 'Ordenar' })).toBeHidden();
  const cards = table.getByRole('row');
  await expect(cards).toHaveCount(19);
  await expect(cards.first()).toContainText(/Personas\s*\d+/);
  await page.getByLabel('Ordenar por').selectOption({ label: 'Lugar, de la Z a la A' });
  await expect(cards.last()).toContainText('Artigas');
  await expect(cards.first()).toContainText('Treinta y Tres');
});

test('a table with few rows offers no order, and keeps its headings', async ({ page }) => {
  await page.goto('/datos');
  const table = page.getByRole('table', { name: 'Registros de intentos de suicidio por año' });
  await expect(table.getByRole('columnheader')).toHaveText(['Año', 'Registros', 'Fuente']);
  await expect(table.getByRole('button')).toHaveCount(0);
});

test('every value of a card on a phone says what it is', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ['/datos', '/investigacion/cruces', '/investigacion/conclusiones', '/psiquiatras/mapa', '/psiquiatras']) {
    await page.goto(path);
    await page.evaluate(() => document.querySelectorAll('details').forEach((closed) => (closed.open = true)));
    const tables = await page.getByRole('table').all();
    expect(tables.length, path).toBeGreaterThan(0);
    for (const table of tables) {
      const headings = await table.locator('th[scope=col]').evaluateAll((cells) => cells.map((cell) => cell.textContent));
      if (headings.length === 2) {
        await expect(table.getByRole('columnheader')).toHaveText(headings as string[]);
        continue;
      }
      const row = table.getByRole('row').first();
      await expect(row.getByRole('rowheader')).toBeVisible();
      for (const [index, cell] of (await row.getByRole('cell').all()).entries()) {
        await expect(cell.getByText(headings[index + 1]!, { exact: true })).toBeVisible();
      }
    }
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a table is put in order from its headings, and the rest of the address stays', async ({ page }) => {
    await page.goto('/investigacion/cruces?orden-tabla-temas=1-desc');
    const table = page.getByRole('table', { name: /^Tasa de suicidio/ });
    await table.getByRole('columnheader', { name: 'Departamento' }).getByRole('button').click();
    await expect(page).toHaveURL(/\?orden-tabla-temas=1-desc&orden-tabla-departamentos=0-asc#tabla-departamentos$/);
    await expect(table.getByRole('rowheader').first()).toHaveText('Artigas');
    await expect(table.getByRole('columnheader', { name: 'Departamento' })).toHaveAttribute('aria-sort', 'ascending');
    await table.getByRole('columnheader', { name: 'Departamento' }).getByRole('button').click();
    await expect(table.getByRole('rowheader').first()).toHaveText('Treinta y Tres');
  });
  test('on a phone the order comes from the list and its button', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(PAGE);
    await page.getByText('Ver la tabla por departamento').click();
    await page.getByLabel('Ordenar por').selectOption({ label: 'Lugar, de la Z a la A' });
    await page.getByRole('button', { name: 'Ordenar' }).click();
    // The page comes back with the table in sight, not folded as it was at first.
    await expect(page.locator('details[open] table')).toHaveCount(1);
    await expect(page.getByRole('rowheader').first()).toHaveText('Treinta y Tres');
    await expect(page.getByRole('rowheader').first()).toBeVisible();
  });
});
