import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { airy, ON_A_PHONE, ON_A_WIDE_SCREEN } from './airy';
import { enter } from './enter';
import { HOLE, hollow } from './hollow';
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
  '/tratamientos/medicamentos',
  '/tratamientos/medicamentos?q=nada',
  '/tratamientos/medicamentos?grupo=atencion&estado=espera',
  'treatment',
  '/ayuda',
  '/psiquiatras',
  '/psiquiatras?donde=particular&edad=ninos&depto=Montevideo',
  '/psiquiatras?q=nadaquever',
  '/psiquiatras?q=Las+Piedras',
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
  '/rehabilitacion',
  '/rehabilitacion?donde=Colonia',
  '/trabajar-con-un-trastorno',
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
  '/datos/inversion',
  '/investigacion',
  '/investigacion/que-falta',
  '/investigacion/que-se-sabe',
  '/investigacion/que-se-sabe/cuidar',
  '/investigacion/en-la-practica',
  '/investigacion/en-la-practica/casa',
  '/investigacion/en-la-practica/servicios',
  '/investigacion/que-se-sabe/horas-y-descanso',
  '/investigacion/trabajos?accion=historia',
  'work?q=bienestar+subjetivo+estudiantes+docentes',
  '/investigacion/conclusiones',
  '/investigacion/cruces',
  '/investigacion/ia',
  '/investigacion/ia/usos',
  '/investigacion/ia/antes-de-usar',
  '/investigacion/ia/resultado-positivo',
  '/investigacion/ia/resultado-positivo?sensibilidad=80&especificidad=x&frecuencia=5',
  '/investigacion/ia/mapa',
  '/investigacion/ia/conclusiones',
  '/investigacion/ia/tesis',
  '/investigacion/ia/estudios?condicion=autismo',
  '/investigacion/ia/esquizofrenia',
  '/investigacion/ia/esquizofrenia/estudios?senal=cara&prueba=interna',
  '/investigacion/trabajos?tema=suicidio&edad=mayores',
  '/investigacion/trabajos?q=nadaquever',
  '/investigacion/temas/medicacion',
  'work',
  'work?tema=suicidio',
  '/profesionales',
  '/profesionales/aportar',
  '/profesionales/aportar?tipo=trabajo',
  '/profesionales/aportar?estado=correo',
  '/profesionales/novedades',
  '/profesionales/novedades?tipo=tecnologia&donde=uruguay',
  '/profesionales/revisar',
  '/profesionales/salud-mental',
  '/trabajo',
  '/trabajo?profesion=psicologia&clase=docencia',
  '/trabajo?profesion=psicopedagogia&donde=Rocha',
  '/trabajo?estado=profesion',
  '/trabajo?estado=pendiente',
  'job?profesion=trabajo-social',
  'job?clase=docencia',
  '/trabajo/publicar',
  '/trabajo/publicar?estado=enlace',
  '/trabajo/publicar?estado=enviada',
  '/trabajo/confirmar?t=x',
  '/trabajo/baja?t=x',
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
  '/buscar?q=me+pega+mi+pareja',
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
  if (path.startsWith('job')) real = await firstLink(page, `/trabajo${path.slice(3)}`, '/trabajo/', '#ofertas ~ * ');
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
/** An address with `#` leads to the first of two, and so does what a label or a heading names. */
const repeatedIds = () => {
  const ids = [...document.querySelectorAll('[id]')].map(({ id }) => id);
  return [...new Set(ids.filter((id, at) => ids.indexOf(id) !== at))];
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
/** Buttons that touch the words or the button above them: a button is not one more line of the text. */
const gluedButtons = () => {
  /** Where what is seen of something ends. A link in a text takes a finger's height, and nobody sees that. */
  const end = (node: Node): number => {
    if (node instanceof Element) {
      const { backgroundColor, borderBottomWidth } = getComputedStyle(node);
      const isPainted = !/^(?:transparent|rgba\(.*, 0\))$/.test(backgroundColor) || parseFloat(borderBottomWidth) > 0;
      if (isPainted || node.matches('input, img, svg')) return node.getBoundingClientRect().bottom;
      return Math.max(...[...node.childNodes].map(end));
    }
    if (node.nodeType !== Node.TEXT_NODE) return -Infinity;
    const range = document.createRange();
    range.selectNodeContents(node);
    return Math.max(...[...range.getClientRects()].map((box) => box.bottom));
  };
  return [...document.querySelectorAll<HTMLElement>('main .action')].flatMap((button) => {
    let under: Element = button;
    while (!under.previousElementSibling && under.parentElement && !under.parentElement.matches('main, li, section'))
      under = under.parentElement;
    const above = under.previousElementSibling;
    if (!button.checkVisibility() || !above?.checkVisibility()) return [];
    const gap = Math.round(button.getBoundingClientRect().top - end(above));
    // Far below zero, they are side by side.
    return gap < 8 && gap > -20 ? [`${gap}px: ${button.textContent}`] : [];
  });
};
/** Px from the text to a list of links, from one of its rows to the next, and from the last one to the button under it. */
const ROWS = { above: 10, between: 8, below: 12 };
/** Lists of rows that break their rhythm, or whose words are out of line with those of the button under them. */
const unevenRows = ({ above: before, between, below: after }: typeof ROWS) =>
  [...document.querySelectorAll<HTMLElement>('main .ways')]
    .filter((list) => list.checkVisibility())
    .flatMap((list) => {
      const gap = (above: Element, below: Element) => Math.round(below.getBoundingClientRect().top - above.getBoundingClientRect().bottom);
      const wordsOf = (link: Element) => link.getBoundingClientRect().left + parseFloat(getComputedStyle(link).paddingLeft);
      const rows = [...list.children];
      const found = rows
        .slice(1)
        .map((row, at): [is: number, should: number, where: string] => [gap(rows[at]!, row), between, 'between rows']);
      const isInStack = list.parentElement!.matches('.stack');
      const above = list.previousElementSibling;
      if (isInStack && above) found.push([gap(above, list), above.matches('h2, h3, h4') ? after : before, 'above the list']);
      const below = list.nextElementSibling;
      const button = below?.matches('.action') ? below : below?.querySelector(':scope > .action');
      if (isInStack && button) {
        found.push([gap(list, button), after, 'from the list to its button']);
        found.push([Math.round(wordsOf(button)), Math.round(wordsOf(rows[0]!.querySelector('.way')!)), 'left edge of the words']);
      }
      return found
        .filter(([is, should]) => is !== should)
        .map(([is, should, where]) => `${is}px, not ${should}: ${where}, ${list.textContent!.slice(0, 40)}`);
    });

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
          // Again while there are some: a fold may hold others.
          const closed = page.locator('details:not([open]) > summary:visible');
          for (let depth = 0; depth < 3 && (await closed.count()); depth++)
            for (const fold of (await closed.all()).reverse()) await fold.click();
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
          expect.soft(await page.evaluate(gluedButtons)).toEqual([]);
          expect.soft(await page.evaluate(unevenRows, ROWS)).toEqual([]);
          expect.soft(await page.evaluate(repeatedIds)).toEqual([]);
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

/** From a big phone to a wide screen: a table turns into cards by the room it has, and what matters is the width just before it does. */
const TABLE_WIDTHS = Array.from({ length: 24 }, (_, step) => 480 + step * 36);
test.describe('a table fits in its box at every width', () => {
  for (const path of PAGES)
    test(path, async ({ page }) => {
      await page.setViewportSize({ width: TABLE_WIDTHS[0]!, height: 900 });
      await open(page, path);
      await page.evaluate(() => document.querySelectorAll('details').forEach((closed) => (closed.open = true)));
      for (const width of (await page.locator('table').count()) ? TABLE_WIDTHS : []) {
        await page.setViewportSize({ width, height: 900 });
        const wide = await page.evaluate(() =>
          [...document.querySelectorAll('table')]
            .map((table) => ({ table, by: Math.round(table.getBoundingClientRect().width - table.parentElement!.clientWidth) }))
            .filter(({ by }) => by > 1)
            .map(({ table, by }) => `${by}px wider than its box: ${table.textContent.trim().slice(0, 60)}`),
        );
        expect.soft([...wide, ...(await page.evaluate(sideways, 'table'))], `${width} px`).toEqual([]);
      }
    });
});

/** Pages that are emptier here than on the site, and why. No other reason is good enough to be on this list. */
const EMPTIER_HERE: Record<string, string> = {
  '/temas': 'the tests have one made-up page, and the site gets two more every day',
  '/temas?sobre=entender': 'the same page',
};
/** Boxes to write in that do not show an example of what goes in them. */
const withoutExample = () =>
  [
    ...document.querySelectorAll<HTMLInputElement>(
      'textarea, input:is([type=text], [type=search], [type=email], [type=url], [type=tel], :not([type]))',
    ),
  ]
    .filter((box) => !box.placeholder && !box.readOnly && box.checkVisibility())
    .map((box) => box.name || box.outerHTML);
/** The owner asked for it on 2026-12-29: space with nothing in it needs a reason, on a phone and on a wide screen. */
test.describe('no more empty space than it needs', () => {
  for (const path of PAGES)
    test(path, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await open(page, path);
      expect.soft(await page.evaluate(withoutExample), 'boxes without an example').toEqual([]);
      for (const { room, ...size } of [
        { width: 1440, height: 900, room: ON_A_WIDE_SCREEN },
        { width: 1100, height: 800, room: ON_A_WIDE_SCREEN },
        { width: 390, height: 844, room: ON_A_PHONE },
      ]) {
        await page.setViewportSize(size);
        expect.soft(await page.evaluate(airy, room), `between one thing and the next, ${size.width} px`).toEqual([]);
        if (size.width > 1000 && !EMPTIER_HERE[path])
          expect.soft(await page.evaluate(hollow, HOLE), `a hole in the page, ${size.width} px`).toBe('');
      }
      await page.evaluate(() => document.querySelectorAll('details').forEach((closed) => (closed.open = true)));
      expect.soft(await page.evaluate(airy, ON_A_PHONE), 'with everything that opens, 390 px').toEqual([]);
    });
});
