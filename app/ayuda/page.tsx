import { LineTerms, Numbered, PageIndex, Report, StepList, StepText } from '@/components/blocks';
import { Box, Card, Columns, Day, Heading, Inside, Outside, Phone, Section, Small } from '@/components/ui';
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

const Steps = ({ steps }: { steps: Step[] }) => (
  <div className="mt-4">
    <Numbered items={steps.map((step) => ({ key: step.title, body: <StepText step={step} /> }))} />
  </div>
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
            <PageIndex sections={SECTIONS} />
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
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {LINES.slice(1).map((line) => (
              <Card as="li" key={line.name} className="stack sm:last:odd:col-span-2">
                <h3 className="text-h3">{line.name}</h3>
                <p className="flex flex-wrap gap-x-5">
                  {line.numbers.map((number) => (
                    <Phone key={number} number={number} className="text-h3 text-link underline" />
                  ))}
                </p>
                <Small className="font-bold">{line.hours}</Small>
                <p className="mb-3">{line.detail}</p>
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
            <Inside href="/consulta">Tu consulta con el psiquiatra</Inside>: qué esperar, qué contarle y qué preguntarle.
          </p>
          <p className="max-w-text">
            <Inside href="/psiquiatras">Lista de psiquiatras</Inside>: dónde trabajan, en qué horarios y cuánto cuesta cuando se publica.
          </p>
          <p className="max-w-text">
            <Inside href="/servicios">Servicios de salud mental</Inside>: rehabilitación, clínicas, atención pública, psicoterapia y grupos.
          </p>
          <p className="max-w-text">
            <Inside href="/guia">Derechos y trámites</Inside>: internación, historia clínica, licencias, pensiones y recetas.
          </p>
          <p className="max-w-text">
            <Inside href="/adicciones">Adicciones</Inside> y <Inside href="/trastornos">trastornos</Inside>: por dónde empezar en cada tema,
            grupos y recursos.
          </p>
          <p className="max-w-text">
            <Inside href="/beneficios">Beneficios</Inside>: boletos, subsidios, pensiones y cómo empezar el trámite con tu psiquiatra.
          </p>
          <Box tone="wash" className="mt-6">
            <StepText step={YOUTH_CENTRES} />
          </Box>
        </Part>
        <Part id="cobertura">
          <StepList steps={COVERAGE} />
        </Part>
        <Part id="acompanar">
          <Steps steps={COMPANY} />
          <p className="mt-6 max-w-text">
            <Inside href="/familias">Guía para familiares</Inside>: cómo acompañar un trastorno mental y cómo hablar con su psiquiatra.
          </p>
        </Part>
        <Part id="reclamar">
          <Steps steps={COMPLAINTS} />
        </Part>
      </Columns>
    </>
  );
}
