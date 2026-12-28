import { inView } from 'motion';
import { animate } from 'motion/mini';

/** Sheets, lines that open and the titles of a part. Not a phone to call, nor what already comes and goes (`data-moves`). */
const WHAT = 'main :is(.entry, .fold, section > h2):not([data-moves])';
const SETTLE = [0.22, 1, 0.36, 1] as const;

/** Watches what is under the window now. Each one comes in once; several at the same time, one after the other. */
export function reveal() {
  const below = [...document.querySelectorAll<HTMLElement>(WHAT)].filter((node) => node.getBoundingClientRect().top > window.innerHeight);
  if (!below.length) return undefined;
  let turn = 0;
  return inView(
    below,
    (node) => {
      if (!turn) queueMicrotask(() => (turn = 0));
      const { style } = node as HTMLElement;
      // `transform`, and not `translate`: that one belongs to the sheet under the pointer.
      void animate(
        node,
        { opacity: [0, 1], transform: ['translateY(1.125rem)', 'translateY(0rem)'] },
        { duration: 0.55, delay: Math.min(turn++, 5) * 0.06, ease: [...SETTLE] },
      ).then(() => {
        // No mark is left: with a transform, even an empty one, what is fixed or sticks inside would lose its place.
        style.removeProperty('opacity');
        style.removeProperty('transform');
      });
    },
    // A little before it is in sight: nobody sees it whole and then going out to come in.
    { margin: '0px 0px 24px 0px' },
  );
}
