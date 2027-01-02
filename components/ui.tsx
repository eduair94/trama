import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { longDate, shortDate } from '@/lib/dates';
import type { Tone } from '@/lib/pages';
import { DIALLED } from '@/lib/phones';
import { STATUSES, type Milestone, type Source, type Status } from '@/lib/processes';
import { pageData, type Trail } from '@/lib/trail';
import { cx } from './cx';
import { Drawing, Tick, type SymbolName } from './symbols';
import { PageTools } from './page-tools';
import { Waiting } from './waiting';

export { cx };

export const Page = ({ className, ...rest }: ComponentProps<'div'>) => (
  <div {...rest} className={cx('mx-auto w-full max-w-page px-5', className)} />
);

/** The space between the band of a page and its footer. */
const BODY = 'body-room';
export const Body = ({ className, ...rest }: ComponentProps<'div'>) => <Page {...rest} className={cx(BODY, className)} />;

const TONES = {
  blue: 'bg-blue text-cream',
  red: 'bg-red text-cream',
  yellow: 'bg-yellow text-night',
  black: 'bg-black text-cream',
} as const;

/**
 * A field of colour from side to side. Its links take its colour. The marks of the gouge go where there is no text: at
 * its side on a wide screen, or always along its lower edge (`strip`) when the text takes all of it.
 */
export const Band = ({ tone, strip, className, children, ...rest }: ComponentProps<'div'> & { tone: Tone; strip?: boolean }) => (
  <div {...rest} className={cx('relative isolate overflow-hidden field', TONES[tone], className)}>
    <span
      aria-hidden="true"
      className={cx(
        'cuts absolute inset-x-0 bottom-0 -z-10 h-3 opacity-50 forced-colors:hidden',
        !strip && 'lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[40%] lg:cuts-fade lg:opacity-30',
      )}
    />
    {children}
  </div>
);

const Step = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-3 hover:decoration-3">
    {children}
  </Link>
);

/**
 * The field every inner page opens with: where the page sits and how to send it, then its title. `trail`: the list it
 * belongs to. `path`: the address of a page without one, for what it tells search engines; not for a page they must not
 * keep. `lang`: of a title in another language. `symbol`: what the section is about, cut large at its side where there is room. `alone`: there is no page here to send.
 */
export const Heading = ({
  title,
  tone = 'blue',
  lang,
  symbol,
  trail,
  path = trail?.path,
  alone,
  children,
}: {
  title: string;
  tone?: Tone;
  lang?: string;
  symbol?: SymbolName;
  trail?: Trail;
  path?: string;
  alone?: boolean;
  children?: ReactNode;
}) => (
  <header>
    {path && <JsonLd data={pageData({ path, title, trail })} />}
    <Band tone={tone} className="pt-1.5 pb-5 max-lg:pb-6 md:pt-3 md:pb-7">
      <Page className="relative">
        <div data-chrome className="mb-2.5 flex max-w-text flex-wrap items-center justify-between gap-x-4 md:mb-4">
          <nav aria-label="Dónde estás">
            <ol className="flex flex-wrap items-center gap-x-2.5">
              <li>
                <Step href="/">Inicio</Step>
              </li>
              {trail && (
                <li className="flex items-center gap-x-2.5">
                  <span aria-hidden="true">/</span>
                  <Step href={trail.section}>{trail.label}</Step>
                </li>
              )}
            </ol>
          </nav>
          <PageTools alone={alone} />
        </div>
        {symbol && (
          <div className="absolute top-1/2 right-5 hidden -translate-y-1/2 lg:block">
            <Drawing name={symbol} className={cx('enters h-48 w-48 rounded-card p-7', TONES[tone])} />
          </div>
        )}
        {/* The title of a paper may be a whole paragraph: at full size it would take the first screen of a phone. */}
        <h1 lang={lang} className={cx('enters', title.length > 110 ? 'max-w-text text-h2' : 'max-w-[24ch] text-h1')}>
          {title}
        </h1>
        {children && <div className="enters stack mt-3 max-w-text text-lead [--after:1]">{children}</div>}
      </Page>
    </Band>
  </header>
);

/**
 * Main column and side column; one under the other on a phone. `first`: what heads the side column and on a phone goes
 * before everything, because whoever needs it will not scroll that far. The space between their blocks is set here.
 * The side column goes along with the reading (`side`): a page is much longer than what stands beside it. It moves inside a
 * box of its own, because what sticks in a grid can climb over the row above it.
 */
export const Columns = ({
  children,
  first,
  aside,
  className,
}: {
  children: ReactNode;
  first?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) => (
  <Body
    className={cx(
      'grid grid-cols-1 gap-4 beside:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] beside:grid-rows-[auto_1fr] beside:gap-x-14',
      className,
    )}
  >
    {/* `gap`, not `space-y`: that one also counts what is hidden on a phone. */}
    {first && (
      <div className={cx('flex min-w-0 flex-col beside:col-start-2', !aside && 'beside:row-span-2')}>
        <div className={cx('flex flex-col gap-4', !aside && 'side')}>{first}</div>
      </div>
    )}
    <div className="enters min-w-0 [--after:2] beside:col-start-1 beside:row-span-2 beside:row-start-1 [&>*+section]:mt-6 md:[&>*+section]:mt-8">
      {children}
    </div>
    {aside && (
      <div className={cx('flex min-w-0 flex-col beside:col-start-2', !first && 'beside:row-span-2')}>
        <div className="side space-y-4">{aside}</div>
      </div>
    )}
  </Body>
);

/** A titled part of a page. With an `id` it is also a region that a screen reader lists and a link can point to. */
export const Section = ({
  id,
  title,
  level = 2,
  className,
  children,
  ...rest
}: Omit<ComponentProps<'section'>, 'title'> & {
  title: string;
  level?: 2 | 3;
}) => {
  const Title = `h${level}` as const;
  return (
    <section {...rest} aria-labelledby={id} className={cx('stack', className)}>
      <Title id={id} className={level === 2 ? 'text-h2' : 'text-h3'}>
        {title}
      </Title>
      {children}
    </section>
  );
};

/** Small print: dates, sources, conditions. */
export const Small = ({ muted, className, ...rest }: ComponentProps<'p'> & { muted?: boolean }) => (
  <p {...rest} className={cx('text-small', muted && 'text-muted', className)} />
);

/** What a reader should know about the whole page, at its end. */
export const Footnote = ({ children }: { children: ReactNode }) => (
  <Small muted className="mt-5 max-w-text border-t border-hair pt-3">
    {children}
  </Small>
);

/** One entry of a list divided by thin lines, without a page of its own. `compact` is for side columns and long lists. */
export const Row = ({ compact, className, ...rest }: ComponentProps<'li'> & { compact?: boolean }) => (
  <li {...rest} className={cx('stack border-t border-hair', compact ? 'py-3' : 'py-4', 'last:pb-0', className)} />
);

/** A list whose entries have their own page. `two`, `three`: how many side by side where there is room. */
export const Entries = ({ two, three, className, ...rest }: ComponentProps<'ul'> & { two?: boolean; three?: boolean }) => (
  <ul {...rest} className={cx(three ? 'tiles-three' : two ? 'tiles' : 'grid grid-cols-1 gap-3', className)} />
);
/** One of them: a sheet that is pressed anywhere. It holds one link, `Cover` or `TitleLink`. */
export const Entry = ({ className, ...rest }: ComponentProps<'li'>) => <li {...rest} className={cx('entry stack', className)} />;

/**
 * The link of an `Entry`, which covers all of it. `prefetch={false}` is for long lists: asking for every page in view
 * holds up what the reader asks for.
 */
export const Cover = ({ href, prefetch, big, children }: { href: string; prefetch?: false; big?: boolean; children: ReactNode }) => (
  <Link href={href} prefetch={prefetch} className={cx('cover font-display font-bold', big ? 'text-h2' : 'text-h3')}>
    {children}
  </Link>
);
/** The same as a title. */
export const TitleLink = ({ level = 2, ...rest }: ComponentProps<typeof Cover> & { level?: 2 | 3 }) => {
  const Title = `h${level}` as const;
  return (
    <Title>
      <Cover {...rest} />
    </Title>
  );
};

export const Bullets = ({ items }: { items: ReactNode[] }) => (
  <ul className="max-w-text list-[square] space-y-1.5 pl-5">
    {items.map((item, index) => (
      <li key={typeof item === 'string' ? item : index}>{item}</li>
    ))}
  </ul>
);

/**
 * What is known of one thing, each fact with its name. They stand side by side where the fact has room, and one over the
 * other where not: on a narrow phone, or with large letters. `long`: facts of a sentence or more, which need more of it.
 */
export const Facts = ({ facts, long }: { facts: (readonly [label: string, fact: ReactNode])[]; long?: boolean }) => (
  <dl className={long ? 'space-y-3' : 'space-y-1.5 text-small'}>
    {facts.map(([label, fact]) => (
      <div key={label} className="flex flex-wrap items-start gap-x-3">
        {/* On a line of its own the name takes all of it; beside its fact it leaves the room to it. */}
        <dt className={cx('grow', long ? 'basis-[8rem] font-bold' : 'basis-[5rem] text-muted')}>{label}</dt>
        <dd className={cx('min-w-0 grow-999', long ? 'max-w-text basis-[20rem]' : 'basis-[9rem]')}>{fact}</dd>
      </div>
    ))}
  </dl>
);

/**
 * A line that opens. The only one in the site: whatever folds uses it, so that all of them look, move and leave the same
 * space.
 */
export const Details = ({
  id,
  summary,
  open,
  className,
  children,
}: {
  id?: string;
  summary: ReactNode;
  open?: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <details id={id} open={open} className={cx('fold', className)}>
    <summary>{summary}</summary>
    <div className="fold-in">{children}</div>
  </details>
);

/** A sheet of a grid with things of its own to press. One that is only a door to its page is an `Entry`. */
export const Card = ({ className, ...rest }: ComponentProps<'li'>) => (
  <li {...rest} className={cx('stack flex flex-col rounded-card border border-hair bg-surface p-5', className)} />
);

export const Box = ({
  title,
  tone,
  level = 2,
  children,
  className,
}: {
  title?: string;
  tone?: 'wash' | 'yellow';
  level?: 2 | 3 | 4;
  children: ReactNode;
  className?: string;
}) => {
  const Title = `h${level}` as const;
  return (
    <section
      className={cx(
        'stack rounded-card p-5',
        !tone && 'border border-hair bg-surface',
        tone === 'wash' && 'bg-wash [--color-tint:var(--color-surface)]',
        tone === 'yellow' && 'bg-yellow text-night field',
        className,
      )}
    >
      {title && <Title className="font-display text-h3 font-bold">{title}</Title>}
      {children}
    </section>
  );
};

const button = 'inline-flex min-h-11 items-center justify-center rounded-control border-2 px-4 py-2 leading-tight font-bold press lifts';
const QUIET =
  'press lifts inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-control bg-tint px-3 text-small leading-tight font-bold text-link';
const BUTTONS = {
  plain: 'border-line bg-surface text-ink hover:border-link',
  strong: 'border-transparent bg-blue text-cream',
  /** The option in use: not one more thing to do, so not the colour of what is to be pressed. */
  chosen: 'gap-2 border-link bg-tint text-link',
  /** On a field of colour. */
  cream: 'border-transparent bg-cream text-night',
} as const;

/** `pressed`: it is on or off, and says so with a tick. Its words stay the same. `quiet`: beside what matters, with an `Icon`. */
export const Button = ({
  className,
  strong,
  onField,
  pressed,
  quiet,
  children,
  ...rest
}: ComponentProps<'button'> & { strong?: boolean; onField?: boolean; pressed?: boolean; quiet?: boolean }) => (
  <button
    {...rest}
    aria-pressed={pressed}
    className={
      quiet
        ? cx(QUIET, className)
        : cx(button, 'cursor-pointer gap-2', BUTTONS[onField ? 'cream' : strong ? 'strong' : pressed ? 'chosen' : 'plain'], className)
    }
  >
    {pressed && <Tick />}
    {children}
  </button>
);

type Option = { href: string; label: string; current: boolean };
/** Links that act as views of one page. They wrap; nothing scrolls sideways. To narrow a list, `Filters`. */
export const Choices = ({ label, options }: { label: string; options: Option[] }) => (
  <nav aria-label={label}>
    <ul className="flex flex-wrap gap-2">
      {options.map((option) => (
        <li key={option.href} className="max-w-full wrap-anywhere">
          <Link
            href={option.href}
            scroll={false}
            aria-current={option.current ? 'true' : undefined}
            className={cx(button, BUTTONS[option.current ? 'chosen' : 'plain'])}
          >
            {option.current && <Tick />}
            {option.label}
            <Waiting />
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

/**
 * A link to another page of the site. `alone`: it stands on a line of its own, so it is a button; `strong`: the one that
 * matters most around it, one in each section. `way`: a full row, in a menu of links.
 */
export const Inside = ({
  href,
  alone,
  strong,
  way,
  className,
  ...rest
}: Omit<ComponentProps<'a'>, 'href'> & { href: string; alone?: boolean; strong?: boolean; way?: boolean; prefetch?: false }) => {
  // The router only knows pages: a file, a place in this page or an endpoint is an ordinary link, never asked for ahead.
  // The assistant is a document of its own: only one that begins there may talk to Puter (proxy.ts).
  const Tag = /^(#|\/api\/|\/asistente$)|\.(xml|csv|txt)$/.test(href) ? 'a' : Link;
  return (
    <Tag {...rest} href={href} className={cx(way ? 'way' : alone ? 'action' : 'link', alone && strong && 'action-strong', className)} />
  );
};

/** Older and newer pages of a list; nothing when it fits in one. */
export const Pager = ({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) =>
  pages > 1 ? (
    <nav aria-label="Páginas" className="mt-5 flex flex-wrap items-center gap-4">
      {page > 1 && (
        <Inside rel="prev" href={href(page - 1)} alone>
          Más nuevas
          <Waiting />
        </Inside>
      )}
      <span>
        Página {page} de {pages}
      </span>
      {page < pages && (
        <Inside rel="next" href={href(page + 1)} alone>
          Más antiguas
          <Waiting />
        </Inside>
      )}
    </nav>
  ) : null;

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
      'inline-flex flex-wrap items-center gap-x-2 text-small font-bold',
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

/**
 * Every outside link says it is one, and the address stays readable for people who cannot see the page. `alone`: as in
 * `Inside`. `apart`: its target takes room above, for one that comes under a text that may end in a phone.
 */
export const Outside = ({
  href,
  lang,
  alone,
  apart,
  title,
  aside,
  children,
  className = 'link',
}: {
  href: string;
  lang?: string;
  alone?: boolean;
  apart?: boolean;
  title?: string;
  /** More to read, not where a fact comes from: neither counted nor given as a source. */
  aside?: boolean;
  children: ReactNode;
  className?: string;
}) => (
  <a
    href={href}
    lang={lang}
    title={title}
    data-aside={aside || undefined}
    rel="noopener external"
    className={cx(alone && 'outside inline-block py-2.5 text-balance', alone && (apart ? '-mb-1.5' : '-my-1.5'), className)}
  >
    {children}
  </a>
);

export const Sources = ({ sources, className }: { sources: Source[]; className?: string }) => (
  // Read aloud, they would come after every step.
  <Small muted className={className} data-unread>
    {sources.length === 1 ? 'Fuente: ' : 'Fuentes: '}
    {sources.map((source, index) => (
      <span key={source.url}>
        {index > 0 && '; '}
        <Outside href={source.url}>{source.name}</Outside>
      </span>
    ))}
  </Small>
);

/**
 * `inline` is for a number inside a sentence: the line keeps its height and the padding still gives a full-size target.
 * `strong`: the button of whoever needs to call now.
 */
export const Phone = ({
  number,
  inline,
  strong,
  yellow,
  className,
}: {
  number: string;
  inline?: boolean;
  strong?: boolean;
  yellow?: boolean;
  className?: string;
}) => (
  <a
    href={`tel:${number.replace(/\s/g, '')}`}
    className={cx(
      'font-bold',
      inline
        ? 'py-3 whitespace-nowrap link'
        : 'press lifts inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-control px-4 py-1.5 font-display',
      !inline && (strong ? 'bg-night text-cream' : yellow ? 'bg-yellow text-night' : 'bg-tint text-link'),
      className,
    )}
  >
    {!inline && (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[0.8em] shrink-0">
        <path d="M6.6 2.5 9.9 3l1.5 4.6-2.3 2a13 13 0 0 0 5.3 5.3l2-2.3 4.6 1.5.5 3.3c.1 1.9-1.4 3.6-3.3 3.6A15.7 15.7 0 0 1 3 5.8c0-1.9 1.7-3.4 3.6-3.3Z" />
      </svg>
    )}
    {number}
  </a>
);

/** Text whose amounts stay in one line: "$ 47.000" never ends one with its sign. */
export const Amounts = ({ children }: { children: string }) =>
  children.split(/(\$ \d[\d.,]*)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );

/** Text whose phone numbers can be tapped. */
export const Dialable = ({ children }: { children: string }) =>
  children
    .split(DIALLED)
    .map((part, index) => (index % 2 ? <Phone key={index} inline number={part} /> : <Amounts key={index}>{part}</Amounts>));

export const Mail = ({ address }: { address: string }) => (
  <a href={`mailto:${address}`} className="wrap-anywhere link">
    {address}
  </a>
);

export const Notice = ({ children, tone = 'status', id }: { children: ReactNode; tone?: 'status' | 'alert'; id?: string }) => (
  <p
    id={id}
    role={tone}
    className={cx('rounded-card border-2 bg-surface p-4 text-ink', tone === 'alert' ? 'border-alert font-bold' : 'border-link')}
  >
    {children}
  </p>
);

export function JsonLd({ data, nonce }: { data: object; nonce?: string }) {
  return (
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  );
}
