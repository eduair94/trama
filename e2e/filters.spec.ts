import { expect, test, type Page } from '@playwright/test';

/** Every page with filters, and one of its questions. */
const PAGES = {
  '/apps': 'Para qué',
  '/recursos': 'Para qué',
  '/beneficios': 'Qué necesitás',
  '/servicios': 'Para quién',
  '/noticias': 'Tema',
  '/tratamientos': 'Tipo de decisión',
  '/profesionales': 'Tipo',
  '/investigacion/trabajos': 'Tema',
};
const lineOf = (page: Page, title: string) => page.locator('main summary').filter({ hasText: new RegExp(`^${title}: `) });

for (const width of [390, 320])
  test.describe(`filters on a phone of ${width}`, () => {
    test.use({ viewport: { width, height: 844 }, contextOptions: { reducedMotion: 'reduce' } });
    for (const [path, title] of Object.entries(PAGES))
      test(path, async ({ page }) => {
        await page.goto(path);
        const line = lineOf(page, title);
        const nav = page.getByRole('navigation', { name: title, exact: true });
        await expect(line).toHaveText(`${title}: todo`);
        await expect(nav).toBeHidden();
        // All the questions of the page together leave most of the phone for the list.
        const taken = await page.locator('main details:visible:has(nav)').evaluateAll((all) => {
          const boxes = all.map((node) => node.getBoundingClientRect());
          return Math.max(...boxes.map((box) => box.bottom)) - Math.min(...boxes.map((box) => box.top));
        });
        expect(taken).toBeLessThan(844 / 2);

        await line.click();
        const option = nav.getByRole('link').nth(1);
        const label = (await option.innerText()).trim();
        await option.focus();
        await page.keyboard.press('Enter');
        // Folded again, with the choice in the line and the keyboard on it.
        await expect(line).toHaveText(`${title}: ${label}`);
        await expect(nav).toBeHidden();
        await expect(line).toBeFocused();
        await expect(line).toBeInViewport();

        // Choosing the same one again folds it too.
        await line.click();
        await nav.getByRole('link', { name: label, exact: true }).click();
        await expect(nav).toBeHidden();
      });
  });

test('on a wide screen the options are in sight, but for the long lists', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/servicios');
  await expect(page.getByRole('navigation', { name: 'Para quién' })).toBeVisible();
  await expect(lineOf(page, 'Para quién')).toBeHidden();
  await expect(page.getByRole('navigation', { name: 'Dónde' })).toBeHidden();
  await lineOf(page, 'Dónde').click();
  await page.getByRole('navigation', { name: 'Dónde' }).getByRole('link', { name: 'Montevideo' }).click();
  await expect(lineOf(page, 'Dónde')).toHaveText('Dónde: Montevideo');
  await expect(page.getByRole('navigation', { name: 'Dónde' })).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  test('the filters open, choose and come back folded', async ({ page }) => {
    await page.goto('/noticias');
    await lineOf(page, 'Tema').click();
    await page.getByRole('navigation', { name: 'Tema' }).getByRole('link').nth(1).click();
    await expect(page).toHaveURL(/tema=/);
    await expect(lineOf(page, 'Tema')).not.toHaveText('Tema: todo');
    await expect(page.getByRole('navigation', { name: 'Tema' })).toBeHidden();
  });
});
