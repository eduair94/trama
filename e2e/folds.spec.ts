import { expect, test } from '@playwright/test';

/** Every public page where something folds on a phone; `story`, the first one of the news. The footer folds in all of them. */
const PAGES = [
  '/',
  '/noticias',
  'story',
  '/tratamientos',
  '/ayuda',
  '/servicios',
  '/guia',
  '/ley-de-salud-mental',
  '/adicciones/videojuegos',
  '/trastornos/depresion',
  '/beneficios',
  '/beneficios/con-tu-psiquiatra',
  '/consulta',
  '/familias',
  '/apps',
  '/recursos',
  '/datos',
  '/psiquiatras/mapa',
  '/investigacion/trabajos',
  '/investigacion/ia/usos',
  '/investigacion/ia/tesis',
  '/investigacion/ia/esquizofrenia',
  '/investigacion/en-la-practica/servicios',
  '/profesionales',
];
/** The spaces of `Details`, in px. The same numbers are in app/globals.css, by `.fold`. */
const STANDARD = { between: 8, above: 12, side: 16, below: 16, line: 44, after: [8, 32] } as const;
/** Links that take a whole row of 44 px have space of their own above and below their words, and the fold adds less. */
const OF_ROWS = { above: 4, side: 16, below: 8 } as const;

/** Runs in the page. What each fold in sight leaves around it and, open, inside. */
const measure = () => {
  const box = (node: Element) => node.getBoundingClientRect();
  const seen = (node: Element) => node.checkVisibility() && box(node).height > 0;
  const next = (node: Element) => {
    let found = node.nextElementSibling;
    while (found && !seen(found)) found = found.nextElementSibling;
    return found;
  };
  const sheet = (node: Element) => parseFloat(getComputedStyle(node).borderBottomWidth) > 0;
  return [...document.querySelectorAll('details')].filter(seen).map((fold) => {
    const name = fold.querySelector('summary')!.textContent!.trim().slice(0, 40);
    fold.open = false;
    const line = box(fold.querySelector('summary')!).height;
    // Up to the block that has something under it. Inside a sheet, the space under the sheet is the one that counts.
    let block: Element = fold;
    let edge: Element = fold;
    while (!next(block) && !block.matches('main, footer')) {
      block = block.parentElement!;
      if (sheet(block)) edge = block;
    }
    const under = next(block);
    const after = under && !block.matches('main, footer') ? Math.round(box(under).top - box(edge).bottom) : undefined;
    fold.open = true;
    const inside = fold.querySelector(':scope > .fold-in')!;
    const parts = [...inside.children].filter(seen);
    const [first, last] = [box(parts[0]!), box(parts.at(-1)!)];
    const measured = {
      name,
      isOfRows: inside.matches(':has(> ul > li > .tints)'),
      shared: fold.matches('.fold'),
      line,
      isNextAFold: Boolean(under?.matches('details')),
      after,
      above: Math.round(first.top - box(fold.querySelector('summary')!).bottom),
      below: Math.round(box(inside).bottom - last.bottom),
      side: Math.round(parseFloat(getComputedStyle(inside).paddingLeft)),
    };
    fold.open = false;
    return measured;
  });
};

for (const width of [390, 1280])
  for (const path of PAGES)
    test(`what folds leaves the same space everywhere: ${path} at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path === 'story' ? '/noticias' : path);
      if (path === 'story') await page.goto((await page.locator('main .entry a').first().getAttribute('href'))!);
      const folds = await page.evaluate(measure);
      if (path === 'story') expect(folds.map(({ name }) => name)).toContainEqual(expect.stringContaining('En qué se basa'));
      if (width === 390) expect(folds.length).toBeGreaterThanOrEqual(4);
      for (const { name, isOfRows, shared, line, isNextAFold, after, above, below, side } of folds) {
        const { above: top, below: bottom, side: sides } = isOfRows ? OF_ROWS : STANDARD;
        expect.soft(shared, `${name}: made with Details`).toBe(true);
        expect.soft(line, `${name}: a target for a finger`).toBeGreaterThanOrEqual(STANDARD.line);
        expect.soft({ above, below, side }, `${name}: inside`).toEqual({ above: top, below: bottom, side: sides });
        if (after === undefined) continue;
        if (isNextAFold) expect.soft(after, `${name}: to the next one`).toBe(STANDARD.between);
        else if (width === 390) {
          expect.soft(after, `${name}: to what comes next`).toBeGreaterThanOrEqual(STANDARD.after[0]);
          expect.soft(after, `${name}: to what comes next`).toBeLessThanOrEqual(STANDARD.after[1]);
        }
      }
    });
