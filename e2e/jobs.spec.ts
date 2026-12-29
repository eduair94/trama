import { expect, test } from '@playwright/test';
import { ready, visit } from './ready';

test('from an offer to the alert, with its profession already marked', async ({ page }) => {
  await visit(page, '/trabajo');
  await page.getByRole('link', { name: 'Psiquiatra para una policlínica en Artigas' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Psiquiatra para una policlínica en Artigas');
  await expect(page.locator('main')).toContainText('Cierra el');
  await expect(page.getByRole('link', { name: 'Ver las bases y anotarse' })).toHaveAttribute('href', 'https://example.org/llamado/1');
  await page.getByRole('link', { name: 'Avisame', exact: true }).click();
  await expect(page.getByRole('checkbox', { name: 'Psiquiatría' }).last()).toBeChecked();
  await page.getByLabel('Tu correo').fill('ana@example.org');
  await page.getByRole('button', { name: 'Avisame' }).click();
  await expect(page.locator('main').getByRole('status')).toContainText('Te mandamos un correo');
});

test('what is wrong is told where it is, and what was written stays', async ({ page }) => {
  await visit(page, '/trabajo?profesion=psiquiatria');
  const alert = page.locator('form').filter({ has: page.getByLabel('Tu correo') });
  await page.getByLabel('Tu correo').fill('ana@example.org');
  await alert.getByRole('checkbox', { name: 'Psiquiatría' }).uncheck();
  await alert.getByRole('button', { name: 'Avisame' }).click();
  await expect(page.locator('main').getByRole('alert')).toBeFocused();
  await expect(page.getByLabel('Tu correo')).toHaveValue('ana@example.org');
});

test('an offer that closed is not on the list', async ({ page }) => {
  await page.goto('/trabajo');
  await expect(page.locator('main')).not.toContainText('ya cerró');
  await expect(page.getByRole('heading', { name: '4 ofertas abiertas' })).toBeVisible();
});

test('an institution sends an offer, and it is seen once a person approves it', async ({ page }) => {
  await page.goto('/trabajo/publicar');
  await ready(page);
  const title = 'Terapista ocupacional para un centro de Colonia';
  await page.getByLabel('Puesto y lugar').fill(title);
  await page.getByLabel('Institución', { exact: true }).fill('Centro de Colonia');
  await page.getByLabel('Una página tuya').fill('https://example.org/colonia');
  await page.getByRole('checkbox', { name: 'Terapia ocupacional' }).check();
  await page.getByRole('checkbox', { name: 'Colonia' }).check();
  await page.getByLabel('Qué se hace y qué se pide').fill('Talleres con personas adultas, 30 horas por semana.');
  await page.getByLabel('Cómo anotarse').fill('Escribir a centro@example.org');
  await page.getByLabel('Tu correo').fill('direccion@example.org');
  await page.getByRole('button', { name: 'Mandar la oferta' }).click();
  await expect(page.locator('main').getByRole('status')).toContainText('Recibimos la oferta');

  await page.goto('/revision');
  await page.getByLabel('Clave').fill('solo-para-pruebas-0123456789');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  const offer = page.locator('details').filter({ hasText: title });
  await offer.locator('summary').click();
  await expect(offer).toContainText('direccion@example.org');
  await offer.getByRole('button', { name: 'Publicar', exact: true }).click();
  // Nothing listens at the mail server of the tests: the offer goes out all the same, and the panel says so.
  await expect(page.locator('main').getByRole('alert')).toContainText('no salió el correo');

  await page.goto('/trabajo?profesion=terapia-ocupacional');
  await page.getByRole('link', { name: title }).click();
  await expect(page.locator('main')).toContainText('Escribir a centro@example.org');
  await expect(page.locator('main')).not.toContainText('direccion@example.org');

  // Out again, so that the other tests find the list as it was.
  await page.goto('/revision');
  const listed = page.locator('details').filter({ hasText: title });
  await listed.locator('summary').click();
  await listed.getByRole('button', { name: 'Sacar de la lista' }).click();
  await expect(page.locator('main').getByRole('status')).toContainText('no se ve en el sitio');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the alert is asked for too', async ({ page }) => {
    await page.goto('/trabajo');
    await page.getByLabel('Tu correo').fill('beto@example.org');
    await page.getByRole('checkbox', { name: 'Psicología' }).last().check();
    await page.getByRole('button', { name: 'Avisame' }).click();
    await expect(page.locator('main').getByRole('status')).toContainText('Te mandamos un correo');
  });
});
