import type { Metadata } from 'next';
import { HelpBox, Report } from '@/components/blocks';
import { Directory } from '@/components/directory';
import { Table } from '@/components/table';
import { Body, Box, Day, Heading, Inside, Outside, Small } from '@/components/ui';
import { CEILINGS, institution, INSTITUTIONS, PRICES_CHECKED_ON, type InstitutionKey } from '@/content/institutions';
import { pageMetadata } from '@/lib/metadata';
import {
  addressOf,
  DEPARTMENT_PAGES,
  DIRECTORY,
  filtersFrom,
  hasWork,
  listingOf,
  onlyTeaches,
  placeOf,
  PSYCHIATRISTS,
  REGISTER,
  TOWN_PAGES,
} from '@/lib/psychiatrists';
import type { Search } from '@/lib/requests';
import { decimal, plural } from '@/lib/text';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const filters = filtersFrom(await searchParams);
  const place = placeOf(filters);
  // More open cards are the same page.
  if (!place) return pageMetadata('/psiquiatras', { index: !Object.keys(filters).length });
  return pageMetadata('/psiquiatras', {
    canonical: place.href,
    index: place.index,
    title: `Psiquiatras en ${place.name}`,
    description: `${plural(place.people, 'psiquiatra', 'psiquiatras')} con título registrado en el MSP que trabajan en ${place.name}: lugares, horarios y cuánto cuesta la consulta cuando es público.`,
  });
}

const WORKING = PSYCHIATRISTS.filter((person) => hasWork(person) && !onlyTeaches(person)).length;
const PLACES = [
  ...DEPARTMENT_PAGES.map((depto) => [depto, addressOf({ depto })] as const),
  ...TOWN_PAGES.map((town) => [town, addressOf({ q: town })] as const),
].sort(([a], [b]) => a.localeCompare(b, 'es'));
const PRICED = (Object.keys(INSTITUTIONS) as InstitutionKey[]).map(institution).filter((place) => place.ceiling);

export default async function Psychiatrists({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const listing = listingOf(search);
  const filters = filtersFrom(search);
  return (
    <>
      <Heading path={placeOf(filters)?.href ?? '/psiquiatras'} title="Psiquiatras en Uruguay">
        <p>
          Están las {PSYCHIATRISTS.length} personas con título de psiquiatría en el registro del Ministerio de Salud Pública. De {WORKING}{' '}
          sabemos dónde atienden, porque lo publica su institución o su propia página.
        </p>
        <Small className="flex flex-wrap gap-3">
          <Inside href="/psiquiatras/mapa" alone>
            Mapa: cuántos hay en cada departamento
          </Inside>
          <Inside href="#costos" alone>
            Cuánto cuesta la consulta
          </Inside>
          <Inside href="#que-es" alone>
            Qué es esta lista
          </Inside>
        </Small>
      </Heading>
      <Body>
        <Directory initial={listing} />
        <div className="mt-5">
          <Box title="Por departamento y por ciudad">
            <ul className="flex flex-wrap gap-2">
              {PLACES.map(([name, href]) => (
                <li key={href}>
                  <Inside href={href} alone>
                    {name}
                  </Inside>
                </li>
              ))}
            </ul>
          </Box>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 beside:grid-cols-2">
          <div id="costos" className="scroll-mt-4">
            <Box title="Cuánto cuesta en una mutualista">
              <Table
                caption="Lo máximo que pueden cobrar por una consulta con especialista en el consultorio, sin IVA ni timbres"
                sortable
                columns={[{ label: 'Institución', text: true }, { label: 'Tope' }]}
                rows={PRICED.map((place) => [place.name, { show: `$ ${decimal(place.ceiling!)}`, value: place.ceiling! }])}
              />
              <Small>
                <Outside href={CEILINGS.url}>{CEILINGS.name}</Outside>, leído el <Day day={PRICES_CHECKED_ON} long />. La planilla no nombra
                a la psiquiatría: usamos «otras especialidades». También tiene filas de «consulta salud mental», de hasta unos $ 532, que
                entendemos que son para psicoterapia. Preguntá cuál te corresponde. Con FONASA o un convenio podés pagar menos.
              </Small>
            </Box>
          </div>
          <div>
            <div className="flex h-full flex-col gap-4">
              <Box title="Cuánto cuesta en otros lugares">
                <p>
                  <strong>ASSE:</strong> no se pagan órdenes ni tickets.{' '}
                  <Outside href="https://www.gub.uy/tramites/afiliacion-asse">ASSE, afiliación</Outside>
                </p>
                <p>
                  <strong>Particulares y seguros:</strong> ninguna de las páginas que leímos publica el precio de la consulta. Preguntalo
                  antes de agendar.
                </p>
              </Box>
              <div id="que-es" className="grow scroll-mt-4">
                <Box title="Qué es esta lista" tone="wash" className="h-full">
                  <p>
                    No es una recomendación y nadie paga por figurar. Primero va quien sabemos dónde atiende; al final, quien sólo está en
                    el registro. En cada parte, por orden alfabético.
                  </p>
                  <p>
                    El registro dice quién tiene el título, no quién trabaja: puede haber personas jubiladas, que viven en otro país o que
                    murieron.
                  </p>
                  <p>
                    Que no sepamos dónde atiende alguien no quiere decir que no atienda. ASSE y varias mutualistas no publican sus médicos,
                    o no dejan que un programa los lea.
                  </p>
                  <p>
                    Leemos la mayoría de las páginas cada semana y cada ficha dice qué día. El{' '}
                    <Outside href={REGISTER.url}>registro del MSP</Outside> tiene datos al <Day day={DIRECTORY.registerOn} long />.
                  </p>
                  <p>
                    <Report about="/psiquiatras" alone>
                      Pedir que te agreguemos o te quitemos
                    </Report>
                  </p>
                </Box>
              </div>
              <HelpBox />
            </div>
          </div>
        </div>
      </Body>
    </>
  );
}
