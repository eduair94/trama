import { expect, test } from '@playwright/test';

test('the first stop of the keyboard jumps over the header', async ({ page }) => {
  await page.goto('/noticias');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText(/Saltar al contenido/);
  await expect(page.locator(':focus')).toBeInViewport();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest('main')))).toBe(true);
});

test('the strip of the four sites goes away on the way to the help page', async ({ page }) => {
  await page.goto('/');
  const strip = page.getByRole('navigation', { name: 'Uruguay a la vista' });
  await expect(strip.locator('[aria-current="true"]')).toHaveText('Trama');
  await page.getByRole('link', { name: 'Pedir ayuda', exact: true }).click();
  await expect(page).toHaveURL(/\/ayuda$/);
  await expect(strip).toHaveCount(0);
});

for (const width of [1440, 390])
  test(`every stop of the keyboard can be seen at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    // A smooth scroll still moving when the box is read would look like a hidden stop.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const path of ['/', '/contacto', '/ayuda']) {
      await page.goto(path);
      // On a phone the footer folds: open, so that its links are looked at too.
      await page.evaluate(() => document.querySelectorAll<HTMLDetailsElement>('footer details').forEach((fold) => (fold.open = true)));
      // One stop per group of options, and none for the spam trap, which the keyboard skips on purpose.
      const stops = await page
        .locator('a[href], button, input:not([type=radio]), input[type=radio]:checked, select, textarea, summary')
        .and(page.locator(':visible:not([tabindex="-1"])'))
        .count();
      expect(stops, path).toBeGreaterThan(20);
      for (let stop = 0; stop < stops; stop++) {
        await page.keyboard.press('Tab');
        const seen = await page.evaluate(() => {
          const node = document.activeElement as HTMLElement;
          const box = node.getClientRects()[0];
          if (node === document.body || !box) return 'fuera';
          const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
          const ring = getComputedStyle(node).outlineStyle !== 'none';
          return ring && top && (node.contains(top) || top.contains(node)) ? 'bien' : node.outerHTML.slice(0, 150);
        });
        expect(seen, `${path}, parada ${stop + 1}`).toBe('bien');
      }
    }
  });

test('text at 200 % and wide spacing cut nothing off', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const path of ['/', '/ayuda', '/datos', '/seguimiento/vilardebo', '/noticias', '/contacto']) {
    await page.goto(path);
    for (const css of [
      'html { font-size: 200% }',
      '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important } p { margin-bottom: 2em !important }',
    ]) {
      const cut = await page.evaluate((rules) => {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(rules);
        document.adoptedStyleSheets = [sheet];
        const width = document.documentElement.clientWidth;
        const clipped = [...document.querySelectorAll<HTMLElement>('main *, header *, footer *')].filter((node) => {
          const style = getComputedStyle(node);
          return (
            style.overflow !== 'visible' &&
            !node.closest('svg') &&
            (node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1)
          );
        });
        return [
          document.documentElement.scrollWidth > width + 1 && `desborda ${document.documentElement.scrollWidth - width}px`,
          ...clipped.map((node) => node.outerHTML.slice(0, 100)),
        ].filter(Boolean);
      }, css);
      expect(cut, `${path} con ${css.slice(0, 30)}`).toEqual([]);
    }
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the 911 app explains who can start the chat before the other helplines', async ({ page }) => {
    await page.goto('/ayuda');
    const emergency = page.locator('main header');
    await expect(emergency.locator('a[href="tel:911"]')).toBeVisible();
    const summary = emergency.locator('summary').filter({ hasText: 'Si no podés hablar' });
    await expect(summary).toBeVisible();
    await summary.click();
    const details = emergency.locator('details[open]');
    await expect(details).toContainText('Solo el operador');
    await expect(details).toContainText('GPS');
    await expect(details.locator('a[href$="/emergencia-9-1-1"]')).toBeVisible();
    await expect(details.locator('a[href$="/terminos-condiciones-del-uso-aplicacion-911"]')).toBeVisible();
    await expect(page.locator('main')).not.toContainText('ni el 911');
  });
  test('search and reading levels work', async ({ page }) => {
    await page.goto('/noticias');
    await page.getByRole('searchbox').fill('protocolo');
    await page.getByRole('button', { name: 'Buscar' }).click();
    await expect(page).toHaveURL(/q=protocolo/);
    await page.locator('main h2 a, main h3 a').first().click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('protocolo');
    await page.getByRole('link', { name: 'Para profesionales' }).last().click();
    await expect(page.getByText('circuitos de derivación')).toBeVisible();
  });
  test('a message is sent and confirmed, and a wrong address is explained', async ({ page }) => {
    await page.goto('/contacto');
    await page.getByRole('textbox', { name: /mensaje/i }).fill('El teléfono de la página de ayuda cambió.');
    await page.locator('main form').last().getByRole('button').click();
    await expect(page.getByRole('status')).toBeVisible();
    await page.goto('/boletin');
    await page.getByLabel('Tu correo').fill('ana@mal');
    await page.getByRole('button', { name: 'Suscribirme' }).click();
    await expect(page.getByLabel('Tu correo')).toHaveAttribute('aria-invalid', 'true');
  });
});

test('a wrong address is caught before sending, with the message still there', async ({ page }) => {
  await page.goto('/contacto');
  await page.getByRole('textbox', { name: /mensaje/i }).fill('Un mensaje largo que no se puede perder.');
  await page.getByRole('textbox', { name: 'Correo' }).fill('ana@mal');
  await page.locator('main form').last().getByRole('button').click();
  await expect(page).toHaveURL(/\/contacto$/);
  await expect(page.getByRole('textbox', { name: /mensaje/i })).toHaveValue(/no se puede perder/);
  await expect(page.locator('input:invalid')).toBeFocused();
});

test('titles and quotes in another language say which one', async ({ page }) => {
  await page.goto('/noticias?q=udelar');
  await page
    .getByRole('link', { name: 'Un estudio de la Udelar describe la espera para la primera consulta en salud mental', exact: true })
    .click();
  await expect(page.locator('main a[lang=en]')).toHaveCount(1);
  await expect(page.locator('main dd [lang=en]')).toHaveCount(2);
});

test('review needs its password and headers protect every page', async ({ page, request }) => {
  await page.goto('/revision');
  await expect(page.locator('main')).not.toContainText('frenada');
  const { headers } = { headers: (await request.get('/')).headers() };
  expect(headers['content-security-policy']).toContain("script-src 'self' 'nonce-");
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-powered-by']).toBeUndefined();
  expect(headers['cache-control']).toBe('private, no-cache');
  for (const panel of ['/admin', '/revision']) expect((await request.get(panel)).headers()['cache-control'], panel).toContain('no-store');
});

test('a wrong address leads to the help line without JavaScript', async ({ browser }) => {
  // The tunnel says https while the server listens on http: a page that is fine without this header can fail with it.
  const page = await browser.newPage({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-forwarded-proto': 'https' } });
  for (const list of [
    '/noticias',
    '/seguimiento',
    '/psiquiatras',
    '/servicios',
    '/adicciones',
    '/trastornos',
    '/beneficios',
    '/boletin',
    '/investigacion/temas',
  ]) {
    const response = (await page.goto(`${list}/no-existe`))!;
    expect.soft(response.status(), list).toBe(404);
    // One answer, not one server asking another: the scripts carry the nonce of the policy that came with them.
    const nonce = response.headers()['content-security-policy']?.match(/'nonce-([^']+)'/)?.[1];
    expect.soft(await response.text(), list).toContain(`nonce="${nonce}"`);
    await expect.soft(page.getByRole('heading', { level: 1 }), list).toHaveText('No encontramos esa página');
    await expect.soft(page.getByRole('link', { name: 'Pedir ayuda' }).first(), list).toBeVisible();
  }
  await page.close();
});

test('a page past the end of a list shows its last page without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, extraHTTPHeaders: { 'x-forwarded-proto': 'https' } });
  for (const [asked, shown] of [
    ['/noticias?tema=normas&pagina=400', /^\/noticias\?tema=normas(&pagina=\d+)?$/],
    ['/tratamientos?pagina=400', /^\/tratamientos(\?pagina=\d+)?$/],
    ['/investigacion/trabajos?tema=suicidio&pagina=400', /^\/investigacion\/trabajos\?tema=suicidio&pagina=\d+$/],
    ['/temas?pagina=400', /^\/temas(\?pagina=\d+)?$/],
  ] as const) {
    const response = (await page.goto(asked))!;
    const { pathname, search } = new URL(page.url());
    expect.soft(response.status(), asked).toBe(200);
    expect.soft(pathname + search, asked).toMatch(shown);
    expect.soft(search, asked).not.toContain('pagina=400');
    await expect.soft(page.getByRole('heading', { level: 1 }), asked).toBeVisible();
  }
  await page.close();
});

test('nobody can ask for the page of a wrong address in place of another', async ({ request }) => {
  const headers = { 'x-trama-missing': '1' };
  for (const path of ['/ayuda', '/icon.svg', '/robots.txt', '/feed.xml', '/api/health'])
    expect.soft((await request.get(path, { headers })).status(), path).toBe(200);
  const script = (await (await request.get('/ayuda')).text()).match(/\/_next\/static\/[^"]+\.js/)![0];
  expect((await request.get(script, { headers })).status(), script).toBe(200);
});

test('an address or a form written by hand is no error of the server', async ({ request }) => {
  for (const path of [
    '/boletin?estado=constructor',
    '/contacto?estado=toString',
    '/contacto?sobre=/a&sobre=/b&estado=correo&estado=limite',
    '/revision?estado=__proto__',
    '/noticias?tema=constructor',
  ])
    expect.soft((await request.get(path)).status(), path).toBe(200);
  for (const path of ['/api/suscripcion', '/api/contacto', '/api/confirmar', '/api/baja', '/api/revision'])
    expect.soft((await request.post(path, { data: { a: 1 }, maxRedirects: 0 })).status(), path).toBe(303);
});

test('feeds, sitemap and data answer', async ({ request }) => {
  for (const [path, type] of [
    ['/feed.xml', 'xml'],
    ['/sitemap.xml', 'xml'],
    ['/robots.txt', 'text/plain'],
    ['/datos/muertes-por-suicidio.csv', 'text/csv'],
    ['/icon.svg', 'svg'],
    ['/favicon.ico', 'image/x-icon'],
  ] as const) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-type'], path).toContain(type);
  }
});

test('every page of the sitemap is shared with its own image, words and address', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const all = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(([, url]) => url!.replaceAll('&amp;', '&'));
  // One of each kind is enough for the kinds with many: they share their code.
  const kinds = new Map(all.map((url) => [url.replace(/(\/(?:investigacion\/)?[a-z]+\/|[?]\w+=)[^?]+/, '$1'), url]));
  expect(kinds.size).toBeGreaterThan(20);
  const titles = new Set<string>();
  for (const url of kinds.values()) {
    const html = await (await request.get(url)).text();
    const tag = (name: string) => html.match(new RegExp(`<(?:meta (?:property|name)|link rel)="${name}" (?:content|href)="([^"]*)"`))?.[1];
    expect.soft(tag('canonical')?.replace(/\/$/, ''), url).toBe(url.replace(/\/$/, ''));
    expect.soft(tag('robots'), url).toContain('max-image-preview:large');
    expect.soft(tag('og:site_name'), url).toBe('Trama');
    expect.soft(tag('description')?.length, url).toBeGreaterThan(30);
    expect.soft(html, url).toContain('type="application/rss+xml"');
    titles.add(html.match(/<title>([^<]*)/)![1]!);
    const address = tag('og:image')!.replaceAll('&amp;', '&');
    // A 503 means "in a moment" (the burst test may be running): whoever asks for an image tries again.
    await expect.poll(async () => (await request.get(address)).status(), { message: url, timeout: 15_000 }).toBe(200);
    const image = await request.get(address);
    const png = await image.body();
    expect.soft([png.readUInt32BE(16), png.readUInt32BE(20)], url).toEqual([1200, 630]);
  }
  expect(titles.size, 'two pages with the same title').toBe(kinds.size);
});

test('a burst of share images does not delay the help page', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const paths = [...sitemap.matchAll(/<loc>[^<]*(\/(?:noticias|boletin)\/[^<?]+)/g)].map(([, path]) => path);
  expect(paths.length).toBeGreaterThan(15);
  const burst = Promise.all(paths.map(async (path) => (await request.get(`/og${path}.png`)).status()));
  await new Promise((done) => setTimeout(done, 100));
  const start = Date.now();
  expect((await request.get('/ayuda')).status()).toBe(200);
  expect(Date.now() - start).toBeLessThan(3000);
  for (const status of await burst) expect([200, 503]).toContain(status);
});

test('a page of a list that does not exist is not one more empty page', async ({ request }) => {
  for (const [path, last] of [
    ['/noticias?pagina=400', /^\/noticias(\?pagina=\d+)?$/],
    ['/noticias?tema=normas&pagina=300', /^\/noticias\?tema=normas(&pagina=\d+)?$/],
    ['/tratamientos?pagina=77', /^\/tratamientos(\?pagina=\d+)?$/],
  ] as const) {
    const answer = await request.get(path, { maxRedirects: 0 });
    expect(answer.status(), path).toBe(307);
    const { location } = answer.headers();
    expect(location, path).toMatch(last);
    // It is there: one step, never from one page to the next.
    expect((await request.get(location!, { maxRedirects: 0 })).status(), location).toBe(200);
  }
  expect(await (await request.get('/tratamientos?tipo=autorizacion')).text()).toContain('content="noindex');
});

test('no share image for what does not exist, nor with words from the address', async ({ request }) => {
  for (const path of ['/og/noticias/no-existe.png', '/og/nada.png', '/og/psiquiatras/alguien.png', '/og/seguimiento.png/x.png'])
    expect((await request.get(path)).status(), path).toBe(404);
});
