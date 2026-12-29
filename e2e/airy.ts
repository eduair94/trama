/** The most px of nothing between two things one under the other, and before the title of a part. */
export interface Room {
  most: number;
  title: number;
}
export const ON_A_PHONE: Room = { most: 28, title: 36 };
export const ON_A_WIDE_SCREEN: Room = { most: 36, title: 48 };

/**
 * Runs in the page. Every stretch from side to side with nothing in it, neither words, a picture, a control nor the edge of
 * a box, that is taller than it may be. It looks at what is seen and not at classes, so it does not matter which piece adds
 * the space. What deserves more says why where it is made: `data-room="the reason"`.
 */
export const airy = ({ most, title }: Room) => {
  const inks: { top: number; bottom: number; node: Element }[] = [];
  const shown = (node: Element) =>
    node.checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
    // The bar on top is one thing. The way over it is out of sight until the keyboard gets there.
    !node.closest('.sr-only, header[data-chrome] *, [role=dialog], [href="#contenido"]') &&
    !node.parentElement?.closest('svg, [data-room]');
  const add = (node: Element, top: number, bottom: number) => inks.push({ top: top + scrollY, bottom: bottom + scrollY, node });
  for (const node of document.querySelectorAll<HTMLElement>('body *')) {
    if (!shown(node)) continue;
    const box = node.getBoundingClientRect();
    if (box.width < 2 || !box.height) continue;
    const style = getComputedStyle(node);
    if (style.position === 'fixed') continue;
    if (node.matches('[data-room], header[data-chrome], img, svg, canvas, video, iframe, input, textarea, select')) {
      add(node, box.top, box.bottom);
      continue;
    }
    const isPainted = !/^(?:transparent|rgba\(.*, 0\))$/.test(style.backgroundColor) || style.backgroundImage !== 'none';
    if (isPainted || parseFloat(style.borderTopWidth)) add(node, box.top, box.top);
    if (isPainted || parseFloat(style.borderBottomWidth)) add(node, box.bottom, box.bottom);
    for (const child of node.childNodes) {
      if (child.nodeType !== Node.TEXT_NODE || !child.textContent!.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(child);
      for (const { top, bottom } of range.getClientRects()) add(node, top, bottom);
    }
  }
  inks.sort((a, b) => a.top - b.top);
  const words = (node: Element) =>
    `<${node.tagName.toLowerCase()}> ${(node.textContent || node.outerHTML).trim().replace(/\s+/g, ' ').slice(0, 40)}`;
  const found: string[] = [];
  let last = inks[0];
  for (const ink of inks) {
    const gap = Math.round(ink.top - last!.bottom);
    if (gap > (ink.node.closest('h1, h2, h3') ? title : most)) found.push(`${gap}px: ${words(last!.node)} ↓ ${words(ink.node)}`);
    if (ink.bottom >= last!.bottom) last = ink;
  }
  return found;
};
