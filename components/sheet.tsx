'use client';

import { Drawer } from '@base-ui/react/drawer';
import { Popover } from '@base-ui/react/popover';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactElement, type ReactNode, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { cx } from './cx';
import { Cross } from './symbols';

/** Room for a panel beside its button: `md` in app/globals.css, and not in a window with little height. */
const WIDE = '(min-width: 54rem) and (min-height: 40rem)';
const watch = (changed: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};
const useWide = () =>
  useSyncExternalStore(
    watch,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );

/** Whether a window over the page is open. A page kept for the back button comes back as it was left: without this, with it on top. */
export function useOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // At once: the page is put away as it is right after this.
    const close = () => flushSync(() => setOpen(false));
    window.addEventListener('pagehide', close);
    return () => window.removeEventListener('pagehide', close);
  }, []);
  return [open, setOpen] as const;
}

/** The top of what opens over the page: its name and the way out. Goes inside a `Drawer.Popup`, or a `Popover.Popup` (`Kit`). */
export const SheetHead = ({ title, Kit = Drawer, grip = true }: { title: string; Kit?: typeof Drawer; grip?: boolean }) => (
  <>
    {grip && <span aria-hidden="true" className="sheet-grip mx-auto mt-2 h-1.5 w-11 shrink-0 rounded-full bg-line" />}
    <div className="flex shrink-0 items-center justify-between gap-3 py-1.5 pr-1.5 pl-5">
      <Kit.Title className="min-w-0 text-h3 wrap-anywhere">{title}</Kit.Title>
      <Kit.Close
        aria-label="Cerrar"
        className="press flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-tint hover:bg-wash"
      >
        <Cross className="size-4" />
      </Kit.Close>
    </div>
  </>
);

/**
 * A button that shows its answer and opens where to change it: a sheet from the lower edge on a phone, which a finger
 * takes away, and a panel beside the button on a wide screen. `tall`: what it holds changes while it is open, so it
 * keeps its height. `first`: what takes the focus where there is no keyboard to cover the page. `button`: another one than
 * the box with the answer. `after`: what takes the focus when it closes, if it is not that button.
 * `roomy`: it holds text and forms, so its panel is wider.
 */
export function Sheet({
  title,
  summary,
  open,
  onOpenChange,
  tall,
  first,
  button,
  after,
  roomy,
  children,
}: {
  title: string;
  summary?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tall?: boolean;
  first?: RefObject<HTMLElement | null>;
  button?: ReactElement;
  after?: () => HTMLElement | null | undefined;
  roomy?: boolean;
  children: ReactNode;
}) {
  const wide = useWide();
  const box = useRef<HTMLDivElement>(null);
  // The parts used here have the same names and take the same in both.
  const Kit = (wide ? Popover : Drawer) as typeof Drawer;
  const popup = (
    <Kit.Popup
      ref={box}
      // With a finger, the sheet itself: no keyboard over the answers, and no ring around a button.
      initialFocus={(by) => (by === 'touch' ? box.current : (first?.current ?? true))}
      finalFocus={() => after?.() ?? true}
      className={cx(
        wide ? 'panel' : 'sheet',
        tall && !wide && 'sheet-tall',
        roomy && 'panel-roomy',
        'flex flex-col border border-hair bg-surface text-ink',
      )}
    >
      <SheetHead title={title} Kit={Kit} grip={!wide} />
      {children}
    </Kit.Popup>
  );
  return (
    <Kit.Root open={open} onOpenChange={onOpenChange} modal>
      {button ? (
        <Kit.Trigger render={button} />
      ) : (
        <Kit.Trigger className="picker press">
          <span className="min-w-0 wrap-anywhere">
            {/* On the narrowest phones they stand one under the other: in one line, they leave room for the list. */}
            <span className="text-small text-muted min-[22.5rem]:block">{title}</span>{' '}
            <span className="font-bold min-[22.5rem]:block">{summary}</span>
          </span>
        </Kit.Trigger>
      )}
      <Kit.Portal>
        {wide ? (
          <Popover.Positioner align="start" sideOffset={6} collisionPadding={8} className="z-40">
            {popup}
          </Popover.Positioner>
        ) : (
          <>
            <Drawer.Backdrop className="veil" />
            <Drawer.Viewport className="fixed inset-0 z-40 flex items-end justify-center">{popup}</Drawer.Viewport>
          </>
        )}
      </Kit.Portal>
    </Kit.Root>
  );
}
