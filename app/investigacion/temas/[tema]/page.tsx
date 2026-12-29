import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HelpBox, WayList } from '@/components/blocks';
import { CatalogBox, GapLinks, WorkList } from '@/components/research';
import { NotAdvice } from '@/components/story';
import { Bullets, Columns, Heading, Inside, Section, Small } from '@/components/ui';
import { AGES, METHODS, THEMES } from '@/content/research-vocabulary';
import { GAPS } from '@/content/research-gaps';
import { pageMetadata } from '@/lib/metadata';
import { findWorks, isDelicateTheme, isTheme, RECENT_FROM, recent, tally, themeAddress, worksAddress } from '@/lib/research';
import { synthesesAbout, synthesisPath } from '@/lib/syntheses';
import { plural } from '@/lib/text';

type Props = { params: Promise<{ tema: string }> };
export const generateStaticParams = () => Object.keys(THEMES).map((tema) => ({ tema }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tema } = await params;
  if (!isTheme(tema)) return { title: 'No encontramos ese tema' };
  return pageMetadata(themeAddress(tema), {
    title: `${THEMES[tema].label}: investigación en Uruguay`,
    description: `${plural(findWorks({ tema }).length, 'trabajo', 'trabajos')} sobre Uruguay. ${THEMES[tema].covers} Con enlace a cada uno.`,
  });
}

const SHOWN = 12;
const list = (counts: [string, number][], names: Record<string, string>) => counts.map(([key, count]) => `${names[key]}: ${count}`);

export default async function ThemePage({ params }: Props) {
  const { tema } = await params;
  if (!isTheme(tema)) notFound();
  const works = findWorks({ tema });
  const local = works.filter((work) => !work.shared);
  const gaps = GAPS.filter((gap) => (gap.themes as string[]).includes(tema));
  const together = synthesesAbout(tema);
  const { label, covers } = THEMES[tema];
  const treats = ['medicacion', 'otros-tratamientos', 'psicoterapia'].includes(tema);
  return (
    <>
      <Heading title={label} trail={{ section: '/investigacion', label: 'Investigación', path: themeAddress(tema) }} tone="black">
        <p>
          {covers} {plural(works.length, 'trabajo', 'trabajos')} sobre Uruguay desde 2000; {recent(works).length} de {RECENT_FROM} en
          adelante.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            {isDelicateTheme(tema) && <HelpBox />}
            {treats && <NotAdvice />}
            <Section title="Cómo se estudió">
              <Bullets
                items={list(
                  tally(works, (work) => work.methods),
                  METHODS,
                )}
              />
              {works.length > local.length && (
                <Small muted>
                  {plural(works.length - local.length, 'trabajo estudió', 'trabajos estudiaron')} varios países a la vez, y Uruguay es uno
                  de ellos.
                </Small>
              )}
            </Section>
            <Section title="En qué edades">
              <Bullets
                items={list(
                  tally(works, (work) => work.ages),
                  AGES,
                )}
              />
              <Small muted>
                Sólo cuando el resumen lo dice:{' '}
                {plural(works.filter((work) => !work.ages.length).length, 'trabajo no la nombra', 'trabajos no la nombran')}.
              </Small>
            </Section>
            <CatalogBox />
          </>
        }
      >
        {together.length > 0 && (
          <Section title="Qué dicen juntos los trabajos">
            <WayList ways={together.map((synthesis) => [synthesisPath(synthesis), synthesis.title])} />
          </Section>
        )}
        {gaps.length > 0 && (
          <Section title="Qué falta en este tema">
            <GapLinks gaps={gaps} />
          </Section>
        )}
        <Section title={works.length > SHOWN ? 'Los más nuevos' : 'Los trabajos'}>
          <WorkList works={works.slice(0, SHOWN)} bare />
          {works.length > SHOWN && (
            <Inside href={worksAddress({ tema })} alone strong>
              Ver los {works.length}
            </Inside>
          )}
        </Section>
      </Columns>
    </>
  );
}
