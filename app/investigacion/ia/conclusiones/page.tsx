import { AI_TRAIL, AiPages, MapBox } from '@/components/ai';
import { HelpBox, PageIndex, Report } from '@/components/blocks';
import { Hypothesis } from '@/components/hypothesis';
import { Box, Columns, Day, Footnote, Heading, Inside, Outside } from '@/components/ui';
import { AI_CONCLUSIONS } from '@/content/ai-conclusions';
import { AI_CHECKED_ON } from '@/content/ai-uses';
import { sourcesOf } from '@/lib/ai-evidence';
import { staticMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = staticMetadata('/investigacion/ia/conclusiones');

export default function AiConclusions() {
  return (
    <>
      <Heading title="Lo que aparece al cruzar los estudios" trail={{ ...AI_TRAIL, path: '/investigacion/ia/conclusiones' }} tone="black">
        <p>
          Leímos juntos estudios que estaban por separado. Salieron {AI_CONCLUSIONS.length} hipótesis. De cada una decimos qué estaba
          publicado, por qué puede estar mal y qué estudio la probaría.
        </p>
        <p>Las escribió una inteligencia artificial. Ningún especialista las revisó.</p>
      </Heading>
      <Columns
        first={<PageIndex sections={Object.fromEntries(AI_CONCLUSIONS.map(({ id, title }) => [id, title]))} />}
        aside={
          <>
            <HelpBox />
            <Box title="Son hipótesis, no resultados" tone="wash">
              <p>
                <strong>«No encontramos» no es «no existe».</strong> Buscamos en PubMed, Europe PMC, OpenAlex y la web. Las búsquedas de
                antecedentes fueron cortas. Si ya está publicado, <Report about="/investigacion/ia/conclusiones">avisanos</Report> y lo
                ponemos.
              </p>
            </Box>
            <MapBox>
              <p>
                Las cuentas están en <Outside href={`${SITE.repo}/blob/main/lib/ai-studies.ts`}>un archivo público</Outside>.
              </p>
            </MapBox>
            <AiPages current="/investigacion/ia/conclusiones" />
          </>
        }
      >
        {AI_CONCLUSIONS.map(({ from, known, ...conclusion }) => (
          <Hypothesis
            key={conclusion.id}
            {...conclusion}
            sources={sourcesOf(from)}
            known={{ text: known.text, sources: sourcesOf(known.from) }}
          />
        ))}
        <Footnote>
          Búsquedas del <Day day={AI_CHECKED_ON} long />. Las cifras propias se calculan con{' '}
          <Inside href="/investigacion/ia/mapa">el mapa de estudios</Inside>. Los temas de tesis para Uruguay están en{' '}
          <Inside href="/investigacion/conclusiones#temas-de-tesis">otra página</Inside>.
        </Footnote>
      </Columns>
    </>
  );
}
