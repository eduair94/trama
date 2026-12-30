import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page, type Route } from '@playwright/test';
import { ADMIN, asSomebodyElse, enter } from './enter';
import { visit } from './ready';
import { sideways } from './sideways';
import { hears, listens, quiet, said, SPANISH, talking, withEars, withVoices } from './voices';

const talk = (page: Page) => page.getByRole('region', { name: 'Conversación' });
const box = (page: Page) => page.getByRole('textbox', { name: /pregunta$/i });
const button = (page: Page, name: string) => page.locator('main').getByRole('button', { name, exact: true });
const ask = async (page: Page, question: string) => {
  await box(page).fill(question);
  await button(page, 'Preguntar').click();
};
const QUESTION = '¿Cómo pido la pensión por invalidez?';

test.beforeEach(async ({ page }) => void (await asSomebodyElse(page)));

test('answers with its pages, and keeps the thread', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta 1: se pide en el BPS.');
  await expect(box(page)).toHaveValue('');
  // What a model writes is never HTML.
  await expect(talk(page)).toContainText('<b>esto</b>');
  await expect(talk(page).getByRole('listitem').filter({ hasText: 'Pedí hora.' })).toBeVisible();
  await expect(talk(page).getByText('De dónde sale')).toBeVisible();
  await expect(talk(page).locator('a[href="/beneficios/pension-por-invalidez"]')).toHaveCount(2);
  await talk(page).getByRole('button', { name: '¿Qué papeles piden?' }).click();
  await expect(talk(page)).toContainText('Respuesta 2');
  // Leaving and coming back, it is still there.
  await talk(page).locator('a[href="/beneficios/pension-por-invalidez"]').first().click();
  await expect(page).toHaveURL(/pension-por-invalidez$/);
  await page.goBack();
  await expect(talk(page)).toContainText('Respuesta 2');
});

test('the keyboard sends it, stops it and asks again', async ({ page }) => {
  await visit(page, '/asistente');
  await box(page).fill('Esto tarda');
  await box(page).press('Shift+Enter');
  await expect(box(page)).toHaveValue('Esto tarda\n');
  await box(page).press('Enter');
  await expect(talk(page).getByRole('status')).toContainText('Busco en Trama');
  // The notice of a page that is on its way would cover the answer, and the phones.
  await expect(page.locator('[data-arriving]')).toHaveCount(0);
  await button(page, 'Parar').press('Enter');
  await expect(talk(page)).toContainText('Paraste la respuesta.');
  await expect(button(page, 'Volver a preguntar')).toHaveCount(1);
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta');
});

const FAILS: Record<string, (route: Route) => Promise<void>> = {
  'the connection falls': (route) => route.abort(),
  'the answer is cut': (route) => route.fulfill({ body: '{"type":"step","text":"Busco"}\n{"type":"rep' }),
  'the site is down': (route) => route.fulfill({ status: 502, body: '<html>502</html>' }),
};
for (const [why, fail] of Object.entries(FAILS))
  test(`when ${why} there are the phones: they need no connection`, async ({ page }) => {
    await visit(page, '/asistente');
    await page.route('**/api/asistente', fail);
    await ask(page, 'no quiero vivir más');
    await expect(talk(page)).toContainText('No se pudo contestar');
    await expect(talk(page).locator('a[href="tel:08000767"]').first()).toBeVisible();
  });

test('without the model there are the pages of the search', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, 'Si se cae, ¿dónde leo de la pensión por invalidez?');
  await expect(talk(page)).toContainText('Esto es lo que encontré en el sitio');
  await expect(talk(page).locator('a[href="/beneficios/pension-por-invalidez"]')).toBeVisible();
});

test('whoever may be in danger gets the phones, and no model', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, 'me quiero morir');
  await expect(talk(page)).toContainText('Lo que contás puede ser urgente');
  await expect(talk(page).locator('a[href="tel:08000767"]').first()).toBeVisible();
  await expect(talk(page)).not.toContainText('Respuesta');
  // What they ask next says nothing alone.
  await ask(page, '¿y con cuántas alcanza?');
  await expect(talk(page).getByText('Lo que contás puede ser urgente')).toHaveCount(2);
  await expect(talk(page)).not.toContainText('Respuesta');
});

test('a question is said: after a yes, it is written in the box and the reader sends it', async ({ page }) => {
  await withVoices(page, SPANISH);
  await withEars(page);
  await visit(page, '/asistente');
  await button(page, 'Dictar la pregunta').click();
  const notice = page.getByRole('dialog', { name: 'Preguntar hablando' });
  await expect(notice).toContainText('puede mandar el audio a la empresa que lo hace');
  expect(await listens(page)).toBe(false);
  await notice.getByRole('button', { name: 'Prefiero escribir' }).click();
  expect(await listens(page)).toBe(false);
  await button(page, 'Dictar la pregunta').click();
  await notice.getByRole('button', { name: 'Usar el micrófono' }).click();
  await expect(notice).toHaveCount(0);
  await expect(page.getByText('Te escucho.')).toBeVisible();
  await hears(page, 'cómo pido la pensión');
  // A pause to think.
  await quiet(page);
  await hears(page, 'por invalidez');
  await expect(box(page)).toHaveValue('cómo pido la pensión por invalidez');
  await quiet(page);
  await quiet(page, 'no-speech');
  await expect(page.getByText('Revisá lo que se entendió')).toBeVisible();
  expect(await listens(page)).toBe(false);
  await expect(talk(page)).toHaveCount(0);
  // Read aloud only if they say so: somebody may be near.
  await page.getByRole('checkbox', { name: 'Leer la respuesta en voz alta' }).check();
  await button(page, 'Preguntar').click();
  await expect(talk(page)).toContainText('Respuesta 1');
  await expect.poll(() => talking(page)).toContain('Respuesta 1');
  await button(page, 'Parar la lectura').click();
  expect(await talking(page)).toBeUndefined();
  // The page never listens to itself: to hear an answer stops the microphone.
  await button(page, 'Dictar la pregunta').click();
  await expect.poll(() => listens(page)).toBe(true);
  await button(page, 'Escuchar').click();
  expect(await listens(page)).toBe(false);
  await expect(button(page, 'Dictar la pregunta')).toBeVisible();
  await button(page, 'Parar la lectura').click();
  // One that is written is answered in silence.
  const before = (await said(page)).length;
  await ask(page, '¿Y la jubilación?');
  await expect(talk(page)).toContainText('Respuesta 2');
  expect((await said(page)).length).toBe(before);
  await page.reload();
  // The yes was for that visit: others may use the same device.
  await button(page, 'Dictar la pregunta').click();
  await notice.getByRole('button', { name: 'Usar el micrófono' }).click();
  await expect.poll(() => listens(page)).toBe(true);
  await hears(page, 'qué es');
  await box(page).press('End');
  await page.keyboard.type(' el BPS');
  await expect(box(page)).toHaveValue('qué es el BPS');
  expect(await listens(page)).toBe(false);
});

test('a microphone that cannot be used says why, and where there is none there is no button', async ({ page, browser, baseURL }) => {
  await withEars(page);
  await visit(page, '/asistente');
  await button(page, 'Dictar la pregunta').click();
  await page.getByRole('button', { name: 'Usar el micrófono' }).click();
  await expect.poll(() => listens(page)).toBe(true);
  await quiet(page, 'not-allowed');
  await expect(page.getByText('El navegador no tiene permiso para usar el micrófono.')).toBeVisible();
  await expect(button(page, 'Dictar la pregunta')).toBeVisible();
  const other = await browser.newPage({ baseURL });
  await other.addInitScript(() => {
    for (const name of ['SpeechRecognition', 'webkitSpeechRecognition']) Object.defineProperty(window, name, { value: undefined });
  });
  await visit(other, '/asistente');
  await expect(button(other, 'Agregar una imagen')).toBeVisible();
  await expect(button(other, 'Dictar la pregunta')).toHaveCount(0);
  await other.close();
});

test('a double press asks, and does not stop it', async ({ page }) => {
  await visit(page, '/asistente');
  await box(page).fill(QUESTION);
  await button(page, 'Preguntar').dblclick();
  await expect(talk(page)).toContainText('Respuesta 1');
});

test('conversations are renamed, deleted and brought back, and stay only where the reader says', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta 1');
  await button(page, 'Nueva conversación').click();
  await expect(talk(page)).toHaveCount(0);
  await expect(box(page)).toBeFocused();
  await ask(page, '¿Y la jubilación?');
  await expect(talk(page)).toContainText('Respuesta 1');

  const list = page.getByRole('list', { name: 'Tus conversaciones' }).getByRole('listitem');
  const choose = async (what: string) => {
    await list
      .last()
      .getByRole('button', { name: /^Opciones de/ })
      .click();
    await page.getByRole('menuitem', { name: what }).click();
  };
  await expect(list.first()).toContainText('¿Y la jubilación?');
  await choose('Cambiar el nombre');
  await expect(page.getByLabel('Nombre nuevo')).toBeFocused();
  await page.getByLabel('Nombre nuevo').fill('Mi trámite');
  await page.keyboard.press('Enter');
  await expect(list.last()).toContainText('Mi trámite');
  await expect(page.locator('[data-arriving]')).toHaveCount(0);
  await choose('Borrar');
  await expect(list).toHaveCount(1);
  await expect(button(page, 'Deshacer')).toBeFocused();
  await button(page, 'Deshacer').click();
  await expect(list).toHaveCount(2);
  await list
    .last()
    .getByRole('button', { name: /^Mi trámite/ })
    .click();
  await expect(talk(page)).toContainText(QUESTION);

  const stored = () => page.evaluate(() => [Boolean(localStorage.getItem('asistente')), Boolean(sessionStorage.getItem('asistente'))]);
  expect(await stored()).toEqual([false, true]);
  await page.getByLabel('Guardarlas en este aparato').check();
  expect(await stored()).toEqual([true, false]);
  await page.reload();
  await expect(page.getByLabel('Guardarlas en este aparato')).toBeChecked();
  await button(page, 'Borrar todas').click();
  await expect(page.getByText('Borraste todas las conversaciones.')).toBeVisible();
});

test('from the search the question arrives without an address', async ({ page }) => {
  await visit(page, '/buscar?q=pensi%C3%B3n');
  await page.getByRole('link', { name: 'Preguntarle a la IA de Trama' }).click();
  await expect(page).toHaveURL(/\/asistente$/);
  await expect(talk(page)).toContainText('Respuesta 1');
});

test('nobody else can use the endpoint from their page', async ({ request, baseURL }) => {
  const data = { said: [{ by: 'reader', text: QUESTION }] };
  expect((await request.post('/api/asistente', { data, headers: { Origin: 'https://otro.example' } })).status()).toBe(403);
  const answer = await request.post('/api/asistente', { data, headers: { Origin: baseURL!, 'cf-connecting-ip': 'una-prueba' } });
  expect(answer.headers()['cache-control']).toContain('no-store');
  expect((await request.post('/api/asistente', { data: { said: [] }, headers: { Origin: baseURL! } })).status()).toBe(400);
});

test('without JavaScript the question goes to the search', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/asistente');
  await ask(page, 'pensión');
  await expect(page).toHaveURL(/\/buscar\?q=pensi/);
  await context.close();
});

/** By the question: it says who answers, and opens where to change it. */
const inSheet = (page: Page, name: string) => page.getByRole('dialog').getByRole('button', { name, exact: true });
const engine = (page: Page) => page.locator('form').getByRole('button', { name: /^Te contesta/ });
/** Whether a key stays on the device, and whether it is only of this tab. */
const keptKey = (page: Page) =>
  page.evaluate(() => [localStorage, sessionStorage].map((store) => Boolean(store.getItem('asistente-motor'))));
/** Stands for Puter: a guest gets in at once, and the model says the same to everybody. */
const withPuter = (page: Page) =>
  page.addInitScript(() => {
    let inside = Boolean(localStorage.getItem('puter.auth.token'));
    const answer = { answer: 'Respuesta de Puter: se pide en el **BPS**.', pages: ['/beneficios'], next: [], danger: false };
    Object.assign(window, {
      puter: {
        auth: {
          signIn: async () => {
            inside = true;
            localStorage.setItem('puter.auth.token', 'x');
          },
          isSignedIn: () => inside,
          signOut: () => (inside = false),
        },
        ai: {
          chat: async (asked: object[], { tools }: { tools?: object[] }) => ({
            message: tools
              ? { tool_calls: [{ id: 'c1', type: 'function', function: { name: 'responder', arguments: JSON.stringify(answer) } }] }
              : { content: JSON.stringify(asked).includes('data:image') ? 'PELIGRO: NO\nTRATA DE: BPS\nUna carta.' : 'NO' },
          }),
        },
      },
    });
  });

test('a question that may hide danger gets the phones first, its answer and the next ones', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, 'Soy maestra y un alumno se corta, ¿qué hago?');
  await expect(talk(page)).toContainText('Respuesta 1');
  await expect(talk(page)).not.toContainText('Lo que contás puede ser urgente');
  const line = await talk(page).locator('a[href="tel:08000767"]').first().boundingBox();
  expect(line!.y).toBeLessThan(
    (await talk(page)
      .getByText(/Respuesta 1/)
      .first()
      .boundingBox())!.y,
  );
  await ask(page, QUESTION);
  await expect(talk(page).getByText('Lo que contás puede ser urgente')).toHaveCount(0);
  await expect(talk(page)).toContainText('Respuesta 2');
});

test('Puter answers in the browser, and leaving it leaves nothing', async ({ page }) => {
  await withPuter(page);
  await visit(page, '/asistente');
  await engine(page).click();
  await inSheet(page, 'Seguir con Puter, sin clave').click();
  await expect(engine(page)).toHaveAccessibleName('Te contesta Puter');
  await expect(box(page)).toBeFocused();
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta de Puter: se pide en el BPS.');
  await expect(talk(page)).toContainText('Escrita con Puter');
  // It is still chosen in another visit, and words of danger do not get to it.
  await page.reload();
  await expect(engine(page)).toHaveAccessibleName('Te contesta Puter');
  await ask(page, 'me quiero morir');
  await expect(talk(page)).toContainText('Lo que contás puede ser urgente');
  await engine(page).click();
  await inSheet(page, 'Salir de Puter').click();
  await expect(engine(page)).toHaveAccessibleName('Te contesta la IA de Trama');
  expect(await page.evaluate(() => Object.keys(localStorage).filter((place) => /puter|motor/.test(place)))).toEqual([]);
});

test('a key of the reader is tried, answers what was waiting and is forgotten', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, 'Si se cae, ¿dónde leo de la pensión por invalidez?');
  await expect(talk(page)).toContainText('Esto es lo que encontré en el sitio');
  // Nobody has to look for who else can answer.
  await button(page, 'Usar una clave de OpenAI, Gemini o Claude').click();
  await page.getByLabel('Empresa').selectOption('Google Gemini');
  await page.getByLabel('Clave', { exact: true }).fill('una-equivocada');
  await inSheet(page, 'Usar esta clave').click();
  await expect(page.getByText('Google Gemini no aceptó esa clave')).toBeVisible();
  await page.getByLabel('Clave', { exact: true }).fill('clave-de-prueba');
  await page.getByLabel('Recordar la clave en este aparato').check();
  await inSheet(page, 'Usar esta clave').click();
  await expect(page.locator('[data-arriving]')).toHaveCount(0);
  await expect(talk(page)).toContainText('Respuesta con tu clave');
  await expect(talk(page)).toContainText('Escrita con Google Gemini');
  expect(await keptKey(page)).toEqual([true, false]);
  await engine(page).click();
  await inSheet(page, 'Elegir otro modelo').click();
  await page.getByLabel('Modelo').selectOption('gemini-3.5-pro');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('asistente-motor'))).toContain('gemini-3.5-pro');
  await inSheet(page, 'Borrar la clave').click();
  expect(await keptKey(page)).toEqual([false, false]);
});

test('setting a key sends nothing else: neither a draft nor a stop', async ({ page }) => {
  await visit(page, '/asistente');
  const asked: string[] = [];
  page.on('request', (request) => {
    if (request.url().endsWith('/api/asistente')) asked.push(request.postData() ?? '');
  });
  const setKey = async (key: string) => {
    await engine(page).click();
    if (!(await page.getByLabel('Empresa').isVisible())) await page.getByText('Usar tu propia clave').click();
    await page.getByLabel('Empresa').selectOption('Google Gemini');
    await page.getByLabel('Clave', { exact: true }).fill(key);
    await inSheet(page, 'Usar esta clave').click();
  };
  await box(page).fill('Un borrador');
  await setKey('una-equivocada');
  await expect(page.getByText('Google Gemini no aceptó esa clave')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(box(page)).toHaveValue('Un borrador');
  expect(asked).toEqual([]);
  // While an answer comes.
  await ask(page, 'Esto tarda');
  await expect(talk(page).getByRole('status')).toContainText('Busco en Trama');
  await setKey('clave-de-prueba');
  await expect(engine(page)).toHaveAccessibleName('Te contesta Google Gemini');
  // Nobody said that it stays.
  expect(await keptKey(page)).toEqual([false, true]);
  await expect(button(page, 'Parar')).toBeVisible();
  await expect(talk(page)).not.toContainText('Paraste la respuesta.');
  expect(asked).toHaveLength(1);
});

test('choosing takes a while: what was asked meanwhile stays, and Puter is left behind', async ({ page }) => {
  await withPuter(page);
  await visit(page, '/asistente');
  await engine(page).click();
  // Nothing sends the key in an address, not even a page that is not ready.
  await page.getByText('Usar tu propia clave').click();
  await expect(page.getByLabel('Clave', { exact: true })).not.toHaveAttribute('name');
  await inSheet(page, 'Seguir con Puter, sin clave').click();
  await expect(engine(page)).toHaveAccessibleName('Te contesta Puter');
  await engine(page).click();
  let go = () => {};
  const held = new Promise<void>((done) => (go = done));
  await page.route('**/api/asistente/clave', async (route) => {
    await held;
    await route.fallback();
  });
  await page.getByText('Usar tu propia clave').click();
  await page.getByLabel('Empresa').selectOption('Google Gemini');
  await page.getByLabel('Clave', { exact: true }).fill('clave-de-prueba');
  await inSheet(page, 'Usar esta clave').click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta de Puter');
  go();
  await expect(engine(page)).toHaveAccessibleName('Te contesta Google Gemini');
  await expect(talk(page)).toContainText('Respuesta de Puter');
  await expect.poll(() => page.evaluate(() => Object.keys(localStorage).filter((place) => place.startsWith('puter.')))).toEqual([]);
});

/** A picture as a phone would give it: a sheet with something on it, each one its own. */
const letter = async (page: Page, at: number) =>
  Buffer.from(
    await page.evaluate((left) => {
      const canvas = Object.assign(document.createElement('canvas'), { width: 2400, height: 1200 });
      const pen = canvas.getContext('2d')!;
      pen.fillStyle = '#eee';
      pen.fillRect(0, 0, 2400, 1200);
      pen.fillStyle = '#222';
      pen.fillRect(200 + left * 500, 200, 300, 300);
      return canvas.toDataURL('image/png').split(',')[1]!;
    }, at),
    'base64',
  );
const attach = async (page: Page, count = 1) => {
  const letters = await Promise.all(Array.from({ length: count }, (_, at) => letter(page, at)));
  const [chooser] = await Promise.all([page.waitForEvent('filechooser'), button(page, 'Agregar una imagen').click()]);
  await chooser.setFiles(letters.map((buffer, at) => ({ name: `carta-${at}.png`, mimeType: 'image/png', buffer })));
};

test('a picture goes with the question, smaller, and what was read in it can be checked', async ({ page }) => {
  await visit(page, '/asistente');
  await attach(page);
  await expect(page.getByRole('img', { name: 'Imagen 1' })).toBeVisible();
  await expect(page.getByText('Tapá los nombres, cédulas y teléfonos que se vean.')).toBeVisible();
  const [sent] = await Promise.all([
    page.waitForRequest((request) => request.url().endsWith('/api/asistente') && request.method() === 'POST'),
    // Without a word: the question is what it is.
    button(page, 'Preguntar').click(),
  ]);
  const { pictures, said } = sent.postDataJSON() as { pictures: string[]; said: { text: string }[] };
  expect(said[0]!.text).toBe('¿Qué es esto y qué puedo hacer?');
  expect(pictures).toHaveLength(1);
  expect(pictures[0]).toMatch(/^data:image\/jpeg/);
  const width = await page.evaluate(async (address) => {
    const image = Object.assign(new Image(), { src: address });
    await image.decode();
    return image.width;
  }, pictures[0]!);
  expect(width).toBe(1600);
  await expect(talk(page)).toContainText('Respuesta 1');
  await expect(page.getByRole('img', { name: 'Imagen adjunta 1' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Imagen 1', exact: true })).toHaveCount(0);
  await talk(page).getByText('Qué se leyó en la imagen').click();
  await expect(talk(page)).toContainText('Carta del BPS sobre la pensión por invalidez.');
  await expect(talk(page)).not.toContainText('PELIGRO');
  // The next question goes with what was read, and not with the picture again.
  const [next] = await Promise.all([
    page.waitForRequest((request) => request.url().endsWith('/api/asistente')),
    ask(page, '¿Y qué papeles piden?'),
  ]);
  const after = next.postDataJSON() as { pictures: string[]; said: { seen?: string }[] };
  expect(after.pictures).toEqual([]);
  expect(after.said[0]!.seen).toContain('Carta del BPS');
  await page.reload();
  await expect(page.getByRole('img', { name: 'Imagen adjunta 1' })).toBeVisible();
});

test('with Puter the picture does not go through our server', async ({ page }) => {
  await withPuter(page);
  await visit(page, '/asistente');
  await engine(page).click();
  await inSheet(page, 'Seguir con Puter, sin clave').click();
  await expect(engine(page)).toHaveAccessibleName('Te contesta Puter');
  const sent: string[] = [];
  page.on('request', (request) => void sent.push(request.postData() ?? ''));
  await attach(page);
  await ask(page, '¿Qué dice?');
  await expect(talk(page)).toContainText('Respuesta de Puter');
  expect(sent.join()).toContain('foto:0');
  expect(sent.join()).not.toContain('data:image');
});

test('pictures are taken off, are not too many, and what is not one is refused', async ({ page }) => {
  await visit(page, '/asistente');
  await attach(page, 4);
  const added = page.getByRole('list', { name: 'Imágenes de la pregunta' }).getByRole('listitem');
  await expect(added).toHaveCount(3);
  await expect(page.locator('main [role=alert]')).toHaveText('Van hasta 3 imágenes por pregunta.');
  await button(page, 'Quitar la imagen 1').click();
  await expect(added).toHaveCount(2);
  await expect(box(page)).toBeFocused();
  const [chooser] = await Promise.all([page.waitForEvent('filechooser'), button(page, 'Agregar una imagen').click()]);
  await chooser.setFiles({ name: 'rota.png', mimeType: 'image/png', buffer: Buffer.from('no es una imagen') });
  await expect(page.locator('main [role=alert]')).toContainText('No se pudo abrir esa imagen');
  await expect(added).toHaveCount(2);
});

test('a question sent while its picture opens goes with it', async ({ page }) => {
  await visit(page, '/asistente');
  await page.evaluate(() => {
    const open = window.createImageBitmap.bind(window) as (image: ImageBitmapSource) => Promise<ImageBitmap>;
    window.createImageBitmap = (async (image: ImageBitmapSource) => {
      await new Promise((done) => setTimeout(done, 1_500));
      return open(image);
    }) as typeof createImageBitmap;
  });
  await attach(page);
  await expect(page.getByText('Abriendo la imagen…')).toBeVisible();
  await ask(page, '¿Qué dice?');
  await expect(talk(page)).toContainText('Respuesta 1');
  await expect(page.getByRole('img', { name: 'Imagen adjunta 1' })).toBeVisible();
});

test('a conversation can be taken away as a file', async ({ page }) => {
  await visit(page, '/asistente');
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta 1');
  await page.getByRole('button', { name: /^Opciones de/ }).click();
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('menuitem', { name: 'Descargar' }).click()]);
  expect(file.suggestedFilename()).toBe('conversacion-con-trama.txt');
});

test('only the page of the assistant may talk to Puter, and it is always a document of its own', async ({ page, request }) => {
  const policyOf = async (path: string) => (await request.get(path)).headers();
  expect((await policyOf('/asistente'))['content-security-policy']).toContain('https://api.puter.com');
  expect((await policyOf('/asistente'))['cross-origin-opener-policy']).toBe('same-origin-allow-popups');
  expect((await policyOf('/asistente'))['permissions-policy']).toContain('microphone=(self)');
  expect((await policyOf('/guia'))['permissions-policy']).toContain('microphone=()');
  expect((await policyOf('/guia'))['content-security-policy']).not.toContain('puter');
  expect((await policyOf('/guia'))['cross-origin-opener-policy']).toBe('same-origin');
  await visit(page, '/guia');
  await page.locator('footer').getByRole('link', { name: 'Preguntarle a la IA' }).click();
  await expect(page).toHaveURL(/\/asistente$/);
  const began = () => page.evaluate(() => performance.getEntriesByType('navigation')[0]!.name);
  expect(await began()).toMatch(/\/asistente$/);
});

for (const [name, size, scheme] of [
  ['escritorio', { width: 1440, height: 900 }, 'light'],
  ['celular', { width: 390, height: 844 }, 'dark'],
  ['angosta', { width: 320, height: 640 }, 'light'],
] as const)
  test(`a conversation can be read by everybody, ${name}`, async ({ page }) => {
    await withVoices(page, SPANISH);
    await withEars(page);
    await page.setViewportSize(size);
    await page.emulateMedia({ colorScheme: scheme });
    await visit(page, '/asistente');
    await ask(page, QUESTION);
    await expect(talk(page)).toContainText('Respuesta 1');
    const look = async (what: string) => {
      await page.screenshot({ path: `e2e/shots/conversacion-${name}-${what}.png` });
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect
        .soft(
          violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target).join(' | ')}`),
          what,
        )
        .toEqual([]);
      for (const text of ['', '200%']) {
        await page.evaluate((value) => (document.documentElement.style.fontSize = value), text);
        // A panel beside its button is put in place by a script, a moment after the letters grow: what counts is where it stays.
        await expect
          .configure({ soft: true })
          .poll(() => page.evaluate(sideways, 'body'), { message: `${what} ${text}` })
          .toEqual([]);
      }
      await page.evaluate(() => (document.documentElement.style.fontSize = ''));
    };
    await look('charla');
    await attach(page, 3);
    await expect(page.getByRole('img', { name: 'Imagen 3' })).toBeVisible();
    await look('adjuntas');
    await ask(page, '¿Qué dicen?');
    await expect(talk(page)).toContainText('Respuesta 2');
    await look('con-imagenes');
    await engine(page).click();
    await page.getByText('Usar tu propia clave').click();
    await look('motor');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    if (name !== 'escritorio') await button(page, 'Historial').click();
    await page.getByRole('button', { name: /^Opciones de/ }).click();
    await page.getByRole('menuitem', { name: 'Cambiar el nombre' }).click();
    await look('historial');
    // With nobody to answer: the pages of the site, and the ways to go on.
    if (name !== 'escritorio') await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await ask(page, 'Si se cae, ¿dónde leo de la pensión por invalidez?');
    await expect(page.getByRole('heading', { name: 'Elegí quién te contesta' })).toBeVisible();
    await look('elegir');
    await button(page, 'Dictar la pregunta').click();
    await expect(page.getByRole('dialog', { name: 'Preguntar hablando' })).toBeVisible();
    await look('microfono');
    await page.getByRole('button', { name: 'Usar el micrófono' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await look('escucha');
  });

test('the box never covers what the keyboard is on', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 560 });
  await visit(page, '/asistente');
  await ask(page, QUESTION);
  await expect(talk(page)).toContainText('Respuesta 1');
  await ask(page, '¿Y la jubilación?');
  await expect(talk(page)).toContainText('Respuesta 2');
  for (const way of ['Shift+Tab', 'Tab'])
    for (let stop = 0; stop < 14; stop++) {
      await page.keyboard.press(way);
      const hidden = await page.evaluate(() => {
        const node = document.activeElement as HTMLElement;
        const { left, top, width, height } = node.getClientRects()[0] ?? node.getBoundingClientRect();
        const over = document.elementFromPoint(left + width / 2, top + height / 2);
        return node === document.body || (over && (node.contains(over) || over.contains(node))) ? undefined : node.outerHTML.slice(0, 150);
      });
      expect(hidden, `${way} ${stop + 1}`).toBeUndefined();
    }
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const inSight = (page: Page, what: string) =>
    page.locator(what).evaluate((node) => {
      const { top, bottom } = node.getBoundingClientRect();
      return top >= 0 && bottom <= window.innerHeight;
    });

  test('it is a chat: the box stays at the foot, the question goes to the top and nothing comes after', async ({ page }) => {
    await visit(page, '/asistente');
    // The way to ask, and something to ask, without moving the page.
    expect(await inSight(page, '#pregunta')).toBe(true);
    await expect(page.getByRole('button', { name: '¿Pueden internar a alguien sin su acuerdo?' })).toBeInViewport({ ratio: 1 });
    for (const [index, question] of [QUESTION, '¿Y la jubilación?', '¿Y el boleto?'].entries()) {
      await box(page).fill(question);
      await button(page, 'Preguntar').tap();
      await expect(talk(page)).toContainText(`Respuesta ${index + 1}`);
    }
    const asked = page.locator('main p', { hasText: '¿Y el boleto?' });
    await expect.poll(() => asked.evaluate((node) => Math.round(node.getBoundingClientRect().top))).toBeLessThan(160);
    await expect(asked).toBeInViewport({ ratio: 1 });
    expect(await inSight(page, '#pregunta')).toBe(true);
    // The keyboard of the phone is not over the answer.
    await expect(box(page)).not.toBeFocused();
    await expect(page.locator('footer')).toBeHidden();
    // A new one is empty, and the first one is still in the list.
    await page.getByRole('button', { name: 'Nueva conversación' }).tap();
    await expect(page.getByRole('heading', { name: 'Preguntale a Trama' })).toBeInViewport();
    await button(page, 'Historial').tap();
    await page
      .getByRole('dialog')
      .getByRole('button', { name: /^¿Cómo pido la pensión/ })
      .tap();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(asked).toBeInViewport();
  });
});

test('a copy goes to Trama only after a yes, a person reads it in the panel, and a no erases it', async ({ page, browser, baseURL }) => {
  const copies: string[] = [];
  page.on('request', (request) => {
    if (request.url().endsWith('/api/asistente/copia')) copies.push(request.method());
  });
  const mark = crypto.randomUUID().slice(0, 8).replace(/\d/g, 'x');
  const YES = 'Sí, pueden leerla';
  await visit(page, '/asistente');
  await ask(page, 'me quiero morir');
  await expect(talk(page)).toContainText('Lo que contás puede ser urgente');
  // Not under the phones.
  await expect(button(page, YES)).toHaveCount(0);
  await button(page, 'Nueva conversación').filter({ visible: true }).click();
  await ask(page, `Soy Ana Pérez, ¿cómo pido la pensión por invalidez? ${mark}`);
  await expect(button(page, YES)).toBeVisible();
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(sideways, 'main'), String(width)).toEqual([]);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`)).toEqual([]);
    await page.screenshot({ path: `e2e/shots/copia-${width}.png` });
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(copies).toEqual([]);
  await button(page, YES).click();
  await expect(button(page, YES)).toHaveCount(0);
  await expect.poll(() => copies).toEqual(['POST']);

  const desk = await (await browser.newContext({ baseURL })).newPage();
  await enter(desk, '/admin', ADMIN);
  await desk.getByRole('link', { name: /^Conversaciones con la IA sin leer: \d+$/ }).click();
  const waiting = desk.getByRole('region', { name: /^Conversaciones con la IA/ });
  const copy = waiting.locator('details').filter({ hasText: mark });
  await expect(copy).toHaveCount(1);
  await expect(copy).toContainText('Soy [nombre], ¿cómo pido');
  await copy.locator('summary').click();
  await expect(copy).toContainText('se pide en el');
  await desk.screenshot({ path: 'e2e/shots/copia-panel.png' });

  // Another conversation is not lent by the yes of this one.
  await button(page, 'Nueva conversación').filter({ visible: true }).click();
  await ask(page, QUESTION);
  await expect(button(page, YES)).toBeVisible();
  await button(page, 'No, gracias').click();
  await expect(button(page, YES)).toHaveCount(0);
  expect(copies).toEqual(['POST']);

  await page
    .getByRole('list', { name: 'Tus conversaciones' })
    .getByRole('button', { name: /^Soy Ana/ })
    .first()
    .click();
  await button(page, 'Borrar la copia').click();
  await expect(talk(page)).toContainText('Borramos la copia.');
  expect(copies).toEqual(['POST', 'DELETE']);
  await desk.reload();
  await expect(waiting).toBeVisible();
  await expect(copy).toHaveCount(0);
});
