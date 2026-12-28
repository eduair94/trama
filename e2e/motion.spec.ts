import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ready, visit } from './ready';

test.use({ viewport: { width: 390, height: 844 } });

/** The height of a fold in each frame, from the press until it is still. */
const press = (page: Page) =>
  page.evaluate(async () => {
    const fold = document.querySelector<HTMLDetailsElement>('footer details')!;
    const heights: number[] = [];
    fold.querySelector('summary')!.click();
    for (let still = 0; still < 10;) {
      await new Promise(requestAnimationFrame);
      const height = Math.round(fold.getBoundingClientRect().height);
      still = height === heights.at(-1) ? still + 1 : 0;
      heights.push(height);
    }
    return [...new Set(heights)];
  });

test('what folds grows and shrinks, and its arrow turns', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/noticias');
  for (const way of ['opens', 'closes']) {
    const heights = await press(page);
    expect(heights.length, way).toBeGreaterThan(4);
    expect(
      [...heights].sort((a, b) => (way === 'opens' ? a - b : b - a)),
      way,
    ).toEqual(heights);
  }
  expect(
    await page
      .locator('footer details summary')
      .first()
      .evaluate((line) => getComputedStyle(line, '::after').transitionProperty),
  ).toContain('rotate');
});

test('with reduced motion it opens at once', async ({ page }) => {
  await page.goto('/noticias');
  expect((await press(page)).length).toBe(1);
});

/** The wave of whatever has one: how far it got in each frame. */
const waves = (page: Page) =>
  page.evaluate(async () => {
    const seen: { on: string; at: number }[] = [];
    for (let frame = 0; frame < 90; frame++) {
      await new Promise(requestAnimationFrame);
      const on = document.querySelector('[data-wave]');
      if (on) seen.push({ on: on.textContent!.trim().slice(0, 30), at: parseFloat(getComputedStyle(on).getPropertyValue('--wave-at')) });
    }
    return { seen, left: document.querySelectorAll('[data-wave]').length };
  });

test('a press sends a wave from the finger, over the whole sheet of an entry, and leaves nothing behind', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/noticias');
  await ready(page);
  const line = page.locator('footer summary').first();
  await line.scrollIntoViewIfNeeded();
  const box = (await line.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 20);
  const watching = waves(page);
  await page.mouse.down();
  await page.mouse.up();
  const { seen, left } = await watching;
  expect(new Set(seen.map(({ on }) => on)).size).toBe(1);
  expect(seen.length).toBeGreaterThan(5);
  expect(seen.at(-1)!.at).toBeGreaterThan(seen[0]!.at + 100);
  expect(left).toBe(0);
  await expect(line).not.toHaveAttribute('style');

  const entry = page.locator('.entry').first();
  await entry.scrollIntoViewIfNeeded();
  const sheet = (await entry.boundingBox())!;
  await page.mouse.move(sheet.x + 30, sheet.y + sheet.height - 10);
  await page.mouse.down();
  await expect(entry).toHaveAttribute('data-wave', '');
  await page.mouse.move(5, 5);
  await page.mouse.up();
});

/** What gives way shrinks under a pointer that stays still. */
for (const [what, path, selector] of [
  ['a button', '/servicios', 'main .action'],
  ['a sheet', '/noticias', 'main .entry'],
  ['the help button', '/noticias', 'header .press:visible'],
] as const)
  for (const side of ['left', 'right', 'top', 'bottom'])
    test(`${what} pressed at its ${side} edge is pressed`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto(path);
      await ready(page);
      await page.evaluate(() => window.addEventListener('click', (event) => event.preventDefault(), { capture: true }));
      const target = page.locator(selector).first();
      await target.scrollIntoViewIfNeeded();
      const { x, y, width, height } = (await target.boundingBox())!;
      const clicked = target.evaluate(
        (node) =>
          new Promise<boolean>((done) => {
            window.addEventListener('click', (event) => done(node.contains(event.target as Node)), { once: true });
            setTimeout(() => done(false), 3_000);
          }),
      );
      const across = side === 'left' ? 1.5 : side === 'right' ? width - 1.5 : width / 2;
      const down = side === 'top' ? 1.5 : side === 'bottom' ? height - 1.5 : height / 2;
      await page.mouse.move(x + across, y + down);
      await page.waitForTimeout(300);
      await page.mouse.down();
      await page.waitForTimeout(150);
      await page.mouse.up();
      expect(await clicked).toBe(true);
    });

test('neither a link inside a sentence, nor a finger that moves the page, nor reduced motion makes waves', async ({ page }) => {
  await page.goto('/accesibilidad');
  await ready(page);
  const down = (selector: string, pointerType: string) =>
    page.evaluate(
      ([where, type]) => {
        const node = document.querySelector(where!)!;
        const { left, top } = node.getBoundingClientRect();
        node.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: type, clientX: left + 5, clientY: top + 5 }));
      },
      [selector, pointerType],
    );
  await down('footer summary', 'mouse');
  await expect(page.locator('[data-wave]')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await down('main p a.link', 'mouse');
  await expect(page.locator('[data-wave]')).toHaveCount(0);
  await down('footer summary', 'touch');
  await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointercancel')));
  expect((await waves(page)).seen).toEqual([]);
  await down('footer summary', 'touch');
  expect((await waves(page)).seen.length).toBeGreaterThan(5);
});

test('the three lines of the menu cross into an X while it comes in', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/noticias');
  await ready(page);
  const angles = await page.evaluate(async () => {
    document.querySelector<HTMLElement>('header[data-chrome] [aria-haspopup]')!.click();
    while (!document.querySelector('.drawer .lines path')) await new Promise(requestAnimationFrame);
    const line = document.querySelector('.drawer .lines path')!;
    const seen: number[] = [];
    for (let frame = 0; frame < 60; frame++) {
      await new Promise(requestAnimationFrame);
      const { a, b } = new DOMMatrix(getComputedStyle(line).transform);
      seen.push(Math.round((Math.atan2(b, a) * 180) / Math.PI));
    }
    return seen;
  });
  expect(angles[0]).toBeLessThan(30);
  expect(angles.filter((angle) => angle > 0 && angle < 45).length).toBeGreaterThan(1);
  expect(angles.at(-1)).toBe(45);
});

test('under the pointer a sheet comes up and its title is not underlined', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/profesionales');
  await ready(page);
  const sheet = page.locator('main .entry').first();
  const button = page.locator('main button:visible, main .action:visible').first();
  const look = (target: typeof sheet) =>
    target.evaluate((node) => {
      const { boxShadow, translate } = getComputedStyle(node);
      const lines = [node, ...node.querySelectorAll('*')].map((one) => getComputedStyle(one).textDecorationLine);
      return { boxShadow, translate, underlined: lines.includes('underline') };
    });
  expect((await look(sheet)).boxShadow).toBe('none');
  await sheet.hover();
  await expect.poll(async () => (await look(sheet)).translate).toBe('0px -3px');
  expect((await look(sheet)).boxShadow).not.toBe('none');
  expect((await look(sheet)).underlined).toBe(false);
  await button.hover();
  await expect.poll(async () => (await look(button)).boxShadow).not.toBe('none');
  expect((await look(button)).underlined).toBe(false);
  // Whoever asked for every link underlined still has them.
  await page.evaluate(() => (document.documentElement.dataset.enlaces = 'subrayados'));
  expect((await look(sheet)).underlined).toBe(true);
});

/** How see-through something was in each frame, from now until it is still. */
const fading = (page: Page, selector: string, frames = 90) =>
  page.evaluate(
    async ([where, last]) => {
      const seen: number[] = [];
      for (let frame = 0; frame < last; frame++) {
        await new Promise(requestAnimationFrame);
        const node = document.querySelector(where);
        if (node) seen.push(Number(getComputedStyle(node).opacity));
      }
      return seen;
    },
    [selector, frames] as const,
  );

test('a new page comes in, and leaves no mark on what moved', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/profesionales');
  await ready(page);
  await page.waitForTimeout(700);
  const watching = fading(page, 'main h1', 240);
  await page.locator('main .entry a').first().click();
  const seen = await watching;
  await expect(page).not.toHaveURL(/\/profesionales$/);
  expect(Math.min(...seen)).toBeLessThan(0.9);
  expect(seen.at(-1)).toBe(1);
  expect(await page.locator('main h1').evaluate((node) => getComputedStyle(node).translate)).toBe('none');
});

test('what is below comes in when it is reached, and whoever asked for no movement gets it still', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/noticias');
  await ready(page);
  const last = 'main .entry:last-child';
  // Whole and in sight for whoever does not move: a printer, a search engine, the search of the browser.
  expect(await page.locator(last).evaluate((node) => getComputedStyle(node).opacity)).toBe('1');
  await page.waitForTimeout(1_000);
  const watching = fading(page, last);
  await page.evaluate(() => document.querySelector('main .entry:last-child')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const seen = await watching;
  expect(Math.min(...seen)).toBeLessThan(0.5);
  expect(seen.at(-1)).toBe(1);
  await expect.poll(() => page.locator(last).evaluate((node) => (node as HTMLElement).style.cssText)).toBe('');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/noticias');
  await ready(page);
  await page.waitForTimeout(500);
  const still = fading(page, last);
  await page.evaluate(() => document.querySelector('main .entry:last-child')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
  expect(new Set(await still)).toEqual(new Set([1]));
});

test('in the dark, what is under the pointer on a blue band is still read', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await visit(page, '/servicios');
  const band = page.locator('main header').first();
  for (const target of [band.getByRole('button', { name: 'Escuchar' }), band.locator('.action:visible').last()]) {
    await target.hover();
    await page.waitForTimeout(400);
    const { violations } = await new AxeBuilder({ page }).include('main header').withRules(['color-contrast']).analyze();
    expect(violations.flatMap(({ nodes }) => nodes.map((node) => node.failureSummary))).toEqual([]);
  }
});
