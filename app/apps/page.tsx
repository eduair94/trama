import type { Metadata } from 'next';
import { Fragment, type ReactNode } from 'react';
import { Emergency, HelpBox, Report } from '@/components/blocks';
import { Box, Bullets, Card, Columns, Day, Details, Dialable, Heading, Inside, Outside, Section, Small, Sources } from '@/components/ui';
import { Filters } from '@/components/filters';
import { APA_MODEL, APPS, CHECKED_ON, GAPS } from '@/content/apps';
import {
  addressOf,
  EVIDENCE,
  evidenceKeys,
  filtersFrom,
  findApps,
  NEEDS,
  storesOf,
  withEvidence,
  type App,
  type Evidence,
} from '@/lib/apps';
import { choicesOf, listOf } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { plural } from '@/lib/text';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  return pageMetadata('/apps', { index: !Object.keys(filtersFrom(await searchParams)).length });
}

const Sheet = ({ app }: { app: App }) => (
  <Card id={app.slug}>
    <h3 className="text-h3">{app.name}</h3>
    <p className="max-w-text">{app.summary}</p>
    <Small>
      <strong>Para:</strong> {app.needs.map((need) => NEEDS[need]).join(', ')}. <strong>Idioma:</strong> {app.languages}.{' '}
      <strong>Costo:</strong> {app.cost}.
    </Small>
    <div className="stack">
      <p className="max-w-text">
        <strong>{EVIDENCE[app.evidence.level]}.</strong> {app.evidence.text}
      </p>
      {app.evidence.studies.length > 0 && <Sources sources={app.evidence.studies} />}
    </div>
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
    <ul className="flex flex-wrap gap-x-5 gap-y-3 font-bold">
      {storesOf(app).map((store) => (
        <li key={store.name}>
          <Outside href={store.url} alone>
            {app.name} {store.name}
          </Outside>
        </li>
      ))}
    </ul>
    <Details summary={`Tus datos y uso en tratamiento de ${app.name}`}>
      <div className="stack max-w-text">
        <p>
          <strong>En un tratamiento.</strong> {app.inTreatment}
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
        <Sources sources={app.sources} />
      </div>
    </Details>
  </Card>
);

/** What each level means. The numbers and the names come from the list, so they never say something else than the sheets. */
const LEVELS: Record<Evidence, string> = {
  improved: 'tienen un ensayo que encontró mejoras',
  unclear: 'se estudiaron, sin pruebas claras de que funcionen',
  none: 'no tienen estudios que hayamos encontrado',
};
const MEANING: Record<Evidence, ReactNode> = {
  improved: (
    <>
      {withEvidence('improved').map((app, index) => (
        <Fragment key={app.slug}>
          {index > 0 && ' y '}
          <Inside href={`/apps#${app.slug}`}>{app.name}</Inside>
        </Fragment>
      ))}
      . Nos basamos en un ensayo de cada una, con límites que contamos en su ficha.
    </>
  ),
  unclear: 'No hubo una mejora clara, no se comparó con otro grupo, o se probó en personas con otro problema o sin el diagnóstico.',
  none: 'No se sabe si ayudan.',
};

const Proof = () => (
  <Box title="Pocas tienen pruebas de que ayuden">
    <p className="max-w-text">
      Un ensayo compara a personas que usan la app con otras que no la usan. De las {APPS.length} apps de esta lista:
    </p>
    <Bullets
      items={evidenceKeys.map((level) => (
        <Fragment key={level}>
          <strong>
            {withEvidence(level).length} {LEVELS[level]}.
          </strong>{' '}
          {MEANING[level]}
        </Fragment>
      ))}
    />
  </Box>
);

export default async function Apps({ searchParams }: { searchParams: Search }) {
  const filters = filtersFrom(await searchParams);
  const found = findApps(filters);
  const chosen = Object.keys(filters).length > 0;
  const isCrisis = listOf(filters.para).includes('crisis');
  return (
    <>
      <Heading path="/apps" title="Apps de salud mental">
        <p>
          Para usar entre consultas o para que un profesional las proponga. Cada ficha dice para qué sirve, qué muestran los estudios,
          cuánto cuesta y qué hace con tus datos.
        </p>
        <p>
          Una app no reemplaza un tratamiento. Si ya tenés uno, <Inside href="/consulta">hablalo en la consulta</Inside>.
        </p>
        <Small className="flex flex-wrap gap-3">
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
            {!isCrisis && <HelpBox />}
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
          </>
        }
      >
        {isCrisis && (
          <div className="mb-5 space-y-5">
            <Emergency />
            <HelpBox />
          </div>
        )}
        <Proof />
        <Section id="buscar" title="Elegir">
          <Filters
            action="/apps"
            filters={filters}
            addressOf={addressOf}
            questions={[{ name: 'para', title: 'Para qué', none: 'Cualquier necesidad', groups: [{ options: choicesOf(NEEDS) }] }]}
            toggles={[{ name: 'idioma', value: 'es', title: 'Idioma', label: 'En español' }]}
          />
        </Section>
        <Section id="lista" title={found.length ? plural(found.length, 'app', 'apps') : 'Ninguna con esos filtros'}>
          {found.length ? (
            <ul className="space-y-4">
              {found.map((app) => (
                <Sheet key={app.slug} app={app} />
              ))}
            </ul>
          ) : (
            <p>
              {filters.idioma && 'Puede haber alguna en inglés. '}
              {chosen && <Inside href="/apps">Mirá la lista completa</Inside>}.
            </p>
          )}
        </Section>
        <div className="mt-5">
          <Box title="Lo que no encontramos">
            <Bullets items={GAPS} />
            <p>
              <Outside href="https://www.abrigo.info/">Abrigo</Outside>, hecha en Uruguay, salió en octubre de 2026. No cumple{' '}
              <Inside href="#elegimos">nuestras condiciones</Inside>: no encontramos estudios ni que la haga un organismo público o sin
              fines de lucro.
            </p>
          </Box>
        </div>
      </Columns>
    </>
  );
}
