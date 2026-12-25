import type { ReactNode } from 'react';
import { NATIONAL_LINE } from '@/content/help';
import { EDITIONS, issuePath, type Edition } from '@/lib/newsletter';
import { Box, Bullets, Choices, Inside, Phone, Section, Small } from './ui';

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

/** Opens the contact form with the page it is about already written. */
export const Report = ({ about, alone, children }: { about: string; alone?: boolean; children: ReactNode }) => (
  <Inside href={`/contacto?sobre=${encodeURIComponent(about)}`} alone={alone}>
    {children}
  </Inside>
);
