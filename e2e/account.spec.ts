import { readFile } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { asSomebodyElse, enter } from './enter';
import { ready } from './ready';

const pressed = (page: Page, name: string | RegExp) => page.getByRole('button', { name, pressed: true });
/** A part of the page, by the `id` of its title. */
const part = (page: Page, id: string) => page.locator(`section[aria-labelledby="${id}"]`);
const loose = (page: Page, name: string | RegExp) => page.getByRole('button', { name, pressed: false });

test('with Google: back to the page they were on, and what they follow is there', async ({ page }) => {
  await page.goto('/seguimiento/vilardebo');
  await page.getByRole('link', { name: /^Seguir/ }).click();
  await expect(page).toHaveURL(/\/cuenta\?volver=/);
  await enter(page, '/seguimiento/vilardebo');
  await loose(page, /^Seguir/).click();
  await expect(pressed(page, /^Seguir/)).toBeVisible();
  await expect(page).toHaveURL(/\/seguimiento\/vilardebo$/);
  await page.goto('/cuenta');
  await expect(page.getByRole('checkbox', { name: /Vilardeb/ })).toBeChecked();
  await expect(part(page, 'novedades').getByRole('listitem').first()).toBeVisible();
});

test('a story is saved, read later, and taken away', async ({ page }) => {
  await enter(page);
  await page.goto('/noticias');
  await page.locator('main a[href^="/noticias/"]').first().click();
  await expect(page).toHaveURL(/\/noticias\/.+/);
  const title = await page.locator('h1').innerText();
  const story = page.url();
  await loose(page, 'Guardar esta nota').click();
  await expect(pressed(page, 'Guardar esta nota')).toBeVisible();
  await page.goto('/cuenta');
  await expect(part(page, 'guardadas')).toContainText(title);
  await page.goto(story);
  await pressed(page, 'Guardar esta nota').click();
  await expect(loose(page, 'Guardar esta nota')).toBeVisible();
  await page.goto('/cuenta');
  await expect(part(page, 'guardadas')).not.toContainText(title);
});

test('the list, the newsletter, the file with their data, and the way out', async ({ page }) => {
  const name = await enter(page);
  await page.getByRole('checkbox').first().check();
  await page.getByRole('button', { name: 'Guardar lo que sigo' }).click();
  const said = page.getByText('Guardamos lo que seguís.');
  await expect(said).toBeFocused();
  // The same answer at the same address is told again.
  await page.getByRole('checkbox').nth(1).check();
  await page.getByRole('button', { name: 'Guardar lo que sigo' }).click();
  await expect(said).toBeFocused();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(2);
  await page.getByRole('radio').nth(1).check();
  await page.getByRole('button', { name: 'Guardar boletín' }).click();
  await expect(page.getByText('Listo, estás en el boletín.')).toBeVisible();

  const waiting = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Bajar lo que guardamos de vos' }).click();
  const data = JSON.parse(await readFile(await (await waiting).path(), 'utf8')) as { correo: string; temas: string[]; boletin: object };
  expect(data.correo).toBe(`${name}@example.org`);
  expect(data.temas).toHaveLength(2);
  expect(data.boletin).toBeTruthy();

  await page.getByRole('button', { name: 'Cerrar sesión' }).click();
  await expect(page.getByText('Cerraste la sesión.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Entrar con Google' })).toBeVisible();
  expect((await page.context().cookies()).filter((cookie) => cookie.name.startsWith('__Host-'))).toEqual([]);
});

test('the forms start with the mail of the account, never about a ward nor after signing out', async ({ page }) => {
  const mail = page.getByRole('main').getByRole('textbox', { name: /^(Correo|Tu correo)$/ });
  const name = await enter(page);
  for (const path of ['/contacto', '/profesionales/aportar', '/trabajo/publicar']) {
    await page.goto(path);
    await expect(mail, path).toHaveValue(`${name}@example.org`);
  }
  await page.goto('/contacto?sobre=%2Finternacion');
  await expect(mail).toHaveValue('');
  await page.goto('/cuenta');
  await page.getByRole('button', { name: 'Cerrar sesión' }).click();
  await expect(page.getByText('Cerraste la sesión.')).toBeVisible();
  await page.goto('/contacto');
  await expect(mail).toHaveValue('');
});

test('everything is deleted, here and in Firebase', async ({ page }) => {
  const name = await enter(page);
  await page.getByText('Borrar mi cuenta').click();
  await page.getByRole('button', { name: 'Borrar todo' }).click();
  await expect(page.getByText('Ya borramos tu cuenta')).toBeVisible();
  const confirm = async (who: string) => {
    await page.getByRole('link', { name: 'Confirmar con Google' }).click();
    await page.getByLabel('Nombre').fill(who);
    await page.getByRole('button', { name: 'Continuar' }).click();
  };
  // Changing their mind on Google's page leaves them where they were.
  await page.getByRole('link', { name: 'Confirmar con Google' }).click();
  await page.getByRole('link', { name: 'Cancelar' }).click();
  await expect(page.getByText('no terminaste de entrar con Google')).toBeVisible();
  // Another address is not the one they had.
  await confirm(`${name}-otra`);
  await expect(page.getByText('con esa dirección no había ninguna cuenta')).toBeVisible();
  await confirm(name);
  await expect(page.getByText('Ni Trama ni Firebase tienen ya la cuenta')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Entrar con Google' })).toBeVisible();
});

test('nothing that is pressed moves when the browser says whether it takes notices', async ({ page }) => {
  await enter(page);
  // The code of the page waits, as on a slow phone.
  let arrive = () => {};
  const arrived = new Promise<void>((done) => (arrive = done));
  await page.route('**/_next/static/**/*.js', async (route) => {
    await arrived;
    await route.fallback();
  });
  await page.goto('/cuenta', { waitUntil: 'commit' });
  const places = () =>
    page
      .getByRole('main')
      .locator('button, summary, input:not([type=hidden])')
      .evaluateAll((all) => all.map((node) => Math.round(node.getBoundingClientRect().top + window.scrollY)));
  await expect(page.getByText('Borrar mi cuenta')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const before = await places();
  arrive();
  await expect(page.getByText(/bloqueados los avisos|no puede mostrar avisos|Avisarme en este navegador/)).toBeVisible();
  expect((await places()).slice(0, before.length)).toEqual(before);
});

test('no link deletes an account: not from another site, nor on the way back from Google', async ({ page, baseURL }) => {
  const name = await enter(page);
  // The address of the test is not the one of the site for the browser: another site.
  await page.route('http://otro.example/', (route) =>
    route.fulfill({ contentType: 'text/html', body: `<a href="${baseURL}/api/cuenta/entrar?para=borrar">Mirar</a>` }),
  );
  await page.goto('http://otro.example/');
  await page.getByRole('link', { name: 'Mirar' }).click();
  await expect(page).toHaveURL(/\/cuenta\?para=borrar$/);
  await expect(page.getByText(`Entraste con ${name}@example.org.`)).toBeVisible();
  // Asked for on this site with the account still open: they come in, and nothing is lost.
  await page.context().clearCookies();
  await page.goto('/cuenta?para=borrar');
  await page.getByRole('link', { name: 'Confirmar con Google' }).click();
  await page.getByLabel('Nombre').fill(name);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByText('tenés una cuenta abierta en Trama')).toBeVisible();
  await expect(page.getByText(`Entraste con ${name}@example.org.`)).toBeVisible();
});

test('with a link by mail, in the browser that asked and in another one', async ({ page, browser }) => {
  const email = `${await asSomebodyElse(page)}@example.org`;
  await page.goto('/cuenta?volver=/datos');
  await page.getByLabel('O con un enlace a tu correo').fill(email);
  await page.getByRole('button', { name: 'Mandarme el enlace' }).click();
  await expect(page.getByText('Te mandamos un correo')).toBeVisible();

  const link = `/cuenta/enlace?oobCode=para-${email}`;
  const other = await (await browser.newContext()).newPage();
  await asSomebodyElse(other);
  await other.goto(link);
  await other.getByLabel('Tu correo').fill('otra@example.org');
  await other.getByRole('button', { name: 'Entrar' }).click();
  await expect(other.getByText('ese enlace ya no sirve, o es de otro correo')).toBeVisible();
  await other.goto(link);
  await other.getByLabel('Tu correo').fill(email);
  await other.getByRole('button', { name: 'Entrar' }).click();
  await expect(other.getByText(`Entraste con ${email}.`)).toBeVisible();
  await other.context().close();

  await page.goto(link);
  await expect(page.getByText(`Vas a entrar con ${email}.`)).toBeVisible();
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page).toHaveURL(/\/datos$/);
});

test('what goes wrong is said', async ({ page }) => {
  await asSomebodyElse(page);
  const google = page.getByRole('link', { name: 'Entrar con Google' });
  await page.goto('/cuenta');
  await google.click();
  await page.getByRole('link', { name: 'Cancelar' }).click();
  await expect(page.getByText('no terminaste de entrar con Google')).toBeVisible();
  // Somebody else's way back, opened here: this browser never left.
  await page.goto('/api/cuenta/google?state=ajeno&code=ajeno');
  await expect(page.getByText('ese enlace ya no sirve')).toBeVisible();
  await google.click();
  await page.getByLabel('Nombre').fill('sin-comprobar');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByText('no pudimos comprobar quién sos')).toBeVisible();
  await page.getByLabel('O con un enlace a tu correo').fill('cupo@example.org');
  await page.getByRole('button', { name: 'Mandarme el enlace' }).click();
  await expect(page.getByText('hoy ya salieron todos los correos')).toBeVisible();
});

for (const width of [1280, 390, 320])
  test(`the menu of the account goes to it and signs out from any page, ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await enter(page, '/datos');
    await ready(page);
    // On a narrow phone it is inside the menu.
    const open = async () => {
      if (width < 384) await page.getByRole('button', { name: 'Menú' }).click();
      await page.getByRole('button', { name: 'Mi cuenta' }).filter({ visible: true }).click();
    };
    await open();
    // Two buttons with a colour of their own do not touch: in the bar, and on a phone in the menu too.
    const [account, help] = await page.evaluate(() => {
      const bar = document.querySelector('[role=dialog]') ?? document.querySelector('header[data-chrome]')!;
      const inSight = (node: Element) => node.checkVisibility();
      return [
        [...bar.querySelectorAll('[aria-label="Mi cuenta"]')].find(inSight)!.getBoundingClientRect().right,
        [...bar.querySelectorAll('a[href="/ayuda"]')].find(inSight)!.getBoundingClientRect().left,
      ];
    });
    expect.soft(help! - account!, `${width}`).toBeGreaterThanOrEqual(8);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect.soft(violations.map((found) => `${found.id}: ${found.nodes.map((node) => node.target).join(' | ')}`)).toEqual([]);
    for (const item of await page.getByRole('menuitem').all()) expect((await item.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await page.screenshot({ path: `e2e/shots/account-menu-${width}.png` });
    await page.getByRole('menuitem', { name: 'Ir a mi cuenta' }).click();
    await expect(page).toHaveURL(/\/cuenta$/);
    await expect(page.getByRole('menu')).toBeHidden();
    await expect(page.getByRole('dialog', { name: 'Menú' })).toBeHidden();

    await page.goto('/noticias');
    await ready(page);
    await open();
    await page.getByRole('menuitem', { name: 'Cerrar sesión' }).click();
    await expect(page.getByText('Cerraste la sesión.')).toBeFocused();
    if (width < 384) await page.getByRole('button', { name: 'Menú' }).click();
    // The header knows it without loading the site again.
    await expect(page.getByRole('link', { name: 'Entrar', exact: true }).filter({ visible: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Mi cuenta' }).filter({ visible: true })).toBeHidden();
  });

test('when signing out from the menu fails, it is said', async ({ page }) => {
  await enter(page, '/datos');
  await ready(page);
  await page.route('**/api/cuenta/salir', (route) => route.abort());
  await page.getByRole('button', { name: 'Mi cuenta' }).filter({ visible: true }).click();
  await page.getByRole('menuitem', { name: 'Cerrar sesión' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'No se pudo cerrar la sesión' })).toBeInViewport();
  await page.getByRole('button', { name: 'Cerrar aviso' }).click();
  await expect(page.getByText('No se pudo cerrar la sesión')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Mi cuenta' }).filter({ visible: true })).toBeFocused();
  // It does not follow the reader to the next page either.
  await page.getByRole('button', { name: 'Mi cuenta' }).filter({ visible: true }).click();
  await page.getByRole('menuitem', { name: 'Cerrar sesión' }).click();
  await expect(page.getByText('No se pudo cerrar la sesión')).toBeVisible();
  await page.getByRole('banner').getByRole('link', { name: 'Pedir ayuda' }).click();
  await expect(page).toHaveURL(/\/ayuda$/);
  await expect(page.getByText('No se pudo cerrar la sesión')).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('they come in, follow, save and leave', async ({ page }) => {
    await enter(page, '/noticias?tema=normas');
    await loose(page, /^Seguir/).click();
    await expect(page).toHaveURL(/\/noticias\?tema=normas$/);
    await expect(pressed(page, /^Seguir/)).toBeVisible();
    await page.getByRole('banner').getByRole('link', { name: 'Mi cuenta' }).filter({ visible: true }).click();
    await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(1);
    await page.getByRole('button', { name: 'Cerrar sesión' }).click();
    await expect(page.getByText('Cerraste la sesión.')).toBeVisible();
  });
});

test('the notices of this browser are turned on and off', async ({ page }) => {
  // The browser of the tests reaches no push service: this stands for it.
  await page.addInitScript(() => {
    const endpoint = `https://fcm.googleapis.com/fcm/send/${crypto.randomUUID()}`;
    const key = (bytes: number) =>
      btoa(String.fromCharCode(...new Uint8Array(bytes).fill(4)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
    let device: object | null = null;
    const made = {
      endpoint,
      toJSON: () => ({ endpoint, keys: { p256dh: key(65), auth: key(16) } }),
      unsubscribe: async () => !(device = null),
    };
    Object.defineProperty(Notification, 'permission', { get: () => 'default' });
    Notification.requestPermission = async () => 'granted';
    PushManager.prototype.subscribe = async () => (device = made) as unknown as PushSubscription;
    PushManager.prototype.getSubscription = async () => device as PushSubscription | null;
  });
  await enter(page);
  const asked = () => page.waitForResponse((response) => response.url().endsWith('/api/cuenta/avisos'));
  let answer = asked();
  await loose(page, 'Avisarme en este navegador').click();
  expect(await (await answer).json()).toEqual({ on: true });
  await expect(pressed(page, 'Avisarme en este navegador')).toBeVisible();
  // The worker is the real one: the policy of the site has to let it run.
  expect(await page.evaluate(async () => (await navigator.serviceWorker.ready).active!.scriptURL)).toMatch(/\/sw\.js$/);
  answer = asked();
  await pressed(page, 'Avisarme en este navegador').click();
  expect(await (await answer).json()).toEqual({ on: false });
  await expect(loose(page, 'Avisarme en este navegador')).toBeVisible();
});

test('the site can be put on the home screen, and has no page of an account for robots', async ({ page, request }) => {
  await page.goto('/');
  for (const [rel, type] of [
    ['manifest', /json/],
    ['icon', /svg|icon/],
    ['apple-touch-icon', /png/],
  ] as const) {
    const answer = await request.get((await page.locator(`link[rel="${rel}"]`).first().getAttribute('href'))!);
    expect(answer.status(), rel).toBe(200);
    expect(answer.headers()['content-type'], rel).toMatch(type);
  }
  const { icons } = (await (await request.get('/manifest.webmanifest')).json()) as { icons: { src: string }[] };
  for (const { src } of icons) expect((await request.get(src)).status(), src).toBe(200);
  await page.goto('/cuenta');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});

test('the way to the account fits in the header at every width', async ({ page }) => {
  await page.goto('/');
  for (const width of [390, 864, 1023, 1024, 1200, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const { height, wide } = await page
      .locator('header')
      .first()
      .evaluate((node) => ({ height: node.clientHeight, wide: node.scrollWidth }));
    expect(wide, `${width}`).toBeLessThanOrEqual(width);
    expect(height, `${width}`).toBeLessThan(60);
    const way = page.getByRole('banner').getByRole('link', { name: 'Entrar' });
    const help = page.getByRole('banner').getByRole('link', { name: 'Pedir ayuda' });
    const [a, b] = [(await way.boundingBox())!, (await help.boundingBox())!];
    expect([a.y, a.height], `${width}`).toEqual([b.y, b.height]);
    expect(b.x - a.x - a.width, `${width}`).toBeGreaterThanOrEqual(4);
  }
});
