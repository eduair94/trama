import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('each message has its own answer, and one that does not go out keeps its text', async ({ page }) => {
  await page.goto('/revision');
  await page.getByLabel('Clave').fill('solo-para-pruebas-0123456789');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  const older = page.getByRole('listitem').filter({ hasText: 'soy ana' });
  const box = older.getByRole('textbox');
  await older.getByText(/^Respuesta al mensaje \d+$/).click();
  await expect(box).toBeFocused();
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`)).toEqual([]);

  // No mail server listens in the tests.
  await box.fill('Hola, Ana.');
  await older.getByRole('button', { name: 'Enviar respuesta' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'no salió' })).toBeVisible();
  await expect(box).toHaveValue('Hola, Ana.');
  await expect(page.getByRole('listitem').filter({ hasText: 'soy beto' }).getByRole('textbox')).toHaveValue('');
});
