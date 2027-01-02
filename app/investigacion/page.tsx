import { WayList } from '@/components/blocks';
import { CatalogBox, GapLinks, ThemeCounts, WorkList } from '@/components/research';
import { Filters } from '@/components/filters';
import { Box, Columns, Heading, Inside, JsonLd, Section } from '@/components/ui';
import { CONCLUSIONS } from '@/content/conclusions';
import { PLACES, placeKeys } from '@/content/practice';
import { GAPS } from '@/content/research-gaps';
import { SYNTHESES } from '@/content/syntheses';
import { staticMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { ALL_ACTIONS, placePath, PRACTICE } from '@/lib/practice';
import { RESEARCH, RECENT_FROM, recent, THEME_COUNTS, WORKS, worksAddress } from '@/lib/research';
import { catalogueData } from '@/lib/structured';
import { synthesisPath } from '@/lib/syntheses';
import { thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion');

const theses = WORKS.filter((work) => ['doctorado', 'maestria', 'tesis'].includes(work.format)).length;

const CATALOGUE = catalogueData({
  description: PAGES['/investigacion'].description,
  from: 2000,
  // Some works carry the year of an issue that has not come out yet.
  to: Math.min(Number(RESEARCH.checkedOn.slice(0, 4)), Math.max(...WORKS.map(({ year }) => year))),
  modified: RESEARCH.checkedOn,
});

export default function Research() {
  return (
    <>
      <JsonLd data={CATALOGUE} />
      <Heading path="/investigacion" title="Qué se investigó sobre salud mental en Uruguay" symbol="libro" tone="black">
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
        <Section title="Qué se puede hacer">
          <p className="max-w-text">
            Buscamos qué permite hacer cada trabajo y los juntamos en {ALL_ACTIONS.length} acciones concretas. Elegí dónde:
          </p>
          <WayList ways={placeKeys.map((place) => [placePath(place), PLACES[place].label])} />
          <Inside href={PRACTICE} alone strong>
            Ver qué se puede hacer con lo que se investigó
          </Inside>
        </Section>
        <Section title="Qué se sabe">
          <p className="max-w-text">
            Leímos juntos trabajos que se publicaron por separado. Salieron {SYNTHESES.length} conclusiones nuestras, cada una con sus
            fuentes y sus límites. Por ejemplo:
          </p>
          <WayList ways={SYNTHESES.slice(0, 4).map((synthesis) => [synthesisPath(synthesis), synthesis.title])} />
          <Inside href="/investigacion/que-se-sabe" alone strong>
            Ver qué dicen juntas las investigaciones
          </Inside>
        </Section>
        <Section title="Qué falta">
          <p className="max-w-text">
            Comparamos el catálogo con las cifras oficiales y los plazos de la Estrategia 2025-2030. Encontramos {GAPS.length} preguntas sin
            respuesta local. Estas son las que tienen una decisión más cerca:
          </p>
          <GapLinks gaps={GAPS.slice(0, 5)} />
          <p className="flex flex-wrap gap-3">
            <Inside href="/investigacion/que-falta" alone strong>
              Ver el análisis completo
            </Inside>
            <Inside href="/investigacion/cruces" alone>
              Dónde se investiga y dónde hace falta
            </Inside>
          </p>
        </Section>
        <Section title="Qué aparece al cruzar los datos">
          <p className="max-w-text">
            Pusimos juntos estudios y cifras oficiales que estaban por separado. Salieron {CONCLUSIONS.length} conclusiones que no
            encontramos publicadas, cada una con sus límites y una tesis posible. Por ejemplo:
          </p>
          <WayList ways={CONCLUSIONS.slice(0, 3).map(({ id, title }) => [`/investigacion/conclusiones#${id}`, title])} />
          <p className="flex flex-wrap gap-3">
            <Inside href="/investigacion/conclusiones" alone strong>
              Ver las conclusiones
            </Inside>
            <Inside href="/investigacion/conclusiones#temas-de-tesis" alone>
              Temas de tesis
            </Inside>
          </p>
        </Section>
        <Section title="Inteligencia artificial en salud mental">
          <p className="max-w-text">
            Leímos lo que se publicó en el mundo sobre cámaras, realidad aumentada, chatbots y avisos de riesgo. Dice qué se probó, qué no y
            cómo hacer una tesis de este tema en Uruguay.
          </p>
          <WayList
            ways={[
              ['/investigacion/ia/usos', 'Uso por uso, con sus pruebas'],
              ['/investigacion/ia/mapa', 'El mapa de lo publicado'],
              ['/investigacion/ia/tesis', 'Bibliografía y pasos para una tesis'],
              ['/investigacion/ia/esquizofrenia', 'Esquizofrenia, cámaras y voz'],
            ]}
          />
          <Inside href="/investigacion/ia" alone strong>
            Ver qué puede y qué no puede la IA
          </Inside>
        </Section>
        <Section title="Buscar un trabajo">
          <Filters
            action="/investigacion/trabajos"
            filters={{}}
            addressOf={worksAddress}
            search={{ label: 'Título, autor o revista', example: 'Esquizofrenia, liceos, Vilardebó…' }}
          />
          <Inside href="/investigacion/trabajos" alone>
            Ver todos, con filtros por edad, método y departamento
          </Inside>
        </Section>
        <Section title="Por tema">
          <p className="max-w-text">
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
