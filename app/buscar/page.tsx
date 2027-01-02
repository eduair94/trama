import type { Metadata } from 'next';
import { cache } from 'react';
import { AskLink } from '@/components/ask-link';
import { Doors, Emergency, HelpBox, IfHurt, Report } from '@/components/blocks';
import { WorkList } from '@/components/research';
import { SiteSearch } from '@/components/site-search';
import { Box, Columns, Details, Entries, Entry, Heading, Inside, Section, Small, TitleLink } from '@/components/ui';
import { siteWordsFrom } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { areOfAuthor, findWorks, worksAddress, type Work } from '@/lib/research';
import type { Search } from '@/lib/requests';
import { GROUPS, listWords, searchSite, type Found } from '@/lib/search';
import { plural } from '@/lib/text';
import { helpGoesFirst, inDanger, isAboutViolence, isCrisis, tellingOf } from '@/lib/words';

// The title and the page need the same spelling correction. Share it only within this request.
const resultsFor = cache((q: string) => {
  const answer = searchSite(q);
  const danger = inDanger(q) || inDanger(answer.instead);
  const violence = isAboutViolence(q) || isAboutViolence(answer.instead);
  return { ...answer, danger, violence };
});

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const q = siteWordsFrom((await searchParams).q);
  if (!q) return pageMetadata('/buscar', {});
  // An explicit search has its own address. Do not repeat a sensitive query in the tab title.
  const { danger, violence } = resultsFor(q);
  return pageMetadata('/buscar', { ...(!danger && !violence && { title: `«${q}» en Trama` }), index: false });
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

const NOTHING = { words: '', works: [] as Work[] };
const asWords = (q: string | undefined) => listWords(tellingOf(q ?? ''));
const worksWith = (q: string | undefined) => {
  const words = asWords(q);
  const works = words ? findWorks({ q: words }) : [];
  return works.length ? { words, works } : undefined;
};

export default async function SearchPage({ searchParams }: { searchParams: Search }) {
  const q = siteWordsFrom((await searchParams).q);
  const { groups, total, nearly, instead, danger, violence } = resultsFor(q ?? '');
  // What was typed first: a surname that no page has may sign a work, and look like the misspelling of another one.
  const { words, works } = danger ? NOTHING : (worksWith(q) ?? worksWith(instead) ?? NOTHING);
  const isOnlyInWorks = Boolean(instead) && works.length > 0 && words === asWords(q);
  // Whoever looks for a person wants what they signed, not what the pages say of a word that looks like the name.
  const areFirst = isOnlyInWorks && areOfAuthor(works, words);
  const helpFirst = helpGoesFirst(q, !total || nearly || Boolean(instead));
  const isInCrisis = isCrisis(q) || isCrisis(instead);
  const studies = works.length > 0 && (
    <Section id="trabajos" title="Trabajos de investigación">
      <WorkList works={works.slice(0, SHOWN)} />
      {works.length > SHOWN && (
        <p className="mt-4">
          <Inside href={worksAddress({ q: words })} alone>
            Ver los {works.length} trabajos
          </Inside>
        </p>
      )}
    </Section>
  );
  return (
    <>
      <Heading path={q ? undefined : '/buscar'} title={q && !danger && !violence ? `«${q}»` : 'Buscar en Trama'} alone={danger || violence}>
        <SiteSearch words={q} onField />
      </Heading>
      <Columns
        first={
          helpFirst || violence ? (
            <>
              {isInCrisis && <HelpBox />}
              {violence ? <IfHurt /> : isInCrisis && <Emergency />}
              {!isInCrisis && helpFirst && <HelpBox />}
            </>
          ) : undefined
        }
        aside={
          <>
            {!helpFirst && <HelpBox />}
            <Box title="Qué busca" tone="wash">
              <p>Temas, servicios, beneficios, psiquiatras, guías, apps, compromisos, noticias e investigación. Trama no diagnostica.</p>
              <Small>
                No guardamos lo que escribís. Las tesis y los artículos tienen, además,{' '}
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
                : !(total + works.length)
                  ? `No encontramos nada con «${q}».`
                  : isOnlyInWorks
                    ? `${plural(works.length, 'trabajo', 'trabajos')} de investigación con «${q}». En las demás páginas no está: mostramos lo que tienen con «${instead}».`
                    : instead
                      ? `No hay nada con «${q}». Esto es lo que encontramos con «${instead}»:`
                      : nearly
                        ? 'Ninguna página tiene todas esas palabras. Esto es lo que más se acerca:'
                        : `${plural(total + works.length, 'resultado', 'resultados')} con «${q}».`}
            </p>
            {!danger && <AskLink question={q}>Preguntarle a la IA de Trama</AskLink>}
          </div>
        )}
        {areFirst && studies}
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
        {/* After everything else: whoever looks for help has it before a study about it. */}
        {!areFirst && studies}
        {!total && !works.length && (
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
