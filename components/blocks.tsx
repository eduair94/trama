import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { TalkList } from '@/content/care-sources';
import { NATIONAL_LINE, type Step } from '@/content/help';
import { cx } from './cx';
import { EDITIONS, issuePath, type Edition } from '@/lib/newsletter';
import { CHILDREN_LINE, ELDERS_LINE, WOMEN_LINE } from '@/lib/violence';
import {
  Box,
  Bullets,
  Choices,
  Details,
  Dialable,
  Entries,
  Entry,
  Inside,
  Mail,
  Outside,
  Phone,
  Row,
  Section,
  Small,
  Sources,
  TitleLink,
} from './ui';

/* Blocks with their own words that more than one page shows. */

/** The number to call from a mobile and its terms, under the big one. */
export const LineTerms = ({ children }: { children?: ReactNode }) => (
  <>
    Desde el celular, <Phone inline number={NATIONAL_LINE.mobile} />. {NATIONAL_LINE.terms}
    {children && <> {children}</>}
  </>
);

export const HelpBox = ({ className }: { className?: string }) => (
  <Box tone="yellow" title="Si este tema te toca de cerca" className={className}>
    <Phone strong number={NATIONAL_LINE.number} className="text-h2" />
    <Small>
      <LineTerms>
        <Inside href="/ayuda">Más formas de pedir ayuda</Inside>
      </LineTerms>
    </Small>
  </Box>
);

/** The two readings of a story or a process. */
export const ReadingLevel = ({ path, forPros }: { path: string; forPros: boolean }) => (
  <Choices
    label="Nivel de detalle"
    options={[
      { href: path, label: 'En claro', current: !forPros },
      { href: `${path}?para=profesionales`, label: 'Para profesionales', current: forPros },
    ]}
  />
);

export const EditionChoices = ({ day, current }: { day?: string; current: Edition }) => (
  <Choices
    label="Edición"
    options={(Object.keys(EDITIONS) as Edition[]).map((edition) => ({
      href: issuePath(edition, day),
      label: EDITIONS[edition],
      current: edition === current,
    }))}
  />
);

export const Unknowns = ({ items }: { items: string[] }) =>
  items.length > 0 && (
    <Section title="Lo que no se sabe">
      <Bullets items={items} />
    </Section>
  );

/** One right, step or procedure, with the page that says so. */
export const StepText = ({ step }: { step: Step }) => (
  <>
    <h3 className="text-h3">{step.title}</h3>
    <p className="max-w-text">
      <Dialable>{step.detail}</Dialable>
    </p>
    {step.mail && (
      <p>
        Correo: <Mail address={step.mail} />
      </p>
    )}
    <Small data-unread>
      {/* A phone at the end of the text above reaches down to here: a full-size target keeps the two apart. */}
      <Outside href={step.source.url} alone apart>
        {step.source.name}
      </Outside>
    </Small>
    {step.also && (
      <Small data-unread>
        <Outside href={step.also.url} alone>
          {step.also.name}
        </Outside>
      </Small>
    )}
    {step.more && (
      <p>
        <Inside href={step.more.href} alone>
          {step.more.label}
        </Inside>
      </p>
    )}
  </>
);

const DISC = 'flex shrink-0 items-center justify-center rounded-full bg-blue font-display font-bold text-cream';
/** Things to do in order, each with its number. `joined`: short ones of one thing, with smaller numbers on a line that ties them. */
export const Numbered = ({ items, joined }: { items: { key: string; body: ReactNode }[]; joined?: boolean }) => (
  <ol className={joined ? undefined : 'space-y-5'}>
    {items.map(({ key, body }, index) =>
      joined ? (
        <li key={key} className="group/step grid grid-cols-[min(2rem,40px)_minmax(0,1fr)] gap-3">
          <span aria-hidden="true" className="flex flex-col items-center">
            <span className={cx(DISC, 'size-[min(2rem,40px)]')}>{index + 1}</span>
            <span className="w-0.5 grow bg-line group-last/step:hidden" />
          </span>
          <div className="pt-0.5 pb-4 group-last/step:pb-0">{body}</div>
        </li>
      ) : (
        <li key={key} className="grid grid-cols-[min(2.5rem,48px)_minmax(0,1fr)] gap-3.5">
          <span aria-hidden="true" className={cx(DISC, 'size-[min(2.5rem,48px)] text-h3')}>
            {index + 1}
          </span>
          <div className="stack self-center">{body}</div>
        </li>
      ),
    )}
  </ol>
);

/** A list with its title; nothing when the list is empty. Phone numbers inside can be dialled. */
export const Part = ({
  id,
  title,
  items,
  ordered,
  children,
}: {
  id: string;
  title: string;
  items?: string[];
  ordered?: boolean;
  children?: ReactNode;
}) =>
  items?.length ? (
    <Section id={id} title={title}>
      {ordered ? (
        <Numbered
          items={items.map((text) => ({
            key: text,
            body: (
              <p className="max-w-text">
                <Dialable>{text}</Dialable>
              </p>
            ),
          }))}
        />
      ) : (
        <Bullets
          items={items.map((text) => (
            <Dialable key={text}>{text}</Dialable>
          ))}
        />
      )}
      {children}
    </Section>
  ) : null;

/** Where to go when it cannot wait. */
export const InDanger = () => (
  <>
    <p>Si hay peligro en este momento, llamá al</p>
    <Phone strong number="911" className="text-h3" />
    <p>o a la emergencia de tu prestador, o andá a la puerta de emergencia más cercana.</p>
  </>
);

/** A page that somebody in danger may open says first where to go. */
export const Emergency = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <Box title="Si es urgente" className={className}>
    <InDanger />
    {children}
  </Box>
);

/**
 * For whoever reads this beside the person who hurts them: one tap to a page that says nothing of them, without JavaScript.
 * It says what it does not do, as GOV.UK asks: https://design-system.service.gov.uk/patterns/exit-a-page-quickly/
 */
export const LeaveFast = ({ className }: { className?: string }) => (
  <div data-unread className={className}>
    <Outside href="https://www.inumet.gub.uy/" asButton>
      Salir rápido de esta página
    </Outside>
    <Small className="mt-2">Abre la página del clima. No borra el historial del navegador.</Small>
  </div>
);

/** Who to call when somebody hurts them, or hurts who they speak of. */
export const IfHurt = ({ className }: { className?: string }) => (
  <Box title="Si alguien te lastima, te amenaza o te controla" tone="yellow" className={className}>
    <InDanger />
    <LeaveFast />
    <ul className="stack">
      {[WOMEN_LINE, CHILDREN_LINE, ELDERS_LINE].map(({ name, numbers, hours }) => (
        <li key={name}>
          <strong>{name}</strong>
          <br />
          <Phone inline number={numbers[0]!} />. {hours}
        </li>
      ))}
    </ul>
  </Box>
);

export const StepList = ({ steps }: { steps: Step[] }) => (
  <ul>
    {steps.map((step) => (
      <Row key={step.title}>
        <StepText step={step} />
      </Row>
    ))}
  </ul>
);

/** What to say or ask in a visit, one list per subject. */
export const TalkLists = ({ lists }: { lists: TalkList[] }) => (
  <ul>
    {lists.map((list) => (
      <Row key={list.title}>
        <h3 className="text-h3">{list.title}</h3>
        <Bullets items={list.items} />
        <Sources sources={list.sources} />
      </Row>
    ))}
  </ul>
);

type WaysTo = readonly (readonly [href: string, name: string])[];
/** Links one under the other, each one a full row. */
export const WayList = ({ ways }: { ways: WaysTo }) => (
  <ul className="ways">
    {ways.map(([href, name]) => (
      <li key={href}>
        <Inside href={href} way>
          {name}
        </Inside>
      </li>
    ))}
  </ul>
);
/** A short menu of links, for the side column. */
export const Ways = ({ title, ways }: { title: string; ways: WaysTo }) => (
  <nav aria-label={title}>
    <Box title={title}>
      <WayList ways={ways} />
    </Box>
  </nav>
);

/** The parts of a long page, by `id`. On a phone it goes before the page, so there it is one line that opens. */
export const PageIndex = ({ sections }: { sections: Record<string, string> }) => {
  const title = 'En esta página';
  const ways = Object.entries(sections).map(([id, label]) => [`#${id}`, label] as const);
  return (
    <>
      <Details summary={title} className="md:hidden">
        <nav aria-label={title}>
          <WayList ways={ways} />
        </nav>
      </Details>
      <div className="max-md:hidden">
        <Ways title={title} ways={ways} />
      </div>
    </>
  );
};

/** Lists that are pages of their own, as links: a reader has the questions of `Filters`, and a search engine only follows links. */
export const ListLinks = ({
  summary,
  links,
  className,
}: {
  summary: string;
  links: { href: string; label: string }[];
  className?: string;
}) => (
  <Details summary={summary} className={className}>
    <ul className="flex flex-wrap gap-2">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Inside href={href} alone>
            {label}
          </Inside>
        </li>
      ))}
    </ul>
  </Details>
);

/** Other pages of the site and what each one is for. */
export const Doors = ({
  doors,
  level = 3,
  two,
  three,
  className,
}: {
  doors: readonly (readonly [href: string, name: string, detail: string])[];
  level?: 2 | 3;
  two?: boolean;
  three?: boolean;
  className?: string;
}) => (
  <Entries two={two} three={three} className={className}>
    {doors.map(([href, name, detail]) => (
      <Entry key={href}>
        <TitleLink href={href} level={level}>
          {name}
        </TitleLink>
        <p>{detail}</p>
      </Entry>
    ))}
  </Entries>
);

/** One thing a reader may need: where it is, its drawing, what it is and, in four words or so, what is there. */
export type Need = readonly [href: string, icon: LucideIcon, name: string, detail: string];
/**
 * The same doors to choose with the eyes: a drawing and few words, two in a row on a phone and four on a wide screen. Give
 * it a multiple of four. The first one is for whoever cannot wait, and has the colour of help.
 */
export const Needs = ({ needs }: { needs: readonly Need[] }) => (
  <ul className="needs">
    {needs.map(([href, Icon, name, detail], at) => (
      <Entry key={href} className="entry-need">
        <span
          className={cx(
            'flex size-[min(3rem,64px)] items-center justify-center rounded-control',
            at ? 'bg-blue text-cream' : 'bg-yellow text-night',
          )}
        >
          <Icon aria-hidden="true" className="size-[62%]" strokeWidth={2} />
        </span>
        <TitleLink href={href} level={3}>
          {name}
        </TitleLink>
        <Small muted>{detail}</Small>
      </Entry>
    ))}
  </ul>
);

/** One thing to look at: its drawing, what it is in a few words, and a sentence or two about it. */
export type Point = readonly [icon: LucideIcon, title: string, text: string];
/** Several of them on one sheet, to go through one by one. Nothing in it is pressed. Give it an even number. */
export const Points = ({ points }: { points: Point[] }) => (
  <ul className="grid grid-cols-1 gap-x-8 overflow-hidden rounded-card border border-hair bg-surface px-5 min-[40rem]:usual-letters:grid-cols-2">
    {points.map(([Icon, title, text]) => (
      <li key={title} className="-mt-px grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5 border-t border-hair py-4">
        <Icon aria-hidden="true" className="size-[min(1.5rem,32px)]" strokeWidth={2} />
        <div className="space-y-1">
          <h3 className="text-h3">{title}</h3>
          <p>{text}</p>
        </div>
      </li>
    ))}
  </ul>
);

/** Opens the contact form with the page it is about already written. */
export const Report = ({ about, alone, children }: { about: string; alone?: boolean; children: ReactNode }) => (
  <Inside href={`/contacto?sobre=${encodeURIComponent(about)}`} alone={alone}>
    {children}
  </Inside>
);

/** Beside a form that a person reads when they can. */
export const NotForHelp = () => (
  <Box tone="yellow" title="Esto no es para pedir ayuda">
    <p>
      Puede pasar un día hasta que alguien lo lea. Si necesitás hablar ahora, llamá al {NATIONAL_LINE.number}, o al {NATIONAL_LINE.mobile}{' '}
      desde el celular.
    </p>
  </Box>
);

/** Before the button of a form where somebody may tell how a centre is: what `content/inpatient.ts` can do with it. */
export const MayBeTold = () => (
  <Small>
    Si es sobre un lugar de internación, podemos contarlo en su ficha sin decir quién escribió. Si no querés, decilo en el mensaje.
  </Small>
);
