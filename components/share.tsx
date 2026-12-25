'use client';

import { Drawer } from '@base-ui/react/drawer';
import { usePathname } from 'next/navigation';
import { useRef, useState, type ReactNode } from 'react';
import { addressToShare, isPrivate, waysToSend } from '@/lib/share';
import { SITE } from '@/lib/site';
import { SheetHead, useOpen } from './sheet';
import { Tick } from './symbols';

const ICONS = {
  share: 'M10 12.5V2.5M6 6l4-4 4 4M4 10v7h12v-7',
  link: 'M8.5 11.5l3-3M9 6l1.8-1.8a3.5 3.5 0 0 1 5 5L14 11M11 14l-1.8 1.8a3.5 3.5 0 0 1-5-5L6 9',
  whatsapp: 'M3 17l1.2-3.6A7 7 0 1 1 7 16.1zM7.5 8c0 2.6 2 4.5 4.5 4.5',
  mail: 'M2.5 4.5h15v11h-15zM2.5 5l7.5 6 7.5-6',
  more: 'M4 10h.01M10 10h.01M16 10h.01',
  print: 'M6 7.5v-5h8v5M6 14H3V7.5h14V14h-3M6 11.5h8v6H6z',
} as const;
const Icon = ({ name }: { name: keyof typeof ICONS }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth={name === 'more' ? 3 : 1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-5 shrink-0"
  >
    <path d={ICONS[name]} />
  </svg>
);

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
        className="press inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control bg-tint px-3.5 font-bold text-link hover:underline hover:underline-offset-3 scriptless:hidden"
      >
        <Icon name="share" />
        Compartir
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
