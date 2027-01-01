import { expect, test } from '@playwright/test';
import { visit } from './ready';

const PAGE = '/psiquiatras/mapa';

test('a table is put in order from its headings, with the keyboard too', async ({ page }) => {
  await visit(page, PAGE);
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
  await visit(page, PAGE);
  await page.getByText('Ver la tabla por departamento').click();
  const table = page.getByRole('table', { name: 'Psiquiatras que encontramos atendiendo' });
  await expect(table.getByRole('columnheader')).toHaveCount(0);
  const cards = table.getByRole('row');
  await expect(cards).toHaveCount(19);
  await expect(cards.first()).toContainText(/Personas\s*\d+/);
  await page.getByRole('button', { name: 'Ordenar por Sin ordenar' }).click();
  await page.getByRole('dialog', { name: 'Ordenar por' }).getByRole('button', { name: 'Lugar, de la Z a la A' }).click();
  await expect(page.getByRole('button', { name: 'Ordenar por Lugar, de la Z a la A' })).toBeFocused();
  await expect(cards.last()).toContainText('Artigas');
  await expect(cards.first()).toContainText('Treinta y Tres');
});

test('a table with few rows offers no order, and keeps its headings', async ({ page }) => {
  await visit(page, '/datos');
  const table = page.getByRole('table', { name: 'Registros de intentos de suicidio por año' });
  await expect(table.getByRole('columnheader')).toHaveText(['Año', 'Registros', 'Fuente']);
  await expect(table.getByRole('button')).toHaveCount(0);
});

test('every value of a card on a phone says what it is', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of [
    '/datos',
    '/investigacion/cruces',
    '/investigacion/conclusiones',
    '/investigacion/ia/resultado-positivo',
    '/psiquiatras/mapa',
    '/psiquiatras',
  ]) {
    await visit(page, path);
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
