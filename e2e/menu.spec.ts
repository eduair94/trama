import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { sideways } from './sideways';

const PHONE = { width: 390, height: 844 };
const opener = (page: Page) => page.getByRole('button', { name: 'Menú' });
const drawer = (page: Page) => page.getByRole('dialog', { name: 'Menú' });
/** The code has arrived: from here on the menu is a modal window. */
const ready = (page: Page) =>
  page.waitForFunction(() => Object.keys(document.querySelector('[popovertarget]')!).some((key) => key.startsWith('__reactProps')));
const isInside = (page: Page) => page.evaluate(() => Boolean(document.activeElement?.closest('dialog')));
/** Whether something is on top of what has the focus. */
const covered = (page: Page) =>
  page.evaluate(() => {
    const node = document.activeElement!;
    const { left, top, width, height } = node.getBoundingClientRect();
    const above = document.elementFromPoint(left + width / 2, top + height / 2);
    return above && (node.contains(above) || above.contains(node)) ? '' : node.outerHTML.slice(0, 120);
  });
const scrolled = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

test.use({ viewport: PHONE, contextOptions: { reducedMotion: 'reduce' } });

test.describe('the menu on a phone', () => {
  test('it takes the focus, keeps it, and gives it back', async ({ page }) => {
    await page.goto('/noticias');
    await ready(page);
    await expect(drawer(page)).toBeHidden();
    await opener(page).press('Enter');
    await expect(drawer(page)).toBeVisible();
    await expect(page.locator('header [popovertarget][aria-haspopup]')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: 'Cerrar' })).toBeFocused();
    // Nothing behind a modal window can take the focus.
    await page.locator('main').focus();
    expect(await isInside(page)).toBe(true);
    for (let stop = 0; stop < 16; stop++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => Boolean(document.activeElement?.closest('main, footer, header > div > a')))).toBe(false);
    }
    await page.keyboard.press('Escape');
    await expect(drawer(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();
    await expect(opener(page)).not.toHaveAttribute('aria-expanded', 'true');
  });

  test('its button closes it, and so does a tap outside', async ({ page }) => {
    await page.goto('/noticias');
    await ready(page);
    for (const close of [() => page.getByRole('button', { name: 'Cerrar' }).click(), () => page.mouse.click(PHONE.width - 30, 500)]) {
      await opener(page).click();
      await expect(drawer(page)).toBeVisible();
      await close();
      await expect(drawer(page)).toBeHidden();
      await expect(opener(page)).toBeFocused();
    }
    await expect(page).toHaveURL(/\/noticias$/);
  });

  test('it says where the reader is, leads to every section and closes on the way', async ({ page }) => {
    await page.goto('/noticias');
    await ready(page);
    await opener(page).click();
    await expect(drawer(page).locator('[aria-current]')).toHaveText('Noticias');
    const sections = drawer(page).getByRole('navigation').getByRole('link');
    await expect(sections).toHaveCount(18);
    expect(
      new Set(await sections.evaluateAll((all) => all.map((link) => getComputedStyle(link).fontSize))).size,
      'one size of letter',
    ).toBe(1);
    for (const target of await drawer(page).locator('a, button').all())
      expect((await target.boundingBox())!.height, await target.innerText()).toBeGreaterThanOrEqual(44);
    await drawer(page).getByRole('link', { name: 'Servicios' }).click();
    await expect(page).toHaveURL(/\/servicios$/);
    await expect(drawer(page)).toBeHidden();
    // The section where the reader already is: nothing loads, and the menu still goes away.
    await opener(page).click();
    await drawer(page).getByRole('link', { name: 'Servicios' }).click();
    await expect(drawer(page)).toBeHidden();
  });

  test('the page behind it neither moves nor changes its width', async ({ playwright, baseURL }) => {
    // With a scrollbar that takes room, as on a computer: the tests hide it, and then there is nothing to keep still.
    const browser = await playwright.chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] });
    const page = await browser.newPage({ baseURL, viewport: PHONE, reducedMotion: 'reduce' });
    await page.goto('/datos');
    await ready(page);
    await page.evaluate(() => window.scrollTo(0, 600));
    const width = () => page.evaluate(() => document.querySelector('main')!.getBoundingClientRect().width);
    const [place, before] = [await scrolled(page), await width()];
    expect(before).toBeLessThan(PHONE.width);
    await opener(page).click();
    expect(await width()).toBe(before);
    await page.mouse.move(PHONE.width - 30, 500);
    await page.mouse.wheel(0, 400);
    await page.mouse.move(100, 500);
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(200);
    expect(await scrolled(page)).toBe(place);
    await page.keyboard.press('Escape');
    expect(await scrolled(page)).toBe(place);
    await browser.close();
  });

  for (const colorScheme of ['light', 'dark'] as const)
    test(`open, it is accessible and fits every phone, ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto('/noticias');
      await ready(page);
      await opener(page).click();
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      expect.soft(violations.map((found) => `${found.id}: ${found.nodes.map((node) => node.target).join(' | ')}`)).toEqual([]);
      for (const [width, height, text] of [
        [320, 640],
        [360, 740],
        [390, 844],
        [430, 932],
        [844, 390],
        [320, 256],
        [320, 640, '200%'],
        [360, 740, '200%'],
        [390, 844, '200%'],
      ] as [number, number, string?][]) {
        await page.setViewportSize({ width, height });
        await page.evaluate((value) => (document.documentElement.style.fontSize = value), text ?? '');
        const size = `${width}x${height} ${text ?? ''}`;
        expect.soft(await page.evaluate(sideways, 'body'), size).toEqual([]);
        await page.screenshot({ path: `e2e/shots/menu-${colorScheme}-${size.trim().replace(/\W+/g, '_')}.png` });
        // Its last section can be reached, and closing and asking for help never leave.
        await drawer(page).getByRole('link', { name: 'Tratamientos' }).scrollIntoViewIfNeeded();
        await expect.soft(drawer(page).getByRole('link', { name: 'Tratamientos' }), size).toBeInViewport();
        await expect.soft(page.getByRole('button', { name: 'Cerrar' }), size).toBeInViewport({ ratio: 1 });
        await expect.soft(drawer(page).getByRole('link', { name: 'Pedir ayuda' }), size).toBeInViewport({ ratio: 1 });
      }
    });

  test('a page that is left with the menu open comes back without it', async ({ page }) => {
    await page.goto('/noticias');
    await ready(page);
    await opener(page).click();
    await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    await expect(drawer(page)).toBeHidden();
  });

  test('backwards with the keyboard, nothing in it hides under its own bar', async ({ page }) => {
    await page.setViewportSize({ width: 740, height: 300 });
    await page.goto('/noticias');
    await ready(page);
    await opener(page).click();
    await drawer(page).getByRole('link', { name: 'Tratamientos' }).focus();
    for (let stop = 0; stop < 9; stop++) {
      await page.keyboard.press('Shift+Tab');
      expect(await covered(page), `${stop + 1} back`).toBe('');
    }
  });

  test('every section is in sight on a phone, and only the sections move when they do not fit', async ({ page }) => {
    // What a browser leaves free on an iPhone SE, on a common Android phone and on an iPhone 15.
    for (const [width, height] of [
      [375, 553],
      [360, 640],
      [393, 659],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto('/noticias');
      await ready(page);
      await opener(page).click();
      for (const link of await drawer(page).getByRole('link').all())
        await expect.soft(link, `${width}x${height}`).toBeInViewport({ ratio: 1 });
      const hidden = await drawer(page)
        .getByRole('navigation')
        .evaluate((nav) => nav.parentElement!.scrollHeight - nav.parentElement!.clientHeight);
      expect.soft(hidden, `${width}x${height}`).toBe(0);
    }
    await page.setViewportSize({ width: 740, height: 340 });
    const last = drawer(page).getByRole('link', { name: 'Boletín' });
    await expect(last).not.toBeInViewport();
    await page.mouse.move(100, 200);
    await page.mouse.wheel(0, 900);
    await expect(last).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('button', { name: 'Cerrar' })).toBeInViewport({ ratio: 1 });
  });

  /** Where the menu and the page are in each frame, from a tap on a section until the new page has settled. */
  const follow = (page: Page, href: string) =>
    page.evaluate(async (to) => {
      const menu = document.querySelector('dialog')!;
      const frames: { shown: boolean; left: number; scroll: number; path: string }[] = [];
      menu.querySelector<HTMLElement>(`a[href="${to}"]`)!.click();
      const look = () =>
        frames.push({
          shown: getComputedStyle(menu).display !== 'none',
          left: Math.round(menu.getBoundingClientRect().left),
          scroll: Math.round(window.scrollY),
          path: location.pathname,
        });
      look();
      for (let settled = 0; settled < 40 && frames.length < 1000;) {
        await new Promise(requestAnimationFrame);
        look();
        if (location.pathname === to) settled++;
      }
      return frames;
    }, href);

  for (const reducedMotion of ['no-preference', 'reduce'] as const)
    test(`it ${reducedMotion === 'reduce' ? 'closes at once' : 'slides out'} on the way to a section, reduced motion: ${reducedMotion}`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto('/noticias');
      await ready(page);
      await opener(page).click();
      await expect.poll(() => drawer(page).evaluate((menu) => menu.getBoundingClientRect().left)).toBe(0);
      const frames = await follow(page, '/servicios');
      const between = frames.filter((frame) => frame.shown && frame.left < 0 && frame.left > -320);
      if (reducedMotion === 'reduce') expect(frames[0]!.shown).toBe(false);
      else expect(between.length).toBeGreaterThan(2);
      expect(frames.at(-1)!.shown).toBe(false);
      // It is gone for who listens or uses the keyboard from the first moment.
      await expect(opener(page)).toBeFocused();
    });

  test('the page it leads to starts at its top, without travelling there', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/noticias');
    await ready(page);
    // Some machines have smooth movement off, and there this test would prove nothing: the page says what it was asked for.
    await page.evaluate(() => {
      const asked: string[] = [];
      Object.assign(window, { asked });
      const top = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop')!;
      Object.defineProperty(document.documentElement, 'scrollTop', {
        get() {
          return top.get!.call(this);
        },
        set(value) {
          asked.push(getComputedStyle(document.documentElement).scrollBehavior);
          top.set!.call(this, value);
        },
      });
      window.scrollTo({ top: 600, behavior: 'instant' });
    });
    expect(await scrolled(page)).toBeGreaterThan(300);
    const from = await scrolled(page);
    await opener(page).click();
    const frames = await follow(page, '/servicios');
    expect([...new Set(frames.map((frame) => frame.scroll))].filter((place) => place !== from)).toEqual([0]);
    expect(await page.evaluate(() => (window as unknown as { asked: string[] }).asked)).toEqual(['auto']);
    // An #anchor inside the page still moves smoothly.
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('smooth');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the menu opens, closes in every way and leads to a section', async ({ page }) => {
    await page.goto('/noticias');
    for (const close of [
      () => page.getByRole('button', { name: 'Cerrar' }).click(),
      () => page.keyboard.press('Escape'),
      () => page.mouse.click(PHONE.width - 30, 500),
    ]) {
      await opener(page).click();
      await expect(drawer(page)).toBeVisible();
      await expect(page.getByRole('button', { name: 'Cerrar' })).toBeFocused();
      await close();
      await expect(drawer(page)).toBeHidden();
    }
    await opener(page).click();
    await drawer(page).getByRole('link', { name: 'Datos' }).click();
    await expect(page).toHaveURL(/\/datos$/);
    await expect(drawer(page)).toBeHidden();
  });
  test('the page behind the menu takes no focus', async ({ page }) => {
    await page.goto('/noticias');
    await opener(page).click();
    const inside = drawer(page).locator(':focus');
    await expect(inside).toHaveText('Cerrar');
    for (let stop = 0; stop < 11; stop++) {
      await page.keyboard.press('Tab');
      await expect(inside).toHaveCount(1);
    }
    for (let stop = 0; stop < 5; stop++) {
      await page.keyboard.press('Tab');
      await expect(page.locator('main :focus, footer :focus, header > div > a:focus')).toHaveCount(0);
    }
  });
});

test('a browser that does not know popovers shows the sections in the header, as before', async ({ page }) => {
  await page.route('**/*.css*', async (route) => {
    const response = await route.fetch();
    const css = await response.text();
    expect(css).toContain('selector(:popover-open)');
    await route.fulfill({ response, body: css.replaceAll('selector(:popover-open)', 'selector(:not-known-yet)') });
  });
  await page.goto('/noticias');
  await expect(opener(page)).toBeHidden();
  await expect(page.getByRole('banner').getByRole('link', { name: 'Investigación' })).toBeVisible();
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('header')!).position)).toBe('static');
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 700 });
    expect(await page.evaluate(sideways, 'body')).toEqual([]);
  }
});

test.describe('the header', () => {
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [740, 360],
    [844, 390],
    [1024, 768],
    [1440, 900],
  ] as const)
    test(`stays in one low row at ${width}x${height}, with help in sight`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/investigacion/cruces');
      await page.evaluate(() => window.scrollTo(0, 1500));
      const header = page.getByRole('banner');
      await expect(header).toBeInViewport({ ratio: 1 });
      const box = (await header.boundingBox())!;
      expect(box.y).toBe(0);
      expect(box.height).toBeLessThan(height * 0.2);
      // What sticks under it, and where an #anchor stops, count on this height.
      expect(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop))).toBe(box.height + 24);
      await expect(header.getByRole('link', { name: 'Pedir ayuda' })).toBeInViewport({ ratio: 1 });
      await expect(opener(page)).toBeVisible({ visible: width < 1200 });
      await expect(header.getByRole('link', { name: 'Investigación' })).toBeVisible({ visible: width >= 1200 });
    });

  test('needs one row even with a scrollbar on a 320 px window', async ({ page }) => {
    await page.setViewportSize({ width: 305, height: 640 });
    await page.goto('/noticias');
    expect((await page.getByRole('banner').boundingBox())!.height).toBe(59);
  });

  test('goes up with the page when the window is too short for it', async ({ page }) => {
    // 1280x900 at 400 %, and a phone lying down with the keyboard open.
    for (const [width, height] of [
      [320, 225],
      [740, 200],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto('/noticias');
      await page.evaluate(() => window.scrollTo(0, 600));
      await expect(page.getByRole('banner')).not.toBeInViewport();
    }
  });

  test('never covers what an address points at, nor what has the focus', async ({ page }) => {
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 700 });
      for (const address of ['/psiquiatras#costos', '/servicios#elegir', '/investigacion/cruces#departamentos']) {
        await page.goto(address);
        const top = await page.locator(address.replace(/.*#/, '#')).evaluate((node) => node.getBoundingClientRect().top);
        expect(top, address).toBeGreaterThanOrEqual(59);
      }
      // Backwards is when the header, and the headings of a table, could be on top.
      await page.getByRole('contentinfo').getByRole('link').first().focus();
      for (let stop = 0; stop < 30; stop++) {
        await page.keyboard.press('Shift+Tab');
        expect(await covered(page), `${width}, ${stop + 1} back`).toBe('');
      }
    }
  });

  test('takes the focus without moving the page', async ({ page }) => {
    await page.goto('/datos');
    await page.evaluate(() => window.scrollTo(0, 600));
    const help = page.getByRole('banner').getByRole('link', { name: 'Pedir ayuda' });
    await help.evaluate((link: HTMLElement) => link.focus());
    await expect(help).toBeFocused();
    expect(await scrolled(page)).toBe(600);
  });

  test('leaves the headings of a table and the filters of the directory right under it', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 700 });
    await page.goto('/investigacion/cruces');
    const heading = page.getByRole('columnheader', { name: 'Departamento' });
    await page.getByRole('rowheader', { name: 'Flores' }).evaluate((row) => window.scrollBy(0, row.getBoundingClientRect().top - 300));
    expect((await heading.boundingBox())!.y).toBe(59);
    await page.goto('/psiquiatras');
    await page.evaluate(() => window.scrollTo(0, 900));
    expect((await page.getByRole('search').boundingBox())!.y).toBe(59 + 24);
  });

  test('is not printed', async ({ page }) => {
    await page.goto('/datos');
    await page.emulateMedia({ media: 'print' });
    await expect(page.getByRole('banner')).toBeHidden();
    await expect(page.locator('dialog')).toBeHidden();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollPaddingTop)).toBe('24px');
  });
});
