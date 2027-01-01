import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HelpBox, PageIndex, Report, Ways } from '@/components/blocks';
import { ActionList, FirmLegend } from '@/components/practice';
import { Box, Columns, Day, Details, Footnote, Heading, Inside, Section } from '@/components/ui';
import { firmnessKeys, PLACES, placeKeys, PRACTICE_CHECKED_ON } from '@/content/practice';
import { pageMetadata } from '@/lib/metadata';
import { ALL_ACTIONS, isPlace, placePath, PRACTICE } from '@/lib/practice';
import { plural } from '@/lib/text';

type Props = { params: Promise<{ lugar: string }> };
export const generateStaticParams = () => placeKeys.map((lugar) => ({ lugar }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lugar } = await params;
  return isPlace(lugar) ? pageMetadata(placePath(lugar), PLACES[lugar].search) : { title: 'No encontramos esa página' };
}

export default async function PlacePage({ params }: Props) {
  const { lugar } = await params;
  if (!isPlace(lugar)) notFound();
  const { title, detail, symbol, topics } = PLACES[lugar];
  // The firmest first in each part.
  const actions = ALL_ACTIONS.filter(({ place }) => place === lugar).sort(
    (a, b) => firmnessKeys.indexOf(a.firm) - firmnessKeys.indexOf(b.firm),
  );
  const parts = Object.entries(topics).map(([topic, label]) => ({ topic, label, own: actions.filter((action) => action.topic === topic) }));
  return (
    <>
      <Heading title={title} trail={{ section: PRACTICE, label: 'En la práctica', path: placePath(lugar) }} tone="black" symbol={symbol}>
        <p>
          {detail} {plural(actions.length, 'acción sale', 'acciones salen')} de leer juntos trabajos hechos en Uruguay. Abrí una para ver
          cómo se hace, qué tener en cuenta y en qué estudios se basa.
        </p>
      </Heading>
      <Columns
        first={
          <>
            <HelpBox />
            <PageIndex sections={Object.fromEntries(parts.map(({ topic, label, own }) => [topic, `${label} (${own.length})`]))} />
          </>
        }
        aside={
          <>
            <Box title="No es una indicación" tone="wash">
              <p>
                Nada de esta página indica un tratamiento para una persona. Si tomás una medicación, no la dejes ni la cambies por tu
                cuenta: consultá con quien te atiende.
              </p>
              <p>
                La escribió una inteligencia artificial y ningún profesional la revisó. <Inside href={PRACTICE}>Cómo la hicimos</Inside>. Si
                algo está mal, <Report about={placePath(lugar)}>avisanos</Report>.
              </p>
            </Box>
            <Ways
              title="Otros lugares"
              ways={placeKeys.filter((place) => place !== lugar).map((place) => [placePath(place), PLACES[place].label])}
            />
          </>
        }
      >
        <Details summary="Qué quiere decir la marca de cada acción">
          <FirmLegend />
        </Details>
        {parts.map(({ topic, label, own }) => (
          <Section key={topic} id={topic} title={label}>
            <ActionList actions={own} />
          </Section>
        ))}
        <Footnote>
          Acciones escritas el <Day day={PRACTICE_CHECKED_ON} long />. «No encontramos» quiere decir eso: puede haber algo que no vimos.
        </Footnote>
      </Columns>
    </>
  );
}
