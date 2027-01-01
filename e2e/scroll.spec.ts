import { expect, test, type Page } from '@playwright/test';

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
  ['/beneficios', '/beneficios/ayuda-extraordinaria-ayex'],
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
