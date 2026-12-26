/**
 * Runs in the page. Everything that a narrow screen would cut or make the reader move sideways: the page itself, what
 * leaves the screen, a box that scrolls or hides part of itself, and content wider than its box. `inside` looks at one part.
 */
export const sideways = (inside: string) => {
  const width = document.documentElement.clientWidth;
  const found: string[] = [];
  const note = (what: string, node: Element, by: number) =>
    found.push(`${what} ${Math.round(by)}px: <${node.tagName.toLowerCase()}> ${(node.textContent || node.outerHTML).trim().slice(0, 60)}`);
  const page = document.documentElement.scrollWidth - width;
  if (page > 0) note('page', document.documentElement, page);
  for (const node of document.querySelectorAll<HTMLElement>(`${inside} *`)) {
    // Words only for who listens are one pixel wide on purpose.
    if (node.closest('.sr-only') || node.parentElement?.closest('svg') || !node.checkVisibility({ visibilityProperty: true })) continue;
    const { left, right } = node.getBoundingClientRect();
    if (right === left) continue;
    const off = Math.max(right - width, -left);
    if (off > 1) note('off the screen', node, off);
    // An inline box has no width of its own, and a field scrolls its own text while the reader types.
    if (!node.clientWidth || node.matches('input, textarea')) continue;
    const wider = node.scrollWidth - node.clientWidth;
    if (wider > 1) note(getComputedStyle(node).overflowX === 'visible' ? 'wider than its box' : 'scrolls or cut', node, wider);
  }
  return found;
};
