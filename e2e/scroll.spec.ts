import { expect, test, type Locator, type Page } from '@playwright/test';

// With movement, as most phones have it: a page that slides to its place is what makes some readers dizzy.
test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, contextOptions: { reducedMotion: 'no-preference' } });

const place = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
/** Writes down where the page is in every frame, with its address. */
const record = (page: Page) =>
  page.evaluate(() => {
    const seen: [string, number][] = [];
    (window as unknown as { seen: typeof seen }).seen = seen;
    const note = () => {
      seen.push([location.pathname, Math.round(scrollY)]);
      requestAnimationFrame(note);
    };
    note();
  });
const placesIn = (page: Page, path: string) =>
  page.evaluate((at) => {
    const places = (window as unknown as { seen: [string, number][] }).seen.flatMap(([where, top]) => (where === at ? [top] : []));
    return places.filter((top, index) => top !== places[index - 1]);
  }, path);

/** From a place far down in a page, to another through a link of its text. */
async function goDown(page: Page, path: string, to: string) {
  await page.goto(path);
  await page.waitForLoadState('networkidle');
  // Not one inside a fold that is closed.
  const link = page.locator(`main a[href="${to}"]`).filter({ visible: true }).last();
  await link.evaluate((node) => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(400);
  return link;
}

for (const [path, to] of [
  ['/investigacion/en-la-practica/servicios', '/investigacion/en-la-practica'],
  ['/indice', '/trastornos/tdah'],
  ['/beneficios', '/beneficios/defensoria-publica'],
] as const) {
  test(`${path}: a new page is at its top at once, and back is where it was`, async ({ page }) => {
    const link = await goDown(page, path, to);
    const before = await place(page);
    expect(before).toBeGreaterThan(600);
    await record(page);
    await link.click();
    await page.waitForURL((url) => url.pathname === to);
    await page.waitForTimeout(1_200);
    // It may still be where the last page was for the frame in which the new one is drawn: never on the way.
    expect((await placesIn(page, to)).filter((top) => top !== before && top !== 0)).toEqual([]);
    expect(await place(page)).toBe(0);

    await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
    await record(page);
    await page.goBack();
    await page.waitForURL((url) => url.pathname === path);
    await page.waitForTimeout(1_200);
    expect(Math.abs((await place(page)) - before)).toBeLessThanOrEqual(2);
    expect((await placesIn(page, path)).filter((top) => top > 302 && top < before - 2)).toEqual([]);
  });
}

/** Opens the list of places of a page and presses one. */
const pressPlace = async (page: Page, place: string) => {
  await page
    .locator('main details')
    .first()
    .evaluate((index: HTMLDetailsElement) => void (index.open = true));
  await page.locator(`main a[href="${place}"]`).filter({ visible: true }).first().click();
  await page.waitForURL((url) => url.hash === place);
  await page.waitForTimeout(400);
};
const LONG = '/investigacion/en-la-practica/servicios';

test('back to a place of a page that was reached from its list is that page', async ({ page }) => {
  await page.goto(LONG);
  await page.waitForLoadState('networkidle');
  const title = await page.locator('h1').textContent();
  await pressPlace(page, '#suicidio');
  const before = await place(page);
  expect(before).toBeGreaterThan(600);
  await page
    .locator('footer a[href="/datos"]')
    .first()
    .evaluate((link: HTMLElement) => link.click());
  await page.waitForURL((url) => url.pathname === '/datos');
  await expect(page.locator('h1')).not.toHaveText(title!);
  await page.goBack();
  await page.waitForURL((url) => url.pathname === LONG && url.hash === '#suicidio');
  await expect(page.locator('h1')).toHaveText(title!);
  await page.waitForTimeout(600);
  expect(Math.abs((await place(page)) - before)).toBeLessThanOrEqual(2);
});

test('going back between places of a page does not load it again', async ({ page }) => {
  await page.goto(LONG);
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => void ((window as unknown as { same: true }).same = true));
  await pressPlace(page, '#suicidio');
  await page
    .locator('main details')
    .nth(3)
    .evaluate((fold: HTMLDetailsElement) => void (fold.open = true));
  await page.waitForTimeout(600);
  await pressPlace(page, '#atender');
  await page.goBack();
  await page.waitForURL((url) => url.hash === '#suicidio');
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => 'same' in window)).toBe(true);
});

test('back to a page that has to be asked for again is where it was', async ({ page }) => {
  await page.goto(LONG);
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => window.scrollTo({ top: 9_000, behavior: 'instant' }));
  await page.waitForTimeout(400);
  const before = await place(page);
  await page
    .locator('footer a[href="/contacto"]')
    .first()
    .evaluate((link: HTMLElement) => link.click());
  await page.waitForURL((url) => url.pathname === '/contacto');
  // Nothing of the page before is left in the memory of the router.
  await page.reload();
  await page.waitForLoadState('networkidle');
  await page.goBack();
  await page.waitForURL((url) => url.pathname === LONG);
  await expect(page.locator('main details').nth(10)).toBeAttached();
  await page.waitForTimeout(1_200);
  expect(Math.abs((await place(page)) - before)).toBeLessThanOrEqual(2);
});

for (const [how, away] of [
  ['through a link', async (page: Page, link: Locator) => void (await link.click())],
  ['after the browser loaded another page', async (page: Page) => void (await page.goto('/ayuda'))],
] as const)
  test(`back to a page with open folds, ${how}, is the same text at the same height`, async ({ page }) => {
    const path = LONG;
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const folds = page.locator('main details');
    // The fifth is inside the fourth: the studies of an action.
    for (const index of [1, 2, 3, 4, 5]) await folds.nth(index).evaluate((fold: HTMLDetailsElement) => void (fold.open = true));
    // They open in 0.3 s.
    await page.waitForTimeout(600);
    const link = folds.nth(4).locator('a[href^="/"]').last();
    await link.evaluate((node) => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(400);
    const heightOf = () => link.evaluate((node) => Math.round(node.getBoundingClientRect().top));
    let before = await heightOf();
    // Playwright may move the page to reach the link: where the reader was is where they pressed.
    await page.exposeFunction('pressedAt', (top: number) => void (before = top));
    await link.evaluate((node) => {
      const { pressedAt } = window as unknown as { pressedAt: (top: number) => void };
      node.addEventListener('click', () => pressedAt(Math.round(node.getBoundingClientRect().top)));
    });
    await away(page, link);
    await page.waitForURL((url) => url.pathname !== path);
    await page.waitForTimeout(600);
    await page.goBack();
    await page.waitForURL((url) => url.pathname === path);
    await expect(folds.nth(4)).toHaveAttribute('open');
    await page.waitForTimeout(600);
    expect(Math.abs((await heightOf()) - before)).toBeLessThanOrEqual(2);

    // Who comes in again finds it as everybody does. From another page: for the browser, the same address is a reload.
    await page.goto('/ayuda');
    await page.goto(path);
    await expect(folds.nth(4)).not.toHaveAttribute('open');
  });

test('a link to an action opens it, and its steps come with what to be careful with', async ({ page }) => {
  await page.goto(LONG);
  // Closed, nothing below the last one lets it reach the top of the window.
  const last = `#${await page.locator('main section li > details').last().getAttribute('id')}`;
  for (const arrive of [
    () => page.goto('/datos').then(() => page.goto(LONG + last)),
    // Without loading the page again, as from the page of a work.
    async () => {
      await page.goto('/investigacion/en-la-practica');
      await page.waitForLoadState('networkidle');
      const link = page.locator(`main a[href^="${LONG}#"]`).first();
      await link.click();
      await page.waitForURL((url) => url.pathname === LONG && url.hash !== '');
    },
  ]) {
    await arrive();
    await page.waitForTimeout(600);
    const action = page.locator(new URL(page.url()).hash);
    await expect(action).toHaveAttribute('open', '');
    await expect(action.getByRole('heading', { name: 'Cómo hacerlo' })).toBeVisible();
    await expect(action.getByRole('heading', { name: 'Qué tener en cuenta' })).toBeVisible();
    const top = await action.evaluate((fold) => fold.getBoundingClientRect().top);
    expect(top).toBeGreaterThan(40);
    expect(top).toBeLessThan(160);
    await expect(page.locator('main section li > details[open]')).toHaveCount(1);
  }
});

test('back to an action that the reader closed leaves it closed', async ({ page }) => {
  await page.goto(LONG);
  // While Next starts it writes the address again, without the place.
  await page.waitForLoadState('networkidle');
  const id = await page.locator('main section li > details').nth(4).getAttribute('id');
  await page.goto(`${LONG}#${id}`);
  await page.waitForLoadState('networkidle');
  const action = page.locator(`#${id}`);
  await expect(action).toHaveAttribute('open', '');
  await action.locator('> summary').click();
  await expect(action).not.toHaveAttribute('open');
  await page.waitForTimeout(500);
  // From another place of the same page, and from another page.
  await pressPlace(page, '#atender');
  await page.goBack();
  await page.waitForURL((url) => url.hash === `#${id}`);
  await page.waitForTimeout(600);
  await expect(action).not.toHaveAttribute('open');
  await page
    .locator('footer a[href="/datos"]')
    .first()
    .evaluate((link: HTMLElement) => link.click());
  await page.waitForURL((url) => url.pathname === '/datos');
  await page.goBack();
  await page.waitForURL((url) => url.pathname === LONG);
  await page.waitForTimeout(600);
  await expect(action).not.toHaveAttribute('open');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('an action opens with a press', async ({ page }) => {
    await page.goto(LONG);
    const action = page.locator('main section li > details').first();
    await expect(action.getByRole('heading', { name: 'Cómo hacerlo' })).toBeHidden();
    await action.locator('> summary').click();
    await expect(action.getByRole('heading', { name: 'Cómo hacerlo' })).toBeVisible();
  });
});
