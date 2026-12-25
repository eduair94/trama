import { HelpBox } from '@/components/blocks';
import { CatalogBox } from '@/components/research';
import { Table } from '@/components/table';
import { Box, Columns, Footnote, Heading, Inside, JsonLd, Section, Small, Sources } from '@/components/ui';
import { PSYCHIATRY_HOURS, SUICIDE_BY_AGE_2021_2025, SUICIDE_BY_DEPARTMENT, VITAL_STATISTICS } from '@/content/series';
import { THEMES } from '@/content/research-vocabulary';
import {
  answersByTheme,
  byDepartment,
  childShare,
  KINDS_OF_ANSWER,
  suicideByAge,
  suicideBySex,
  suicideWorks,
  type AnswerKind,
} from '@/lib/crosses';
import { staticMetadata } from '@/lib/metadata';
import { themeAddress, worksAddress } from '@/lib/research';
import { trailData } from '@/lib/structured';
import { thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion/cruces');

const [from, to] = SUICIDE_BY_AGE_2021_2025.years;
const older = suicideByAge.at(-1)!;
const young = suicideByAge[0]!;
const [men, women] = suicideBySex;
const without = byDepartment.filter((row) => !row.suicide);
const listed = (names: string[]) => new Intl.ListFormat('es').format(names);
const withChildren = (state: boolean | undefined) =>
  listed(
    byDepartment
      .filter((row) => row.hasPublicChildPsychiatry === state)
      .map((row) => row.name)
      .sort((a, b) => a.localeCompare(b, 'es')),
  );
const oneDecimal = (value: number) => ({ show: value.toFixed(1).replace('.', ','), value });
const kinds = Object.keys(KINDS_OF_ANSWER) as AnswerKind[];
const orNone = (count: number, href: string) => ({ show: count ? <Inside href={href}>{count}</Inside> : 0, value: count });

export default function Crosses() {
  return (
    <>
      <JsonLd data={trailData('/investigacion', 'Investigación', '/investigacion/cruces', 'Dónde se investiga y dónde hace falta')} />
      <Heading title="Dónde se investiga y dónde hace falta" tone="black">
        <p>Las cifras oficiales al lado de los trabajos que estudian cada edad, cada lugar y cada tema.</p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <Box title="Cómo leer estas tablas" tone="wash">
              <p>
                <strong>Más trabajos no es mejor atención.</strong> Un tema con muchos estudios puede seguir sin respuesta, y uno con pocos
                puede tener uno muy bueno.
              </p>
              <p>
                <strong>Contamos lo que dice el resumen.</strong> Un estudio nacional incluye a todos los departamentos y no figura en
                ninguno si no los nombra.
              </p>
              <p>
                <strong>Ninguna cifra explica una muerte.</strong> El suicidio no tiene una sola causa.
              </p>
            </Box>
            <CatalogBox />
          </>
        }
      >
        <Section id="edades" title="Suicidio por edad">
          <p className="max-w-text">
            Las personas de 65 años o más son {older.share} de cada 100 muertes de {from} a {to}. Las estudian {older.works} de los{' '}
            {suicideWorks.withAge} trabajos sobre suicidio que dicen la edad, y {older.only} se dedican sólo a ellas. Sobre niñez y
            adolescencia, con {young.share} de cada 100 muertes, hay {young.works}.
          </p>
          <Table
            caption={`Muertes por suicidio de ${from} a ${to} y trabajos sobre suicidio`}
            columns={[{ label: 'Edad' }, { label: 'Muertes' }, { label: 'De cada 100' }, { label: 'Trabajos' }]}
            rows={suicideByAge.map((row, order) => [
              { show: row.label, value: order },
              { show: thousands(row.deaths), value: row.deaths },
              row.share,
              row.works,
            ])}
          />
          <Small muted className="mt-3 max-w-text">
            Son cantidades, no tasas. Un trabajo puede estudiar varias edades. Investigar sobre adolescentes también se justifica por los
            intentos, que esta tabla no cuenta.
          </Small>
          <Sources sources={[VITAL_STATISTICS]} />
        </Section>
        <Section id="sexo" title="Suicidio en varones y mujeres">
          <p className="max-w-text">
            De cada 100 personas que murieron por suicidio de {from} a {to}, {men!.share} eran varones. Encontramos {men!.works} trabajos
            sobre suicidio que se enfocan en varones y {women!.works} que se enfocan en mujeres. El resto estudia a los dos o no lo aclara
            en el resumen.
          </p>
        </Section>
        <Section id="departamentos" title="Por departamento">
          <p className="max-w-text">
            Hay {without.length} departamentos que ningún trabajo sobre suicidio nombra en su resumen:{' '}
            {listed(without.map((row) => row.name))}. La tasa es el promedio de seis años, porque en un departamento chico pocas muertes
            cambian mucho la de un año.
          </p>
          <Table
            caption="Tasa de suicidio cada 100.000 habitantes (promedio 2019-2024), horas de psiquiatra por mes cada 1.000 usuarios de 15 años o más, y trabajos que nombran el departamento"
            sortable="tabla-departamentos"
            columns={[
              { label: 'Departamento', text: true },
              { label: 'Tasa' },
              { label: 'Horas' },
              { label: 'Trabajos' },
              { label: 'Sobre suicidio' },
            ]}
            rows={byDepartment.map((row) => [
              row.name,
              oneDecimal(row.rate),
              oneDecimal(row.hours),
              orNone(row.works, worksAddress({ depto: row.name })),
              orNone(row.suicide, worksAddress({ depto: row.name, tema: 'suicidio' })),
            ])}
          />
          <Small muted className="mt-3 max-w-text">
            Son las horas contratadas por ASSE y las mutualistas, sin los seguros privados ni los consultorios. Usamos horas y no personas
            porque un psiquiatra que trabaja en dos lugares se cuenta dos veces. San José tiene muchas más horas de ASSE por usuario que el
            resto. Que un departamento tenga más horas y una tasa más alta, o al revés, no dice que una cosa cause la otra.
          </Small>
          <Sources sources={[SUICIDE_BY_DEPARTMENT.source, PSYCHIATRY_HOURS.source]} />
        </Section>
        <Section id="ninos" title="Psiquiatría de niños y adolescentes">
          <p className="max-w-text">
            Hay departamentos donde no figura ninguna hora de psiquiatría pediátrica de ASSE: {withChildren(false)}. De{' '}
            {withChildren(undefined)} no se sabe, porque la tabla publicada está cortada arriba. Montevideo tiene {childShare} de cada 100
            horas de las que se ven, entre ASSE y mutualistas. La tabla oficial no aclara cómo se atiende donde no hay: puede ser con un
            psiquiatra de adultos, con un viaje o a distancia.
          </p>
          <Sources sources={[PSYCHIATRY_HOURS.source]} className="mt-3" />
        </Section>
        <Section id="respuestas" title="Qué clase de respuesta hay en cada tema">
          <p className="max-w-text">
            Una encuesta dice cuánta gente tiene un problema. Una entrevista, cómo se vive. Para saber si un tratamiento o un servicio
            funciona acá hacen falta estudios que sigan a las personas o que comparen. Son los más caros y los que menos hay.
          </p>
          <Table
            caption="Trabajos hechos en Uruguay, por tema y clase de estudio"
            sortable="tabla-temas"
            columns={[{ label: 'Tema', text: true }, ...kinds.map((kind) => ({ label: KINDS_OF_ANSWER[kind].label }))]}
            rows={answersByTheme.map((row) => [
              { show: <Inside href={themeAddress(row.theme)}>{THEMES[row.theme].label}</Inside>, value: THEMES[row.theme].label },
              ...kinds.map((kind) => row[kind]),
            ])}
          />
          <Small muted className="mt-3 max-w-text">
            Mide: encuestas, registros y escalas. Describe: entrevistas, historia, teoría, revisiones y casos. Sigue: a las mismas personas
            en el tiempo. Prueba: ensayos y evaluaciones de servicios. No entran los estudios de varios países a la vez ni los de
            laboratorio. Un trabajo puede contar en más de una columna.
          </Small>
        </Section>
        <Footnote>
          Las cuentas se rehacen solas cuando cambia el catálogo. Podés repetirlas con{' '}
          <Inside href="/investigacion/trabajos.csv">el catálogo completo (CSV)</Inside>. Qué estudio respondería cada hueco está en{' '}
          <Inside href="/investigacion/que-falta">Qué falta saber</Inside>.
        </Footnote>
      </Columns>
    </>
  );
}
