import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Bars } from '@/components/bars';
import { Box, Columns, Heading, HelpBox, Outside } from '@/components/ui';
import { ATTEMPTS, SUICIDE_BY_AGE_2025, SUICIDE_DEATHS, VITAL_STATISTICS } from '@/content/series';
import { decimal, thousands } from '@/lib/text';

const first = SUICIDE_DEATHS[0]!;
const last = SUICIDE_DEATHS.at(-1)!;
const before = SUICIDE_DEATHS.at(-2)!;
const highest = SUICIDE_DEATHS.reduce((top, row) => (row.rate > top.rate ? row : top));

export const metadata: Metadata = {
  title: 'Datos',
  description: `Muertes por suicidio en Uruguay de ${first.year} a ${last.year}, por sexo y edad, e intentos registrados. Con la fuente oficial y cómo leer cada cifra.`,
  alternates: { canonical: '/datos' },
};

const Table = ({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) => (
  <table className="mt-4 w-full table-fixed border-collapse font-sans text-small md:text-body">
    <caption className="mb-2 text-left font-bold">{caption}</caption>
    <thead>
      <tr className="border-b-3 border-line">
        {head.map((name, index) => (
          <th key={name} scope="col" className={index ? 'py-2 pl-2 text-right align-bottom' : 'py-2 text-left align-bottom'}>
            {name}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([name, ...cells], row) => (
        <tr key={row} className="border-b border-hair">
          <th scope="row" className="py-1.5 text-left font-bold">
            {name}
          </th>
          {cells.map((cell, index) => (
            <td key={index} className="py-1.5 pl-2 text-right tabular-nums">
              {cell}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default function Data() {
  return (
    <>
      <Heading title={`${last.deaths} personas murieron por suicidio en ${last.year}`} tone="black">
        <p>
          Son {before.deaths - last.deaths} menos que en {before.year}. La tasa fue de {decimal(last.rate)} cada 100.000 habitantes. Un año
          no alcanza para hablar de una tendencia: el MSP pidió cautela, porque la baja tiene que mantenerse varios años.
        </p>
      </Heading>
      <Columns
        aside={
          <div className="space-y-8">
            <Box title="Cómo leer estos datos" tone="wash">
              <p>
                <strong>Muertes y tasa no son lo mismo.</strong> La tasa tiene en cuenta cuánta gente vive en el país: sirve para comparar
                años.
              </p>
              <p>
                <strong>Las tasas cambiaron.</strong> Después del censo de 2023 se recalculó la población. Acá todas usan la población
                nueva: por eso 2024 figura con {decimal(before.rate)} y en publicaciones anteriores con 21,35.
              </p>
              <p>
                <strong>No hay una sola causa.</strong> Estas cifras muestran cuántas muertes hubo. No explican por qué.
              </p>
            </Box>
            <Box title="Usar los datos">
              <p>
                <a href="/datos/muertes-por-suicidio.csv" className="inline-flex min-h-11 items-center link" download>
                  Descargar la serie {first.year}-{last.year} (CSV)
                </a>
              </p>
              <p>
                Fuente: <Outside href={VITAL_STATISTICS.url}>{VITAL_STATISTICS.name}</Outside>.
              </p>
            </Box>
            <HelpBox />
          </div>
        }
      >
        <section>
          <h2 className="text-h2">Año por año</h2>
          <p className="mt-2 max-w-text">
            La tasa más alta desde {first.year} fue la de {highest.year}: {decimal(highest.rate)} cada 100.000 habitantes, con{' '}
            {highest.deaths} muertes.
          </p>
          <Bars rows={SUICIDE_DEATHS.slice(-10)} className="mt-5" />
          <details className="mt-5">
            <summary className="inline-flex min-h-11 items-center font-sans font-bold underline underline-offset-3">
              Ver la tabla completa, {first.year}-{last.year}
            </summary>
            <Table
              caption="Muertes por suicidio y tasa cada 100.000 habitantes"
              head={['Año', 'Muertes', 'Tasa', 'Tasa en varones', 'Tasa en mujeres']}
              rows={SUICIDE_DEATHS.toReversed().map((row) => [
                row.year,
                row.deaths,
                decimal(row.rate),
                decimal(row.menRate),
                decimal(row.womenRate),
              ])}
            />
          </details>
        </section>
        <section className="mt-11">
          <h2 className="text-h2">Varones y mujeres</h2>
          <p className="mt-2 max-w-text">
            En {last.year} murieron {last.men} varones y {last.women} mujeres. En los intentos registrados es al revés: en 2024, 4.048
            fueron de mujeres y 1.656 de varones.
          </p>
        </section>
        <section className="mt-11">
          <h2 className="text-h2">Por edad, en {last.year}</h2>
          <p className="mt-2 max-w-text">
            Son cantidades, no tasas: no encontramos publicadas las tasas de {last.year} por edad. Un grupo con más gente puede tener más
            muertes sin tener más riesgo.
          </p>
          <Bars rows={SUICIDE_BY_AGE_2025.map((row) => ({ label: row.group, value: row.deaths }))} className="mt-5" />
        </section>
        <section className="mt-11">
          <h2 className="text-h2">Intentos registrados</h2>
          <p className="mt-2 max-w-text">
            Son los que llegaron al sistema de salud. El registro digital empezó en octubre de 2022, así que parte de la suba puede ser que
            se registra más y mejor.
          </p>
          <Table
            caption="Registros de intentos de suicidio por año"
            head={['Año', 'Registros', 'Fuente']}
            rows={ATTEMPTS.map((row) => [
              row.year,
              thousands(row.records),
              <>
                <Outside href={row.source.url}>{row.source.name}</Outside>
                {row.note && ` ${row.note}`}
              </>,
            ])}
          />
        </section>
        <section className="mt-11">
          <h2 className="text-h2">Lo que no se publica</h2>
          <ul className="mt-2 max-w-text list-[square] space-y-1.5 pl-5">
            <li>Intentos de años completos anteriores a 2023.</li>
            <li>Una serie anual de consultas en salud mental o de tiempos de espera.</li>
            <li>Cuántos profesionales de salud mental trabajan en cada departamento.</li>
          </ul>
        </section>
      </Columns>
    </>
  );
}
