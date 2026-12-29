import type { Metadata } from 'next';
import { HelpBox, Report } from '@/components/blocks';
import { Filters } from '@/components/filters';
import { Box, Bullets, Card, Columns, Day, Heading, Inside, Outside, Section, Small, Sources } from '@/components/ui';
import { CHECKED_ON } from '@/content/sites';
import { choicesOf } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { addressOf, filtersFrom, findSites, originKeys, ORIGINS, placeOf, USES, type Site } from '@/lib/sites';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  return pageMetadata('/recursos', { index: !Object.keys(filtersFrom(await searchParams)).length });
}

const Sheet = ({ site }: { site: Site }) => (
  <Card id={site.slug}>
    <h3 className="text-h3">{site.name}</h3>
    <p className="max-w-text">{site.summary}</p>
    <Small>
      <strong>Para:</strong> {site.uses.map((use) => USES[use].toLowerCase()).join(', ')}. <strong>La hace:</strong> {site.maker}.
    </Small>
    {site.note && <Small>{site.note}</Small>}
    <p className="flex flex-wrap gap-x-5 gap-y-3 font-bold wrap-anywhere">
      <Outside href={site.url} alone>
        Ir a {placeOf(site)}
      </Outside>
      {site.page && (
        <Inside href={site.page} alone>
          Ver su ficha
        </Inside>
      )}
    </p>
    {site.sources && <Sources sources={site.sources} />}
  </Card>
);

export default async function Resources({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findSites(filters);
  return (
    <>
      <Heading path="/recursos" title="Webs y recursos de salud mental">
        <p>Páginas oficiales de Uruguay y otras webs confiables para encontrar un servicio, entender un tema o seguir lo que pasa.</p>
        <p>
          Los lugares donde atenderse están en <Inside href="/servicios">Servicios</Inside>, y las apps, en{' '}
          <Inside href="/apps">Apps</Inside>.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <Box title="Las que más se parecen a Trama">
              <p>
                No encontramos otra web dedicada sólo a seguir las noticias, las normas y los compromisos sobre salud mental en Uruguay.
              </p>
              <Bullets
                items={[
                  <>
                    <Inside href="/recursos#observatorio-del-sistema-de-salud">Observatorio del Sistema de Salud</Inside>: noticias y datos
                    de Uruguay, sobre toda la salud.
                  </>,
                  <>
                    <Inside href="/recursos#mindsite-news">MindSite News</Inside>: noticias sólo de salud mental, de Estados Unidos.
                  </>,
                  <>
                    <Inside href="/recursos#som360">SOM Salud Mental 360</Inside>: información para el público, de España.
                  </>,
                ]}
              />
              <p>
                ¿Conocés otra? <Inside href="/contacto">Contanos</Inside>.
              </p>
            </Box>
            <Box title="Cómo elegimos" tone="wash">
              <p>
                Leímos cada página el <Day day={CHECKED_ON} long />. Entra una web si:
              </p>
              <Bullets
                items={['se sabe quién la hace;', 'informa y no vende tratamientos;', 'sirve para algo que se necesita desde Uruguay.']}
              />
              <p>Figurar no es una recomendación ni quiere decir que revisamos todo lo que publican. Nadie paga por estar.</p>
              <p>
                <Report about="/recursos" alone>
                  Sugerir, corregir o quitar una web
                </Report>
              </p>
            </Box>
          </>
        }
      >
        <Section id="buscar" title="Elegir">
          <Filters
            action="/recursos"
            filters={filters}
            addressOf={addressOf}
            questions={[
              { name: 'para', title: 'Para qué', none: 'Cualquier uso', groups: [{ options: choicesOf(USES) }] },
              {
                name: 'cuales',
                title: 'Cuáles',
                none: 'Todas',
                groups: [{ options: originKeys.map((value) => ({ value, label: ORIGINS[value].label })) }],
              },
            ]}
          />
        </Section>
        {!found.length && (
          <p className="mt-6">
            Ninguna con esos filtros. <Inside href="/recursos">Mirá la lista completa</Inside>.
          </p>
        )}
        {originKeys.map((origin) => {
          const sites = found.filter((site) => site.origin === origin);
          return (
            sites.length > 0 && (
              <Section key={origin} id={origin} title={ORIGINS[origin].label} className="mt-6">
                <p>{ORIGINS[origin].about}</p>
                <ul className="space-y-4">
                  {sites.map((site) => (
                    <Sheet key={site.slug} site={site} />
                  ))}
                </ul>
              </Section>
            )
          );
        })}
      </Columns>
    </>
  );
}
