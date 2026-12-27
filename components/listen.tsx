'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { spansOf, spoken, voiceFrom } from '@/lib/aloud';
import { RATES } from '@/lib/reading';
import { useReading } from './reading';
import { Icon } from './symbols';
import { Button, Inside } from './ui';

/** A sentence of the page: what is said and where it is, to mark it while it is said. */
interface Piece {
  said: string;
  range: Range;
}

/** What is on the page and is not what the page says, and the lists of sources, which would come after every step. */
const SILENT =
  '[data-chrome], [data-unread], nav, button, form, input, select, textarea, script, style, template, svg, figure, .sr-only, [hidden], [aria-hidden=true]';
const BLOCK = 'p, li, h1, h2, h3, h4, h5, dt, dd, td, th, summary, blockquote, figcaption, address, div, section';
const MARK = 'leyendo';

/** What `main` says, in the order it is read. What is folded stays out: who wants it opens it first. */
function piecesOf(main: Element): Piece[] {
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, (node) => {
    const parent = node.parentElement;
    return parent && node.textContent!.trim() && !parent.closest(SILENT) && parent.checkVisibility({ visibilityProperty: true })
      ? NodeFilter.FILTER_ACCEPT
      : NodeFilter.FILTER_REJECT;
  });
  const blocks: { block: Element | null; nodes: Text[] }[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const block = node.parentElement!.closest(BLOCK);
    const last = blocks.at(-1);
    if (last && last.block === block) last.nodes.push(node);
    else blocks.push({ block, nodes: [node] });
  }
  return blocks.flatMap(({ nodes }) => {
    const text = nodes.map((node) => node.data).join('');
    /** The node and the place in it of a letter of the block. */
    const placeOf = (letter: number, end: boolean): [Text, number] => {
      let left = letter;
      for (const node of nodes) {
        if (left < node.length || (end && left === node.length)) return [node, left];
        left -= node.length;
      }
      return [nodes.at(-1)!, nodes.at(-1)!.length];
    };
    return spansOf(text).map(([from, to]) => {
      const range = document.createRange();
      range.setStart(...placeOf(from, false));
      range.setEnd(...placeOf(to, true));
      return { said: spoken(text.slice(from, to)), range };
    });
  });
}

/** Marks what is being said and brings it into sight, if it is not. */
function show(piece: Piece | undefined) {
  if (!('highlights' in CSS)) return;
  if (!piece) {
    CSS.highlights.delete(MARK);
    return;
  }
  CSS.highlights.set(MARK, new Highlight(piece.range));
  const { top, bottom } = piece.range.getBoundingClientRect();
  if (top < window.innerHeight * 0.15 || bottom > window.innerHeight * 0.75)
    window.scrollBy({
      top: top - window.innerHeight * 0.3,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
}

/** Some browsers bring their voices a moment after they are asked for. */
const voicesOf = async () => {
  if (speechSynthesis.getVoices().length) return speechSynthesis.getVoices();
  await new Promise<void>((done) => {
    speechSynthesis.addEventListener('voiceschanged', () => done(), { once: true });
    setTimeout(done, 1500);
  });
  return speechSynthesis.getVoices();
};

type State = 'off' | 'reading' | 'paused' | 'mute';

/**
 * Reads the page aloud with a voice of the device: nothing of what is read leaves it. For whoever finds it hard to read,
 * in general or today. It marks each sentence, and stops when the reader goes to another page.
 */
export function Listen() {
  // With what it asks for: the two sides of a guide are the same address with another question.
  const place = `${usePathname()}?${useSearchParams()}`;
  const [reading] = useReading();
  const [state, setState] = useState<State>('off');
  const pieces = useRef<Piece[]>([]);
  const at = useRef(0);
  /** Which reading is the one in course: the voice still answers for the ones that were cut. */
  const turn = useRef(0);
  const voice = useRef<SpeechSynthesisVoice>(undefined);
  const opener = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const main = useRef<HTMLButtonElement>(null);
  const rate = useRef(1);
  /** Held here while it is said: Chrome forgets one that nobody holds, and never tells that it ended. */
  const saying = useRef<SpeechSynthesisUtterance>(undefined);

  const hush = useCallback(() => {
    turn.current++;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }, []);
  const stop = useCallback(() => {
    hush();
    show(undefined);
    setState('off');
    // The bar goes away: whoever was on one of its buttons goes back to where they began.
    if (bar.current?.contains(document.activeElement)) opener.current?.focus({ preventScroll: true });
  }, [hush]);

  const say = useCallback(
    (from: number) => {
      hush();
      const mine = turn.current;
      const next = (index: number) => {
        const piece = pieces.current[index];
        if (!piece) return stop();
        at.current = index;
        show(piece);
        const utterance = new SpeechSynthesisUtterance(piece.said);
        utterance.voice = voice.current!;
        utterance.lang = voice.current!.lang;
        utterance.rate = rate.current;
        utterance.onend = () => mine === turn.current && next(index + 1);
        utterance.onerror = () => mine === turn.current && setState('paused');
        saying.current = utterance;
        speechSynthesis.speak(utterance);
      };
      setState('reading');
      next(Math.max(0, Math.min(from, pieces.current.length - 1)));
    },
    [hush, stop],
  );

  useEffect(() => {
    rate.current = RATES[reading.voz]!;
  }, [reading.voz]);
  // Asked for ahead, so that a phone has them at the first press: it only lets a page talk right after one.
  useEffect(() => {
    if ('speechSynthesis' in window) speechSynthesis.getVoices();
  }, []);
  // The voice belongs to the window, not to the page: without this it would go on in the next one.
  useEffect(() => {
    window.addEventListener('pagehide', stop);
    return () => {
      window.removeEventListener('pagehide', stop);
      stop();
    };
  }, [place, stop]);
  // Only when the bar appears: later the reader may be anywhere.
  const open = state !== 'off';
  useEffect(() => {
    if (open) main.current?.focus({ preventScroll: true });
  }, [open]);

  const start = async () => {
    if (open) return stop();
    const asked = ++turn.current;
    voice.current = 'speechSynthesis' in window ? voiceFrom(await voicesOf()) : undefined;
    // They went to another page while the voices came.
    if (asked !== turn.current) return;
    pieces.current = piecesOf(document.querySelector('main')!);
    if (voice.current && pieces.current.length) say(0);
    else setState('mute');
  };
  const pause = () => {
    hush();
    setState('paused');
  };
  const move = (steps: number) => say(at.current + steps);

  return (
    <>
      <button
        ref={opener}
        type="button"
        data-chrome
        data-unmeasured
        aria-pressed={open}
        onClick={() => void start()}
        className="press inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-control bg-tint px-3.5 font-bold text-link hover:underline hover:underline-offset-3 scriptless:hidden"
      >
        <Icon name="listen" />
        Escuchar
      </button>
      {open &&
        createPortal(
          <section
            ref={bar}
            data-chrome
            data-unmeasured
            aria-label="Lectura en voz alta"
            className="reader-bar fixed inset-x-0 bottom-0 z-20 border-t border-hair bg-surface text-ink"
          >
            {state === 'mute' ? (
              <div className="mx-auto flex w-full max-w-page flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
                <p role="status" className="max-w-text">
                  Este navegador no tiene una voz en español instalada en tu equipo.{' '}
                  <Inside href="/accesibilidad#escuchar">Cómo agregarla</Inside>
                </p>
                <Button ref={main} onClick={stop}>
                  Cerrar
                </Button>
              </div>
            ) : (
              <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-center gap-2 px-3 py-2">
                <Button quiet aria-label="Anterior" onClick={() => move(-1)}>
                  <Icon name="back" />
                  <span className="max-sm:hidden">Anterior</span>
                </Button>
                <Button ref={main} strong onClick={() => (state === 'reading' ? pause() : say(at.current))} className="min-w-28">
                  <Icon name={state === 'reading' ? 'pause' : 'play'} />
                  {state === 'reading' ? 'Pausar' : 'Seguir'}
                </Button>
                <Button quiet aria-label="Siguiente" onClick={() => move(1)}>
                  <span className="max-sm:hidden">Siguiente</span>
                  <Icon name="next" />
                </Button>
                <Button quiet onClick={stop}>
                  Terminar
                </Button>
              </div>
            )}
          </section>,
          document.body,
        )}
    </>
  );
}
