import type { Metadata } from 'next';
import Form from 'next/form';
import { AI_TRAIL, AiPages } from '@/components/ai';
import { BarsChart } from '@/components/articles/charts';
import { Report } from '@/components/blocks';
import { Field, input } from '@/components/forms';
import { Table } from '@/components/table';
import { Box, Bullets, Button, Columns, Footnote, Heading, Inside, Outside, Section } from '@/components/ui';
import { FREQUENCIES, PUBLISHED_TESTS } from '@/content/ai-tests';
import { EVIDENCE } from '@/lib/ai-evidence';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { EXAMPLE, inPeople, outcomeOf, percentFrom } from '@/lib/screening';
import { decimal, thousands } from '@/lib/text';

const PATH = '/investigacion/ia/resultado-positivo';
const START = PUBLISHED_TESTS[0]!;
/** One in 44 children, the frequency that the study of the first test uses for its own sum. */
const START_FREQUENCY = 2.3;
const QUESTIONS = [
  {
    name: 'sensibilidad',
    label: 'Sensibilidad (%)',
    hint: 'De 100 personas con el problema, a cuántas detecta.',
    start: START.sensitivity,
  },
  {
    name: 'especificidad',
    label: 'Especificidad (%)',
    hint: 'De 100 personas sin el problema, a cuántas deja tranquilas.',
    start: START.specificity,
  },
  {
    name: 'frecuencia',
    label: 'Frecuencia (%)',
    hint: 'De 100 personas que hacen la prueba, cuántas tienen el problema.',
    start: START_FREQUENCY,
  },
] as const;

const show = (value: number) => decimal(value, Number.isInteger(value) ? 0 : 1);

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  return pageMetadata(PATH, { index: !QUESTIONS.some(({ name }) => name in search) });
}

export default async function PositiveResult({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const asked = QUESTIONS.map(({ name, start, ...question }) => {
    const typed = search[name];
    const value = typed === undefined ? start : percentFrom(typed);
    return { ...question, name, value, text: typeof typed === 'string' ? typed.slice(0, 12) : show(start) };
  });
  const [sensitivity, specificity, frequency] = asked.map(({ value }) => value);
  const outcome =
    sensitivity !== undefined && specificity !== undefined && frequency !== undefined
      ? outcomeOf({ sensitivity, specificity }, frequency)
      : undefined;
  const counted = outcome && inPeople(outcome);
  return (
    <>
      <Heading title="Qué significa que una prueba dé positivo" trail={{ ...AI_TRAIL, path: PATH }} tone="black">
        <p>
          Una prueba puede acertar mucho y dar muchas falsas alarmas. Depende de cuántas personas tienen el problema. Probalo con tus
          números.
        </p>
        <p>Esta cuenta es para entender una prueba. No dice si vos o tu hijo tienen algo.</p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Si te dio positivo a vos" tone="wash">
              <p>Un positivo es un motivo para consultar. No es un diagnóstico.</p>
              <p>
                <Inside href="/consulta" alone strong>
                  Cómo preparar la consulta
                </Inside>
              </p>
            </Box>
            <AiPages current="/investigacion/ia/resultado-positivo" />
          </>
        }
      >
        <Section id="calculadora" title="Hacé la cuenta">
          <Form action={PATH} scroll={false} prefetch={false} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end">
              {asked.map(({ name, label, hint, value, text }) => (
                <Field key={name} label={label} hint={hint} error={value === undefined ? 'escribí un número entre 0 y 100.' : undefined}>
                  {(ids) => (
                    <input
                      {...ids}
                      key={text}
                      name={name}
                      defaultValue={text}
                      inputMode="decimal"
                      autoComplete="off"
                      maxLength={12}
                      placeholder="Por ejemplo: 80"
                      className={input}
                    />
                  )}
                </Field>
              ))}
            </div>
            <Button strong>Calcular</Button>
          </Form>
          {outcome && counted && (
            <div role="status" className="stack">
              <p className="max-w-text text-h3">
                {outcome.positive === null
                  ? 'Con esos números, la prueba nunca da positivo.'
                  : `De cada 100 avisos de la prueba, ${show(outcome.positive)} son correctos.`}
              </p>
              <BarsChart
                block={{
                  caption: `Qué pasa con ${thousands(EXAMPLE)} personas`,
                  rows: [
                    { label: 'Aviso correcto', value: counted.found },
                    { label: 'Falsa alarma', value: counted.alarmed },
                    { label: 'Tienen el problema y la prueba no avisa', value: counted.missed },
                    { label: 'No tienen el problema y no hay aviso', value: counted.cleared },
                  ],
                }}
                source="cuenta nuestra con los tres números de arriba."
              />
              <p className="max-w-text">
                La prueba avisa en {thousands(counted.warned)} personas.
                {outcome.negative !== null && ` Cuando no avisa, acierta en ${show(outcome.negative)} de cada 100.`}
              </p>
            </div>
          )}
        </Section>
        <Section id="ejemplos" title="La misma prueba, en tres lugares">
          <p className="max-w-text">
            La tabla dice cuántos de cada 100 avisos serían correctos si el problema lo tienen{' '}
            {FREQUENCIES.join(', ').replace(/, (?=\d+$)/, ' o ')} de cada 100 personas.
          </p>
          <Table
            caption="Avisos correctos de cada 100, según la frecuencia"
            columns={[{ label: 'Prueba', text: true }, ...FREQUENCIES.map((value) => ({ label: `Si lo tiene el ${value}\u00a0%` }))]}
            rows={PUBLISHED_TESTS.map(({ name, from, ...test }) => [
              // The two words do not fit at the head of a narrow column: they go under the name.
              {
                show: (
                  <>
                    <Outside href={EVIDENCE[from]!.url}>{name}</Outside>
                    <span className="block font-normal">
                      Sensibilidad {show(test.sensitivity)}, especificidad {show(test.specificity)}
                    </span>
                  </>
                ),
                value: name,
              },
              ...FREQUENCIES.map((value) => {
                const right = outcomeOf(test, value).positive!;
                return { show: String(Math.round(right)), value: right };
              }),
            ])}
          />
          <p className="max-w-text">
            La sensibilidad y la especificidad salen de cada estudio. Las otras tres columnas son una cuenta nuestra. Suponen que la prueba
            acierta igual en otro lugar, y eso muchas veces no pasa.
          </p>
        </Section>
        <Section id="leer" title="Cómo leer la cifra de un artículo">
          <Bullets
            items={[
              'Buscá la sensibilidad y la especificidad. La palabra «precisión» sola no alcanza.',
              'Buscá cuántas personas del estudio tenían el problema. Muchas veces es la mitad, y en la vida real son muchas menos.',
              'Hacé la cuenta con la frecuencia de tu servicio o de la población.',
              'Mirá si la prueba se hizo en otro lugar, con personas que el programa no conocía.',
            ]}
          />
        </Section>
        <Footnote>
          La cuenta usa la regla de Bayes y corre en nuestro servidor. Los tres números quedan en la dirección de la página: no escribas
          otros datos ahí. Si algo no cierra, <Report about={PATH}>avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
