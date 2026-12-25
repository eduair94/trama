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
  const cards = table.getByRole('row');
  await expect(cards).toHaveCount(19);
  await expect(cards.first()).toContainText(/Personas\s*\d+/);
  await page.getByLabel('Ordenar por').selectOption({ label: 'Lugar, de la Z a la A' });
  await expect(cards.last()).toContainText('Artigas');
  await expect(cards.first()).toContainText('Treinta y Tres');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a table is a plain table and offers no order', async ({ page }) => {
    await page.goto(PAGE);
    await page.getByText('Ver la tabla por departamento').click();
    await expect(page.getByRole('rowheader').first()).toBeVisible();
    await page.setViewportSize({ width: 320, height: 640 });
    await expect(page.getByLabel('Ordenar por')).toBeHidden();
  });
});
