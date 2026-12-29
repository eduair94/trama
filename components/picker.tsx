'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { summaryOf, type Question } from '@/lib/filters';
import { plain } from '@/lib/text';
import { cx } from './cx';
import { input } from './search-input';
import { Sheet, useOpen } from './sheet';
import { Button, Small } from './ui';

/** With more answers than these, they can be looked for by their letters. */
const MANY = 8;

/**
 * One question of a list, with as many answers as the reader wants. What is chosen travels in the form around it: the
 * button of the sheet sends it, and to leave in any other way changes nothing.
 */
export function Picker({ question, chosen }: { question: Question; chosen: readonly string[] }) {
  const { name, title, groups, note, unmeasured } = question;
  const [open, setOpen] = useOpen();
  /** What the list was asked for, and what is marked in the open sheet. */
  const [taken, setTaken] = useState(chosen);
  const [marked, setMarked] = useState(chosen);
  const [words, setWords] = useState('');
  const box = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const now = chosen.join('|');
  const address = `${useSearchParams()}`;
  /** Any other address says what is chosen, also when this question had not changed yet. */
  useEffect(() => setTaken(now ? now.split('|') : []), [now, address]);

  const onOpenChange = (next: boolean) => {
    if (next) {
      setMarked(taken);
      setWords('');
    }
    setOpen(next);
  };
  const apply = () => {
    // The form is read as it is sent: what was marked has to be in it by then.
    flushSync(() => {
      setTaken(marked);
      setOpen(false);
    });
    box.current!.closest('form')!.requestSubmit();
  };

  const many = groups.reduce((sum, { options }) => sum + options.length, 0) > MANY;
  const asked = plain(words);
  const found = groups
    .map(({ label = title, options }) => ({ label, options: options.filter((option) => plain(option.label).includes(asked)) }))
    .filter(({ options }) => options.length);
  return (
    <div ref={box} className="min-w-0 flex-[1_1_9.5rem] md:max-w-[20rem]">
      {taken.map((value) => (
        <input key={value} type="hidden" name={name} value={value} />
      ))}
      <Sheet
        title={title}
        summary={summaryOf(question, taken)}
        open={open}
        onOpenChange={onOpenChange}
        tall={many}
        first={many ? search : undefined}
      >
        {many && (
          <div className="shrink-0 px-5 pb-3">
            <input
              ref={search}
              type="search"
              aria-label={`Buscar en ${title}`}
              placeholder="Buscar"
              value={words}
              autoComplete="off"
              className={input}
              onChange={(event) => setWords(event.target.value)}
            />
            <p aria-live="polite" className={cx(found.length ? 'sr-only' : 'pt-3')}>
              {!found.length && 'No hay opciones con esas letras.'}
            </p>
          </div>
        )}
        <div
          data-answers
          data-unmeasured={unmeasured}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-y border-hair px-2 py-2"
          onKeyDown={(event) => {
            if (event.key === 'Enter') apply();
          }}
        >
          {found.map(({ label, options }) => (
            <fieldset key={label}>
              <legend className={cx('px-3 pt-3 pb-1 text-small text-muted', groups.length < 2 && 'sr-only')}>{label}</legend>
              {options.map(({ value, label: text, count }) => (
                <label key={value} className="pick">
                  <input
                    type="checkbox"
                    checked={marked.includes(value)}
                    onChange={({ target }) => setMarked(target.checked ? [...marked, value] : marked.filter((other) => other !== value))}
                    className="tick"
                  />
                  <span className="min-w-0 flex-1 wrap-anywhere">{text}</span>
                  {count !== undefined && <span className="text-small text-muted">{count}</span>}
                </label>
              ))}
            </fieldset>
          ))}
          {note && <Small className="px-3 py-2">{note}</Small>}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 px-5 pt-3 pb-[max(--spacing(3),env(safe-area-inset-bottom))]">
          <Button type="button" disabled={!marked.length} onClick={() => setMarked([])}>
            Limpiar
          </Button>
          <Button type="button" strong className="flex-1" onClick={apply}>
            Ver resultados
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
