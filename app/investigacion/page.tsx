import { CatalogBox, GapLinks, ThemeCounts, WorkList } from '@/components/research';
import { SearchForm } from '@/components/forms';
import { Box, Columns, Heading, Inside, Section } from '@/components/ui';
import { GAPS } from '@/content/research-gaps';
import { staticMetadata } from '@/lib/metadata';
import { RECENT_FROM, recent, THEME_COUNTS, WORKS } from '@/lib/research';
import { thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion');

const theses = WORKS.filter((work) => ['doctorado', 'maestria', 'tesis'].includes(work.format)).length;

export default function Research() {
  return (
    <>
      <Heading title="Qué se investigó sobre salud mental en Uruguay" tone="black">
        <p>
          {thousands(WORKS.length)} trabajos desde 2000, entre ellos {theses} tesis. {thousands(recent(WORKS).length)} son de {RECENT_FROM}{' '}
          en adelante. Los juntamos para ver qué se sabe y, sobre todo, qué falta.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <CatalogBox />
            <Box title="Usar los datos">
              <p>
                <Inside href="/investigacion/trabajos.csv" alone download>
                  Descargar el catálogo (CSV)
                </Inside>
              </p>
              <p>Trae el enlace a cada trabajo y cómo lo ordenamos, para que cualquiera pueda rehacer las cuentas.</p>
            </Box>
          </>
        }
      >
        <Section title="Qué falta">
          <p className="mb-3 max-w-text">
            Comparamos el catálogo con las cifras oficiales y los plazos de la Estrategia 2025-2030. Encontramos {GAPS.length} preguntas sin
            respuesta local. Estas son las que tienen una decisión más cerca:
          </p>
          <GapLinks gaps={GAPS.slice(0, 5)} />
          <p className="mt-3 flex flex-wrap gap-x-6">
            <Inside href="/investigacion/que-falta" alone strong>
              Ver el análisis completo
            </Inside>
            <Inside href="/investigacion/cruces" alone strong>
              Dónde se investiga y dónde hace falta
            </Inside>
          </p>
        </Section>
        <Section title="Buscar un trabajo">
          <SearchForm action="/investigacion/trabajos" label="Buscar por título, autor o revista" />
          <Inside href="/investigacion/trabajos" alone strong>
            Ver todos, con filtros por edad, método y departamento
          </Inside>
        </Section>
        <Section title="Por tema">
          <p className="mb-3 max-w-text">
            Un trabajo puede estar en más de un tema. La parte oscura de la barra es de {RECENT_FROM} en adelante.
          </p>
          <ThemeCounts rows={THEME_COUNTS} />
        </Section>
        <Section title="Lo más nuevo">
          <WorkList works={WORKS.slice(0, 6)} />
        </Section>
      </Columns>
    </>
  );
}
