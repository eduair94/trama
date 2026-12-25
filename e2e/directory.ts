import type { Page } from '@playwright/test';

/* The directory of psychiatrists, for the tests that use it. */

export const department = (page: Page) => page.locator('.picker').filter({ hasText: 'Departamento' });
export async function choose(page: Page, name: string) {
  await department(page).click();
  const sheet = page.getByRole('dialog', { name: 'Departamento' });
  await sheet.getByRole('checkbox', { name: new RegExp(`^${name}`) }).check();
  await sheet.getByRole('button', { name: 'Ver resultados' }).click();
}
export const cards = (page: Page) => page.locator('#lista ~ ul > li');
