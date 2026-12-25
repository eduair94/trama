import { LineTerms, Report } from '@/components/blocks';
import { Box, Card, Columns, Day, Heading, Inside, Outside, Phone, Row, Section, Small } from '@/components/ui';
import { CARE_STEPS, CHECKED_ON, COMPANY, COMPLAINTS, COVERAGE, LINES, NATIONAL_LINE, YOUTH_CENTRES, type Step } from '@/content/help';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/ayuda');

const SECTIONS = {
  lineas: 'Otras líneas',
  atenderte: 'Cómo atenderte',
  cobertura: 'Qué te corresponde',
  acompanar: 'Cómo acompañar a alguien',
  reclamar: 'Si no te atienden',
};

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
    <Small className="mt-1">
      <Outside href={step.source.url}>{step.source.name}</Outside>
    </Small>
  </>
);

const Steps = ({ steps }: { steps: Step[] }) => (
  <ol className="mt-4 space-y-5">
    {steps.map((step, index) => (
      <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3.5">
        <span aria-hidden="true" className="flex size-10 items-center justify-center border-3 border-line font-sans text-h3 font-bold">
          {index + 1}
        </span>
        <div>
          <Body step={step} />
        </div>
      </li>
    ))}
  </ol>
);

/** A part of the page that the index on the side points to. */
const Part = ({ id, children }: { id: keyof typeof SECTIONS; children: React.ReactNode }) => (
  <Section id={id} title={SECTIONS[id]}>
    {children}
  </Section>
);

export default function Help() {
  return (
    <>
      <Heading title="Si necesitás hablar ahora" tone="yellow">
        <Phone number={NATIONAL_LINE.number} className="text-phone" />
        <p>
          <LineTerms>Atienden profesionales y podés llamar por vos o por otra persona.</LineTerms>
        </p>
        <p className="mt-3 border-l-8 border-night pl-4">
          <strong>Si hay peligro en este momento</strong>, llamá al <Phone inline number="911" /> o a la emergencia de tu prestador, o andá
          a la puerta de emergencia más cercana.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <nav aria-label="En esta página">
              <Box title="En esta página">
                <ul>
                  {Object.entries(SECTIONS).map(([id, label]) => (
                    <li key={id}>
                      <Inside href={`#${id}`} alone>
                        {label}
                      </Inside>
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
                <Report about="/ayuda" alone>
                  Avisar que algo cambió
                </Report>
              </p>
            </Box>
          </>
        }
      >
        <Part id="lineas">
          <ul className="grid gap-5 sm:grid-cols-2">
            {LINES.slice(1).map((line) => (
              <Card as="li" key={line.name} className="sm:last:odd:col-span-2">
                <h3 className="text-h3">{line.name}</h3>
                <p className="flex flex-wrap gap-x-5">
                  {line.numbers.map((number) => (
                    <Phone key={number} number={number} className="text-h3 text-link underline" />
                  ))}
                </p>
                <Small className="font-bold">{line.hours}</Small>
                <p className="mt-2 mb-3">{line.detail}</p>
                <Small className="mt-auto">
                  <Outside href={line.source.url}>{line.source.name}</Outside>
                </Small>
              </Card>
            ))}
          </ul>
        </Part>
        <Part id="atenderte">
          <p className="max-w-text">
            En Uruguay, las mutualistas y ASSE tienen que dar atención en salud mental. Si es urgente, no hace falta seguir estos pasos:
            andá directo a la emergencia.
          </p>
          <Steps steps={CARE_STEPS} />
          <p className="mt-6 max-w-text">
            <Inside href="/psiquiatras">Lista de psiquiatras</Inside>: dónde trabajan, en qué horarios y cuánto cuesta cuando se publica.
          </p>
          <Box tone="wash" className="mt-6">
            <div>
              <Body step={YOUTH_CENTRES} />
            </div>
          </Box>
        </Part>
        <Part id="cobertura">
          <ul>
            {COVERAGE.map((step) => (
              <Row key={step.title}>
                <Body step={step} />
              </Row>
            ))}
          </ul>
        </Part>
        <Part id="acompanar">
          <Steps steps={COMPANY} />
        </Part>
        <Part id="reclamar">
          <Steps steps={COMPLAINTS} />
        </Part>
      </Columns>
    </>
  );
}
