import { expect, test, type Page } from '@playwright/test';

/** Answers for Google and Microsoft with an empty script, and notes what the page asked of anybody outside. */
async function watch(page: Page) {
  const outside: string[] = [];
  await page.route(
    (url) => url.hostname !== '127.0.0.1',
    (route) => {
      outside.push(route.request().url());
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    },
  );
  return outside;
}
/** What was handed to Analytics, in order. */
const sent = (page: Page) =>
  page.evaluate(() =>
    (window.dataLayer ?? [])
      .map((entry) => [...(entry as IArguments)] as [string, string, Record<string, string>?])
      .filter(([kind]) => kind === 'event')
      .map(([, name, data]) => [name, data?.page_location ? new URL(data.page_location).pathname : (data?.link_domain ?? '')]),
  );
const off = (page: Page) => page.evaluate(() => (window as unknown as Record<string, unknown>)['ga-disable-G-PRUEBA']);
const clarity = (page: Page) => page.evaluate(() => (window.clarity?.q ?? []).map((call) => (call as string[])[0]));
/** Whether the browser itself refuses to send anything to them from this document. */
const refused = (page: Page) =>
  page.evaluate(async () => {
    const tries = ['https://www.google-analytics.com/g/collect', 'https://www.clarity.ms/collect'].map((address) =>
      fetch(address, { mode: 'no-cors' }).then(
        () => false,
        () => true,
      ),
    );
    return (await Promise.all(tries)).every(Boolean);
  });
const mark = (page: Page) => page.evaluate(() => void Object.assign(window, { sameDocument: true }));
const isSame = (page: Page) => page.evaluate(() => 'sameDocument' in window);
const question = (page: Page) => page.getByRole('complementary', { name: 'Medición' });

test('nobody outside hears of a reader who has not answered, or said no', async ({ page }) => {
  const outside = await watch(page);
  await page.goto('/noticias');
  await expect(question(page)).toBeVisible();
  await question(page).getByRole('button', { name: 'No, gracias' }).click();
  await expect(page).toHaveURL(/\/noticias$/);
  await expect(question(page)).toHaveCount(0);
  await page.goto('/');
  await expect(question(page)).toHaveCount(0);
  expect(outside).toEqual([]);
});

test('a yes measures the news and stops before the help page', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  const outside = await watch(page);
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toEqual([['page_view', '/noticias']]);
  // The queue is filled before the browser asks for the scripts.
  await expect
    .poll(() => outside.map((address) => new URL(address).hostname).sort())
    .toEqual(['www.clarity.ms', 'www.googletagmanager.com']);
  expect(await clarity(page)).toEqual(['consentv2']);
  // Google's script acts on its own at 'js': what limits it has to be in the queue by then.
  const before = await page.evaluate(() => {
    const queue = (window.dataLayer ?? []).map((entry) => [...(entry as IArguments)] as [string, unknown, unknown?]);
    return queue.slice(
      0,
      queue.findIndex(([kind]) => kind === 'js'),
    );
  });
  expect(before[0]).toMatchObject(['consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }]);
  expect(before[1]).toMatchObject([
    'set',
    { send_page_view: false, allow_google_signals: false, cookie_domain: 'none', cookie_prefix: 'trama', page_title: '/noticias' },
  ]);

  await page.locator('main h2 a, main h3 a').first().click();
  await expect.poll(async () => (await sent(page)).length).toBe(2);
  expect((await sent(page))[1]![1]).toMatch(/^\/noticias\/./);

  // The help page opens without loading the site again, and from then on the browser lets nothing out to them.
  await mark(page);
  expect(await refused(page)).toBe(false);
  const heard = outside.length;
  await page.getByRole('link', { name: 'Pedir ayuda', exact: true }).click();
  await expect(page).toHaveURL(/\/ayuda$/);
  await page.waitForTimeout(500);
  expect(await isSame(page)).toBe(true);
  expect([await off(page), await clarity(page), (await sent(page)).length]).toEqual([true, ['consentv2', 'stop'], 2]);
  expect(errors).toEqual([]);
  expect(await refused(page)).toBe(true);
  expect(outside.slice(heard)).toEqual([]);

  // Nor in the pages after it, until the site is loaded again.
  await page.getByRole('link', { name: 'Trama', exact: true }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await page.waitForTimeout(300);
  expect([await isSame(page), (await sent(page)).length, outside.slice(heard)]).toEqual([true, 2, []]);
  await page.goto('/');
  await expect.poll(() => sent(page)).toEqual([['page_view', '/']]);
  expect(await off(page)).toBe(false);
});

test('a yes does not reach searches, help, or the answer changed in Privacidad', async ({ page }) => {
  const outside = await watch(page);
  await page.goto('/privacidad');
  await page.locator('main').getByRole('button', { name: 'Acepto' }).click();
  await expect(page.getByText('Hoy la medición está aceptada')).toBeVisible();
  // Privacidad itself is measured: its own visit has to be over before counting what the other pages ask for.
  await expect.poll(() => sent(page)).toEqual([['page_view', '/privacidad']]);
  await expect.poll(() => outside.length).toBe(2);
  outside.length = 0;
  for (const path of ['/ayuda', '/psiquiatras', '/psiquiatras/mapa', '/tratamientos', '/noticias?q=protocolo']) {
    await page.goto(path);
    await page.waitForTimeout(400);
    expect(await sent(page), path).toEqual([]);
  }
  expect(outside).toEqual([]);
  await page.goto('/privacidad');
  await page.locator('main').getByRole('button', { name: 'No, gracias' }).click();
  await expect(page.getByText('Hoy la medición está rechazada')).toBeVisible();
  outside.length = 0;
  await page.goto('/');
  expect(outside).toEqual([]);
});

test('a search from a measured page: the tools never hear the words', async ({ page }) => {
  const outside = await watch(page);
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  await expect.poll(() => outside.length).toBe(2);
  outside.length = 0;
  await page.getByRole('searchbox').fill('protocolo');
  await page.getByRole('button', { name: 'Buscar' }).click();
  await expect(page).toHaveURL(/q=protocolo/);
  await expect(page.locator('main h2 a, main h3 a').first()).toContainText(/protocolo/i);
  await page.waitForTimeout(400);
  expect([await off(page), (await sent(page)).length, await clarity(page)]).toEqual([true, 1, ['consentv2', 'stop']]);
  expect(await refused(page)).toBe(true);
  expect(outside).toEqual([]);
});

test('the tools do not hear that a page is sent, nor by which way', async ({ page }) => {
  await watch(page);
  await page.context().route('https://wa.me/**', (route) => route.fulfill({ body: '' }));
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  // Clarity listens on the document, as this does.
  await page.evaluate(() => {
    const heard: string[] = [];
    for (const name of ['mousedown', 'mouseup', 'click'])
      document.addEventListener(name, (event) => heard.push((event.target as Element).closest('a')?.href ?? ''), true);
    Object.assign(window, { heard });
  });
  await page.locator('main').getByRole('button', { name: 'Compartir' }).click();
  const sheet = page.getByRole('dialog', { name: 'Compartir esta página' });
  const popup = page.waitForEvent('popup');
  await sheet.getByRole('link', { name: 'WhatsApp' }).click();
  await (await popup).close();
  const heard = await page.evaluate(() => (window as unknown as { heard: string[] }).heard);
  expect(heard.length).toBeGreaterThan(0);
  expect(heard.filter((href) => href.includes('wa.me'))).toEqual([]);
  expect(await sent(page)).toHaveLength(1);
});

test('the back button to a page that is not measured closes the way out', async ({ page }) => {
  const outside = await watch(page);
  await page.goto('/privacidad');
  await page.locator('main').getByRole('button', { name: 'Acepto' }).click();
  await expect(page.getByText('Hoy la medición está aceptada')).toBeVisible();
  await page.goto('/ayuda');
  await mark(page);
  outside.length = 0;
  await page.getByRole('link', { name: 'Trama', exact: true }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => sent(page)).toEqual([['page_view', '/']]);
  await expect.poll(() => outside.length).toBe(2);
  await page.goBack();
  await expect(page).toHaveURL(/\/ayuda$/);
  await page.waitForTimeout(400);
  expect([await isSame(page), await off(page), await refused(page), (await sent(page)).length, outside.length]).toEqual([
    true,
    true,
    true,
    1,
    2,
  ]);
});

test('the last message of Clarity never carries a page that is not measured, nor leaves after a no', async ({ page }) => {
  const outside = await watch(page);
  // As the real one does with 'stop': every call tells Microsoft the address of that moment.
  const body = `window.clarity = (name) => void fetch('https://j.clarity.ms/collect?' + name + '&' + location.pathname, { mode: 'no-cors', keepalive: true }).catch(() => {})`;
  await page.route('https://www.clarity.ms/tag/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body }),
  );
  const told = () => outside.filter((address) => address.includes('/collect')).map((address) => address.split('?')[1]);
  const isThere = () => page.evaluate(() => Boolean(window.clarity && !window.clarity.q));

  await page.goto('/privacidad');
  await page.locator('main').getByRole('button', { name: 'Acepto' }).click();
  await expect(page.getByText('Hoy la medición está aceptada')).toBeVisible();
  await page.goto('/ayuda');
  await page.getByRole('link', { name: 'Trama', exact: true }).first().click();
  await expect.poll(isThere).toBe(true);
  await page.evaluate(() => window.clarity!('event'));
  await expect.poll(told).toEqual(['event&/']);
  await page.goBack();
  await expect(page).toHaveURL(/\/ayuda$/);
  await page.waitForTimeout(400);
  expect(told()).toEqual(['event&/']);

  await page.goto('/');
  await expect.poll(isThere).toBe(true);
  await page.getByRole('link', { name: 'Pedir ayuda', exact: true }).click();
  await expect(page).toHaveURL(/\/ayuda$/);
  await page.waitForTimeout(400);
  expect(told()).toEqual(['event&/']);

  await page.goto('/privacidad');
  await expect.poll(isThere).toBe(true);
  await page.locator('main').getByRole('button', { name: 'No, gracias' }).click();
  await expect(page.getByText('Hoy la medición está rechazada')).toBeVisible();
  expect(told()).toEqual(['event&/']);
});

test('a no in one tab stops the others at once', async ({ page, context }) => {
  await watch(page);
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  const other = await context.newPage();
  await watch(other);
  await other.goto('/privacidad');
  await other.locator('main').getByRole('button', { name: 'No, gracias' }).click();
  await expect(other.getByText('Hoy la medición está rechazada')).toBeVisible();
  await expect.poll(() => off(page)).toBe(true);
  await page.locator('main h2 a, main h3 a').first().click();
  await expect(page).toHaveURL(/\/noticias\/./);
  await page.waitForTimeout(400);
  expect(await sent(page)).toHaveLength(1);
  expect(await clarity(page)).toEqual(['consentv2', 'stop']);
  // Clarity can wake up by itself after a rest: it finds nobody to tell.
  expect(await refused(page)).toBe(true);
});

test('Clarity comes without its cookie, and the marks of other sites leave the address before the tools read it', async ({ page }) => {
  await watch(page);
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  await page.goto('/noticias?tema=normas&fbclid=quien-es');
  await expect(page).toHaveURL(/\/noticias\?tema=normas$/);
  await expect.poll(() => sent(page)).toEqual([['page_view', '/noticias']]);
  expect(await page.evaluate(() => JSON.stringify((window.dataLayer ?? []).map((entry) => [...(entry as IArguments)])))).not.toContain(
    'fbclid',
  );
  await expect(page.locator('script[src*="clarity.ms/tag/"]')).toHaveAttribute('crossorigin', 'anonymous');
  // The router writes its own address again when it refreshes a page, and still knows the way back.
  await page.evaluate(() => window.history.replaceState(window.history.state, '', '/noticias?tema=normas&fbclid=quien-es'));
  await expect(page).toHaveURL(/\/noticias\?tema=normas$/);
  await page.locator('main h2 a, main h3 a').first().click();
  await expect(page).toHaveURL(/\/noticias\/./);
  await page.goBack();
  await expect(page).toHaveURL(/\/noticias\?tema=normas$/);
  await expect(page.locator('main h1')).toHaveText(/noticias/i);
  // Pressing the link to the page one is already on is not another visit.
  await page.goto('/noticias?fbclid=quien-es');
  await expect.poll(() => sent(page)).toHaveLength(1);
  await page.getByRole('banner').getByRole('button', { name: 'Actualidad' }).click();
  await page
    .locator('.sections-panel')
    .getByRole('link', { name: /^Noticias/ })
    .click();
  await page.waitForTimeout(400);
  expect(await sent(page)).toHaveLength(1);
});

test('a link to a place of the page does not load it again once the marks of other sites have left the address', async ({ page }) => {
  await watch(page);
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  await page.goto('/trabajo?fbclid=quien-es');
  await expect(page).toHaveURL(/\/trabajo$/);
  await page.evaluate(() => void ((window as unknown as { same: true }).same = true));
  await page.locator('main a[href="#avisos"]').first().click();
  await expect(page).toHaveURL(/#avisos$/);
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => 'same' in window)).toBe(true);
});

test('whoever said yes before Microsoft was named is asked again, and is not measured meanwhile', async ({ page, context }) => {
  const outside = await watch(page);
  await page.goto('/noticias');
  await context.addCookies([{ name: 'medicion', value: 'si', url: new URL(page.url()).origin }]);
  await page.goto('/noticias');
  await expect(question(page)).toContainText('Google y Microsoft');
  await page.waitForTimeout(300);
  expect([await sent(page), outside]).toEqual([[], []]);
});

test('the result of a newsletter link is not measured, and nothing is asked there', async ({ page }) => {
  const outside = await watch(page);
  await page.goto('/privacidad');
  await page.locator('main').getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  // What this page asks for has left: otherwise it would count for the next one.
  await expect.poll(() => outside.length).toBeGreaterThanOrEqual(2);
  outside.length = 0;
  for (const state of ['confirmada', 'baja', 'vencida']) {
    await page.goto(`/boletin?estado=${state}`);
    await page.waitForTimeout(300);
    expect(await sent(page), state).toEqual([]);
  }
  expect(outside).toEqual([]);
  await page.context().clearCookies();
  await page.goto('/boletin?estado=baja');
  await expect(question(page)).toHaveCount(0);
});

test('a source that is opened counts, by its site only', async ({ page }) => {
  await watch(page);
  await page.goto('/como-trabajamos');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  await page.evaluate(() => document.addEventListener('click', (event) => event.preventDefault()));
  await page.locator('main a[href^="https://iris.paho.org"]').click();
  expect((await sent(page))[1]).toEqual(['source_open', 'iris.paho.org']);
});

test('going to another site of the family is not opening a source', async ({ page }) => {
  await watch(page);
  await page.goto('/como-trabajamos');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  await page.evaluate(() => document.addEventListener('click', (event) => event.preventDefault()));
  await page.locator('[data-family]').getByRole('link', { name: 'Con la tuya' }).click();
  await page.locator('main a[href^="https://iris.paho.org"]').click();
  expect((await sent(page)).slice(1)).toEqual([['source_open', 'iris.paho.org']]);
});

test('a phone link or a new tab does not end the measurement, and help does', async ({ page, context }) => {
  await watch(page);
  await page.goto('/');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  await expect.poll(() => sent(page)).toHaveLength(1);
  await page.evaluate(() => {
    const noCall = (event: Event) => (event.target as Element).closest('a[href^="tel:"]') && event.preventDefault();
    window.addEventListener('click', noCall, true);
    for (const type of ['click', 'contextmenu', 'mousedown', 'mouseup', 'touchstart', 'touchend'])
      window.addEventListener(type, () => document.body.classList.add('heard'));
  });
  await page.locator('main a[href^="tel:"]').first().dispatchEvent('click');
  const help = page.getByRole('link', { name: 'Pedir ayuda', exact: true });
  await help.click({ button: 'right' });
  const [tab] = await Promise.all([context.waitForEvent('page'), help.click({ modifiers: ['ControlOrMeta'] })]);
  await tab.close();
  for (const type of ['touchstart', 'touchend']) await help.dispatchEvent(type);
  await expect(page.locator('body.heard')).toHaveCount(0);
  expect(await off(page)).toBe(false);
  await help.click();
  await expect(page).toHaveURL(/\/ayuda$/);
  await expect.poll(() => clarity(page)).toEqual(['consentv2', 'stop']);
  expect([await off(page), await refused(page)]).toEqual([true, true]);
});

test('nobody is asked for anything on the pages for asking for help, nor when the browser already said no', async ({ page, browser }) => {
  for (const path of [
    '/ayuda',
    '/servicios',
    '/guia',
    '/consulta',
    '/familias',
    '/apps',
    '/adicciones/videojuegos',
    '/trastornos',
    '/beneficios',
    '/psiquiatras',
    '/tratamientos',
    '/contacto',
  ]) {
    await page.goto(path);
    await expect(question(page), path).toHaveCount(0);
  }
  const context = await browser.newContext({ extraHTTPHeaders: { 'Sec-GPC': '1' } });
  const other = await context.newPage();
  await other.goto('/');
  await expect(question(other)).toHaveCount(0);
  // Also when it was turned on after a yes.
  const outside = await watch(other);
  const { origin } = new URL(other.url());
  await context.addCookies(['medicion', 'trama_ga', 'trama_ga_PRUEBA'].map((name) => ({ name, value: 'si', url: origin })));
  await other.goto('/privacidad');
  await expect(other.getByText('no te medimos, aunque hayas aceptado antes')).toBeVisible();
  await expect(other.locator('main').getByRole('button', { name: 'Acepto' })).toHaveCount(0);
  await other.waitForTimeout(300);
  expect(outside).toEqual([]);
  expect((await context.cookies()).map(({ name, value }) => [name, value])).toEqual([['medicion', 'no']]);
  await context.close();
});

test('how somebody reads is not told: neither what they press nor what they chose', async ({ page, context }) => {
  const outside = await watch(page);
  await page.goto('/noticias');
  await question(page).getByRole('button', { name: 'Acepto' }).click();
  for (const name of ['Leer mejor', 'Escuchar']) {
    await page.goto('/noticias');
    await expect.poll(() => sent(page)).toEqual([['page_view', '/noticias']]);
    expect(await refused(page)).toBe(false);
    // Whoever listens at the page, as Clarity does, does not get to hear of the press before the way out is closed.
    const button = page.locator('main').getByRole('button', { name });
    await button.dispatchEvent('mousedown');
    expect(await refused(page), name).toBe(true);
    expect([await off(page), (await clarity(page)).at(-1)], name).toEqual([true, 'stop']);
  }
  await page.goto('/noticias');
  await page.locator('main').getByRole('button', { name: 'Leer mejor' }).click();
  await page.getByRole('dialog', { name: 'Leer mejor' }).getByRole('radio', { name: 'El doble', exact: true }).check();
  // While they keep it, no page begins to measure.
  const heard = outside.length;
  for (const path of ['/noticias', '/', '/accesibilidad']) {
    await page.goto(path);
    await page.waitForTimeout(300);
    expect([await sent(page), await question(page).count()], path).toEqual([[], 0]);
  }
  expect(outside.slice(heard)).toEqual([]);
  // Nor when they choose on a page that is not measured, where nothing was loaded, and go on by a link. The voice counts too.
  for (const answer of ['Contraste máximo', 'Lenta']) {
    await context.clearCookies({ name: 'lectura' });
    await page.goto('/accesibilidad');
    await page.locator('main').getByRole('radio', { name: answer }).check();
    await page.evaluate(() => Object.assign(window, { same: true }));
    await page.locator('body > header').getByRole('link', { name: 'Trama' }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => 'same' in window)).toBe(true);
    expect(await sent(page), answer).toEqual([]);
    await page.goto('/noticias');
    await page.waitForTimeout(300);
    expect(await sent(page), answer).toEqual([]);
  }
  expect(outside.slice(heard)).toEqual([]);
  await context.clearCookies({ name: 'lectura' });
  await page.goto('/noticias');
  await expect.poll(() => sent(page)).toEqual([['page_view', '/noticias']]);
});
