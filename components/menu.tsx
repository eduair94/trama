'use client';

import { Drawer } from '@base-ui/react/drawer';
import { useRef, type ReactNode } from 'react';
import { useOpen } from './sheet';

/** The button that opens and the one that closes: the same size in the same corner. */
const toggle =
  'min-h-[3.5rem] min-w-13 cursor-pointer flex-col items-center justify-center gap-0.5 border-r border-hair px-1 font-display text-small hover:bg-wash';

/** Inside the open menu they cross into an X (`lines`, in app/globals.css). */
const Lines = () => (
  <svg viewBox="0 0 20 16" aria-hidden="true" className="lines h-4 w-5 stroke-current stroke-3">
    <path d="M0 2h20" />
    <path d="M0 8h20" />
    <path d="M0 14h20" />
  </svg>
);

/**
 * The sections in a drawer, for a window where they do not fit in one row. A finger takes it away to the side it came
 * from. It closes when the reader follows a link, because the header stays from one page to the next.
 */
export function Menu({ first, children }: { first: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useOpen();
  const box = useRef<HTMLDivElement>(null);
  return (
    <Drawer.Root open={open} onOpenChange={setOpen} swipeDirection="left">
      <Drawer.Trigger className={`hidden folded:flex scriptless:hidden ${toggle}`}>
        <Lines />
        Menú
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="veil" />
        <Drawer.Viewport className="fixed inset-0 z-40 flex">
          <Drawer.Popup
            ref={box}
            aria-label="Menú"
            // The keyboard starts at its first button. A finger needs no ring around one.
            initialFocus={(by) => by === 'keyboard' || box.current}
            onClick={(event) => (event.target as Element).closest('a, [role=menuitem]') && setOpen(false)}
            // In px: the strip left at its side is for a finger, and must not take room from enlarged letters.
            className="drawer flex h-full w-[21.5rem] max-w-[calc(100%-48px)] flex-col border-r border-hair bg-surface text-ink"
          >
            <div className="flex shrink-0 flex-wrap justify-between border-b-3 border-wash">
              <Drawer.Close className={`flex ${toggle}`}>
                <Lines />
                Cerrar
              </Drawer.Close>
              {first}
            </div>
            {/* Only the sections move. What gets the focus stops below the title that stays on top. */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6 pinned:scroll-pt-[4.5rem]">{children}</div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
