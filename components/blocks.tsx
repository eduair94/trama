import type { ReactNode } from 'react';
import type { TalkList } from '@/content/care-sources';
import { NATIONAL_LINE, type Step } from '@/content/help';
import { EDITIONS, issuePath, type Edition } from '@/lib/newsletter';
import { Box, Bullets, Choices, Dialable, Inside, Mail, Outside, Phone, Row, Section, Small, Sources } from './ui';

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
    <Phone number={NATIONAL_LINE.number} className="text-h2" />
    <Small>
      <LineTerms>
        <Inside plain href="/ayuda">
          Más formas de pedir ayuda
        </Inside>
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
    <Small>
      {/* A phone at the end of the text above reaches down to here: a full-size target keeps the two apart. */}
      <Outside href={step.source.url} alone>
        {step.source.name}
      </Outside>
    </Small>
    {step.more && (
      <p>
        <Inside href={step.more.href} alone strong>
          {step.more.label}
        </Inside>
      </p>
    )}
  </>
);

/** Things to do in order, each with its number. */
export const Numbered = ({ items }: { items: { key: string; body: ReactNode }[] }) => (
  <ol className="space-y-5">
    {items.map(({ key, body }, index) => (
      <li key={key} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3.5">
        <span aria-hidden="true" className="flex size-10 items-center justify-center border-3 border-line font-sans text-h3 font-bold">
          {index + 1}
        </span>
        <div className="stack self-center">{body}</div>
      </li>
    ))}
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

/** A page that somebody in danger may open says first where to go. */
export const Emergency = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <Box title="Si es urgente" className={className}>
    <p>
      Si hay peligro ahora, llamá al <Phone inline number="911" /> o a la emergencia de tu prestador, o andá a la puerta de emergencia más
      cercana.
    </p>
    {children}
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

/** The parts of a long page, by `id`. */
export const PageIndex = ({ sections }: { sections: Record<string, string> }) => (
  <nav aria-label="En esta página">
    <Box title="En esta página">
      <ul>
        {Object.entries(sections).map(([id, label]) => (
          <li key={id}>
            <Inside href={`#${id}`} alone>
              {label}
            </Inside>
          </li>
        ))}
      </ul>
    </Box>
  </nav>
);

/** One row of links per question; choosing one keeps the others. */
export const Filter = <Filters extends object, Name extends keyof Filters & string>({
  title,
  name,
  filters,
  addressOf,
  options,
}: {
  title: string;
  name: Name;
  filters: Filters;
  addressOf: (filters: Filters) => string;
  options: [string, string][];
}) => (
  <div className="stack">
    <h3 className="text-h3">{title}</h3>
    <Choices
      label={title}
      options={[['', 'Todo'], ...options].map(([value = '', label = '']) => ({
        href: addressOf({ ...filters, [name]: value }),
        label,
        current: (filters[name] ?? '') === value,
      }))}
    />
  </div>
);

/** Opens the contact form with the page it is about already written. */
export const Report = ({ about, alone, children }: { about: string; alone?: boolean; children: ReactNode }) => (
  <Inside href={`/contacto?sobre=${encodeURIComponent(about)}`} alone={alone}>
    {children}
  </Inside>
);
