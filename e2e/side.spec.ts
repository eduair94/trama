import { expect, test } from '@playwright/test';

/** Pages much longer than what stands beside their text. */
const LONG = [
  '/investigacion/que-falta',
  '/como-trabajamos',
  '/privacidad',
  '/guia',
  '/trastornos/ansiedad',
  '/investigacion/trabajos',
  '/apps',
];

for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
] as const)
  for (const path of LONG)
    test(`the side column goes along with the reading, ${path} at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const [start, end] = await page.locator('.side').evaluate((side) => {
        const { top, bottom } = side.parentElement!.getBoundingClientRect();
        return [top, bottom] as const;
      });
      expect(end - start).toBeGreaterThan(1.5 * height);
      for (const part of [0.35, 0.6, 0.85]) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), start + (end - start) * part - height / 2);
        // Something of it, and not only its empty box, in the window.
        const seen = await page.locator('.side').evaluate((side) =>
          [...side.querySelectorAll('p, a, li, h2')].some((node) => {
            const { top, bottom, height: tall } = node.getBoundingClientRect();
            return tall > 0 && top >= 0 && bottom <= window.innerHeight;
          }),
        );
        expect.soft(seen, `at ${part}`).toBe(true);
      }
    });

test('a side column taller than the window can be read whole, and a short page does not grow for it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.goto('/investigacion/que-falta');
  const side = page.locator('.side');
  const last = side.locator('a').last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport({ ratio: 1 });
  await page.goto('/correcciones');
  await page.setViewportSize({ width: 1440, height: 2400 });
  const [left, right] = await side.evaluate((node) => [
    node.parentElement!.previousElementSibling!.scrollHeight,
    Math.round([...node.children].at(-1)!.getBoundingClientRect().bottom - node.parentElement!.getBoundingClientRect().top),
  ]);
  const whole = await side.evaluate(
    (node) => node.closest('main')!.querySelector('.side')!.parentElement!.parentElement!.getBoundingClientRect().height,
  );
  expect(whole).toBeLessThan(Math.max(left!, right!) + 200);
});

test('what heads the side column is never under the rest of it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ['/investigacion/que-falta', '/guia', '/ayuda', '/trastornos', '/trastornos/ansiedad', '/que-hacer', '/adicciones']) {
    await page.goto(path);
    const places = () =>
      page.evaluate(() => {
        const side = document.querySelector('.side')!;
        const column = [...side.parentElement!.parentElement!.children].filter((one) => one !== side.parentElement);
        const left = side.getBoundingClientRect().left;
        const head = column.find((one) => Math.abs(one.getBoundingClientRect().left - left) < 2);
        return head && side.getBoundingClientRect().top - head.getBoundingClientRect().bottom;
      });
    for (const top of [0, 700, 2_000]) {
      await page.evaluate((to) => window.scrollTo({ top: to, behavior: 'instant' }), top);
      expect.soft((await places()) ?? 0, `${path} at ${top}`).toBeGreaterThanOrEqual(0);
    }
  }
});

test('with the keyboard, no link of a tall side column stays under the header', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto('/investigacion/que-falta');
  await page.getByRole('contentinfo').getByRole('link').first().focus();
  const seen: string[] = [];
  for (let stop = 0; stop < 14; stop++) {
    await page.keyboard.press('Shift+Tab');
    const place = await page.evaluate(() => {
      const node = document.activeElement!;
      if (!node.closest('.side')) return undefined;
      const { top, bottom } = node.getBoundingClientRect();
      return {
        name: node.textContent,
        inSight: top >= document.querySelector('header')!.getBoundingClientRect().bottom && bottom <= innerHeight,
      };
    });
    if (!place) continue;
    seen.push(place.name);
    expect.soft(place.inSight, place.name).toBe(true);
  }
  expect(seen.length).toBeGreaterThan(2);
});
