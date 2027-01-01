import type { Metadata } from 'next';
import { HelpBox, ListLinks, Report, WayList } from '@/components/blocks';
import { Filters as Narrow } from '@/components/filters';
import { ServiceList } from '@/components/service';
import { Box, Bullets, Columns, Heading, Inside, Section, Small } from '@/components/ui';
import { SERVICES } from '@/content/services';
import { choicesOf, lone, namesOf } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import {
  addressOf,
  FILTER_PAGES,
  filtersFrom,
  findServices,
  isOwnPage,
  kindKeys,
  KINDS,
  ONLINE,
  PEOPLE,
  REHABILITATION,
  unsureServices,
  WHERE,
  titleOf,
} from '@/lib/services';
import { clip, plural } from '@/lib/text';
import { helpGoesFirst } from '@/lib/words';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const filters = filtersFrom(await searchParams);
  if (!isOwnPage(filters)) return pageMetadata('/servicios', { index: !Object.keys(filters).length });
  const kind = lone(filters.tipo);
  return pageMetadata('/servicios', {
    canonical: kind === 'rehabilitacion' ? REHABILITATION : addressOf(filters),
    title: titleOf(filters),
    description: clip(
      kind
        ? `${plural(findServices(filters).length, 'ficha', 'fichas')} con fuente: ${KINDS[kind].about} Cómo se entra y cuánto cuesta.`
        : `Cómo se entra, cuánto cuesta, dónde queda y qué no dice su página: ${plural(findServices(filters).length, 'ficha', 'fichas')} con fuente.`,
      170,
    ),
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
  const helpFirst = helpGoesFirst(filters.q, !found.length);
  const kind = isOwnPage(filters) ? lone(filters.tipo) : undefined;
  /** Before everything on a phone, until a list has been asked for: then the list goes first. */
  const start = (
    <Box title="Por dónde empezar">
      <p>Tu mutualista o ASSE tiene que darte atención en salud mental.</p>
      <WayList
        ways={[
          ['/ayuda#atenderte', 'Cómo pedirla y en cuánto tiempo'],
          ['/rehabilitacion', 'Rehabilitación: cuánto cuesta cada centro y cómo entrar gratis'],
          ['/internacion', 'Clínicas y hospitales con internación: fotos, opiniones y convenios'],
          ['/psiquiatras', 'Lista de psiquiatras, con título comprobado'],
          ['/recursos', 'Webs oficiales y otras para informarse'],
        ]}
      />
    </Box>
  );
  // Beside the list while there is one: with nothing found, it takes the place of what is missing.
  const isEmpty = chosen && !found.length && !unsure.length;
  const toAsk = (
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
  );
  return (
    <>
      <Heading path={isOwnPage(filters) ? addressOf(filters) : '/servicios'} title={titleOf(filters)} symbol="casa">
        <p>{kind ? KINDS[kind].about : 'Centros, clínicas, hospitales y grupos de apoyo.'}</p>
        <p>De cada lugar te contamos cómo se entra, dónde queda y cuánto cuesta, si lo publican.</p>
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
            {!helpFirst && <HelpBox />}
            {chosen && start}
            {!isEmpty && toAsk}
            <Box title="Qué es esta lista" tone="wash">
              <p>No es una recomendación. Nadie paga por figurar y no probamos los servicios ni llamamos a los teléfonos.</p>
              <p>
                El Hospital Vilardebó no recibe nuevas internaciones desde el 21 de diciembre de 2026.{' '}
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
        {helpFirst && <HelpBox className="mb-5" />}
        <Section id="buscar" title="Buscar">
          <Narrow
            action="/servicios"
            filters={filters}
            addressOf={addressOf}
            search={{ label: 'Nombre, ciudad o tema', example: 'Salto, autismo, grupo…' }}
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
            {isEmpty && <div className="mt-5">{toAsk}</div>}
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
            <ListLinks
              summary="Por departamento"
              className="mt-4"
              links={FILTER_PAGES.flatMap(({ donde }) => {
                const place = lone(donde);
                return place ? { href: addressOf({ donde: place }), label: place } : [];
              })}
            />
            {kindKeys.map((kind) => (
              <Section key={kind} id={kind} title={KINDS[kind].label} className="mt-6">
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
