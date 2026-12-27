import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { visit } from './ready';
import { sideways } from './sideways';

const listen = (page: Page) => page.locator('main').getByRole('button', { name: 'Escuchar' });
const bar = (page: Page) => page.getByRole('region', { name: 'Lectura en voz alta' });
const better = (page: Page) => page.locator('main').getByRole('button', { name: 'Leer mejor' });
const panel = (page: Page) => page.getByRole('dialog', { name: 'Leer mejor' });

/** Stands for the voices of a device, which this browser has none of. It says nothing until `endOne` is called. */
const withVoices = (page: Page, voices: { lang: string; localService: boolean }[]) =>
  page.addInitScript((has) => {
    const said: SpeechSynthesisUtterance[] = [];
    let current: SpeechSynthesisUtterance | undefined;
    class Utterance {
      constructor(public text: string) {}
    }
    const synthesis = Object.assign(new EventTarget(), {
      getVoices: () => has,
      speak: (one: SpeechSynthesisUtterance) => void said.push((current = one)),
      cancel: () => (current = undefined),
    });
    Object.defineProperty(window, 'speechSynthesis', { value: synthesis });
    Object.assign(window, {
      SpeechSynthesisUtterance: Utterance,
      said: () => said.map(({ text, rate, lang }) => ({ text, rate, lang })),
      talking: () => current?.text,
      endOne: () => current?.onend?.({} as SpeechSynthesisEvent),
    });
  }, voices);
interface Fake {
  said: () => { text: string; rate: number; lang: string }[];
  talking: () => string | undefined;
  endOne: () => void;
}
const said = (page: Page) => page.evaluate(() => (window as unknown as Fake).said());
const talking = (page: Page) => page.evaluate(() => (window as unknown as Fake).talking());
const endOne = (page: Page) => page.evaluate(() => (window as unknown as Fake).endOne());
const SPANISH = [
  { lang: 'es-AR', localService: false },
  { lang: 'es-MX', localService: true },
];

test.describe('the page is read aloud', () => {
  test('from its title, marking the sentence, with a voice of the device', async ({ page }) => {
    await withVoices(page, SPANISH);
    await visit(page, '/que-hacer/crisis-de-enojo');
    await listen(page).click();
    await expect(bar(page)).toBeVisible();
    await expect(bar(page).getByRole('button', { name: 'Pausar' })).toBeFocused();
    expect(await said(page)).toEqual([{ text: 'Alguien de tu casa tiene una crisis de enojo', rate: 1, lang: 'es-MX' }]);
    const marked = () => page.evaluate(() => [...(CSS.highlights.get('leyendo') ?? [])].map(String).join());
    expect(await marked()).toBe('Alguien de tu casa tiene una crisis de enojo');
    await endOne(page);
    expect(await talking(page)).toBe('Un hijo, tu pareja, tu madre: grita, golpea o rompe cosas.');
    await expect.poll(marked).toContain('Un hijo, tu pareja, tu madre: grita, golpea o rompe cosas.');
  });

  test('it says the whole page once, without its controls nor its sources', async ({ page }) => {
    await withVoices(page, SPANISH);
    await visit(page, '/que-hacer/crisis-de-enojo');
    await listen(page).click();
    await bar(page).waitFor();
    // One after the other to the last one, when the bar goes away by itself.
    await page.evaluate(() => {
      const fake = window as unknown as Fake;
      for (let count = 0; fake.talking() && count < 2000; count++) fake.endOne();
    });
    await expect(bar(page)).toHaveCount(0);
    await expect(listen(page)).toBeFocused();
    const texts = (await said(page)).map(({ text }) => text);
    expect(texts.length).toBeGreaterThan(80);
    const all = texts.join('\n');
    expect(all).toContain('Por qué:');
    expect(all).toContain('0 8 0 0, 0 7 6 7');
    expect(all).not.toMatch(/Compartir|Leer mejor|Escuchar|Fuentes?:|En esta página/);
  });

  test('it stops, goes on from the same place, and moves back and forth', async ({ page }) => {
    await withVoices(page, SPANISH);
    await visit(page, '/que-hacer/crisis-de-enojo');
    await listen(page).click();
    await bar(page).getByRole('button', { name: 'Siguiente' }).click();
    const second = await talking(page);
    expect(second).toBe('Un hijo, tu pareja, tu madre: grita, golpea o rompe cosas.');
    await bar(page).getByRole('button', { name: 'Pausar' }).click();
    expect(await talking(page)).toBeUndefined();
    await bar(page).getByRole('button', { name: 'Seguir' }).click();
    expect(await talking(page)).toBe(second);
    await bar(page).getByRole('button', { name: 'Anterior' }).click();
    expect(await talking(page)).toBe('Alguien de tu casa tiene una crisis de enojo');
    await bar(page).getByRole('button', { name: 'Terminar' }).click();
    await expect(bar(page)).toHaveCount(0);
    expect(await talking(page)).toBeUndefined();
    await expect(listen(page)).toBeFocused();
  });

  test('it goes silent when the reader goes to another page', async ({ page }) => {
    await withVoices(page, SPANISH);
    await visit(page, '/que-hacer/crisis-de-enojo');
    await listen(page).click();
    await expect(bar(page)).toBeVisible();
    await page.locator('main').getByRole('link', { name: 'Qué hacer', exact: true }).click();
    await expect(page).toHaveURL(/\/que-hacer$/);
    await expect(bar(page)).toHaveCount(0);
    expect(await talking(page)).toBeUndefined();
  });

  test('and when they change to the other side of a guide, which has the same address', async ({ page }) => {
    await withVoices(page, SPANISH);
    await visit(page, '/que-hacer/crisis-de-enojo');
    await listen(page).click();
    await expect(bar(page)).toBeVisible();
    await page.locator('main').getByRole('link', { name: 'Me pasa a mí' }).first().click();
    await expect(page).toHaveURL(/\?para=mi$/);
    await expect(bar(page)).toHaveCount(0);
    await listen(page).click();
    expect(await talking(page)).toBe('Exploté, o siento que voy a explotar');
  });

  test('without a voice of the device it says so, and never uses one from the internet', async ({ page }) => {
    await withVoices(page, [{ lang: 'es-AR', localService: false }]);
    await visit(page, '/ayuda');
    await listen(page).click();
    await expect(bar(page).getByRole('status')).toContainText('no tiene una voz en español');
    expect(await said(page)).toEqual([]);
    await expect(bar(page).getByRole('link')).toHaveAttribute('href', '/accesibilidad#escuchar');
  });

  for (const size of [
    { width: 320, height: 640 },
    { width: 1440, height: 900 },
  ])
    test(`its buttons fit and can be pressed at ${size.width} px`, async ({ page }) => {
      await page.setViewportSize(size);
      await withVoices(page, SPANISH);
      await visit(page, '/que-hacer/crisis-de-enojo');
      await listen(page).click();
      await expect(bar(page)).toBeVisible();
      for (const text of ['', '200%']) {
        await page.evaluate((value) => (document.documentElement.style.fontSize = value), text);
        expect(await page.evaluate(sideways, '.reader-bar')).toEqual([]);
        for (const button of await bar(page).getByRole('button').all())
          expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
      await page.evaluate(() => (document.documentElement.style.fontSize = ''));
      const { violations } = await new AxeBuilder({ page }).include('.reader-bar').analyze();
      expect(violations.map(({ id, nodes }) => `${id} ${nodes.map(({ target }) => target)}`)).toEqual([]);
    });
});

test.describe('each one reads as they want', () => {
  const choose = (page: Page, name: string) => panel(page).getByRole('radio', { name, exact: true }).check();

  test('what is chosen shows at once, stays in the next pages and goes away', async ({ page, context }) => {
    await visit(page, '/que-hacer');
    expect((await context.cookies()).map(({ name }) => name)).not.toContain('lectura');
    const size = () => page.evaluate(() => getComputedStyle(document.documentElement).fontSize);
    const paper = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const [usualSize, usualPaper] = [await size(), await paper()];
    await better(page).click();
    await choose(page, 'El doble');
    await expect(panel(page).getByRole('radio', { name: 'El doble' })).toBeFocused();
    await choose(page, 'Contraste máximo');
    expect([await size(), await paper()]).toEqual(['32px', 'rgb(0, 0, 0)']);
    await page.keyboard.press('Escape');

    // The server writes it: it is there before any script.
    const { headers, body } = await page.request
      .get('/ayuda')
      .then(async (answer) => ({ headers: answer.headers(), body: await answer.text() }));
    expect(headers['content-type']).toContain('text/html');
    expect(body).toMatch(/<html[^>]*data-letra="doble"[^>]*data-colores="contraste"/);
    await visit(page, '/ayuda');
    expect([await size(), await paper()]).toEqual(['32px', 'rgb(0, 0, 0)']);

    await better(page).click();
    await expect(panel(page).getByRole('radio', { name: 'El doble' })).toBeChecked();
    await panel(page).getByRole('button', { name: 'Volver todo a lo normal' }).click();
    await expect(panel(page).getByRole('button', { name: 'Volver todo a lo normal' })).toBeFocused();
    expect([await size(), await paper()]).toEqual([usualSize, usualPaper]);
    await expect(panel(page).getByRole('radio', { name: 'Los de tu equipo' })).toBeChecked();
    expect((await context.cookies()).map(({ name }) => name)).not.toContain('lectura');
  });

  test('on paper, letters are dark whatever was chosen for the screen', async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: 'lectura', value: 'colores.contraste', url: baseURL! }]);
    await page.goto('/que-hacer');
    const ink = () => page.evaluate(() => getComputedStyle(document.body).color);
    const chosen = await ink();
    await page.emulateMedia({ media: 'print' });
    const printed = await ink();
    await context.clearCookies({ name: 'lectura' });
    await page.goto('/que-hacer');
    expect(await ink()).toBe(printed);
    expect(chosen).not.toBe(printed);
  });

  test('the ruler follows the pointer, and does not get in the way', async ({ page }) => {
    await visit(page, '/accesibilidad');
    await page.getByRole('group', { name: 'Regla' }).getByRole('radio', { name: 'Sí' }).check();
    const ruler = page.locator('.reading-ruler');
    await expect(ruler).toBeVisible();
    await page.mouse.move(300, 420);
    await expect
      .poll(async () => {
        const { y, height } = (await ruler.boundingBox())!;
        return Math.round(y + height / 2);
      })
      .toBe(420);
    await page.locator('main').getByRole('link', { name: 'Inicio' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(ruler).toBeVisible();
  });

  /** The most that can be asked for at once, in the pages with more things side by side. */
  for (const [name, marks] of [
    ['big letters and wide spaces', 'letra.doble_espacio.amplio'],
    ['the size before it and wide spaces', 'letra.mayor_espacio.amplio'],
    ['the highest contrast', 'letra.grande_espacio.amplio_colores.contraste_enlaces.subrayados'],
  ] as const)
    for (const path of ['/', '/que-hacer', '/que-hacer/crisis-de-enojo', '/servicios', '/psiquiatras', '/asistente', '/accesibilidad'])
      test(`with ${name}, ${path} is whole`, async ({ page, context, baseURL }) => {
        await context.addCookies([{ name: 'lectura', value: marks, url: baseURL! }]);
        await page.goto(path);
        for (const width of [320, 390, 900, 1024, 1100, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          expect.soft(await page.evaluate(sideways, 'body'), `${width}`).toEqual([]);
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(
          violations.map(({ id, nodes }) => `${id} ${nodes.map(({ target, failureSummary }) => `${target} ${failureSummary}`)}`),
        ).toEqual([]);
      });
});

test('without JavaScript neither button shows, and the guide is whole', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/que-hacer/ideas-de-morir?para=mi');
  await expect(page.locator('main').getByText('Escuchar', { exact: true })).toBeHidden();
  await expect(page.locator('main').getByText('Leer mejor', { exact: true })).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pienso en morir o en hacerme daño');
  await expect(page.locator('main').getByRole('link', { name: '0800 0767' }).first()).toBeVisible();
  await page.getByRole('link', { name: 'Es alguien cercano' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Alguien cercano habla de morir');
  await page.close();
});

test('on a phone, first aid begins with the ambulance', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await visit(page, '/que-hacer/consumio-de-mas');
  const first = await page.locator('main a[href^="tel:"]').evaluateAll((all) => all.slice(0, 3).map((link) => link.getAttribute('href')));
  expect(first).toEqual(['tel:105', 'tel:911', 'tel:911']);
});
