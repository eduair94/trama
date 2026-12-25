'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { summaryOf, type Question } from '@/lib/filters';
import { plain } from '@/lib/text';
import { cx } from './cx';
import { input } from './search-input';
import { Cross } from './symbols';
import { Button, Small } from './ui';
import { useSheet } from './use-sheet';

/** With more answers than these, they can be looked for by their letters. */
const MANY = 8;

/**
 * One question of a list, with as many answers as the reader wants. On a phone it opens a sheet from the bottom of the
 * screen, and on a wide one a panel under its button. Inside there are plain checkboxes of the form around it: the
 * button of the sheet sends the form, with or without JavaScript, and to leave in any other way changes nothing.
 */
export function Picker({ question, chosen }: { question: Question; chosen: readonly string[] }) {
  const { name, title, groups, note } = question;
  const id = `elegir-${name}`;
  const [picked, setPicked] = useState(chosen);
  const [words, setWords] = useState('');
  const taken = useRef(false);
  const search = useRef<HTMLInputElement>(null);
  const apply = useRef<HTMLButtonElement>(null);
  const { open, opener, sheet, closer, close } = useSheet(id, {
    still: true,
    onShow: () => {
      taken.current = false;
      // On a phone the keyboard would cover the answers before they are read.
      if (window.matchMedia('(hover: hover)').matches) search.current?.focus({ preventScroll: true });
    },
    onClosed: () => {
      setWords('');
      if (!taken.current) setPicked(chosen);
    },
  });
  const now = chosen.join('|');
  const address = `${useSearchParams()}`;
  /** Any other address says what is chosen, also when this question had not changed yet. Not under the reader's finger. */
  useEffect(() => {
    if (!open) setPicked(now ? now.split('|') : []);
  }, [now, address]);

  const count = groups.reduce((sum, { options }) => sum + options.length, 0);
  const asked = plain(words);
  const isFound = (label: string) => plain(label).includes(asked);
  const nothing = !groups.some(({ options }) => options.some(({ label }) => isFound(label)));
  const anchor = `--${id}`;
  return (
    <div className="min-w-0 flex-[1_1_9.5rem] md:max-w-[20rem]">
      <button {...opener} style={{ anchorName: anchor } as CSSProperties} className="picker press">
        <span className="min-w-0 wrap-anywhere">
          <span className="block text-small text-muted">{title}</span>{' '}
          <span className="block font-bold">{summaryOf(question, picked)}</span>
        </span>
      </button>
      <dialog
        {...sheet}
        aria-labelledby={`${id}-titulo`}
        style={{ positionAnchor: anchor } as CSSProperties}
        className="sheet m-0 overflow-hidden border border-hair bg-surface p-0 text-ink"
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between gap-3 py-1.5 pr-1.5 pl-5">
            <h2 id={`${id}-titulo`} className="text-h3">
              {title}
            </h2>
            <button
              {...closer}
              aria-label="Cerrar"
              className="press flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-wash"
            >
              <Cross className="size-4" />
            </button>
          </div>
          {count > MANY && (
            <div className="shrink-0 px-5 pb-3 noscript:hidden">
              <input
                ref={search}
                type="search"
                aria-label={`Buscar en ${title}`}
                placeholder="Buscar"
                value={words}
                autoComplete="off"
                className={input}
                onChange={(event) => setWords(event.target.value)}
                // It looks for answers here: it does not send the form.
                onKeyDown={(event) => event.key === 'Enter' && event.preventDefault()}
              />
              <p aria-live="polite" className={cx(nothing ? 'pt-3' : 'sr-only')}>
                {nothing && 'No hay opciones con esas letras.'}
              </p>
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-y border-hair px-2 py-2">
            {groups.map(({ label = title, options }) => (
              <fieldset key={label} hidden={!options.some((option) => isFound(option.label))}>
                <legend className={cx('px-3 pt-3 pb-1 text-small text-muted', groups.length < 2 && 'sr-only')}>{label}</legend>
                {options.map(({ value, label: text, count: left }) => (
                  <label key={value} hidden={!isFound(text)} className="pick">
                    <input
                      type="checkbox"
                      name={name}
                      value={value}
                      checked={picked.includes(value)}
                      onChange={({ target }) => setPicked(target.checked ? [...picked, value] : picked.filter((other) => other !== value))}
                      // Enter sends a form with its first button, which is the one of another question.
                      onKeyDown={(event) => {
                        if (event.key !== 'Enter') return;
                        event.preventDefault();
                        apply.current!.click();
                      }}
                      className="size-5 shrink-0 accent-blue"
                    />
                    <span className="min-w-0 flex-1 wrap-anywhere">{text}</span>
                    {left !== undefined && <span className="text-small text-muted">{left}</span>}
                  </label>
                ))}
              </fieldset>
            ))}
            {note && <Small className="px-3 py-2">{note}</Small>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2 px-5 pt-3 pb-[max(--spacing(3),env(safe-area-inset-bottom))]">
            <Button type="button" disabled={!picked.length} onClick={() => setPicked([])} className="noscript:hidden">
              Limpiar
            </Button>
            <Button
              ref={apply}
              strong
              className="flex-1"
              onClick={() => {
                taken.current = true;
                close();
              }}
            >
              Ver resultados
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
