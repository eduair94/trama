import type { Metadata } from 'next';
import { Filter, HelpBox, Report } from '@/components/blocks';
import { SearchForm } from '@/components/forms';
import { Box, Bullets, Columns, Details, Heading, Inside, Row, Section, Small, TitleLink } from '@/components/ui';
import { SERVICES } from '@/content/services';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import {
  addressOf,
  filtersFrom,
  findServices,
  isCrisis,
  isOwnPage,
  kindKeys,
  KINDS,
  ONLINE,
  PEOPLE,
  RUN_BY,
  unsureServices,
  WHERE,
  whereOf,
  type Filters,
  type Service,
} from '@/lib/services';
import { plural } from '@/lib/text';

const TITLE = 'Servicios de salud mental en Uruguay';
/** A list of one kind, or of one place, is a page about that. */
const titleOf = (filters: Filters) => {
  if (!isOwnPage(filters)) return TITLE;
  if (filters.tipo) return `${KINDS[filters.tipo].title} en Uruguay`;
  if (filters.gratis) return 'Servicios de salud mental gratis en Uruguay';
  return filters.donde === ONLINE ? 'Salud mental en línea en Uruguay' : `Servicios de salud mental en ${filters.donde}`;
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const filters = filtersFrom(await searchParams);
  if (!isOwnPage(filters)) return pageMetadata('/servicios', { index: !Object.keys(filters).length });
  return pageMetadata('/servicios', {
    canonical: addressOf(filters),
    title: titleOf(filters),
    description: `${filters.tipo ? `${KINDS[filters.tipo].about} ` : ''}Cómo se entra, cuánto cuesta, dónde queda y qué no dice su página: ${plural(findServices(filters).length, 'ficha', 'fichas')} con fuente.`,
  });
}

const List = ({ services }: { services: Service[] }) => (
  <ul>
    {services.map((service) => (
      <Row key={service.slug} compact>
        <TitleLink href={`/servicios/${service.slug}`} level={3} prefetch={false}>
          {service.name}
        </TitleLink>
        <p className="mt-1">{service.summary}</p>
        <Small muted>{[whereOf(service), RUN_BY[service.runBy], service.free && 'Gratis'].filter(Boolean).join('. ')}.</Small>
      </Row>
    ))}
  </ul>
);

export default async function Services({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findServices(filters);
  const unsure = unsureServices(filters);
  const chosen = Object.keys(filters).length > 0;
  return (
    <>
      <Heading title={titleOf(filters)}>
        <p>
          {isOwnPage(filters) && filters.tipo
            ? KINDS[filters.tipo].about
            : 'Dónde atenderse, rehabilitarse, encontrar un grupo o informarse.'}
        </p>
        <p className="mt-2">
          Cada ficha dice cómo se entra, cuánto cuesta, dónde queda y qué falta preguntar. Todo sale de páginas enlazadas.
        </p>
        <Small className="flex flex-wrap gap-x-6">
          <Inside href="#elegir" alone>
            Qué preguntar antes de elegir
          </Inside>
          <Inside href="/guia" alone>
            Derechos y trámites
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            {!isCrisis(filters.q) && <HelpBox />}
            <Box title="Por dónde empezar">
              <p>
                Tu mutualista o ASSE tiene que darte atención en salud mental.{' '}
                <Inside href="/ayuda#atenderte">Cómo pedirla y en cuánto tiempo</Inside>.
              </p>
              <p>
                <Inside href="/psiquiatras">Lista de psiquiatras</Inside>, con título comprobado.
              </p>
            </Box>
            <div id="elegir" className="scroll-mt-4">
              <Box title="Qué preguntar antes de elegir">
                <Bullets
                  items={[
                    '¿Está habilitado por el Ministerio de Salud Pública? ¿Pueden mostrarte la habilitación?',
                    '¿Quién dirige el tratamiento y qué profesionales trabajan ahí? ¿Con qué frecuencia te ven?',
                    '¿Cuánto cuesta por mes, qué incluye y qué se paga aparte?',
                    '¿Cómo son las visitas, las llamadas y las salidas?',
                    '¿Qué pasa si alguien se quiere ir antes?',
                    '¿Qué hacen ante una urgencia y a qué emergencia llaman?',
                    '¿Cómo coordinan con tu psiquiatra y con tu prestador?',
                  ]}
                />
                <p>
                  Si algo no está bien, <Inside href="/ayuda#reclamar">podés reclamar</Inside>.
                </p>
              </Box>
            </div>
            <Box title="Qué es esta lista" tone="wash">
              <p>No es una recomendación. Nadie paga por figurar y no probamos los servicios ni llamamos a los teléfonos.</p>
              <p>
                El Hospital Vilardebó no tiene ficha: el Ministerio pidió en diciembre de 2026 un plan para cerrarlo.{' '}
                <Inside href="/seguimiento/vilardebo">Qué se sabe del cierre</Inside>.
              </p>
              <p>No están todos. Que un lugar no figure no dice nada sobre su calidad ni su habilitación.</p>
              <p>
                <Report about="/servicios" alone>
                  Agregar, corregir o quitar un servicio
                </Report>
              </p>
            </Box>
          </>
        }
      >
        {isCrisis(filters.q) && <HelpBox className="mb-9" />}
        <Section id="buscar" title="Buscar">
          <SearchForm
            action="/servicios"
            label="Nombre, ciudad o tema"
            words={filters.q}
            keep={{ tipo: filters.tipo, donde: filters.donde, para: filters.para, gratis: filters.gratis }}
          />
          {chosen && (
            <p className="mb-5">
              <Inside href="#lista" alone strong>
                {found.length ? `Ver ${plural(found.length, 'servicio', 'servicios')}` : 'Ver el resultado'}
              </Inside>
            </p>
          )}
          <div className="space-y-5">
            <Filter
              title="Qué buscás"
              name="tipo"
              filters={filters}
              addressOf={addressOf}
              options={kindKeys.map((kind) => [kind, KINDS[kind].label])}
            />
            {/* Closed: its twenty buttons would push the results off a phone. */}
            <Details summary={`Dónde: ${filters.donde ?? 'todo el país'}`}>
              <Filter
                title="Departamento"
                name="donde"
                filters={filters}
                addressOf={addressOf}
                options={WHERE.map((name) => [name, name])}
              />
            </Details>
            <Filter title="Para quién" name="para" filters={filters} addressOf={addressOf} options={Object.entries(PEOPLE)} />
            <Filter
              title="Costo"
              name="gratis"
              filters={filters}
              addressOf={addressOf}
              options={[['si', 'Su página dice que es gratis']]}
            />
          </div>
        </Section>
        {chosen ? (
          <>
            <Section id="lista" title={found.length ? plural(found.length, 'servicio', 'servicios') : 'Ninguno con esos filtros'}>
              {found.length ? (
                <List services={found} />
              ) : (
                <p>
                  {unsure.length > 0 && 'Fijate en los de abajo: pueden servirte. '}
                  Probá con menos filtros o <Inside href="/servicios">mirá la lista completa</Inside>.
                </p>
              )}
            </Section>
            {unsure.length > 0 && (
              <Section
                id="sin-dato"
                title={plural(
                  unsure.length,
                  'servicio que no aclara si atiende a ese grupo',
                  'servicios que no aclaran si atienden a ese grupo',
                )}
              >
                <p className="mb-3">
                  Coinciden con lo demás que elegiste. Su página no lo dice, o lo dice sólo de alguno de sus lugares. Preguntá antes de ir.
                </p>
                <List services={unsure} />
              </Section>
            )}
          </>
        ) : (
          <>
            <p className="mt-9">{plural(SERVICES.length, 'servicio', 'servicios')}, por tipo y en orden alfabético.</p>
            {kindKeys.map((kind) => (
              <Section key={kind} id={kind} title={KINDS[kind].label} className="mt-9">
                <p className="mb-3">{KINDS[kind].about}</p>
                <List services={findServices({ tipo: kind })} />
              </Section>
            ))}
          </>
        )}
      </Columns>
    </>
  );
}
