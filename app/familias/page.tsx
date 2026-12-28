import { HelpBox, PageIndex, Report, StepList, TalkLists, Ways } from '@/components/blocks';
import { Box, Columns, Day, Heading, Inside, Phone, Section } from '@/components/ui';
import { CHECKED_ON } from '@/content/care-sources';
import { ASK, CRISIS, START, TALKING, TELL, WITH_PSYCHIATRIST, YOURSELF } from '@/content/families';
import { NATIONAL_LINE } from '@/content/help';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/familias');

const SECTIONS = {
  empezar: 'Por dónde empezar',
  hablar: 'Cómo hablarle',
  psiquiatra: 'Cuando hables con el psiquiatra',
  preguntar: 'Qué contar y qué preguntar',
  empeora: 'Si empeora',
  cuidarte: 'Cuidarte vos',
};

export default function Families() {
  return (
    <>
      <Heading path="/familias" title="Guía para familiares" symbol="persona">
        <p>
          Cómo acompañar a alguien con un trastorno mental, y qué hacer cuando te toca hablar con su psiquiatra. También sirve si es tu
          pareja, tu amiga o alguien a quien cuidás.
        </p>
      </Heading>
      <Columns
        first={
          <>
            <PageIndex sections={SECTIONS} />
            <HelpBox />
          </>
        }
        aside={
          <>
            <Box title="Qué es esta guía" tone="wash">
              <p>
                Resume leyes uruguayas y guías de organismos de salud de Estados Unidos y el Reino Unido, leídas el{' '}
                <Day day={CHECKED_ON} long />. No la revisó un profesional de la salud y no reemplaza lo que te diga el equipo que atiende a
                tu familiar.
              </p>
              <p>
                <Report about="/familias" alone>
                  Avisar un error o sugerir algo
                </Report>
              </p>
            </Box>
            <Ways
              title="También puede servirte"
              ways={[
                ['/que-hacer', 'Qué hacer en una crisis, paso a paso'],
                ['/consulta', 'Guía para quien va a la consulta'],
                ['/guia#familia', 'Internación, grupos gratis y ayuda del BPS'],
                ['/guia#persona', 'Licencias, pensiones e historia clínica'],
                ['/servicios?tipo=apoyo', 'Grupos y asociaciones de familias'],
                ['/apps', 'Apps de salud mental'],
              ]}
            />
          </>
        }
      >
        <Section id="empezar" title={SECTIONS.empezar}>
          <StepList steps={START} />
        </Section>
        <Section id="hablar" title={SECTIONS.hablar}>
          <p className="max-w-text">
            Para empezar una charla difícil, mirá <Inside href="/ayuda#acompanar">cómo acompañar a alguien</Inside>. Acá, tres situaciones
            que se repiten.
          </p>
          <StepList steps={TALKING} />
        </Section>
        <Section id="psiquiatra" title={SECTIONS.psiquiatra}>
          <StepList steps={WITH_PSYCHIATRIST} />
        </Section>
        <Section id="preguntar" title={SECTIONS.preguntar}>
          <p className="max-w-text">
            No hace falta decir ni preguntar todo. Elegí lo que más te importa y llevalo escrito. Las listas las armamos con las fuentes que
            figuran en cada una.
          </p>
          <TalkLists lists={[TELL, ...ASK]} />
        </Section>
        <Section id="empeora" title={SECTIONS.empeora}>
          <p className="max-w-text">
            <strong>Si hay peligro ahora</strong>, no la dejes sola. Llamá al <Phone inline number="911" /> o a la emergencia de su
            prestador. Para orientarte, <Phone inline number={NATIONAL_LINE.number} />: podés llamar por otra persona.
          </p>
          <p>
            <Inside href="/que-hacer" alone>
              Qué hacer según lo que está pasando
            </Inside>
          </p>
          <StepList steps={CRISIS} />
          <p className="max-w-text">
            Si no acepta ayuda y corre riesgo, hay reglas para internarla sin su acuerdo:{' '}
            <Inside href="/guia#familia">qué dice la ley</Inside>.
          </p>
        </Section>
        <Section id="cuidarte" title={SECTIONS.cuidarte}>
          <StepList steps={YOURSELF} />
          <p className="max-w-text">
            Hay <Inside href="/servicios?tipo=apoyo">grupos para familias</Inside> y{' '}
            <Inside href="/guia#familia">grupos gratis en tu prestador</Inside>.
          </p>
        </Section>
      </Columns>
    </>
  );
}
