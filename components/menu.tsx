'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';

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
 * The sections in a drawer, for a window where they do not fit in one row. The browser opens and closes it by itself
 * (`popover`), so it works without JavaScript. With JavaScript the same drawer opens as a modal window, which is the
 * only way to keep the focus inside it, and closes when the reader follows a link, because the header stays from one
 * page to the next. A browser too old for `popover` shows the sections in the header (`folded`, in app/globals.css).
 */
export function Menu({ first, children }: { first: ReactNode; children: ReactNode }) {
  const button = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // A page kept for the back button comes back as it was left: without this, with the menu on top.
  useEffect(() => {
    window.addEventListener('pagehide', close);
    return () => window.removeEventListener('pagehide', close);
  }, []);

  function show(event: MouseEvent) {
    // Already open by the browser, before this code arrived: it closes it too.
    if (drawer.current!.matches(':popover-open')) return;
    event.preventDefault();
    // Safari does not focus a button that is tapped, and the focus comes back to whoever had it.
    button.current!.focus({ preventScroll: true });
    drawer.current!.showModal();
    setOpen(true);
  }
  function close() {
    if (drawer.current!.open) drawer.current!.close();
    else drawer.current!.hidePopover?.();
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        popoverTarget={ID}
        aria-haspopup="dialog"
        // Closed, or open without this code, the browser says it by itself.
        aria-expanded={open || undefined}
        onClick={show}
        className={`hidden folded:flex ${toggle}`}
      >
        <Lines />
        Menú
      </button>
      <dialog
        ref={drawer}
        id={ID}
        popover="auto"
        aria-label="Menú"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // The dialog itself is what is around the panel, which fills it.
          const at = event.target as Element;
          if (at === event.currentTarget || at.closest('a')) close();
        }}
        // In px: the strip left at its side is for a finger, and must not take room from enlarged letters.
        className="drawer right-auto h-dvh max-h-none w-[21.5rem] max-w-[calc(100%-48px)] overflow-hidden border-r border-hair bg-surface p-0 text-ink not-supports-[selector(:popover-open)]:hidden backdrop:bg-night/70"
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 flex-wrap justify-between border-b-3 border-wash">
            <button type="button" autoFocus popoverTarget={ID} popoverTargetAction="hide" onClick={close} className={`flex ${toggle}`}>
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
