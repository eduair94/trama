import { expect, test } from '@playwright/test';
import { ready, visit } from './ready';

const PATH = '/profesionales/aportar';

test('a door chooses what is sent, and it reaches the review panel', async ({ page }) => {
  await visit(page, '/profesionales');
  await page.getByRole('link', { name: 'Aportá lo que sabés' }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Aportá lo que sabés');
  await page.locator('main .entry a', { hasText: 'Una tesis o un artículo' }).click();
  await expect(page.getByRole('radio', { name: 'Una tesis o un artículo' })).toBeChecked();
  await page.getByLabel('Contanos').fill('Falta mi tesis sobre residencias asistidas.');
  await page.getByLabel('Enlace o DOI').fill('https://www.researchgate.net/publication/1');
  await page.getByLabel('En qué trabajás').fill('Trabajo social');
  await page.getByRole('button', { name: 'Mandar aporte' }).click();
  await expect(page.locator('main').getByRole('status')).toContainText('Recibimos tu aporte');
  await expect(page.getByLabel('Contanos')).toHaveValue('');

  await page.goto('/revision');
  await page.getByLabel('Clave').fill('solo-para-pruebas-0123456789');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  const message = page.getByRole('listitem').filter({ hasText: 'residencias asistidas' });
  await expect(message).toContainText('aporte: una tesis o un artículo');
  await expect(message).toContainText('Enlace: https://www.researchgate.net/publication/1');
  await expect(message).toContainText('Trabaja en: Trabajo social');
  await expect(message).toContainText('No pidió figurar.');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('it is sent too', async ({ page }) => {
    await page.goto(`${PATH}?tipo=servicio`);
    await expect(page.getByRole('radio', { name: 'Un servicio o un grupo' })).toBeChecked();
    await page.getByLabel('Contanos').fill('Cerró el grupo de los jueves.');
    await page.getByRole('button', { name: 'Mandar aporte' }).click();
    await expect(page.locator('main').getByRole('status')).toContainText('Recibimos tu aporte');
  });
});

test('a wrong mail is explained and what was written stays', async ({ page }) => {
  await page.goto(PATH);
  await ready(page);
  await page.getByLabel('Contanos').fill('La dirección de un centro cambió.');
  // As if the pattern of the browser had let it pass.
  await page
    .locator('main form')
    .last()
    .evaluate((form: HTMLFormElement) => (form.noValidate = true));
  await page.getByLabel('Correo').fill('ana');
  await page.getByRole('button', { name: 'Mandar aporte' }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText('revisá la dirección');
  await expect(page.getByLabel('Contanos')).toHaveValue('La dirección de un centro cambió.');
});
