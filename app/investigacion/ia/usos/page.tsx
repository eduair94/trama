import { AI_TRAIL, AiPages, TriedLegend, UseList } from '@/components/ai';
import { HelpBox, PageIndex, Report } from '@/components/blocks';
import { Box, Columns, Day, Footnote, Heading, Inside, Section } from '@/components/ui';
import { AI_CHECKED_ON, USE_GROUPS, USES, usesIn, type UseGroup } from '@/content/ai-uses';
import { allRead, EVIDENCE } from '@/lib/ai-evidence';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/investigacion/ia/usos');

const GROUPS = Object.keys(USE_GROUPS) as UseGroup[];
const SECTIONS = Object.fromEntries(GROUPS.map((group) => [group, USE_GROUPS[group].title]));

export default function Uses() {
  return (
    <>
      <Heading title="Para qué se usa la IA y cómo se probó" trail={{ ...AI_TRAIL, path: '/investigacion/ia/usos' }} tone="black">
        <p>Reunimos {USES.length} usos. Abrí cada uno para ver qué encontraron los estudios, qué no se sabe y qué podés hacer.</p>
        <p>Una inteligencia artificial escribió los textos. Ningún especialista los revisó.</p>
      </Heading>
      <Columns
        first={<PageIndex sections={SECTIONS} />}
        aside={
          <>
            <Box title="Qué dice cada marca">
              <p>La marca dice cómo se probó un uso. No dice que funcione.</p>
              <TriedLegend />
            </Box>
            <HelpBox />
            <AiPages current="/investigacion/ia/usos" />
          </>
        }
      >
        {GROUPS.map((group) => (
          <Section key={group} id={group} title={USE_GROUPS[group].title}>
            <p className="max-w-text">{USE_GROUPS[group].about}</p>
            <UseList uses={usesIn(group)} />
          </Section>
        ))}
        <Footnote>
          Leímos las fuentes el <Day day={AI_CHECKED_ON} long />. Las páginas de este tema citan {Object.keys(EVIDENCE).length}: abrimos el
          texto completo de {allRead} y sólo el resumen de las demás. Elegimos los estudios más grandes, las revisiones y los resultados en
          contra. No es una revisión sistemática. Para buscar más, está <Inside href="/investigacion/ia/estudios">el buscador</Inside>. Si
          falta algo, <Report about="/investigacion/ia/usos">avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
