import { expect, type Page } from '@playwright/test';

/** Each test is somebody else, from another address: the limits of tries are counted by visitor. */
export async function asSomebodyElse(page: Page) {
  const name = `p${crypto.randomUUID().slice(0, 8)}`;
  // Only to this site: the other hosts of a test do not expect it.
  await page.route('**/*', (route) =>
    route.fallback(
      /^\/api\/(cuenta\/|asistente)/.test(new URL(route.request().url()).pathname)
        ? { headers: { ...route.request().headers(), 'cf-connecting-ip': name } }
        : {},
    ),
  );
  return name;
}

/** Whose account opens the panels (`ADMINS` in playwright.config.ts). */
export const ADMIN = 'responsable';

/** Signs in through the page that stands for Google (e2e/identity.ts). `as`: who already has an account. */
export async function enter(page: Page, back = '/cuenta', as?: string) {
  const other = await asSomebodyElse(page);
  const name = as ?? other;
  await page.goto(`/cuenta?volver=${encodeURIComponent(back)}`);
  await page.getByRole('link', { name: 'Entrar con Google' }).click();
  await page.getByLabel('Nombre').fill(name);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page).toHaveURL(new RegExp(`${back.replace(/[?]/g, '\\?')}$`));
  return name;
}
