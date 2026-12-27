'use client';

import { Drawer } from '@base-ui/react/drawer';
import { usePathname } from 'next/navigation';
import { useRef, useState, type ReactNode } from 'react';
import { addressToShare, isPrivate, waysToSend } from '@/lib/share';
import { SITE } from '@/lib/site';
import { SheetHead, useOpen } from './sheet';
import { Icon, Tick } from './symbols';

const row =
  'press flex min-h-12 w-full cursor-pointer items-center gap-3.5 rounded-control px-3 py-2 text-left leading-tight font-bold text-link hover:bg-tint';
const Way = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <>
    {icon}
    <span className="min-w-0 wrap-anywhere">{children}</span>
  </>
);

/**
 * Sends the page to somebody, or to paper. Every page has it but those of one person (`PRIVATE_PAGES`). Nothing of another
 * company is loaded: each way is a link or something the browser already does.
 */
export function Share() {
  const path = usePathname();
  const [open, setOpen] = useOpen();
  const [page, setPage] = useState({ title: '', address: '' });
  const [copied, setCopied] = useState<boolean>();
  const toPaper = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const address = useRef<HTMLInputElement>(null);
  if (isPrivate(path)) return null;

  const change = (next: boolean) => {
    if (next) {
      // At this moment: a list may have changed its address without leaving the page.
      setPage({ title: document.title.replace(` | ${SITE.name}`, ''), address: addressToShare(window.location.href) });
      setCopied(undefined);
    }
    setOpen(next);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(page.address);
      setCopied(true);
    } catch {
      // The browser does not let the page copy: the address stays selected for the reader to do it.
      setCopied(false);
      address.current?.select();
    }
  };
  const { whatsapp, mail } = waysToSend(page.title, page.address);
  return (
    <Drawer.Root
      open={open}
      onOpenChange={change}
      onOpenChangeComplete={(isOpen) => {
        if (isOpen || !toPaper.current) return;
        toPaper.current = false;
        // Once this window has left the page: it would go to paper too.
        requestAnimationFrame(() => window.print());
      }}
    >
      <Drawer.Trigger
        data-chrome
        aria-label="Compartir"
        className="press inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control bg-tint px-3.5 font-bold text-link hover:underline hover:underline-offset-3 scriptless:hidden"
      >
        <Icon name="share" />
        {/* The three buttons of a page fit in one row of a phone. */}
        <span className="max-sm:hidden">Compartir</span>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="veil" />
        <Drawer.Viewport className="fixed inset-0 z-40 flex items-end justify-center">
          <Drawer.Popup
            ref={box}
            // With a finger, no ring around a button that nobody chose.
            initialFocus={(by) => by === 'keyboard' || box.current}
            className="sheet sheet-middle flex flex-col border border-hair bg-surface text-ink"
          >
            <SheetHead title="Compartir esta página" />
            <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-5" data-share>
              <p className="font-bold wrap-anywhere">{page.title}</p>
              <input
                ref={address}
                readOnly
                aria-label="Dirección de esta página"
                value={page.address}
                onFocus={(event) => event.target.select()}
                className="mt-2 block min-h-11 w-full rounded-control border border-line bg-paper px-3 text-small text-ink"
              />
              <ul className="-mx-3 mt-3">
                <li>
                  <button type="button" onClick={copy} className={row}>
                    <Way icon={copied ? <Tick className="size-5" /> : <Icon name="link" />}>
                      {copied ? 'Enlace copiado' : 'Copiar el enlace'}
                    </Way>
                  </button>
                </li>
                <li>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer external" className={row}>
                    <Way icon={<Icon name="whatsapp" />}>Enviar por WhatsApp</Way>
                  </a>
                </li>
                <li>
                  <a href={mail} className={row}>
                    <Way icon={<Icon name="mail" />}>Enviar por correo</Way>
                  </a>
                </li>
                {typeof navigator !== 'undefined' && 'share' in navigator && (
                  <li>
                    <button
                      type="button"
                      // Whoever closes the list of the phone without choosing has not made a mistake.
                      onClick={() => void navigator.share({ title: page.title, url: page.address }).catch(() => undefined)}
                      className={row}
                    >
                      <Way icon={<Icon name="more" />}>Elegir otra aplicación</Way>
                    </button>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      toPaper.current = true;
                      setOpen(false);
                    }}
                    className={row}
                  >
                    <Way icon={<Icon name="print" />}>Imprimir o guardar en PDF</Way>
                  </button>
                </li>
              </ul>
              <p aria-live="polite" className="text-small text-muted">
                {copied === undefined && 'La opción que elijas la abre tu aparato: a nosotros no nos llega a quién se la mandás.'}
                {copied && 'Listo: pegalo donde quieras.'}
                {copied === false && 'Tu navegador no nos dejó copiarlo. El enlace quedó marcado para que lo copies.'}
              </p>
            </div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
