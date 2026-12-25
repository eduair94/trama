'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';

/**
 * A window that opens over the page from a button. The browser opens and closes it by itself (`popover`), so it works
 * without JavaScript. With JavaScript the same one opens as a modal window, which is the only way to keep the focus
 * inside it. `opener`, `sheet` and `closer` are for the button, the `<dialog>` and the button that closes it.
 */
export function useSheet(id: string, { onShow, onClosed }: { onShow?: () => void; onClosed?: () => void } = {}) {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // A page kept for the back button comes back as it was left: without this, with the window on top.
  useEffect(() => {
    window.addEventListener('pagehide', close);
    return () => window.removeEventListener('pagehide', close);
  }, []);

  function show(event: MouseEvent) {
    // Already open by the browser, before this code arrived: it closes it too.
    if (dialog.current!.matches(':popover-open')) return;
    event.preventDefault();
    // Safari does not focus a button that is tapped, and the focus comes back to whoever had it.
    button.current!.focus({ preventScroll: true });
    dialog.current!.showModal();
    setOpen(true);
    onShow?.();
  }
  function close() {
    if (dialog.current!.open) dialog.current!.close();
    else dialog.current!.hidePopover?.();
  }

  return {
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
      onClick: (event: MouseEvent) => {
        // The dialog itself is what is around the panel, which fills it.
        const at = event.target as Element;
        if (at === event.currentTarget || at.closest('a')) close();
      },
    },
    closer: { type: 'button', autoFocus: true, popoverTarget: id, popoverTargetAction: 'hide', onClick: close },
  } as const;
}
