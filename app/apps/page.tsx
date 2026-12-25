import type { Metadata } from 'next';
import { Fragment } from 'react';
import { Emergency, HelpBox, optionsOf, Report } from '@/components/blocks';
import {
  Box,
  Bullets,
  Columns,
  Day,
  Details,
  Dialable,
  Filter,
  Heading,
  Inside,
  Outside,
  Row,
  Section,
  Small,
  Sources,
} from '@/components/ui';
import { APA_MODEL, APPS, CHECKED_ON, GAPS } from '@/content/apps';
import { addressOf, EVIDENCE, filtersFrom, findApps, NEEDS, storesOf, type App } from '@/lib/apps';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { plural } from '@/lib/text';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  return pageMetadata('/apps', { index: !Object.keys(filtersFrom(await searchParams)).length });
}

const Entry = ({ app }: { app: App }) => (
  <Row id={app.slug} className="scroll-mt-4">
    <h3 className="text-h3">{app.name}</h3>
    <p className="max-w-text">{app.summary}</p>
    <Small>
      <strong>Para:</strong> {app.needs.map((need) => NEEDS[need]).join(', ')}. <strong>Idioma:</strong> {app.languages}.{' '}
      <strong>Costo:</strong> {app.cost}.
    </Small>
    <Small>
      <strong>Estudios:</strong> {EVIDENCE[app.evidence.level]}.
    </Small>
    {app.careful.length > 0 && (
      <div className="stack">
        <p className="font-bold">Antes de usarla</p>
        <Bullets
          items={app.careful.map((text) => (
            <Dialable key={text}>{text}</Dialable>
          ))}
        />
      </div>
    )}
    <ul className="flex flex-wrap gap-x-6 font-sans">
      {storesOf(app).map((store) => (
        <li key={store.name}>
          <Outside href={store.url} alone>
            {app.name} {store.name}
          </Outside>
        </li>
      ))}
    </ul>
    <Details summary={`Estudios, datos y uso en tratamiento de ${app.name}`}>
      <div className="stack max-w-text pb-3">
        <p>
          <strong>En un tratamiento.</strong> {app.inTreatment}
        </p>
        <p>
          <strong>Qué dicen los estudios.</strong> {app.evidence.text ?? `${EVIDENCE[app.evidence.level]}.`}
        </p>
        <p>
          <strong>Tus datos.</strong> {app.privacy}
        </p>
        <p>
          <strong>Quién la hace.</strong> {app.maker}
        </p>
        <p>
          <strong>Última versión.</strong>{' '}
          {storesOf(app).map(
            (store) =>
              store.updated && (
                <Fragment key={store.name}>
                  Para {store.name.replace('para ', '')}, <Day day={store.updated} long />.{' '}
                </Fragment>
              ),
          )}
        </p>
        <Sources sources={[...app.evidence.studies, ...app.sources]} />
      </div>
    </Details>
  </Row>
);

export default async function Apps({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findApps(filters);
  const chosen = Object.keys(filters).length > 0;
  return (
    <>
      <Heading title="Apps de salud mental">
        <p>
          Para usar entre consultas o para que un profesional las proponga. Cada ficha dice para qué sirve, qué muestran los estudios,
          cuánto cuesta y qué hace con tus datos.
        </p>
        <p>
          Una app no reemplaza un tratamiento. Si ya tenés uno, <Inside href="/consulta">hablalo en la consulta</Inside>.
        </p>
        <Small className="flex flex-wrap gap-x-6">
          <Inside href="#recomendar" alone>
            Si la vas a recomendar
          </Inside>
          <Inside href="#elegimos" alone>
            Cómo elegimos
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            {filters.para !== 'crisis' && <HelpBox />}
            <div id="recomendar" className="scroll-mt-4">
              <Box title="Si la vas a recomendar">
                <p>Instalala y probala primero. La Asociación Estadounidense de Psiquiatría propone mirar:</p>
                <Bullets
                  items={[
                    '¿Funciona en el teléfono de la persona y se actualizó en los últimos seis meses?',
                    '¿Se puede leer cómo usa los datos antes de instalarla?',
                    '¿Qué datos sensibles junta y a quién los manda?',
                    '¿Hay pruebas de que ayuda en lo que se busca?',
                    '¿Es fácil de usar para esta persona, y en su idioma?',
                    '¿Lo que registra se puede ver juntos en la consulta?',
                  ]}
                />
                <p>Acordá para qué la va a usar, por cuánto tiempo y cuándo la revisan. Aclarale si alguien va a mirar lo que anota.</p>
                <Sources sources={[APA_MODEL]} />
              </Box>
            </div>
            <div id="elegimos" className="scroll-mt-4">
              <Box title="Cómo elegimos" tone="wash">
                <p>
                  Leímos las tiendas, las páginas de cada app y los estudios el <Day day={CHECKED_ON} long />. No las instalamos ni las
                  probamos.
                </p>
                <p>Entra una app si:</p>
                <Bullets
                  items={[
                    'se puede instalar en Uruguay y usar gratis, al menos en un tipo de teléfono;',
                    'se sabe quién la hace;',
                    'tiene un estudio publicado, la hace un organismo público o sin fines de lucro, o es una ayuda para comunicarse u organizarse.',
                  ]}
                />
                <p>Figurar no es una recomendación. Nadie paga por estar.</p>
                <p>
                  <Report about="/apps" alone>
                    Sugerir, corregir o quitar una app
                  </Report>
                </p>
              </Box>
            </div>
            <Box title="Lo que no encontramos">
              <Bullets items={GAPS} />
              <p>
                <Outside href="https://www.abrigo.info/">Abrigo</Outside>, hecha en Uruguay, salió en octubre de 2026. No cumple las
                condiciones de arriba: no encontramos estudios ni que la haga un organismo público o sin fines de lucro.
              </p>
            </Box>
          </>
        }
      >
        {filters.para === 'crisis' && (
          <div className="mb-9 space-y-5">
            <Emergency />
            <HelpBox />
          </div>
        )}
        <Section id="buscar" title="Elegir">
          <div className="md:space-y-5">
            <Filter title="Para qué" options={optionsOf(filters, 'para', addressOf, Object.entries(NEEDS))} />
            <Filter title="Idioma" options={optionsOf(filters, 'idioma', addressOf, [['es', 'En español']])} />
          </div>
        </Section>
        <Section id="lista" title={found.length ? plural(found.length, 'app', 'apps') : 'Ninguna con esos filtros'}>
          {found.length ? (
            <ul>
              {found.map((app) => (
                <Entry key={app.slug} app={app} />
              ))}
            </ul>
          ) : (
            <p>
              {filters.idioma && 'Puede haber alguna en inglés. '}
              {chosen && <Inside href="/apps">Mirá la lista completa</Inside>}.
            </p>
          )}
        </Section>
      </Columns>
    </>
  );
}
