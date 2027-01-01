import type { Metadata } from 'next';
import { HelpBox, PageIndex, Report, StepList, Ways } from '@/components/blocks';
import { Filters as Narrow } from '@/components/filters';
import { ServiceList } from '@/components/service';
import { Box, Bullets, Columns, Day, Heading, Inside, Section } from '@/components/ui';
import { ASK_COST, CHEAPER, CHECKED_ON, DENIED } from '@/content/rehabilitation-access';
import { namesOf, withFilters } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { payKeys, payOf, PAYS } from '@/lib/rehabilitation';
import type { Search } from '@/lib/requests';
import { departmentsOf, filtersFrom, findServices, type Filters } from '@/lib/services';
import { plural } from '@/lib/text';

const PATH = '/rehabilitacion';
const ALL = findServices({ tipo: 'rehabilitacion' });
const WHERE = [...new Set(ALL.flatMap(departmentsOf))].sort((a, b) => a.localeCompare(b, 'es'));
const addressOf = ({ donde }: Filters) => withFilters(PATH, { donde });
const chosenIn = async (searchParams: Search): Promise<Filters> => {
  const { donde } = filtersFrom(await searchParams);
  return donde ? { donde } : {};
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  return pageMetadata(PATH, { index: !(await chosenIn(searchParams)).donde });
}

export default async function Rehabilitation({ searchParams }: { searchParams: Search }) {
  const filters = await chosenIn(searchParams);
  const found = findServices({ ...filters, tipo: 'rehabilitacion' });
  const groups = payKeys.flatMap((pay) => {
    const services = found.filter((service) => payOf(service) === pay);
    return services.length ? [{ pay, services }] : [];
  });
  const parts = {
    'sin-pagar': 'Entrar gratis o pagar menos',
    centros: 'Los centros, por lo que cuestan',
    preguntar: 'Qué preguntar sobre el precio',
    'si-dicen-que-no': 'Si te dicen que no',
  };
  return (
    <>
      <Heading path={PATH} title="Rehabilitación psicosocial en Uruguay" symbol="casa">
        <p>
          Centros diurnos, casas de medio camino y viviendas con apoyo para quien tiene un trastorno mental que afecta su vida diaria.
          Cuánto cuesta cada uno y cómo entrar sin pagar.
        </p>
        <p>
          Si buscás por drogas, alcohol o juego, mirá <Inside href="/servicios?tipo=drogas">esos centros</Inside>.
        </p>
      </Heading>
      <Columns
        first={<PageIndex sections={parts} />}
        aside={
          <>
            <HelpBox />
            <Ways
              title="También te puede servir"
              ways={[
                ['/trabajar-con-un-trastorno', 'Trabajar con un trastorno'],
                ['/beneficios', 'Beneficios y pensiones'],
                ['/internacion', 'Clínicas y hospitales con internación'],
                ['/servicios?tipo=drogas', 'Centros por drogas, alcohol y juego'],
              ]}
            />
            <Box title="Qué es esta lista" tone="wash">
              <p>
                No es una recomendación. Leímos las páginas de cada lugar y otras públicas, la última vez el <Day day={CHECKED_ON} long />.
                No los visitamos ni llamamos.
              </p>
              <p>No están todos. Cada ficha dice qué no pudimos confirmar.</p>
              <p>
                <Report about={PATH} alone>
                  Agregar o corregir un centro
                </Report>
              </p>
            </Box>
          </>
        }
      >
        <Section id="sin-pagar" title={parts['sin-pagar']}>
          <StepList steps={CHEAPER} />
        </Section>
        <Section id="centros" title={parts.centros}>
          <Narrow
            action={PATH}
            filters={filters}
            addressOf={addressOf}
            questions={[{ name: 'donde', title: 'Dónde', none: 'Todo el país', groups: [{ options: namesOf(WHERE) }] }]}
          />
          <p>{plural(found.length, 'ficha', 'fichas')}. Algunas reúnen varios centros.</p>
        </Section>
        {groups.map(({ pay, services }) => (
          <Section key={pay} id={pay} title={PAYS[pay].title}>
            <p>{PAYS[pay].about}</p>
            <ServiceList services={services} costs />
          </Section>
        ))}
        <Section id="preguntar" title={parts.preguntar}>
          <Bullets items={ASK_COST} />
          <p>
            <Inside href="/servicios#elegir" alone>
              Qué más preguntar antes de elegir
            </Inside>
          </p>
        </Section>
        <Section id="si-dicen-que-no" title={parts['si-dicen-que-no']}>
          <StepList steps={DENIED} />
        </Section>
      </Columns>
    </>
  );
}
