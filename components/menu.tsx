'use client';

import type { ReactNode } from 'react';
import { useSheet } from './use-sheet';

const ID = 'menu';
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
 * The sections in a drawer, for a window where they do not fit in one row. It closes when the reader follows a link,
 * because the header stays from one page to the next. A browser too old for `popover` shows the sections in the header
 * (`folded`, in app/globals.css).
 */
export function Menu({ first, children }: { first: ReactNode; children: ReactNode }) {
  const { opener, sheet, closer } = useSheet(ID);
  return (
    <>
      <button {...opener} className={`hidden folded:flex ${toggle}`}>
        <Lines />
        Menú
      </button>
      <dialog
        {...sheet}
        aria-label="Menú"
        // In px: the strip left at its side is for a finger, and must not take room from enlarged letters.
        className="drawer right-auto h-dvh max-h-none w-[21.5rem] max-w-[calc(100%-48px)] overflow-hidden border-r border-hair bg-surface p-0 text-ink not-supports-[selector(:popover-open)]:hidden backdrop:bg-night/70"
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 flex-wrap justify-between border-b-3 border-wash">
            <button {...closer} className={`flex ${toggle}`}>
              <Lines />
              Cerrar
            </button>
            {first}
          </div>
          {/* Only the sections move, and only in a window too short for them. */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        </div>
      </dialog>
    </>
  );
}
