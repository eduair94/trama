/** The largest field with nothing in it that a page may have on a wide screen, in px. */
export interface Hollow {
  width: number;
  height: number;
}
export const HOLE: Hollow = { width: 400, height: 400 };

/**
 * Runs in the page, on a wide screen. The largest empty field between the header and the footer: neither words, a
 * picture, a table, a control nor a painted box. What sticks while the page moves fills the whole way it travels.
 */
export const hollow = ({ width, height }: Hollow) => {
  const CELL = 16;
  const main = document.querySelector('main')!;
  const heading = main.querySelector('header');
  const top = (heading?.getBoundingClientRect().bottom ?? main.getBoundingClientRect().top) + scrollY;
  const bottom = main.getBoundingClientRect().bottom + scrollY;
  const page = main.querySelector('.max-w-page') ?? main;
  const room = page.getBoundingClientRect();
  const { paddingLeft, paddingRight } = getComputedStyle(page);
  const [left, right] = [room.left + parseFloat(paddingLeft), room.right - parseFloat(paddingRight)];
  const [columns, rows] = [Math.floor((right - left) / CELL), Math.ceil((bottom - top) / CELL)];
  const taken = Array.from({ length: Math.max(rows, 0) }, () => new Uint8Array(columns));
  const fill = (box: { left: number; right: number; top: number; bottom: number }) => {
    const toRow = (y: number) => (y + scrollY - top) / CELL;
    for (let row = Math.max(0, Math.floor(toRow(box.top))); row < Math.min(rows, toRow(box.bottom)); row++)
      taken[row]!.fill(1, Math.max(0, Math.floor((box.left - left) / CELL)), Math.max(0, Math.ceil((box.right - left) / CELL)));
  };
  for (const node of main.querySelectorAll<HTMLElement>('*')) {
    if (!node.checkVisibility({ visibilityProperty: true }) || node.closest('.sr-only')) continue;
    const box = node.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) continue;
    const style = getComputedStyle(node);
    if (style.position === 'sticky')
      fill({ left: box.left, right: box.right, top: box.top, bottom: node.parentElement!.getBoundingClientRect().bottom });
    const isPainted = !/^(?:transparent|rgba\(.*, 0\))$/.test(style.backgroundColor) || style.backgroundImage !== 'none';
    if (isPainted || node.matches('[data-room], table, img, svg, canvas, video, iframe, input, textarea, select')) fill(box);
    for (const child of node.childNodes) {
      if (child.nodeType !== Node.TEXT_NODE || !child.textContent!.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(child);
      for (const line of range.getClientRects()) fill(line);
    }
  }
  // The largest rectangle under a skyline, row by row.
  let largest = { area: 0, text: '' };
  const tall = new Uint32Array(columns + 1);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) tall[column] = taken[row]![column] ? 0 : tall[column]! + 1;
    const open: { from: number; high: number }[] = [];
    for (let column = 0; column <= columns; column++) {
      let from = column;
      while (open.length && open.at(-1)!.high >= tall[column]!) {
        const last = open.pop()!;
        from = last.from;
        const [wide, high] = [(column - last.from) * CELL, last.high * CELL];
        if (wide > width && high > height && wide * high > largest.area)
          largest = {
            area: wide * high,
            text: `${wide} x ${high} px, from x ${last.from * CELL}, y ${(row + 1) * CELL - high} of ${rows * CELL}`,
          };
      }
      open.push({ from, high: tall[column]! });
    }
  }
  return largest.text;
};
