import type { Metadata } from 'next';
import Link from 'next/link';
import { Box, Columns, Day, Heading, Outside, Phone } from '@/components/ui';
import { CARE_STEPS, CHECKED_ON, COMPANY, COMPLAINTS, COVERAGE, LINES, NATIONAL_LINE, YOUTH_CENTRES, type Step } from '@/content/help';

export const metadata: Metadata = {
  title: 'Pedir ayuda',
  description: `Líneas de ayuda en Uruguay, cómo atenderte en salud mental con tu prestador y cómo reclamar. Si necesitás hablar ahora: ${NATIONAL_LINE.number}.`,
  alternates: { canonical: '/ayuda' },
};

const SECTIONS = [
  ['lineas', 'Otras líneas'],
  ['atenderte', 'Cómo atenderte'],
  ['cobertura', 'Qué te corresponde'],
  ['acompanar', 'Cómo acompañar a alguien'],
  ['reclamar', 'Si no te atienden'],
] as const;
const titleOf = (id: (typeof SECTIONS)[number][0]) => SECTIONS.find(([key]) => key === id)![1];

const Body = ({ step }: { step: Step }) => (
  <>
    <h3 className="text-h3">{step.title}</h3>
    <p className="mt-1 max-w-text">{step.detail}</p>
    {step.mail && (
      <p className="mt-1">
        Correo:{' '}
        <a href={`mailto:${step.mail}`} className="wrap-anywhere link">
          {step.mail}
        </a>
      </p>
    )}
    <p className="mt-1 font-sans text-small">
      <Outside href={step.source.url}>{step.source.name}</Outside>
    </p>
  </>
);

const Steps = ({ steps, numbered }: { steps: Step[]; numbered?: boolean }) => {
  const List = numbered ? 'ol' : 'ul';
  return (
    <List className="mt-4 space-y-5">
      {steps.map((step, index) => (
        <li key={step.title} className={numbered ? 'grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3.5' : 'border-t border-hair pt-4'}>
          {numbered && (
            <span aria-hidden="true" className="flex size-10 items-center justify-center border-3 border-line font-sans text-h3 font-bold">
              {index + 1}
            </span>
          )}
          <div>
            <Body step={step} />
          </div>
        </li>
      ))}
    </List>
  );
};

const Section = ({ id, children }: { id: (typeof SECTIONS)[number][0]; children: React.ReactNode }) => (
  <section aria-labelledby={id} className="mb-12">
    <h2 id={id} className="text-h2">
      {titleOf(id)}
    </h2>
    {children}
  </section>
);

export default function Help() {
  return (
    <>
      <Heading title="Si necesitás hablar ahora" tone="yellow">
        <Phone number={NATIONAL_LINE.number} className="text-phone" />
        <p>
          Desde el celular, <Phone inline number={NATIONAL_LINE.mobile} />. {NATIONAL_LINE.terms} Atienden profesionales y podés llamar por
          vos o por otra persona.
        </p>
        <p className="mt-3 border-l-8 border-night pl-4">
          <strong>Si hay peligro en este momento</strong>, llamá al <Phone inline number="911" /> o a la emergencia de tu prestador, o andá
          a la puerta de emergencia más cercana.
        </p>
      </Heading>
      <Columns
        aside={
          <div className="space-y-8">
            <nav aria-label="En esta página">
              <Box title="En esta página">
                <ul>
                  {SECTIONS.map(([id, label]) => (
                    <li key={id}>
                      <a href={`#${id}`} className="inline-flex min-h-11 items-center font-sans link">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Box>
            </nav>
            <Box title="Qué revisamos" tone="wash">
              <p>
                Cada teléfono, plazo y dirección sale de la página oficial enlazada, leída el <Day day={CHECKED_ON} long />. No llamamos a
                los números.
              </p>
              <p>
                No encontramos un canal por texto o videollamada para personas sordas en el {NATIONAL_LINE.number}, el 0800 1920 ni el 911.
              </p>
              <p>
                <Link href="/contacto?sobre=/ayuda" className="inline-flex min-h-11 items-center link">
                  Avisar que algo cambió
                </Link>
              </p>
            </Box>
          </div>
        }
      >
        <Section id="lineas">
          <ul className="mt-4 grid gap-5 sm:grid-cols-2">
            {LINES.slice(1).map((line) => (
              <li key={line.name} className="flex flex-col border-3 border-line p-4 sm:last:odd:col-span-2">
                <h3 className="text-h3">{line.name}</h3>
                <p className="flex flex-wrap gap-x-5">
                  {line.numbers.map((number) => (
                    <Phone key={number} number={number} className="text-h3 text-link underline" />
                  ))}
                </p>
                <p className="font-sans text-small font-bold">{line.hours}</p>
                <p className="mt-2 mb-3">{line.detail}</p>
                <p className="mt-auto font-sans text-small">
                  <Outside href={line.source.url}>{line.source.name}</Outside>
                </p>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="atenderte">
          <p className="mt-2 max-w-text">
            En Uruguay, las mutualistas y ASSE tienen que dar atención en salud mental. Si es urgente, no hace falta seguir estos pasos:
            andá directo a la emergencia.
          </p>
          <Steps steps={CARE_STEPS} numbered />
          <p className="mt-6 max-w-text">
            <Link href="/psiquiatras" className="link">
              Lista de psiquiatras
            </Link>
            : dónde trabajan, en qué horarios y cuánto cuesta cuando se publica.
          </p>
          <div className="mt-6 border-3 border-line bg-wash p-5">
            <Body step={YOUTH_CENTRES} />
          </div>
        </Section>
        <Section id="cobertura">
          <Steps steps={COVERAGE} />
        </Section>
        <Section id="acompanar">
          <Steps steps={COMPANY} numbered />
        </Section>
        <Section id="reclamar">
          <Steps steps={COMPLAINTS} numbered />
        </Section>
      </Columns>
    </>
  );
}
