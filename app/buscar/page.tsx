import type { Metadata } from 'next';
import { AskLink } from '@/components/ask-link';
import { Doors, Emergency, HelpBox, Report } from '@/components/blocks';
import { SiteSearch } from '@/components/site-search';
import { Box, Columns, Details, Entries, Entry, Heading, Inside, Section, Small, TitleLink } from '@/components/ui';
import { wordsFrom } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import type { Search } from '@/lib/requests';
import { GROUPS, searchSite, type Found } from '@/lib/search';
import { plural } from '@/lib/text';
import { helpGoesFirst, inDanger, isCrisis } from '@/lib/words';

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const q = wordsFrom((await searchParams).q);
  return pageMetadata('/buscar', q ? { ...(!inDanger(q) && { title: `«${q}» en Trama` }), index: false } : {});
}

/** The way in by section, for whoever has not typed anything or found nothing. */
const DOORS = [
  ['/ayuda', 'Pedir ayuda', 'Líneas gratuitas y cómo atenderte con tu prestador.'],
  ['/trastornos', 'Trastornos', 'Por dónde empezar en cada tema, con o sin diagnóstico.'],
  ['/adicciones', 'Adicciones', 'Alcohol, drogas, apuestas y pantallas: quién atiende.'],
  ['/servicios', 'Servicios', 'Atención pública, clínicas, psicoterapia y grupos.'],
  ['/beneficios', 'Beneficios', 'Boletos, subsidios y pensiones: quién y con qué papeles.'],
  ['/psiquiatras', 'Psiquiatras', 'Dónde trabajan y cuánto cuesta la consulta.'],
] as const;

const FoundList = ({ found }: { found: Found[] }) => (
  <Entries>
    {found.map(({ href, title, text }) => (
      <Entry key={href}>
        <TitleLink href={href} level={3} prefetch={false}>
          {title}
        </TitleLink>
        {text && <p>{text}</p>}
      </Entry>
    ))}
  </Entries>
);
/** The rest of a part opens in its place. One left over is shown too: a line for it would take the same room. */
const SHOWN = 4;

export default async function SearchPage({ searchParams }: { searchParams: Search }) {
  const q = wordsFrom((await searchParams).q);
  const { groups, total, nearly, instead } = searchSite(q ?? '');
  const danger = inDanger(q) || inDanger(instead);
  const helpFirst = helpGoesFirst(q, !total || nearly || Boolean(instead));
  return (
    <>
      <Heading path={q ? undefined : '/buscar'} title={q && !danger ? `«${q}»` : 'Buscar en Trama'}>
        <SiteSearch words={q} onField />
      </Heading>
      <Columns
        first={
          helpFirst ? (
            <>
              <HelpBox />
              {(isCrisis(q) || isCrisis(instead)) && <Emergency />}
            </>
          ) : undefined
        }
        aside={
          <>
            {!helpFirst && <HelpBox />}
            <Box title="Qué busca" tone="wash">
              <p>Temas, servicios, beneficios, psiquiatras, guías, apps, compromisos y noticias de este sitio. Trama no diagnostica.</p>
              <Small>
                No guardamos lo que escribís. Las tesis y los artículos tienen{' '}
                <Inside href="/investigacion/trabajos">su propio buscador</Inside>.
              </Small>
            </Box>
          </>
        }
      >
        {q && (
          <div role="status" className="stack mb-6">
            <p>
              {danger
                ? 'No tenés que resolverlo a solas. Acá hay quien puede ayudar:'
                : !total
                  ? `No encontramos nada con «${q}».`
                  : instead
                    ? `No hay nada con «${q}». Esto es lo que encontramos con «${instead}»:`
                    : nearly
                      ? 'Nada tiene todas esas palabras. Esto es lo que más se acerca:'
                      : `${plural(total, 'resultado', 'resultados')} con «${q}».`}
            </p>
            {!danger && <AskLink question={q}>Preguntarle a la IA de Trama</AskLink>}
          </div>
        )}
        {groups.map(({ group, found, more }) => {
          const shown = found.length > SHOWN + 1 ? found.slice(0, SHOWN) : found;
          const rest = found.slice(shown.length);
          return (
            <Section key={group} id={group} title={GROUPS[group]}>
              <FoundList found={shown} />
              {rest.length > 0 && (
                <Details summary={`Ver ${rest.length} más`} className="mt-3">
                  <FoundList found={rest} />
                </Details>
              )}
              {more && (
                <p className="mt-4">
                  <Inside href={more.href} alone>
                    Ver las {more.total} noticias
                  </Inside>
                </p>
              )}
            </Section>
          );
        })}
        {!total && (
          <Section id="secciones" title={q ? 'Probá por acá' : 'O entrá por sección'}>
            {q && (
              <p>
                Con menos palabras suele aparecer más. También podés mirar <Inside href="/indice">los temas de la A a la Z</Inside>. Si
                falta algo que debería estar, <Report about="/buscar">contanos</Report>.
              </p>
            )}
            <Doors doors={DOORS} two />
          </Section>
        )}
      </Columns>
    </>
  );
}
