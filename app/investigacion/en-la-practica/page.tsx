import { Doors, HelpBox, Report, WayList } from '@/components/blocks';
import { FirmMark } from '@/components/practice';
import { Box, Columns, Day, Footnote, Heading, Inside, Section } from '@/components/ui';
import { FIRMNESS, firmnessKeys, NO_ACTION, PLACES, placeKeys, PRACTICE_CHECKED_ON } from '@/content/practice';
import { staticMetadata } from '@/lib/metadata';
import { actionPath, ALL_ACTIONS, LEADING, placePath, PRACTICE, REASONS } from '@/lib/practice';
import { WORKS, worksAddress } from '@/lib/research';
import { plural, thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion/en-la-practica');

const inPlace = (place: string) => ALL_ACTIONS.filter((action) => action.place === place);
const compared = ALL_ACTIONS.filter(({ firm }) => firm === 'comparado');

export default function Practice() {
  return (
    <>
      <Heading
        title="Qué se puede hacer con lo que se investigó"
        trail={{ section: '/investigacion', label: 'Investigación', path: PRACTICE }}
        tone="black"
        symbol="llave"
      >
        <p>
          Leímos los {thousands(WORKS.length)} trabajos del catálogo y buscamos qué permite hacer cada uno. Al juntarlos salieron{' '}
          {ALL_ACTIONS.length} acciones, con sus pasos, sus límites y los trabajos que las sostienen.
        </p>
      </Heading>
      <Columns
        first={<HelpBox />}
        aside={
          <>
            <Box title="Qué valor tiene" tone="wash">
              <p>
                <strong>Son ideas para actuar, no indicaciones para una persona.</strong> Un tratamiento se decide con quien te atiende.
              </p>
              <p>
                Las escribió una inteligencia artificial a partir de la página de cada trabajo. Un programa comprobó las cifras y una
                segunda lectura comparó cada frase con los trabajos que cita. Ningún profesional las revisó.
              </p>
              <p>
                Si algo está mal, o probaste una de estas acciones, <Report about={PRACTICE}>avisanos</Report>.
              </p>
            </Box>
            <Box title="Qué tan firme es cada una">
              <p>
                Que muchos trabajos digan lo mismo no alcanza. Lo que más pesa es que alguien lo haya hecho en Uruguay y lo haya comparado.
              </p>
              <dl className="space-y-3">
                {firmnessKeys.map((firm) => (
                  <div key={firm}>
                    <dt>
                      <FirmMark firm={firm} />
                    </dt>
                    <dd>
                      {FIRMNESS[firm].means} Son {ALL_ACTIONS.filter((action) => action.firm === firm).length} de {ALL_ACTIONS.length}.
                    </dd>
                  </div>
                ))}
              </dl>
            </Box>
            <Box title="Seguir leyendo">
              <p>
                <Inside href="/investigacion/que-se-sabe" alone>
                  Qué dicen juntos los trabajos
                </Inside>
              </p>
              <p>
                <Inside href="/investigacion/que-falta" alone>
                  Qué falta saber
                </Inside>
              </p>
            </Box>
          </>
        }
      >
        <Section title="¿Dónde podés hacer algo?">
          <Doors
            two
            doors={placeKeys.map(
              (place) =>
                [
                  placePath(place),
                  PLACES[place].label,
                  `${PLACES[place].detail} ${plural(inPlace(place).length, 'acción', 'acciones')}.`,
                ] as const,
            )}
          />
        </Section>
        <Section title="Las que se probaron acá con comparación">
          <WayList ways={compared.map((action) => [actionPath(action), action.title])} />
        </Section>
        <Section title="Los trabajos que no llevan a una acción">
          <p className="max-w-text">
            {thousands(LEADING)} de los {thousands(WORKS.length)} trabajos llevan a una acción o más. La página de cada uno dice a cuáles.
            De los demás decimos por qué no.
          </p>
          <WayList
            ways={REASONS.map(({ key, count }) => [
              worksAddress({ accion: key }),
              `${NO_ACTION[key].label}: ${plural(count, 'trabajo', 'trabajos')}`,
            ])}
          />
        </Section>
        <Footnote>
          Acciones escritas el <Day day={PRACTICE_CHECKED_ON} long />. Cada mes se leen los trabajos nuevos y se suman a la acción que les
          corresponde.
        </Footnote>
      </Columns>
    </>
  );
}
