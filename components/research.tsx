import type { ReactNode } from 'react';
import type { Gap } from '@/content/research-gaps';
import { FORMATS, METHODS, THEMES, type ThemeKey } from '@/content/research-vocabulary';
import { placesOf, RECENT_FROM, RESEARCH, signedBy, themeAddress, workPath, WORKS, type Work } from '@/lib/research';
import { thousands } from '@/lib/text';
import { Report, WayList } from './blocks';
import { Box, Cover, cx, Day, Entries, Entry, Inside, Outside, Row, Small } from './ui';

/**
 * Works, each one with its page and where it can be read. Under the title goes what it found; what it studied when nobody
 * could tell that. `bare` leaves out the themes, for a page that is already about one.
 */
export const WorkList = ({ works, level = 3, bare }: { works: Work[]; level?: 2 | 3 | 5; bare?: boolean }) => {
  const Title = `h${level}` as const;
  return (
    <ul>
      {works.map((work) => (
        <Row key={work.id}>
          <article className="stack">
            <Title lang={work.lang} className="text-h3">
              <Inside href={workPath(work)} prefetch={false}>
                {work.title}
              </Inside>
            </Title>
            {(work.digest || work.about) && <p className="max-w-text">{work.digest?.answer ?? work.about}</p>}
            <div>
              <Small muted>
                {FORMATS[work.format]}, {work.year}. {work.where && `${work.where}. `}
                {signedBy(work)}
              </Small>
              <Small muted>
                {!bare && `${work.themes.map((theme) => THEMES[theme].label).join(', ')}. `}
                {work.methods.map((method) => METHODS[method]).join('. ')}
                {work.shared && '. Estudió varios países, entre ellos Uruguay'}
              </Small>
              <Small>
                {placesOf(work)
                  .filter(({ isFile }, index) => isFile || !index)
                  .map(({ href, label }) => (
                    <Outside key={href} href={href} alone className="mr-5">
                      {label}
                      <span className="sr-only">: {work.title}</span>
                    </Outside>
                  ))}
              </Small>
            </div>
          </article>
        </Row>
      ))}
    </ul>
  );
};

/** What is missing, as links to where each one is explained. */
export const GapLinks = ({ gaps }: { gaps: Gap[] }) => (
  <WayList ways={gaps.map((gap) => [`/investigacion/que-falta#${gap.id}`, gap.title])} />
);

/** Themes with how many works each one has. The bar repeats the figure beside the name. */
export const ThemeCounts = ({ rows }: { rows: { theme: ThemeKey; all: number; recent: number }[] }) => {
  const max = Math.max(...rows.map((row) => row.all));
  return (
    <Entries two>
      {rows.map(({ theme, all, recent }) => (
        <Entry key={theme}>
          <Cover href={themeAddress(theme)} prefetch={false}>
            {THEMES[theme].label}
          </Cover>
          <span aria-hidden="true" className="flex h-3 bg-wash forced-color-adjust-none">
            <span className="bg-ink" style={{ width: `${(recent / max) * 100}%` }} />
            <span className="bg-stone" style={{ width: `${((all - recent) / max) * 100}%` }} />
          </span>
          <Small muted>
            {all} {all === 1 ? 'trabajo' : 'trabajos'}, {recent} desde {RECENT_FROM}
          </Small>
        </Entry>
      ))}
    </Entries>
  );
};

/** What the catalog is and is not, wherever its counts are shown. */
export const CatalogBox = ({ children, className }: { children?: ReactNode; className?: string }) => (
  <Box title="Qué cuenta este catálogo" tone="wash" className={cx(className)}>
    <p>
      {thousands(WORKS.length)} trabajos sobre Uruguay publicados desde 2000. Salen de los repositorios de las universidades, del país y de
      otros, PubMed, OpenAlex, la Revista de Psiquiatría del Uruguay, la Revista Médica del Uruguay y ResearchGate, leídos el{' '}
      <Day day={RESEARCH.checkedOn} long />.
    </p>
    <p>
      <strong>Que no figure no prueba que no exista.</strong> No entran los trabajos finales de grado, lo que no está en esos catálogos ni
      las monografías de posgrado sin publicar.
    </p>
    <p>
      Una inteligencia artificial ordenó cada trabajo y escribió su página a partir del resumen o de una parte del texto. Puede equivocarse:{' '}
      <Report about="/investigacion">avisanos</Report>.
    </p>
    <p>
      En ResearchGate cada autor sube lo suyo: no todo pasó por la revisión de una revista. Si falta un trabajo,{' '}
      <Inside href="/profesionales/aportar?tipo=trabajo#formulario">mandanos el enlace</Inside>: puede servir como fuente de una página.
    </p>
    {children}
    <p>
      <Inside href="/como-trabajamos#investigacion" alone>
        Cómo lo armamos
      </Inside>
    </p>
  </Box>
);
