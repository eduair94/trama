import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { enter } from './enter';
import { sideways } from './sideways';

/** WCAG 2.2 A and AA plus axe's good practices: a page with one violation does not ship. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const PAGES = [
  '/',
  '/noticias',
  '/noticias?q=plan&tema=normas',
  '/noticias?q=nadaquever',
  'story',
  'story?para=profesionales',
  '/seguimiento',
  '/seguimiento/vilardebo',
  '/seguimiento/prevencion-suicidio?para=profesionales',
  '/tratamientos',
  '/tratamientos?tipo=cobertura',
  '/tratamientos?tipo=autorizacion',
  'treatment',
  '/ayuda',
  '/psiquiatras',
  '/psiquiatras?donde=particular&edad=ninos&depto=Montevideo',
  '/psiquiatras?q=nadaquever',
  '/psiquiatras?donde=registro&pagina=2',
  '/psiquiatras/mapa',
  'psychiatrist?donde=particular',
  'psychiatrist?donde=mutualista',
  'psychiatrist?donde=publica',
  'psychiatrist?donde=registro',
  '/servicios',
  '/servicios?tipo=rehabilitacion',
  '/servicios?gratis=si',
  '/servicios?tipo=drogas&donde=Montevideo&para=adultos',
  '/servicios?donde=En+l%C3%ADnea',
  '/servicios?q=nadaquever',
  '/servicios?q=suicidio',
  '/servicios?tipo=apoyo&para=adultos',
  'service?tipo=rehabilitacion',
  'service?tipo=drogas',
  'service?tipo=publico',
  'service?tipo=psicoterapia',
  '/internacion',
  '/internacion?para=adultos&donde=Montevideo',
  '/servicios/centro-klinos',
  '/servicios/hospital-maciel',
  // With a comment that nobody confirmed.
  '/servicios/clinica-de-los-pocitos',
  '/guia',
  '/ley-de-salud-mental',
  '/que-hacer',
  '/que-hacer/crisis-de-enojo',
  '/que-hacer/crisis-de-enojo?para=mi',
  '/que-hacer/ideas-de-morir',
  '/que-hacer/oye-voces?para=mi',
  '/que-hacer/consumio-de-mas',
  '/adicciones',
  '/adicciones/videojuegos',
  '/adicciones/juego-y-apuestas',
  '/trastornos',
  '/trastornos/depresion',
  '/trastornos/autolesiones',
  '/temas',
  '/indice',
  '/temas?sobre=entender',
  '/temas/ejemplo-con-todas-las-piezas',
  '/beneficios',
  '/beneficios?tema=transporte',
  '/beneficios?donde=Montevideo&tema=vivienda',
  '/beneficios/con-tu-psiquiatra',
  '/beneficios/subsidio-por-enfermedad',
  '/beneficios/pension-por-invalidez',
  '/consulta',
  '/familias',
  '/apps',
  '/apps?para=crisis',
  '/apps?para=sueno&idioma=es',
  '/recursos',
  '/recursos?para=datos&cuales=ingles',
  '/datos',
  '/investigacion',
  '/investigacion/que-falta',
  '/investigacion/que-se-sabe',
  '/investigacion/conclusiones',
  '/investigacion/cruces',
  '/investigacion/trabajos?tema=suicidio&edad=mayores',
  '/investigacion/trabajos?q=nadaquever',
  '/investigacion/temas/medicacion',
  'work',
  'work?tema=suicidio',
  '/profesionales',
  '/profesionales/aportar',
  '/profesionales/aportar?tipo=trabajo',
  '/profesionales/aportar?estado=correo',
  '/profesionales/revisar',
  '/profesionales/salud-mental',
  '/boletin',
  'issue',
  '/boletin?estado=correo',
  '/boletin?estado=pendiente',
  '/boletin/confirmar?t=x',
  '/boletin/baja?t=x',
  '/contacto?sobre=/ayuda',
  '/contacto?tipo=revision',
  '/desarrolladores',
  '/buscar',
  '/asistente',
  '/buscar?q=ansiedad',
  '/buscar?q=me+quiero+morir',
  '/buscar?q=nadaquever',
  '/buscar?q=deprecion',
  '/cuenta',
  '/cuenta?estado=correo',
  '/cuenta?estado=borrada',
  '/cuenta/enlace?oobCode=x',
  'account',
  '/como-trabajamos',
  '/correcciones',
  '/privacidad',
  '/accesibilidad',
  '/admin',
  '/revision',
  '/no-existe',
];
const VIEWS = [
  { name: 'escritorio', width: 1440, height: 900 },
  { name: 'celular', width: 390, height: 844 },
  { name: 'angosta', width: 320, height: 640 },
];

const firstLink = async (page: Page, list: string, pattern: string, inside = 'main ') => {
  await page.goto(list);
  return (await page.locator(`${inside}a[href^="${pattern}"]`).first().getAttribute('href'))!;
};
/** Signed in, with something in every part of the page. */
async function openAccount(page: Page) {
  await enter(page, '/noticias?tema=normas');
  await page.getByRole('button', { name: /^Seguir/ }).click();
  await page.goto(await firstLink(page, '/noticias', '/noticias/'));
  await page.getByRole('button', { name: 'Guardar esta nota' }).click();
  await page.getByRole('button', { name: 'Guardar esta nota', pressed: true }).waitFor();
  return '/cuenta';
}
async function open(page: Page, path: string) {
  let real = path;
  if (path === 'account') real = await openAccount(page);
  if (path.startsWith('story')) real = (await firstLink(page, '/noticias', '/noticias/')) + path.slice(5);
  if (path === 'treatment') real = await firstLink(page, '/tratamientos', '/noticias/');
  if (path === 'issue') real = await firstLink(page, '/boletin', '/boletin/2');
  // Whoever is first on the list: a person who asks to be removed must not break the tests.
  if (path.startsWith('psychiatrist')) real = await firstLink(page, `/psiquiatras${path.slice(12)}`, '/psiquiatras/', '#lista ~ ul ');
  if (path.startsWith('work')) real = await firstLink(page, `/investigacion/trabajos${path.slice(4)}`, '/investigacion/trabajos/');
  if (path.startsWith('service')) real = await firstLink(page, `/servicios${path.slice(7)}`, '/servicios/');
  const response = await page.goto(real);
  expect(response!.status()).toBe(path === '/no-existe' ? 404 : 200);
  await page.evaluate(() => document.fonts.ready);
}
const overflowing = () => {
  const width = document.documentElement.clientWidth;
  return document.documentElement.scrollWidth <= width
    ? []
    : [...document.querySelectorAll('body *')]
        .filter((node) => node.getBoundingClientRect().right > width + 1)
        .map((node) => node.outerHTML.slice(0, 120));
};
/** Titles that sit closer to their text than that text to the next one: the reader cannot tell what belongs together. */
const crampedTitles = () =>
  [...document.querySelectorAll('main :is(h1, h2, h3, h4, h5)')]
    .filter((title) => {
      const first = title.nextElementSibling;
      const second = first?.nextElementSibling;
      if (!first?.matches('p') || !second?.matches('p')) return false;
      const gap = (above: Element, below: Element) => below.getBoundingClientRect().top - above.getBoundingClientRect().bottom;
      return gap(title, first) <= gap(first, second);
    })
    .map((title) => title.textContent);

for (const view of VIEWS)
  for (const scheme of ['light', 'dark'] as const)
    test.describe(`${view.name}, ${scheme}`, () => {
      test.use({ viewport: { width: view.width, height: view.height }, colorScheme: scheme });
      for (const path of PAGES)
        test(path, async ({ page }) => {
          const errors: string[] = [];
          page.on(
            'console',
            (message) => message.type() === 'error' && !/404 \(Not Found\)/.test(message.text()) && errors.push(message.text()),
          );
          page.on('pageerror', (error) => errors.push(error.message));
          await open(page, path);
          // Those in sight: a filter is a folded line only on a phone. From the last one: each one that opens leaves the list, and the ones before keep their place.
          for (const closed of (await page.locator('details:not([open]) > summary:visible').all()).reverse()) await closed.click();
          await expect(page.locator('details:not([open]):visible')).toHaveCount(0);
          const name = `${view.name}-${scheme}-${path.replace(/[^a-z0-9]+/gi, '_')}`;
          await page.screenshot({ path: `e2e/shots/${name}.png`, fullPage: true });
          // From the top: axe takes whatever the header covers at that moment for a target that is too small.
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
          expect
            .soft(
              violations.map((found) => `${found.id}: ${found.nodes.map((node) => `${node.target} ${node.failureSummary}`).join(' | ')}`),
            )
            .toEqual([]);
          expect.soft(await page.evaluate(overflowing)).toEqual([]);
          expect.soft(await page.evaluate(crampedTitles)).toEqual([]);
          expect.soft(errors).toEqual([]);
          // The strip of the four sites is everywhere but beside the phone numbers.
          await expect.soft(page.getByRole('navigation', { name: 'Uruguay a la vista' })).toHaveCount(path === '/ayuda' ? 0 : 1);
        });
    });

/** The widths of real phones, one of them lying down, and the letters at twice their size. */
const PHONES = [
  { width: 320, height: 640 },
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 844, height: 390 },
  { width: 320, height: 640, text: '200%' },
  { width: 390, height: 844, text: '200%' },
];
test.describe('nothing scrolls sideways or is cut on a phone', () => {
  for (const path of PAGES)
    test(path, async ({ page }) => {
      await page.setViewportSize(PHONES[0]!);
      await open(page, path);
      await page.evaluate(() => document.querySelectorAll('details').forEach((closed) => (closed.open = true)));
      for (const { text, ...size } of PHONES) {
        await page.setViewportSize(size);
        await page.evaluate((value) => (document.documentElement.style.fontSize = value), text ?? '');
        expect.soft(await page.evaluate(sideways, 'body'), `${size.width}x${size.height}${text ? `, text at ${text}` : ''}`).toEqual([]);
      }
    });
});
