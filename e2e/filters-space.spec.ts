import { expect, test } from '@playwright/test';

/** Every page with `Filters` (the search of psychiatrists is a column of its own). What comes under them must not look like a part of them. */
const PAGES = [
  '/apps',
  '/beneficios',
  '/internacion',
  '/investigacion',
  '/investigacion/trabajos',
  '/investigacion/ia',
  '/investigacion/ia/estudios',
  '/investigacion/ia/esquizofrenia/estudios',
  '/noticias',
  '/profesionales',
  '/profesionales/novedades',
  '/recursos',
  '/rehabilitacion',
  '/servicios',
  '/trabajo',
  '/tratamientos',
  '/tratamientos/medicamentos',
];
/** In px: what `.filters` leaves on a phone. */
const LEAST = 16;

/** Runs in the page: from the lower edge of the filters to the first thing in sight under them. */
const measure = () => {
  const box = (node: Element) => node.getBoundingClientRect();
  const filters = document.querySelector('main form.filters, main .filters')!;
  let block: Element = filters;
  while (!block.matches('main')) {
    for (let next = block.nextElementSibling; next; next = next.nextElementSibling)
      if (next.checkVisibility() && box(next).height > 0) return Math.round(box(next).top - box(filters).bottom);
    block = block.parentElement!;
  }
  return null;
};

for (const width of [1280, 390])
  test(`nothing touches the filters at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const gaps: Record<string, number | null> = {};
    for (const path of PAGES) {
      await page.goto(path);
      gaps[path] = await page.evaluate(measure);
    }
    expect(
      Object.entries(gaps).filter(([, gap]) => gap === null || gap < LEAST),
      JSON.stringify(gaps),
    ).toEqual([]);
  });
