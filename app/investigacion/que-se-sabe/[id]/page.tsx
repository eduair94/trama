import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HelpBox, Report, Ways } from '@/components/blocks';
import { WorkList } from '@/components/research';
import { Together } from '@/components/synthesis';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, Section } from '@/components/ui';
import { GAPS } from '@/content/research-gaps';
import { THEMES } from '@/content/research-vocabulary';
import { SYNTHESES, SYNTHESES_CHECKED_ON } from '@/content/syntheses';
import { pageMetadata } from '@/lib/metadata';
import { isDelicateTheme, themeAddress } from '@/lib/research';
import { KNOWN, synthesisById, synthesisPath, worksOf, yearsOf } from '@/lib/syntheses';
import { clip } from '@/lib/text';

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => SYNTHESES.map(({ id }) => ({ id }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const synthesis = synthesisById((await params).id);
  if (!synthesis) return { title: 'No encontramos esa conclusión' };
  return pageMetadata(synthesisPath(synthesis), { title: synthesis.title, description: clip(synthesis.so.join(' '), 165) });
}

export default async function SynthesisPage({ params }: Props) {
  const synthesis = synthesisById((await params).id);
  if (!synthesis) notFound();
  const { title, themes, shows, so, limits, use, checkedOn = SYNTHESES_CHECKED_ON } = synthesis;
  const works = worksOf(synthesis);
  const gap = GAPS.find(({ id }) => id === synthesis.gap);
  const path = synthesisPath(synthesis);
  return (
    <>
      <Heading title={title} trail={{ section: KNOWN, label: 'Qué se sabe', path }} tone="black">
        <p>
          Sale de leer juntos {works.length} trabajos, de {yearsOf(works)}. La conclusión es nuestra.
        </p>
      </Heading>
      <Columns
        first={themes.some(isDelicateTheme) ? <HelpBox /> : undefined}
        aside={
          <>
            <Box title="Qué valor tiene" tone="wash">
              <p>
                <strong>Es una lectura nuestra y no un resultado.</strong> La escribió una inteligencia artificial y ningún especialista la
                revisó. Antes de usar un dato, leelo en el trabajo original.
              </p>
              <p>
                Si conocés un trabajo que diga otra cosa, o leímos mal el tuyo, <Report about={path}>avisanos</Report>.
              </p>
            </Box>
            <Ways title="Sus temas" ways={themes.map((theme) => [themeAddress(theme), THEMES[theme].label])} />
          </>
        }
      >
        <Section title="Qué encontró cada trabajo">
          <Together shows={shows} so={so} />
        </Section>
        <Section title="Para qué sirve">
          <p className="max-w-text">{use}</p>
        </Section>
        <Section title="Por qué puede estar mal">
          <Bullets items={limits} />
        </Section>
        {gap && (
          <Section title="Qué falta saber">
            <Inside href={`/investigacion/que-falta#${gap.id}`} alone>
              {gap.title}
            </Inside>
          </Section>
        )}
        <Section title="Los trabajos">
          <WorkList works={works} bare />
        </Section>
        <Footnote>
          Trabajos leídos el <Day day={checkedOn} long />.
        </Footnote>
      </Columns>
    </>
  );
}
