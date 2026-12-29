import type { Metadata } from 'next';
import { Doors, HelpBox, Report } from '@/components/blocks';
import { Filters } from '@/components/filters';
import { Box, Columns, Day, Details, Entries, Entry, Heading, Inside, Row, Section, Small, TitleLink } from '@/components/ui';
import { BENEFITS } from '@/content/benefits';
import { CHECKED_ON, SITUATIONS } from '@/content/benefits/situations';
import {
  addressOf,
  areaKeys,
  AREAS,
  benefitBySlug,
  filtersFrom,
  findBenefits,
  isOwnPage,
  PLACES,
  whereOf,
  type Benefit,
} from '@/lib/benefits';
import { choicesOf, lone, namesOf } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { plural } from '@/lib/text';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const filters = filtersFrom(await searchParams);
  const tema = lone(filters.tema);
  if (!tema || !isOwnPage(filters)) return pageMetadata('/beneficios', { index: !Object.keys(filters).length });
  return pageMetadata('/beneficios', {
    canonical: addressOf(filters),
    title: `${AREAS[tema]} por salud mental en Uruguay`,
    description: `${AREAS[tema]}: quién lo puede pedir por un problema de salud mental, qué papeles lleva y dónde se hace. ${plural(findBenefits(filters).length, 'ficha', 'fichas')} con fuente oficial.`,
  });
}

const DOORS = [
  ['/guia', 'Derechos y trámites', 'Internación, historia clínica, recetas y libreta de conducir.'],
  ['/ayuda#cobertura', 'Qué te corresponde', 'Lo que te tiene que cubrir tu prestador.'],
  ['/trastornos', 'Trastornos', 'Por dónde empezar, grupos y recursos.'],
  ['/adicciones', 'Adicciones', 'Por dónde empezar, grupos y recursos.'],
] as const;

const List = ({ benefits }: { benefits: Benefit[] }) => (
  <Entries two>
    {benefits.map((benefit) => (
      <Entry key={benefit.slug}>
        <TitleLink href={`/beneficios/${benefit.slug}`} level={3} prefetch={false}>
          {benefit.name}
        </TitleLink>
        <p>{benefit.summary}</p>
        <Small muted>{whereOf(benefit)}</Small>
      </Entry>
    ))}
  </Entries>
);

export default async function Benefits({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findBenefits(filters);
  const chosen = Object.keys(filters).length > 0;
  const only = lone(filters.tema);
  return (
    <>
      <Heading
        path={isOwnPage(filters) ? addressOf(filters) : '/beneficios'}
        title={only ? AREAS[only] : 'Beneficios y ayudas por salud mental'}
        symbol="carta"
      >
        <p>Boletos, subsidios, pensiones, trabajo, cuidados y más: quién los puede pedir, con qué papeles y dónde.</p>
        <p>
          Casi ninguno se da sólo por tener un diagnóstico. Suelen pedir un informe médico, una valoración de discapacidad o un tope de
          ingresos.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <Section title="También puede servirte">
              <Doors doors={DOORS} />
            </Section>
            <Box title="Qué es esta lista" tone="wash">
              <p>
                Resume páginas oficiales que leímos el <Day day={CHECKED_ON} long />. No están todas las intendencias: si la tuya no figura,
                preguntá en su oficina de discapacidad o de políticas sociales.
              </p>
              <p>
                <Report about="/beneficios" alone>
                  Avisar que falta o cambió algo
                </Report>
              </p>
            </Box>
          </>
        }
      >
        {!chosen && (
          <>
            <Box title="Todo empieza con un informe" className="mb-5">
              <p>Qué pedirle a tu psiquiatra, qué tiene que decir el informe, cómo es el examen del BPS y qué hacer si te lo niegan.</p>
              <p>
                <Inside href="/beneficios/con-tu-psiquiatra" alone strong>
                  Cómo empezar el trámite con tu psiquiatra
                </Inside>
              </p>
            </Box>
            <Section id="situacion" title="Según tu situación">
              <ul>
                {SITUATIONS.map(({ when, see, more }) => (
                  <Row key={when} compact>
                    <h3 className="text-h3">{when}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {see.map((slug) => {
                        const benefit = benefitBySlug(slug)!;
                        return (
                          <li key={slug}>
                            <Inside href={`/beneficios/${slug}`} alone>
                              {benefit.name}
                            </Inside>
                          </li>
                        );
                      })}
                      {more && (
                        <li>
                          <Inside href={more.href} alone strong>
                            {more.label}
                          </Inside>
                        </li>
                      )}
                    </ul>
                  </Row>
                ))}
              </ul>
            </Section>
          </>
        )}
        <Section id="elegir" title="Elegir por tema o lugar">
          <Filters
            action="/beneficios"
            filters={filters}
            addressOf={addressOf}
            questions={[
              { name: 'tema', title: 'Qué necesitás', none: 'Todos los temas', groups: [{ options: choicesOf(AREAS) }] },
              {
                name: 'donde',
                title: 'Dónde',
                none: 'Todo el país',
                groups: [{ options: namesOf(PLACES) }],
                note: 'Solo aparecen los departamentos con algo propio.',
              },
            ]}
          />
        </Section>
        {chosen ? (
          <Section id="lista" title={found.length ? plural(found.length, 'beneficio', 'beneficios') : 'Ninguno con esos filtros'}>
            {found.length ? (
              <List benefits={found} />
            ) : (
              <p>
                Probá con menos filtros o <Inside href="/beneficios">mirá la lista completa</Inside>.
              </p>
            )}
          </Section>
        ) : (
          <Section id="todos" title={`Los ${BENEFITS.length}, por tema`}>
            {areaKeys.map((tema) => {
              const benefits = findBenefits({ tema });
              return (
                <Details key={tema} id={tema} summary={`${AREAS[tema]} (${benefits.length})`}>
                  <List benefits={benefits} />
                  <p className="mt-4">
                    <Inside href={addressOf({ tema })} alone>
                      Sólo {AREAS[tema].toLowerCase()}
                    </Inside>
                  </p>
                </Details>
              );
            })}
          </Section>
        )}
      </Columns>
    </>
  );
}
