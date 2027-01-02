import type { ReactNode } from 'react';

/*
 * Figures as drawings. Each one says its figures in words beside it, so nothing depends on comparing lengths or colours,
 * and whoever cannot see it loses nothing.
 */

const SOLID = 'bg-current forced-colors:bg-[CanvasText]';

/** How many of them, as dots: the first `filled` ones are dark. Twenty in a row. */
export const Dots = ({ of, filled }: { of: number; filled: number }) => (
  <svg viewBox={`0 0 200 ${Math.ceil(of / 20) * 10}`} aria-hidden="true" className="w-full max-w-64 forced-color-adjust-none">
    {Array.from({ length: of }, (_, index) => (
      <circle
        key={index}
        cx={(index % 20) * 10 + 5}
        cy={Math.floor(index / 20) * 10 + 5}
        r="3.8"
        className={index < filled ? 'fill-ink' : 'fill-hair'}
      />
    ))}
  </svg>
);

/** A part of a whole: a big figure, what it is of, and the same in dots. */
export const Portion = ({ figure, children, ...dots }: { figure: ReactNode; of: number; filled: number; children: ReactNode }) => (
  <div className="grid items-center gap-x-6 gap-y-3 sm:grid-cols-[17rem_minmax(0,1fr)]">
    <p>
      <strong className="block font-display text-h1">{figure}</strong> {children}
    </p>
    <Dots {...dots} />
  </div>
);

/** What is left each time something more is asked: every step is a part of the first one, and its bar says how much. */
export const Narrowing = ({ steps }: { steps: { value: number; text: string }[] }) => (
  <ol className="space-y-4 rounded-card bg-black p-5 text-cream field md:p-7">
    {steps.map(({ value, text }) => (
      <li key={text}>
        <p className="flex flex-wrap items-baseline gap-x-3">
          {/* As wide as three figures, so that the words of all the steps begin at the same place. */}
          <strong className="min-w-[1.9em] font-display text-h1">{value}</strong>{' '}
          <span className="min-w-0 flex-1 basis-[10rem]">{text}</span>
        </p>
        <span aria-hidden="true" className="mt-1.5 block h-2.5 bg-tint forced-color-adjust-none">
          <span className={`block h-full min-w-1 ${SOLID}`} style={{ width: `${(value / steps[0]!.value) * 100}%` }} />
        </span>
      </li>
    ))}
  </ol>
);

/**
 * One of several amounts, against the largest of them (`most`). It begins with the `part` that matters more, which stands
 * out in both themes: call it the first stretch, never the dark one.
 */
export const Tally = ({ value, part, most }: { value: number; part: number; most: number }) => (
  <span aria-hidden="true" className="flex h-2.5 min-w-1 forced-color-adjust-none" style={{ width: `${(value / most) * 100}%` }}>
    <span className={SOLID} style={{ width: `${(part / value) * 100}%` }} />
    <span className="grow bg-scale-1" />
  </span>
);
