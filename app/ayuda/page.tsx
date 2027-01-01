import { Doors, InDanger, LineTerms, Numbered, PageIndex, Report, StepList, StepText } from '@/components/blocks';
import { Box, Card, Columns, Day, Details, Dialable, Heading, Outside, Phone, Section, Small, Sources } from '@/components/ui';
import {
  CARE_STEPS,
  CHECKED_ON,
  COMPANY,
  COMPLAINTS,
  COVERAGE,
  EMERGENCY_APP,
  LINES,
  NATIONAL_LINE,
  THE_CALL,
  YOUTH_CENTRES,
  type Step,
} from '@/content/help';
import { staticMetadata } from '@/lib/metadata';
import type { Source } from '@/lib/processes';

export const metadata = staticMetadata('/ayuda');

const SECTIONS = {
  lineas: 'Otras líneas',
  atenderte: 'Cómo atenderte',
  cobertura: 'Qué te corresponde',
  acompanar: 'Cómo acompañar a alguien',
  reclamar: 'Si no te atienden',
};

const DOORS = [
  ['/consulta', 'Tu consulta con el psiquiatra', 'Qué esperar, qué contarle y qué preguntarle.'],
  ['/psiquiatras', 'Lista de psiquiatras', 'Dónde trabajan, en qué horarios y cuánto cuesta cuando se publica.'],
  ['/servicios', 'Servicios de salud mental', 'Rehabilitación, clínicas, atención pública, psicoterapia y grupos.'],
  ['/guia', 'Derechos y trámites', 'Internación, historia clínica, licencias, pensiones y recetas.'],
  ['/adicciones', 'Adicciones', 'Por dónde empezar en cada tema, grupos y recursos.'],
  ['/trastornos', 'Trastornos', 'Por dónde empezar en cada tema, grupos y recursos.'],
  ['/beneficios', 'Beneficios', 'Boletos, subsidios, pensiones y cómo empezar el trámite con tu psiquiatra.'],
] as const;

const Steps = ({ steps }: { steps: Step[] }) => (
  <div className="mt-4">
    <Numbered items={steps.map((step) => ({ key: step.title, body: <StepText step={step} /> }))} />
  </div>
);

/** A question about a call, closed until somebody wants the answer: the numbers stay in sight. */
const Explained = ({ title, steps, sources }: { title: string; steps: string[]; sources: Source[] }) => (
  <Details summary={title}>
    <div className="stack">
      {steps.map((step) => (
        <p key={step}>{step}</p>
      ))}
      <Sources sources={sources} />
    </div>
  </Details>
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
      <Heading path="/ayuda" title="Si necesitás hablar ahora" tone="yellow">
        <Phone number={NATIONAL_LINE.number} className="text-phone" strong />
        <p>
          <LineTerms>Atienden profesionales y podés llamar por vos o por otra persona.</LineTerms>
        </p>
        <Explained {...THE_CALL} />
        <Box tone="yellow" className="mt-5 border-2 border-night text-body">
          <InDanger />
          <Explained {...EMERGENCY_APP} />
        </Box>
      </Heading>
      <Columns
        first={<PageIndex sections={SECTIONS} />}
        aside={
          <>
            <Box title="Qué revisamos" tone="wash">
              <p>
                Cada teléfono, plazo y dirección sale de la página oficial enlazada, leída el <Day day={CHECKED_ON} long />. No llamamos a
                los números.
              </p>
              <p>
                Revisamos la información de la app del 911 el <Day day={EMERGENCY_APP.checkedOn} long />. No encontramos un canal por texto
                o videollamada para personas sordas en el {NATIONAL_LINE.number} ni en el 0800 1920.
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
          <ul className="tiles">
            {LINES.slice(1).map((line) => (
              <Card key={line.name}>
                <h3 className="text-h3">{line.name}</h3>
                <p className="flex flex-wrap gap-3">
                  {line.numbers.map((number, index) => (
                    // The dark one is the one to call at any hour.
                    <Phone key={number} number={number} strong={!index && line.hours.startsWith('Las 24 horas')} className="text-h3" />
                  ))}
                </p>
                <Small className="font-bold">{line.hours}</Small>
                <p className="mb-3">
                  <Dialable>{line.detail}</Dialable>
                </p>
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
          <Doors two doors={DOORS} className="mt-5" />
          <Box tone="wash" className="mt-5">
            <StepText step={YOUTH_CENTRES} />
          </Box>
        </Part>
        <Part id="cobertura">
          <StepList steps={COVERAGE} />
        </Part>
        <Part id="acompanar">
          <Steps steps={COMPANY} />
          <Doors
            className="mt-5"
            doors={[
              ['/que-hacer', 'Qué hacer en una crisis', 'Enojo, ideas de morir, consumo, voces: paso a paso, y por qué sirve cada paso.'],
              ['/familias', 'Guía para familiares', 'Cómo acompañar un trastorno mental y cómo hablar con su psiquiatra.'],
            ]}
          />
        </Part>
        <Part id="reclamar">
          <Steps steps={COMPLAINTS} />
        </Part>
      </Columns>
    </>
  );
}
