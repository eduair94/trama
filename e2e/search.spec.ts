import { expect, test, type Page } from '@playwright/test';
import { visit } from './ready';

test('from the front page to the page of a topic', async ({ page }) => {
  await visit(page, '/');
  await page.getByRole('searchbox', { name: 'Buscar en todo el sitio' }).fill('ansiedad');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/buscar\?q=ansiedad$/);
  await expect(page.getByRole('status')).toContainText(/\d+ resultados con «ansiedad»/);
  await page.getByRole('link', { name: 'Ansiedad', exact: false }).first().click();
  await expect(page).toHaveURL(/\/trastornos\/ansiedad/);
});

test('a long search shows the same count as the full list of works', async ({ page }) => {
  const q = 'jornadas investigadores investigacion profesional psicologia encuentro mercosur internacional';
  await visit(page, `/buscar?${new URLSearchParams({ q })}`);
  await expect(page.getByRole('searchbox')).toHaveValue(q);
  const more = page.getByRole('link', { name: /^Ver los \d+ trabajos$/ });
  const count = (await more.innerText()).match(/\d+/)![0];
  await more.click();
  await expect(page.locator('main [role=status]')).toHaveText(new RegExp(`^${count} trabajos,`));
  await expect(page.getByRole('searchbox')).toHaveAttribute('maxlength', '80');
});

test('a full phone search keeps the last words without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
  const end = ' soy una carga';
  const q = 'a'.repeat(300 - end.length) + end;
  await page.goto('/');
  await page.getByRole('searchbox').fill(q);
  await page.keyboard.press('Enter');
  await expect(page.locator('main .entry a').first()).toHaveAttribute('href', '/ayuda');
  await expect(page.locator('main h1')).toHaveText('Buscar en Trama');
  await expect(page.getByRole('searchbox')).toHaveValue(q);
  await page.close();
});

test('a surname that only signs works finds them, though it looks like a misspelling', async ({ page }) => {
  await page.goto('/buscar?q=m%C3%ADguez');
  await expect(page.getByRole('status')).toContainText(/\d+ trabajos? (de investigación )?con «míguez»|\d+ resultados? con «míguez»/);
  await expect(page.locator('main section').filter({ has: page.locator('#trabajos') })).toContainText('Míguez');
});

/** How far down the page is, once it has stopped. */
const down = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
const goDown = (page: Page, to: number) => page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), to);

for (const width of [1440, 390])
  test(`Enter shows the answer from its top, ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await visit(page, '/');
    const box = page.getByRole('searchbox', { name: 'Buscar en todo el sitio' });
    await box.fill('ansiedad');
    await box.evaluate((node) => window.scrollBy({ top: node.getBoundingClientRect().top - 120, behavior: 'instant' }));
    expect(await down(page)).toBeGreaterThan(100);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/buscar\?q=ansiedad$/);
    await expect.poll(() => down(page)).toBe(0);
    // The same words again, from further down: the address does not change.
    await goDown(page, 400);
    await box.focus();
    await goDown(page, 400);
    await page.keyboard.press('Enter');
    await expect.poll(() => down(page)).toBe(0);
    // And other words.
    await goDown(page, 400);
    await box.fill('pensión');
    await goDown(page, 400);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/q=pensi/);
    await expect.poll(() => down(page)).toBe(0);
  });

test('on a phone the menu leads to it from any page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await visit(page, '/datos');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Buscar' })).toBeHidden();
  await page.getByRole('button', { name: 'Menú' }).click();
  await page.getByRole('dialog', { name: 'Menú' }).getByRole('link', { name: 'Buscar' }).click();
  await expect(page).toHaveURL(/\/buscar$/);
});

test('whoever may be in danger sees the help line before any answer', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto('/buscar?q=me+quiero+morir');
  const line = await page.locator('main a[href="tel:08000767"]').first().boundingBox();
  const answer = await page.locator('main .entry').first().boundingBox();
  expect(line!.y).toBeLessThan(780);
  expect(line!.y).toBeLessThan(answer!.y);
});

test('with no good answer the help line goes first too: no list has every way to ask for help', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  for (const [path, answer] of [
    ['/buscar?q=xyzxyz', 'No encontramos nada con «xyzxyz».'],
    ['/buscar?q=no+sirvo+para+nada', /\d resultados? con|lo que más se acerca/],
    ['/servicios?q=xyzxyz', 'Ninguno con esos filtros'],
  ] as const) {
    await page.goto(path);
    const line = await page.locator('main a[href="tel:08000767"]').first().boundingBox();
    const said = await page.locator('main').getByText(answer).first().boundingBox();
    expect(line!.y, path).toBeLessThan(said!.y);
  }
});

test('to somebody in danger the page does not repeat their words nor count', async ({ page }) => {
  for (const words of ['me quiero morir', 'soy una carga']) {
    await page.goto(`/buscar?q=${encodeURIComponent(words)}`);
    await expect(page).not.toHaveTitle(/morir|carga/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Buscar en Trama');
    await expect(page.locator('main [role=status]')).not.toContainText(/\d|resultado/);
    await expect(page.locator('main .entry a').first()).toHaveAttribute('href', '/ayuda');
  }
});

test('whoever is hurt by somebody sees who to call before any answer, and their words are not a heading', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto('/buscar?q=mi+pareja+me+controla');
  await expect(page).not.toHaveTitle(/pareja/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Buscar en Trama');
  const answer = await page.locator('main .entry').first().boundingBox();
  for (const number of ['911', '08004141', '08005050', '098846943']) {
    const line = await page.locator(`main a[href="tel:${number}"]`).first().boundingBox();
    expect(line!.y, number).toBeLessThan(answer!.y);
  }
});

test('whoever is hurt by somebody can leave the page with one tap, also without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
  const page = await context.newPage();
  await context.route('https://www.inumet.gub.uy/**', (route) => route.fulfill({ body: 'El tiempo' }));
  for (const path of ['/buscar?q=me+pega+mi+pareja', '/servicios/violencia-de-genero-mides']) {
    await page.goto(path);
    const leave = page.getByRole('link', { name: 'Salir rápido de esta página' });
    await expect(leave).toHaveCount(1);
    // Before the numbers of a list that they may not have time to read.
    expect((await leave.boundingBox())!.y).toBeLessThan(800);
    await expect(page.getByText('No borra el historial del navegador.')).toBeVisible();
    await leave.click();
    await expect(page.getByText('El tiempo')).toBeVisible();
  }
  await page.goto('/buscar?q=ansiedad');
  await expect(page.getByRole('link', { name: 'Salir rápido de esta página' })).toHaveCount(0);
  await context.close();
});

test('a search is not for search engines, and the box alone is', async ({ page }) => {
  await page.goto('/buscar?q=ansiedad');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
  await page.goto('/buscar');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /^index/);
});

test('the dataset identifies the ministry as its creator in Google Search', async ({ page }) => {
  await page.goto('/datos');
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  const dataset = data.map((text) => JSON.parse(text)).find((item) => item['@type'] === 'Dataset');
  expect(dataset.creator).toMatchObject({ '@type': 'Organization', name: 'Ministerio de Salud Pública de Uruguay' });
});

test('the way back over the title leads to the list, and search engines read the same', async ({ page }) => {
  await page.goto('/beneficios/pension-por-invalidez');
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  const trail = data.flatMap((text) => JSON.parse(text)['@graph'] ?? []).find((one) => one['@type'] === 'BreadcrumbList');
  expect(trail.itemListElement.map((step: { name: string }) => step.name)).toEqual([
    'Beneficios',
    (await page.getByRole('heading', { level: 1 }).textContent())!,
  ]);
  await page.getByRole('navigation', { name: 'Dónde estás' }).getByRole('link', { name: 'Beneficios' }).click();
  await expect(page).toHaveURL(/\/beneficios$/);
});

// It went to a row of its own when the font arrived and the label took more room than before, and moved the page with it.
test('the button of a search stays beside its box, whatever its label says', async ({ page }) => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 780 });
    for (const path of ['/investigacion/trabajos', '/servicios', '/buscar']) {
      await visit(page, path);
      const form = page.locator('main').getByRole('search').first();
      const between = () =>
        form.evaluate((node) => {
          const [box, button] = ['input[type=search]', 'button:not([aria-haspopup])'].map((one) => node.querySelector(one)!);
          return Math.round(box!.getBoundingClientRect().bottom - button!.getBoundingClientRect().bottom);
        });
      expect(await between(), `${path} at ${width}`).toBe(0);
      await form
        .locator('label')
        .first()
        .evaluate((label) => label.append(' y muchas palabras más de las que entran'));
      expect(await between(), `${path} at ${width}, with a long label`).toBe(0);
      // With letters twice as big both do not fit, and the box would be too narrow to read what is typed.
      await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      expect(await between(), `${path} at ${width}, text at 200 %`).toBeLessThan(-40);
    }
  }
});
