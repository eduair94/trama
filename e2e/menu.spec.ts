import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ready, visit } from './ready';
import { sideways } from './sideways';

const PHONE = { width: 390, height: 844 };
const opener = (page: Page) => page.getByRole('button', { name: 'Menú' });
const drawer = (page: Page) => page.getByRole('dialog', { name: 'Menú' });
/** The title of a group, which opens and closes it. */
const group = (page: Page, name: string) => drawer(page).getByRole('button', { name, exact: true });
const GROUPS = { 'Atención y apoyo': 11, 'Derechos y beneficios': 4, Actualidad: 10 };
const isInside = (page: Page) => page.evaluate(() => Boolean(document.activeElement?.closest('[role=dialog]')));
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
    await expect(page.locator('header[data-chrome] button[aria-haspopup]')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: 'Cerrar' })).toBeFocused();
    // Who listens finds nothing behind it, and neither does the keyboard.
    for (const behind of ['main', 'footer', 'header[data-chrome]'])
      expect(await page.locator(behind).evaluate((node) => Boolean(node.closest('[aria-hidden=true], [inert]'))), behind).toBe(true);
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
    // Open where the reader is, and one group at a time.
    await expect(group(page, 'Actualidad')).toHaveAttribute('aria-expanded', 'true');
    for (const [name, count] of Object.entries(GROUPS)) {
      if ((await group(page, name).getAttribute('aria-expanded')) !== 'true') await group(page, name).click();
      await expect(sections, name).toHaveCount(count);
      expect(
        new Set(await sections.evaluateAll((all) => all.map((link) => getComputedStyle(link).fontSize))).size,
        'one size of letter',
      ).toBe(1);
    }
    await group(page, 'Atención y apoyo').click();
    await expect(sections).toHaveCount(GROUPS['Atención y apoyo']);
    for (const target of await drawer(page).locator('a, button').all())
      expect((await target.boundingBox())!.height, await target.innerText()).toBeGreaterThanOrEqual(44);
    await drawer(page).getByRole('link', { name: 'Servicios' }).click();
    await expect(page).toHaveURL(/\/servicios$/);
    await expect(drawer(page)).toBeHidden();
    // The section where the reader already is: nothing loads, and the menu still goes away.
    await opener(page).click();
    await expect(group(page, 'Atención y apoyo')).toHaveAttribute('aria-expanded', 'true');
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

  test('its groups have room, and what does not fit is a swipe away', async ({ page }) => {
    // What a browser leaves free on an iPhone SE, on a common Android phone and on an iPhone 15.
    for (const [width, height] of [
      [375, 553],
      [360, 640],
      [393, 700],
      [412, 780],
    ] as const) {
      const size = `${width}x${height}`;
      await page.setViewportSize({ width, height });
      // Where no group is the one of the page, the first one is open and the next one is in sight.
      await page.goto('/');
      await ready(page);
      await opener(page).click();
      await expect.soft(group(page, 'Atención y apoyo'), size).toHaveAttribute('aria-expanded', 'true');
      await page.screenshot({ path: `e2e/shots/menu-groups-${width}_${height}.png` });
      if (height >= 700) await expect.soft(group(page, 'Derechos y beneficios'), size).toBeInViewport({ ratio: 1 });
      const boxes = await Promise.all(
        (await drawer(page).getByRole('navigation').getByRole('link').all()).map((link) => link.boundingBox()),
      );
      for (const [at, box] of boxes.entries()) {
        expect.soft(box!.height, size).toBeGreaterThanOrEqual(44);
        if (at) expect.soft(box!.y, `${size}: one under the other`).toBeGreaterThanOrEqual(boxes[at - 1]!.y + boxes[at - 1]!.height);
      }
      const last = group(page, 'Actualidad');
      await page.mouse.move(100, 300);
      await page.mouse.wheel(0, 900);
      await expect.soft(last, size).toBeInViewport({ ratio: 1 });
      await expect.soft(page.getByRole('button', { name: 'Cerrar' }), size).toBeInViewport({ ratio: 1 });
      // What was pressed stays in sight when the group above it closes.
      await last.click();
      await expect.soft(drawer(page).getByRole('link', { name: 'Noticias' }), size).toBeInViewport({ ratio: 1 });
      await expect.soft(last, size).toBeInViewport({ ratio: 1 });
      await expect.soft(drawer(page).getByRole('link', { name: 'Servicios' }), size).toHaveCount(0);
    }
    // Lying down: the title of the open group stays while its pages go by.
    await page.setViewportSize({ width: 740, height: 340 });
    await page.mouse.move(100, 200);
    await page.mouse.wheel(0, 900);
    await expect(drawer(page).getByRole('link', { name: 'Boletín' })).toBeInViewport({ ratio: 1 });
    await expect(group(page, 'Actualidad')).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('button', { name: 'Cerrar' })).toBeInViewport({ ratio: 1 });
  });

  /** Where the menu and the page are in each frame, from a tap on a section until the new page has settled. */
  const follow = (page: Page, href: string) =>
    page.evaluate(async (to) => {
      const menu = document.querySelector('[role=dialog]')!;
      const frames: { shown: boolean; left: number; scroll: number; path: string }[] = [];
      menu.querySelector<HTMLElement>(`a[href="${to}"]`)!.click();
      const look = () =>
        frames.push({
          shown: menu.isConnected,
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
      const frames = await follow(page, '/datos');
      const between = frames.filter((frame) => frame.shown && frame.left < 0 && frame.left > -320);
      if (reducedMotion === 'reduce') expect(frames.filter((frame) => frame.shown).length).toBeLessThan(5);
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
    const frames = await follow(page, '/datos');
    expect([...new Set(frames.map((frame) => frame.scroll))].filter((place) => place !== from)).toEqual([0]);
    expect(await page.evaluate(() => (window as unknown as { asked: string[] }).asked)).toEqual(['auto']);
    // Nor does an #anchor inside the page.
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  });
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
      await expect(opener(page)).toBeVisible({ visible: width < 1024 });
      await expect(header.getByRole('button', { name: 'Actualidad' })).toBeVisible({ visible: width >= 1024 });
    });

  test('needs one row even with a scrollbar on a 320 px window', async ({ page }) => {
    await page.setViewportSize({ width: 305, height: 640 });
    await page.goto('/noticias');
    expect((await page.getByRole('banner').boundingBox())!.height).toBe(59);
  });

  test('keeps the help button off the edge of a common phone', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/noticias');
    const header = page.getByRole('banner');
    const help = (await header.getByRole('link', { name: 'Pedir ayuda' }).boundingBox())!;
    expect(help.x + help.width).toBe(352);
    expect((await header.boundingBox())!.height).toBe(59);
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
    await expect(page.getByRole('dialog')).toBeHidden();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollPaddingTop)).toBe('24px');
  });
});

test.describe('the sections of a wide header', () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  const section = (page: Page, name: string) => page.getByRole('banner').getByRole('button', { name });
  /** The panel is drawn outside the header. */
  /** As a hand does it: the panel stays while the pointer is on its way to it. */
  const pointAt = async (page: Page, name: string) => {
    const { x, y, width, height } = (await section(page, name).boundingBox())!;
    await page.mouse.move(x + width / 2, y + height / 2, { steps: 12 });
  };
  const inPanel = (page: Page, name: string | RegExp) => page.locator('.sections-panel').getByRole('link', { name });

  test('open under the pointer and with the keyboard, lead to a page, and close on the way', async ({ page }) => {
    await visit(page, '/noticias');
    await expect(section(page, 'Actualidad')).toHaveAttribute('aria-current', 'true');
    await pointAt(page, 'Atención y apoyo');
    await expect(inPanel(page, /^Psiquiatras/)).toBeVisible();
    await pointAt(page, 'Derechos y beneficios');
    await expect(inPanel(page, /^Beneficios/)).toBeVisible();
    await expect(inPanel(page, /^Psiquiatras/)).toBeHidden();
    await inPanel(page, /^Beneficios/).click();
    await expect(page).toHaveURL(/\/beneficios$/);
    await expect(page.locator('.sections-panel')).toBeHidden();
    await expect(section(page, 'Derechos y beneficios')).toHaveAttribute('aria-current', 'true');

    await section(page, 'Actualidad').press('Enter');
    await expect(inPanel(page, /^Datos/)).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(inPanel(page, /^Noticias/)).toBeFocused();
    // Base UI has hidden stops that pass the focus on: it never stays in one, inside the panel nor on the way out.
    for (let stop = 0; stop < GROUPS.Actualidad; stop++) {
      await page.keyboard.press('Tab');
      await expect.poll(() => page.evaluate(() => Boolean(document.activeElement?.closest('[aria-hidden=true], body:focus')))).toBe(false);
    }
    await section(page, 'Actualidad').press('Enter');
    await expect(inPanel(page, /^Datos/)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.sections-panel')).toBeHidden();
    await expect(section(page, 'Actualidad')).toBeFocused();
  });

  for (const colorScheme of ['light', 'dark'] as const)
    for (const width of [1024, 1440])
      test(`are accessible and fit, ${colorScheme}, ${width} px`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.setViewportSize({ width, height: 800 });
        await visit(page, '/servicios');
        for (const name of ['Atención y apoyo', 'Derechos y beneficios', 'Actualidad']) {
          await section(page, name).click();
          await expect(page.locator('.sections-panel a').first()).toBeVisible();
          await expect(page.locator('.sections-panel')).toBeInViewport({ ratio: 1 });
          for (const link of await page.locator('.sections-panel a').all()) await expect(link).toBeInViewport({ ratio: 1 });
          expect(await page.evaluate(sideways, 'body'), name).toEqual([]);
          const { violations } = await new AxeBuilder({ page })
            // They only pass the focus on; the test above checks that it never stays in them.
            .exclude('[data-base-ui-focus-guard]')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
            .analyze();
          expect.soft(violations.map((found) => `${found.id}: ${found.nodes.map((node) => node.target).join(' | ')}`)).toEqual([]);
          await page.screenshot({ path: `e2e/shots/sections-${colorScheme}-${width}-${name.replace(/\W+/g, '_')}.png` });
          await page.keyboard.press('Escape');
        }
      });

  test('never touch each other', async ({ page }) => {
    await visit(page, '/servicios');
    const boxes = await Promise.all(
      ['Atención y apoyo', 'Derechos y beneficios', 'Actualidad'].map(async (name) => (await section(page, name).boundingBox())!),
    );
    boxes.slice(1).forEach((box, at) => expect(box.x - boxes[at]!.x - boxes[at]!.width).toBeGreaterThanOrEqual(4));
  });
});

test('nothing of what is hidden above the page shows on a screen with a fractional scale', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5 });
  await page.goto('/noticias');
  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  expect(await skip.evaluate((link) => link.getBoundingClientRect().bottom)).toBeLessThanOrEqual(-4);
  await page.keyboard.press('Tab');
  await expect(skip).toBeInViewport({ ratio: 1 });
  await page.close();
});

test.describe('the header without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const width of [320, 390, 1280])
    test(`has no button that does nothing, and leads to every page, ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/datos');
      const header = page.getByRole('banner');
      expect((await header.boundingBox())!.height).toBe(59);
      expect(await page.evaluate(sideways, 'header')).toEqual([]);
      await expect(header.getByRole('button').filter({ visible: true })).toHaveCount(0);
      await header.getByRole('link', { name: 'Páginas' }).click();
      const pages = page.getByRole('navigation', { name: 'Todo el sitio' });
      await expect(pages).toBeInViewport();
      if (width < 864) await pages.getByText('Actualidad').first().click();
      await pages.getByRole('link', { name: 'Noticias' }).filter({ visible: true }).click();
      await expect(page).toHaveURL(/\/noticias$/);
    });
});
