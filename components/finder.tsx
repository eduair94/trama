'use client';

import { Autocomplete } from '@base-ui/react/autocomplete';
import { Dialog } from '@base-ui/react/dialog';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import type { Finding } from '@/app/api/buscar/route';
import { NATIONAL_LINE } from '@/content/help';
import { leaveQuestion } from '@/lib/chats';
import { SITE_SEARCH_LIMIT } from '@/lib/filters';
import { UNMEASURED } from '@/lib/measurement';
import { inDanger } from '@/lib/words';
import { ACCOUNT_BUTTON } from './account-button';
import { isElsewhere } from './ask-link';
import { cx } from './cx';
import { useOpen } from './sheet';
import { Cross, Lens } from './symbols';
import { Phone, Small } from './ui';

interface Way {
  href: string;
  title: string;
  text?: string;
  /** What it takes to the assistant. */
  question?: string;
}
/** Where most people go, for whoever opens it without knowing the word. */
const USUAL: Way[] = [
  { href: '/ayuda', title: 'Pedir ayuda', text: 'Líneas gratuitas y cómo atenderte con tu prestador' },
  { href: '/servicios', title: 'Servicios', text: 'Atención pública, clínicas, psicoterapia y grupos' },
  { href: '/psiquiatras', title: 'Psiquiatras', text: 'Dónde trabajan y cuánto cuesta la consulta' },
  { href: '/beneficios', title: 'Beneficios', text: 'Boletos, subsidios y pensiones' },
  { href: '/guia', title: 'Derechos y trámites', text: 'Internación, historia clínica, licencias y recetas' },
];
/** Whoever writes a question wants an answer and not a list. */
const isQuestion = (words: string) => /[¿?]/.test(words) || words.split(/\s+/).length > 5;
const PAUSE = 160;

/**
 * The lens of the header. It leads to `/buscar`; with JavaScript it opens a box over the page that finds while one types,
 * also with Ctrl+K.
 */
export function Finder({ className }: { className?: string }) {
  const [open, setOpen] = useOpen();
  const [words, setWords] = useState('');
  const [finding, setFinding] = useState<Finding & { for: string }>();
  const box = useRef<HTMLInputElement>(null);
  const router = useRouter();
  /** The row that Enter opens. */
  const marked = useRef<Way>(undefined);
  const q = words.trim();
  const known = finding?.for === q ? finding : undefined;

  const change = (next: boolean) => {
    // Nobody measures what is typed here, whatever page is behind.
    if (next) window.dispatchEvent(new Event(UNMEASURED));
    else {
      setWords('');
      setFinding(undefined);
    }
    setOpen(next);
  };
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return;
      event.preventDefault();
      window.dispatchEvent(new Event(UNMEASURED));
      setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);
  useEffect(() => {
    if (!q) return;
    const stop = new AbortController();
    const wait = setTimeout(async () => {
      try {
        const response = await fetch('/api/buscar', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ q }),
          signal: stop.signal,
        });
        if (!response.ok) throw new Error(String(response.status));
        setFinding({ ...((await response.json()) as Finding), for: q });
      } catch {
        // What was found for other words goes. The row that leads to the page of the search is still there.
        if (!stop.signal.aborted) setFinding(undefined);
      }
    }, PAUSE);
    return () => {
      clearTimeout(wait);
      stop.abort();
    };
  }, [q]);

  // Enter can arrive before the first request. Use the same rule here and keep the phone visible even offline.
  const urgent = !known && Boolean(q) && inDanger(q);
  const helpFirst = urgent || (known?.help && known.found[0]?.href === '/ayuda');
  const everything: Way = {
    href: `/buscar?${new URLSearchParams({ q })}`,
    title: urgent || (known?.help && known.found.length) ? 'Ver todo lo que encontramos' : `Ver todo sobre «${q}»`,
  };
  const ask: Way = {
    href: '/asistente',
    title: 'Preguntarle a la IA de Trama',
    text: q ? 'Con lo que escribiste' : 'Contesta con lo que publica el sitio',
    question: q,
  };
  // What was found for the letters before stays while the next ones are looked for: the list does not flicker.
  const found = urgent ? [USUAL[0]!] : (finding?.found ?? []);
  const ways = !q ? [...USUAL, ask] : isQuestion(q) && !helpFirst ? [ask, ...found, everything] : [...found, everything, ask];

  const leave = (way: Way) => {
    if (way.question) leaveQuestion(way.question);
    change(false);
  };
  /** Faster than the answer: when what is marked was found for other words, Enter goes to the search of these ones. */
  const onEarly = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || event.target !== box.current || !q || known || urgent || event.nativeEvent.isComposing) return;
    if (!found.some(({ href }) => href === marked.current?.href)) return;
    event.preventDefault();
    event.stopPropagation();
    leave(everything);
    router.push(everything.href);
  };

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Link
        href="/buscar"
        prefetch={false}
        aria-label="Buscar"
        aria-keyshortcuts="Control+K Meta+K"
        aria-haspopup="dialog"
        className={cx(ACCOUNT_BUTTON, 'folded:mr-2', className)}
        onClick={(event: MouseEvent) => {
          // In another tab, it is the page.
          if (isElsewhere(event)) return;
          event.preventDefault();
          change(true);
        }}
      >
        <Lens className="size-6" />
      </Link>
      <Dialog.Portal>
        <Dialog.Backdrop className="veil" />
        <Dialog.Viewport className="fixed inset-0 z-40 flex items-start justify-center px-3 pt-3 md:pt-20">
          <Dialog.Popup initialFocus={box} className="finder flex flex-col border border-hair bg-surface text-ink">
            <Dialog.Title className="sr-only">Buscar en Trama</Dialog.Title>
            <Autocomplete.Root
              items={ways}
              value={words}
              onValueChange={(next, { reason }) => {
                if (reason !== 'item-press') setWords(next);
              }}
              onItemHighlighted={(way) => (marked.current = way)}
              itemToStringValue={(way: Way) => way.title}
              open
              inline
              filter={null}
              autoHighlight="always"
              keepHighlight
            >
              <div onKeyDownCapture={onEarly} className="flex shrink-0 items-center gap-2 border-b border-hair p-2 pl-4">
                <Lens className="size-5 text-muted" />
                <Autocomplete.Input
                  ref={box}
                  aria-label="Buscar en todo el sitio"
                  placeholder="Un tema, un trámite o una pregunta"
                  maxLength={SITE_SEARCH_LIMIT}
                  className="min-h-11 min-w-0 grow rounded-control bg-surface px-2 text-body text-ink placeholder:text-hint"
                />
                <Dialog.Close
                  aria-label="Cerrar"
                  className="press flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-tint hover:bg-wash"
                >
                  <Cross className="size-4" />
                </Dialog.Close>
              </div>
              <div className="min-h-0 overflow-y-auto overscroll-contain p-2">
                {q && (urgent || (known ?? finding)?.help) && (
                  <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-control bg-yellow px-4 py-2 text-night field">
                    <span>Si necesitás hablar con alguien ahora:</span>
                    <Phone strong number={NATIONAL_LINE.number} />
                  </div>
                )}
                <p role="status" className="sr-only">
                  {q && known && (known.found.length ? `${known.found.length} resultados` : 'No encontramos nada con esas palabras')}
                </p>
                {q && known?.instead && <p className="px-3 py-2 wrap-anywhere">Lo que encontramos con «{known.instead}»:</p>}
                {q && known && !known.found.length && <p className="px-3 py-2">No encontramos nada con esas palabras.</p>}
                <Autocomplete.List aria-label="Resultados">
                  {(way: Way) => (
                    <Autocomplete.Item
                      key={`${way.href} ${way.question === undefined}`}
                      value={way}
                      render={<Link href={way.href} prefetch={false} tabIndex={-1} />}
                      onClick={(event) => {
                        if (!isElsewhere(event)) leave(way);
                      }}
                      className="block rounded-control px-3 py-2 wrap-anywhere data-highlighted:bg-tint"
                    >
                      <span className="block font-display font-bold text-link">{way.title}</span>
                      {way.text && <span className="line-clamp-2 text-small text-muted">{way.text}</span>}
                    </Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </div>
              <Small muted className="shrink-0 border-t border-hair px-4 py-2 max-sm:hidden">
                Flechas para elegir, Enter para abrir, Esc para cerrar. No guardamos lo que buscás.
              </Small>
            </Autocomplete.Root>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
