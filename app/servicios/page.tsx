import type { Metadata } from 'next';
import { HelpBox, Report, WayList } from '@/components/blocks';
import { Filters as Narrow } from '@/components/filters';
import { ServiceList } from '@/components/service';
import { Box, Bullets, Columns, Details, Heading, Inside, Section, Small } from '@/components/ui';
import { SERVICES } from '@/content/services';
import { choicesOf, lone, namesOf } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import {
  addressOf,
  FILTER_PAGES,
  filtersFrom,
  findServices,
  isCrisis,
  isOwnPage,
  kindKeys,
  KINDS,
  ONLINE,
  PEOPLE,
  unsureServices,
  WHERE,
  type Filters,
} from '@/lib/services';
import { plural } from '@/lib/text';

const TITLE = 'Servicios de salud mental en Uruguay';
/** A list of one kind, or of one place, is a page about that. */
const titleOf = (filters: Filters) => {
  if (!isOwnPage(filters)) return TITLE;
  const kind = lone(filters.tipo);
  if (kind) return `${KINDS[kind].title} en Uruguay`;
  if (filters.gratis) return 'Servicios de salud mental gratis en Uruguay';
  return filters.donde === ONLINE ? 'Salud mental en línea en Uruguay' : `Servicios de salud mental en ${filters.donde}`;
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const filters = filtersFrom(await searchParams);
  if (!isOwnPage(filters)) return pageMetadata('/servicios', { index: !Object.keys(filters).length });
  const kind = lone(filters.tipo);
  return pageMetadata('/servicios', {
    canonical: addressOf(filters),
    title: titleOf(filters),
    description: `${kind ? `${KINDS[kind].about} ` : ''}Cómo se entra, cuánto cuesta, dónde queda y qué no dice su página: ${plural(findServices(filters).length, 'ficha', 'fichas')} con fuente.`,
  });
}

/** All of them together made a page of forty screens: some of each kind, and the way to the rest. */
const SHOWN = 4;
const SomeOf = ({ kind }: { kind: (typeof kindKeys)[number] }) => {
  const all = findServices({ tipo: kind });
  // One left over is shown too: a button for it would take the same room.
  const some = all.length > SHOWN + 1 ? all.slice(0, SHOWN) : all;
  return (
    <>
      <ServiceList services={some} />
      {some.length < all.length && (
        <p className="mt-4">
          <Inside href={addressOf({ tipo: kind })} alone strong>
            Ver los {all.length}
          </Inside>
        </p>
      )}
    </>
  );
};

export default async function Services({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findServices(filters);
  const unsure = unsureServices(filters);
  const chosen = Object.keys(filters).length > 0;
  const kind = isOwnPage(filters) ? lone(filters.tipo) : undefined;
  /** Before everything on a phone, until a list has been asked for: then the list goes first. */
  const start = (
    <Box title="Por dónde empezar">
      <p>Tu mutualista o ASSE tiene que darte atención en salud mental.</p>
      <WayList
        ways={[
          ['/ayuda#atenderte', 'Cómo pedirla y en cuánto tiempo'],
          ['/psiquiatras', 'Lista de psiquiatras, con título comprobado'],
          ['/recursos', 'Webs oficiales y otras para informarse'],
        ]}
      />
    </Box>
  );
  return (
    <>
      <Heading title={titleOf(filters)} symbol="casa">
        <p>{kind ? KINDS[kind].about : 'Dónde atenderse, rehabilitarse, encontrar un grupo o informarse.'}</p>
        <p>Cada ficha dice cómo se entra, cuánto cuesta, dónde queda y qué falta preguntar. Todo sale de páginas enlazadas.</p>
        <Small className="flex flex-wrap gap-3">
          <Inside href="#elegir" alone>
            Qué preguntar antes de elegir
          </Inside>
          <Inside href="/guia" alone>
            Derechos y trámites
          </Inside>
        </Small>
      </Heading>
      <Columns
        first={!chosen && start}
        aside={
          <>
            {!isCrisis(filters.q) && <HelpBox />}
            {chosen && start}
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
          <Narrow
            action="/servicios"
            filters={filters}
            addressOf={addressOf}
            search="Nombre, ciudad o tema"
            questions={[
              {
                name: 'tipo',
                title: 'Qué buscás',
                none: 'Todos los tipos',
                groups: [{ options: kindKeys.map((value) => ({ value, label: KINDS[value].label })) }],
              },
              { name: 'donde', title: 'Dónde', none: 'Todo el país', groups: [{ options: namesOf(WHERE) }] },
              { name: 'para', title: 'Para quién', none: 'Cualquier persona', groups: [{ options: choicesOf(PEOPLE) }] },
            ]}
            toggles={[{ name: 'gratis', value: 'si', title: 'Costo', label: 'Su página dice que es gratis' }]}
          />
        </Section>
        {chosen ? (
          <>
            <Section id="lista" title={found.length ? plural(found.length, 'servicio', 'servicios') : 'Ninguno con esos filtros'}>
              {found.length ? (
                <ServiceList services={found} />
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
                <p>
                  Coinciden con lo demás que elegiste. Su página no lo dice, o lo dice sólo de alguno de sus lugares. Preguntá antes de ir.
                </p>
                <ServiceList services={unsure} />
              </Section>
            )}
          </>
        ) : (
          <>
            <p className="mt-6">{plural(SERVICES.length, 'servicio', 'servicios')}, por tipo y en orden alfabético.</p>
            <Details summary="Por departamento" className="mt-4">
              <ul className="flex flex-wrap gap-2">
                {FILTER_PAGES.map(({ donde }) => lone(donde)).map(
                  (place) =>
                    place && (
                      <li key={place}>
                        <Inside href={addressOf({ donde: place })} alone>
                          {place}
                        </Inside>
                      </li>
                    ),
                )}
              </ul>
            </Details>
            {kindKeys.map((kind) => (
              <Section key={kind} id={kind} title={KINDS[kind].label} className="mt-8">
                <p>{KINDS[kind].about}</p>
                <SomeOf kind={kind} />
              </Section>
            ))}
          </>
        )}
      </Columns>
    </>
  );
}
