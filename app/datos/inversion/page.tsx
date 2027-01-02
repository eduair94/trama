import { HelpBox, Report } from '@/components/blocks';
import { AboutMedicineLinks, MedicineLink, priceCell } from '@/components/medicine';
import { Table } from '@/components/table';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, Outside, Section, Small, Sources } from '@/components/ui';
import * as spending from '@/content/spending';
import { mostBought, PAGES_READ_ON } from '@/lib/medicine-pages';
import { staticMetadata } from '@/lib/metadata';
import { thousands } from '@/lib/text';

const PATH = '/datos/inversion';
export const metadata = staticMetadata(PATH);

const sumOf = (year: 'first' | 'later') => spending.ASSIGNED.reduce((sum, row) => sum + row[year], 0);
/** 234750000 as "235". */
const inMillions = (pesos: number) => thousands(Math.round(pesos / 1_000_000));
const pesos = (value: number) => ({ show: `$ ${thousands(value)}`, value });
const BOUGHT = mostBought();

export default function Spending() {
  return (
    <>
      <Heading title="Cuánto destina el Estado a la salud mental" trail={{ section: '/datos', label: 'Datos', path: PATH }} tone="black">
        <p>
          La Ley de Presupuesto nombra unos {inMillions(sumOf('first'))} millones de pesos para 2026 y {inMillions(sumOf('later'))} millones
          por año desde 2027. No es todo el gasto: no conocemos una cifra oficial que lo sume.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="De dónde salen las compras" tone="wash">
              <p>
                <Outside href="https://conlatuya.checkleaked.cc/">Con la tuya, contribuyente</Outside> ordena los datos abiertos de Compras
                Estatales. La hace el mismo responsable que Trama.
              </p>
              <p>
                El precio es el del medio de las compras de los últimos 36 meses, sin IVA. Junta todas las concentraciones de un
                medicamento, así que no sirve para comparar dos entre sí.
              </p>
              <Inside href="/tratamientos/medicamentos" alone>
                Qué medicamentos hay en Uruguay
              </Inside>
            </Box>
            <HelpBox />
          </>
        }
      >
        <Section id="presupuesto" title="Qué asigna la Ley de Presupuesto">
          <p className="max-w-text">
            Buscamos en toda la ley los artículos que dan un monto para salud mental o para un programa que trata de ella. Son pesos de
            enero de 2025, y la ley los ajusta.
          </p>
          <Table
            caption="Pesos por año para salud mental, por organismo"
            sortable
            columns={[{ label: 'Organismo', text: true }, { label: 'Para 2026' }, { label: 'Desde 2027, por año' }]}
            rows={spending.ASSIGNED.map(({ who, what, first, later, source }) => ({
              cells: [who, pesos(first), pesos(later)],
              detail: (
                <>
                  {what} <Outside href={source.url}>{source.name}</Outside>
                </>
              ),
            }))}
          />
          <Bullets
            items={[
              'Es lo que se autorizó a gastar. No encontramos publicado cuánto se gastó de cada monto.',
              'No incluye los sueldos que ya se pagaban ni los gastos que los hospitales y las policlínicas ya tenían.',
              <>
                Dejamos afuera el <Outside href={spending.SHARED.url}>artículo 508</Outside>. Da 60 millones al Hospital de Clínicas para
                urología y salud mental, y no dice cuánto va a cada una.
              </>,
              <>
                Con la tuya{' '}
                <Outside href={spending.CON_LA_TUYA_COUNT.url}>cuenta {inMillions(spending.CON_LA_TUYA_COUNT.first)} millones</Outside> para
                2026. No suma «Ni Silencio Ni Tabú» ni dos de los tres centros, porque ahí la ley no dice «salud mental».
              </>,
            ]}
          />
          <Sources sources={[spending.BUDGET, spending.VALUES, spending.REVIEW]} />
          <p>
            <Inside href="/seguimiento/prevencion-suicidio" alone>
              Los 42 proyectos comunitarios que eligió el MSP
            </Inside>
          </p>
        </Section>
        <Section id="medicamentos" title="Qué medicamentos compra">
          <p className="max-w-text">
            Estos {BOUGHT.length} medicamentos de nuestra lista tienen compras públicas registradas. Contamos cada uno en la forma que más
            se compró.
          </p>
          <Table
            caption="Compras del Estado, de la que más se repite a la que menos"
            sortable
            first={12}
            columns={[{ label: 'Medicamento', text: true }, { label: 'Compras' }, { label: 'Organismos' }, { label: 'Precio habitual' }]}
            rows={BOUGHT.map(({ medicine, name, times, buyers }) => [
              {
                show: (
                  <>
                    <MedicineLink slug={medicine.slug}>{medicine.name}</MedicineLink>
                    {/INYECTABLE|DEPOSITO/.test(name) && <span className="block text-small font-normal text-muted">inyectable</span>}
                  </>
                ),
                value: medicine.name,
              },
              times,
              buyers,
              priceCell(medicine.slug),
            ])}
          />
          <Small muted>
            Desde {Math.min(...BOUGHT.map(({ from }) => from))}, leído el <Day day={PAGES_READ_ON} long />. «Compras» es cuántas veces
            aparece en una compra, no cuántas unidades. El precio lleva a su detalle: quién compró y a quién.
          </Small>
          <Bullets
            items={[
              <>
                No todo es para salud mental. El midazolam inyectable se usa también en cirugías y en{' '}
                <Outside href={spending.MIDAZOLAM.url}>cuidados intensivos</Outside>, y varios de la lista son también para la epilepsia.
              </>,
              'Que se compre más veces no quiere decir que se use más ni que sea mejor.',
              'Las mutualistas no están: no compran por Compras Estatales.',
            ]}
          />
          <AboutMedicineLinks />
        </Section>
        <Section id="con-la-tuya" title="Seguir el dinero en Con la tuya">
          <ul className="tiles">
            {spending.FOLLOW.map(([href, name, about]) => (
              <li key={href} className="stack rounded-card border border-hair bg-surface p-5">
                <h3 className="text-h3">
                  <Outside href={href} className="outside link">
                    {name}
                  </Outside>
                </h3>
                <p>{about}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Footnote>
          Leímos la ley y las páginas el <Day day={spending.CHECKED_ON} long />. Si conocés un documento que diga cuánto se gastó,{' '}
          <Report about={PATH}>avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
