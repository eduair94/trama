import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });
/** The code that answers to a finger has arrived. */
const ready = (page: Page) =>
  page.waitForFunction(() => Object.keys(document.querySelector('[popovertarget]')!).some((key) => key.startsWith('__reactProps')));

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
    document.querySelector<HTMLElement>('header [aria-haspopup]')!.click();
    const line = document.querySelector('dialog .lines path')!;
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
