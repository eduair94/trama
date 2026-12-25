'use client';

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';

/** A browser from before 2024 may not know popovers: it would fail on the name, and it can still open the window from here. */
const isPopover = (dialog: HTMLElement) => 'popover' in HTMLElement.prototype && dialog.matches(':popover-open');

/**
 * A window that opens over the page from a button. The browser opens and closes it by itself (`popover`), so it works
 * without JavaScript. With JavaScript the same one opens as a modal window, which is the only way to keep the focus
 * inside it. `still`: it opens beside its button, so the page must not move; the browser would bring into view what takes
 * the focus. `opener`, `sheet` and `closer` are for the button, the `<dialog>` and the button that closes it.
 */
export function useSheet(id: string, { onShow, onClosed, still }: { onShow?: () => void; onClosed?: () => void; still?: boolean } = {}) {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  /** The press began around the panel: one that began inside it, as choosing letters of a box, does not close it. */
  const around = useRef(false);

  // A page kept for the back button comes back as it was left: without this, with the window on top.
  useEffect(() => {
    window.addEventListener('pagehide', close);
    return () => window.removeEventListener('pagehide', close);
  }, []);

  function show(event: MouseEvent) {
    // Already open by the browser, before this code arrived: it closes it too.
    if (isPopover(dialog.current!)) return;
    event.preventDefault();
    // Safari does not focus a button that is tapped, and the focus comes back to whoever had it.
    button.current!.focus({ preventScroll: true });
    const [left, top] = [window.scrollX, window.scrollY];
    dialog.current!.showModal();
    setOpen(true);
    onShow?.();
    if (still) window.scrollTo({ left, top, behavior: 'instant' });
  }
  function close() {
    if (dialog.current!.open) dialog.current!.close();
    else dialog.current!.hidePopover?.();
  }

  return {
    open,
    close,
    opener: {
      ref: button,
      type: 'button',
      popoverTarget: id,
      'aria-haspopup': 'dialog',
      // Closed, or open without this code, the browser says it by itself.
      'aria-expanded': open || undefined,
      onClick: show,
    },
    sheet: {
      ref: dialog,
      id,
      popover: 'auto',
      onClose: () => {
        setOpen(false);
        onClosed?.();
      },
      onPointerDown: (event: PointerEvent) => {
        // The dialog itself is what is around the panel, which fills it.
        around.current = event.target === event.currentTarget;
      },
      onClick: (event: MouseEvent) => {
        const at = event.target as Element;
        if ((around.current && at === event.currentTarget) || at.closest('a')) close();
      },
    },
    closer: { type: 'button', autoFocus: true, popoverTarget: id, popoverTargetAction: 'hide', onClick: close },
  } as const;
}
