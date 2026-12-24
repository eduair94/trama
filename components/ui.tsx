import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { longDate, shortDate } from '@/lib/dates';
import { STATUSES, type Milestone, type Source, type Status } from '@/lib/processes';
import { NATIONAL_LINE } from '@/content/help';

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ');

export const Page = ({ className, ...rest }: ComponentProps<'div'>) => (
  <div {...rest} className={cx('mx-auto w-full max-w-page px-5', className)} />
);

const TONES = {
  paper: '',
  blue: 'bg-blue text-cream',
  yellow: 'bg-yellow text-night',
  black: 'bg-black text-cream',
} as const;

/** The band every inner page opens with. */
export const Heading = ({ title, tone = 'paper', children }: { title: string; tone?: keyof typeof TONES; children?: ReactNode }) => (
  <header className={cx('border-b-3 border-line py-8 md:py-10', TONES[tone])}>
    <Page>
      <h1 className="max-w-[24ch] text-h1">{title}</h1>
      {children && <div className="mt-3.5 max-w-text text-lead">{children}</div>}
    </Page>
  </header>
);

/** Main column and side column; one under the other on a phone. */
export const Columns = ({ children, aside }: { children: ReactNode; aside: ReactNode }) => (
  <Page className="grid gap-9 py-8 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-14 md:py-11">
    <div className="min-w-0">{children}</div>
    <div className="min-w-0">{aside}</div>
  </Page>
);

export const Box = ({
  title,
  tone,
  children,
  className,
}: {
  title?: string;
  tone?: 'wash' | 'yellow';
  children: ReactNode;
  className?: string;
}) => (
  <section className={cx('border-3 border-line p-5', tone === 'wash' && 'bg-wash', tone === 'yellow' && 'bg-yellow text-night', className)}>
    {title && <h2 className="mb-2 text-h3">{title}</h2>}
    <div className="space-y-2.5">{children}</div>
  </section>
);

const button = 'inline-flex min-h-11 items-center justify-center border-2 border-line px-4 py-2 font-sans hover:bg-wash';

export const Button = ({ className, strong, ...rest }: ComponentProps<'button'> & { strong?: boolean }) => (
  <button
    {...rest}
    className={cx(button, 'cursor-pointer', strong && 'bg-blue font-bold text-cream hover:bg-blue hover:underline', className)}
  />
);

/** Links that act as filters or views of one page. They wrap; nothing scrolls sideways. */
export const Choices = ({ label, options }: { label: string; options: { href: string; label: string; current: boolean }[] }) => (
  <nav aria-label={label}>
    <ul className="flex flex-wrap gap-2">
      {options.map((option) => (
        <li key={option.href}>
          <Link
            href={option.href}
            scroll={false}
            aria-current={option.current ? 'true' : undefined}
            className={cx(button, option.current && 'bg-blue font-bold text-cream hover:bg-blue')}
          >
            {option.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

/** Older and newer pages of a list; nothing when it fits in one. */
export const Pager = ({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) => {
  const step = 'inline-flex min-h-11 items-center font-bold link';
  return pages > 1 ? (
    <nav aria-label="Páginas" className="mt-6 flex flex-wrap items-center gap-4 border-t border-hair pt-5 font-sans">
      {page > 1 && (
        <Link rel="prev" href={href(page - 1)} className={step}>
          Más nuevas
        </Link>
      )}
      <span>
        Página {page} de {pages}
      </span>
      {page < pages && (
        <Link rel="next" href={href(page + 1)} className={step}>
          Más antiguas
        </Link>
      )}
    </nav>
  ) : null;
};

const MARKS: Record<Status, ReactNode> = {
  kept: <path d="M0 0h16v16H0z" fill="currentColor" />,
  late: <path d="M1 1h14v14H1zM1 1l14 14M15 1 1 15" fill="none" stroke="currentColor" strokeWidth="2" />,
  soon: (
    <>
      <path d="M1 1h14v14H1z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M1 15 15 1v14z" fill="currentColor" />
    </>
  ),
  open: (
    <>
      <path d="M1 1h14v14H1z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M1 8h14v7H1z" fill="currentColor" />
    </>
  ),
  undated: <path d="M1 1h14v14H1z" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />,
};

/** A status is a shape and words; colour only repeats it. */
export const StatusMark = ({ status }: { status: Status }) => (
  <span
    className={cx(
      'inline-flex items-center gap-2 font-sans text-small font-bold',
      (status === 'late' || status === 'soon') && 'text-alert',
    )}
  >
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
      {MARKS[status]}
    </svg>
    {STATUSES[status]}
  </span>
);

export const Day = ({ day, long, className }: { day: string; long?: boolean; className?: string }) => (
  <time dateTime={day} className={className}>
    {(long ? longDate : shortDate)(day)}
  </time>
);

export const whenOf = (milestone: Milestone) => (
  <>
    {milestone.date ? <Day day={milestone.date} /> : (milestone.when ?? 'Sin fecha')}
    {milestone.estimated && <span className="block text-small font-normal">estimada</span>}
  </>
);

/** Every outside link says it is one, and the address stays readable for people who cannot see the page. */
export const Outside = ({
  href,
  lang,
  children,
  className = 'link',
}: {
  href: string;
  lang?: string;
  children: ReactNode;
  className?: string;
}) => (
  <a href={href} lang={lang} rel="noopener external" className={className}>
    {children}
  </a>
);

export const Sources = ({ sources, className }: { sources: Source[]; className?: string }) => (
  <p className={cx('font-sans text-small text-muted', className)}>
    {sources.length === 1 ? 'Fuente: ' : 'Fuentes: '}
    {sources.map((source, index) => (
      <span key={source.url}>
        {index > 0 && '; '}
        <Outside href={source.url}>{source.name}</Outside>
      </span>
    ))}
  </p>
);

/** `inline` is for a number inside a sentence: the line keeps its height and the padding still gives a full-size target. */
export const Phone = ({ number, inline, className }: { number: string; inline?: boolean; className?: string }) => (
  <a
    href={`tel:${number.replace(/\s/g, '')}`}
    className={cx(
      'font-sans font-bold',
      inline ? 'py-3 whitespace-nowrap underline' : 'inline-flex min-h-11 items-center hover:underline',
      className,
    )}
  >
    {number}
  </a>
);

export const HelpBox = ({ className }: { className?: string }) => (
  <Box tone="yellow" title="Si este tema te toca de cerca" className={className}>
    <Phone number={NATIONAL_LINE.number} className="text-h2" />
    <p className="font-sans text-small">
      Desde el celular, <Phone inline number={NATIONAL_LINE.mobile} />. {NATIONAL_LINE.terms}{' '}
      <Link href="/ayuda" className="link-plain">
        Más formas de pedir ayuda
      </Link>
    </p>
  </Box>
);

export const Notice = ({ children, tone = 'status', id }: { children: ReactNode; tone?: 'status' | 'alert'; id?: string }) => (
  <p id={id} role={tone} className={cx('border-l-8 p-4', tone === 'alert' ? 'border-red bg-wash font-bold' : 'border-blue bg-wash')}>
    {children}
  </p>
);

export const Field = ({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (ids: Record<string, string | boolean | undefined>) => ReactNode;
}) => {
  const id = label.toLowerCase().replace(/[^a-z]+/g, '-');
  const notes = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-bold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-1.5 text-small">
          {hint}
        </p>
      )}
      {children({ id, 'aria-describedby': notes || undefined, 'aria-invalid': error ? true : undefined })}
      {error && (
        <p id={`${id}-error`} className="mt-1 font-sans font-bold">
          Error: {error}
        </p>
      )}
    </div>
  );
};
export const input = 'block min-h-12 w-full border-2 border-line bg-paper px-3 py-2 text-body text-ink';

export function JsonLd({ data, nonce }: { data: object; nonce?: string }) {
  return (
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  );
}
