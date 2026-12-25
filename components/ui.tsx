import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { longDate, shortDate } from '@/lib/dates';
import { STATUSES, type Milestone, type Source, type Status } from '@/lib/processes';
import { cx } from './cx';
import { FoldOnChoice } from './fold-on-choice';
import { Waiting } from './waiting';

export { cx };

export const Page = ({ className, ...rest }: ComponentProps<'div'>) => (
  <div {...rest} className={cx('mx-auto w-full max-w-page px-5', className)} />
);

/** The space between the band of a page and its footer. */
const BODY = 'py-8 md:py-11';
export const Body = ({ className, ...rest }: ComponentProps<'div'>) => <Page {...rest} className={cx(BODY, className)} />;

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
      {children && <div className="stack mt-3.5 max-w-text text-lead">{children}</div>}
    </Page>
  </header>
);

/** Main column and side column; one under the other on a phone. The space between their blocks is set here, not in the pages. */
export const Columns = ({ children, aside }: { children: ReactNode; aside: ReactNode }) => (
  <Body className="grid gap-9 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-14">
    <div className="min-w-0 [&>section+section]:mt-11">{children}</div>
    <div className="min-w-0 space-y-8">{aside}</div>
  </Body>
);

/** A page that is only text: how we work, privacy, accessibility. */
export const TextPage = ({ title, lead, children }: { title: string; lead: string; children: ReactNode }) => (
  <>
    <Heading title={title}>
      <p>{lead}</p>
    </Heading>
    <Body>
      <div className="prose">{children}</div>
    </Body>
  </>
);

/** A titled part of a page. With an `id` it is also a region that a screen reader lists and a link can point to. */
export const Section = ({
  id,
  title,
  level = 2,
  className,
  children,
}: {
  id?: string;
  title: string;
  level?: 2 | 3;
  className?: string;
  children: ReactNode;
}) => {
  const Title = `h${level}` as const;
  return (
    <section aria-labelledby={id} className={cx('stack', className)}>
      <Title id={id} className={level === 2 ? 'text-h2' : 'text-h3'}>
        {title}
      </Title>
      {children}
    </section>
  );
};

/** Small print: dates, sources, conditions. */
export const Small = ({ muted, className, ...rest }: ComponentProps<'p'> & { muted?: boolean }) => (
  <p {...rest} className={cx('font-sans text-small', muted && 'text-muted', className)} />
);

/** What a reader should know about the whole page, at its end. */
export const Footnote = ({ children }: { children: ReactNode }) => (
  <Small muted className="mt-8 max-w-text border-t border-hair pt-4">
    {children}
  </Small>
);

/** One entry of a list divided by thin lines. `compact` is for side columns and long directories. */
export const Row = ({ compact, className, ...rest }: ComponentProps<'li'> & { compact?: boolean }) => (
  <li {...rest} className={cx('stack border-t border-hair', compact ? 'py-3' : 'py-4', className)} />
);

/**
 * The title of something that has its own page. The padding makes the target full size and moves nothing.
 * `prefetch={false}` is for long lists: asking for every page in view holds up what the reader asks for.
 */
export const TitleLink = ({
  href,
  level = 2,
  prefetch,
  children,
}: {
  href: string;
  level?: 2 | 3;
  prefetch?: false;
  children: ReactNode;
}) => {
  const Title = `h${level}` as const;
  return (
    <Title className="text-h3">
      <Link href={href} prefetch={prefetch} className="py-2.5 hover:underline">
        {children}
      </Link>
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
  <details id={id} open={open} className={cx('border-t border-hair py-2', className)}>
    <summary className="min-h-11 py-2 font-sans font-bold">{summary}</summary>
    {children}
  </details>
);

/** A framed entry of a grid. `quiet`: there is little to say about it. */
export const Card = ({
  as: Tag = 'article',
  id,
  quiet,
  className,
  children,
}: {
  as?: 'article' | 'li';
  id?: string;
  quiet?: boolean;
  className?: string;
  children: ReactNode;
}) => (
  <Tag id={id} className={cx('flex flex-col border-3 p-5', quiet ? 'border-hair' : 'border-line', className)}>
    {children}
  </Tag>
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
      className={cx('stack border-3 border-line p-5', tone === 'wash' && 'bg-wash', tone === 'yellow' && 'bg-yellow text-night', className)}
    >
      {title && <Title className="font-sans text-h3 font-bold">{title}</Title>}
      {children}
    </section>
  );
};

const button = 'inline-flex min-h-11 items-center justify-center border-2 border-line px-4 py-2 font-sans hover:bg-wash';

export const Button = ({ className, strong, ...rest }: ComponentProps<'button'> & { strong?: boolean }) => (
  <button
    {...rest}
    className={cx(button, 'cursor-pointer', strong && 'bg-blue font-bold text-cream hover:bg-blue hover:underline', className)}
  />
);

type Option = { href: string; label: string; current: boolean };
/** Links that act as views of one page. They wrap; nothing scrolls sideways. To narrow a list, `Filter`. */
export const Choices = ({ label, options }: { label: string; options: Option[] }) => (
  <nav aria-label={label}>
    <ul className="flex flex-wrap gap-2">
      {options.map((option) => (
        <li key={option.href} className="max-w-full wrap-anywhere">
          <Link
            href={option.href}
            scroll={false}
            aria-current={option.current ? 'true' : undefined}
            className={cx(button, 'relative', option.current && 'bg-blue font-bold text-cream hover:bg-blue')}
          >
            {option.label}
            <Waiting />
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

/**
 * One question that narrows a list. On a narrow screen it is one line that says what is chosen: open, the buttons of a few
 * questions fill a phone and push the list out of sight. `long`: too many options to show them all on any screen.
 * `bare`: the only question of the page, which needs no title where its buttons are in sight.
 */
export const Filter = ({
  title,
  none = 'todo',
  options,
  long,
  bare,
}: {
  title: string;
  /** How the line reads while nothing is chosen. The first option is the one that chooses nothing. */
  none?: string;
  options: Option[];
  long?: boolean;
  bare?: boolean;
}) => {
  const chosen = options.slice(1).find((option) => option.current)?.label;
  const choices = <Choices label={title} options={options} />;
  return (
    <>
      <Details summary={`${title}: ${chosen ?? none}`} className={cx(!long && 'md:hidden')}>
        <FoldOnChoice chosen={chosen ?? ''} />
        <div className="pt-1 pb-3">{choices}</div>
      </Details>
      {!long && (
        <div className="stack max-md:hidden">
          {!bare && <h3 className="text-h3">{title}</h3>}
          {choices}
        </div>
      )}
    </>
  );
};

/**
 * A link to another page of the site. `alone`: it stands on a line of its own, so it gets a full-size target.
 * `plain`: on a coloured surface, which decides the colour.
 */
export const Inside = ({
  href,
  alone,
  strong,
  plain,
  className,
  ...rest
}: Omit<ComponentProps<'a'>, 'href'> & { href: string; alone?: boolean; strong?: boolean; plain?: boolean }) => {
  // The router only knows pages: a file or a place in this page is an ordinary link.
  const Tag = /^#|\.(xml|csv)$/.test(href) ? 'a' : Link;
  return (
    <Tag
      {...rest}
      href={href}
      className={cx(
        alone && 'inline-flex min-h-11 items-center',
        strong && 'font-sans font-bold',
        plain ? 'link-plain' : 'link',
        className,
      )}
    />
  );
};

/** Older and newer pages of a list; nothing when it fits in one. */
export const Pager = ({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) =>
  pages > 1 ? (
    <nav aria-label="Páginas" className="mt-6 flex flex-wrap items-center gap-4 border-t border-hair pt-5 font-sans">
      {page > 1 && (
        <Inside rel="prev" href={href(page - 1)} alone strong className="relative">
          Más nuevas
          <Waiting />
        </Inside>
      )}
      <span>
        Página {page} de {pages}
      </span>
      {page < pages && (
        <Inside rel="next" href={href(page + 1)} alone strong className="relative">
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
      'inline-flex flex-wrap items-center gap-x-2 font-sans text-small font-bold',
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

/** Every outside link says it is one, and the address stays readable for people who cannot see the page. `alone`: as in `Inside`. */
export const Outside = ({
  href,
  lang,
  alone,
  children,
  className = 'link',
}: {
  href: string;
  lang?: string;
  alone?: boolean;
  children: ReactNode;
  className?: string;
}) => (
  <a href={href} lang={lang} rel="noopener external" className={cx(alone && 'inline-flex min-h-11 items-center', className)}>
    {children}
  </a>
);

export const Sources = ({ sources, className }: { sources: Source[]; className?: string }) => (
  <Small muted className={className}>
    {sources.length === 1 ? 'Fuente: ' : 'Fuentes: '}
    {sources.map((source, index) => (
      <span key={source.url}>
        {index > 0 && '; '}
        <Outside href={source.url}>{source.name}</Outside>
      </span>
    ))}
  </Small>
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

/** Numbers with enough digits to be nothing but a phone. Short ones (1997, 1934) could be a year, so they stay as text, but for the emergency (911) and the poison centre (1722). */
const DIALLED = /((?:\*|\b)(?:0800 \d{4,5}|1950 \d{4}|(?:2|4)\d{3} \d{4}|09\d \d{3} \d{3})\b|\*\d{4}\b|\b911\b|\b1722\b)/;
/** Text whose phone numbers can be tapped. */
export const Dialable = ({ children }: { children: string }) =>
  children.split(DIALLED).map((part, index) => (index % 2 ? <Phone key={index} inline number={part} /> : part));

export const Mail = ({ address }: { address: string }) => (
  <a href={`mailto:${address}`} className="wrap-anywhere link">
    {address}
  </a>
);

export const Notice = ({ children, tone = 'status', id }: { children: ReactNode; tone?: 'status' | 'alert'; id?: string }) => (
  <p id={id} role={tone} className={cx('border-l-8 p-4', tone === 'alert' ? 'border-red bg-wash font-bold' : 'border-blue bg-wash')}>
    {children}
  </p>
);

export function JsonLd({ data, nonce }: { data: object; nonce?: string }) {
  return (
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  );
}
