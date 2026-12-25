import type { Page } from '@playwright/test';

/** The code of the page has arrived: what is pressed from here on answers. */
export const ready = (page: Page) =>
  page.waitForFunction(() => {
    const opener = document.querySelector('header[data-chrome] [aria-haspopup]');
    return Boolean(opener && Object.keys(opener).some((key) => key.startsWith('__reactProps')));
  });

/** Goes to a page and waits for its code. */
export const visit = async (page: Page, path: string) => {
  await page.goto(path);
  await ready(page);
};
