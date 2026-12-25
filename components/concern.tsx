import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CONCERNS } from '@/content/concerns';
import { concernAt, concernsIn, pathOf, SECTIONS, servicesFor, type Concern, type SectionKey, type Shelf } from '@/lib/concerns';
import { pageMetadata } from '@/lib/metadata';
import type { PagePath } from '@/lib/pages';
import { trailData } from '@/lib/structured';
import { clip } from '@/lib/text';
import { Emergency, HelpBox, PageIndex, Part, Report } from './blocks';
import { ServiceList } from './service';
import {
  Box,
  Bullets,
  Columns,
  Day,
  Dialable,
  Entries,
  Entry,
  Heading,
  Inside,
  JsonLd,
  Outside,
  Row,
  Section,
  Small,
  Sources,
  TitleLink,
} from './ui';

/* The two sections of what a person may be going through, `/adicciones` and `/trastornos`, are the same pages. */

const ConcernList = ({ concerns, level }: { concerns: Concern[]; level: 2 | 3 }) => (
  <Entries two>
    {concerns.map((concern) => (
      <Entry key={concern.slug}>
        <TitleLink href={pathOf(concern)} level={level} prefetch={false}>
          {concern.name}
        </TitleLink>
        <p>{concern.summary}</p>
      </Entry>
    ))}
  </Entries>
);

/** Every entry of a section, by shelf. */
export const ConcernShelves = ({ section }: { section: SectionKey }) =>
  Object.entries(SECTIONS[section].shelves).map(([shelf, label]) => (
    <Section key={shelf} id={shelf} title={label}>
      <ConcernList concerns={concernsIn(section, shelf as Shelf)} level={3} />
    </Section>
  ));

/** What a page about health must say about itself. */
export const NotDiagnosis = ({ about, children }: { about: string; children?: React.ReactNode }) => (
  <Box title="Qué es esta página" tone="wash">
    <p>Información para orientarte. No sirve para diagnosticar ni reemplaza una consulta: el tratamiento lo decidís con un profesional.</p>
    {children}
    <p>
      <Report about={about} alone>
        Corregir o sumar algo
      </Report>
    </p>
  </Box>
);

/** The other doors, from any of these pages. */
const DOORS = [
  ['/ayuda#atenderte', 'Cómo pedir atención', 'En tu prestador, y en cuánto tiempo te tienen que ver.'],
  ['/beneficios', 'Beneficios', 'Boletos, subsidios, pensiones, trabajo y estudio.'],
  ['/beneficios/con-tu-psiquiatra', 'Trámites con tu psiquiatra', 'Cómo empezarlos en la consulta.'],
  ['/guia', 'Derechos', 'Consentimiento, internación e historia clínica.'],
] as const;
export const MoreHelp = () => (
  <Section title="También puede servirte">
    <Entries>
      {DOORS.map(([href, name, detail]) => (
        <Entry key={href}>
          <TitleLink href={href} level={3}>
            {name}
          </TitleLink>
          <p>{detail}</p>
        </Entry>
      ))}
    </Entries>
  </Section>
);

export function concernMetadata(section: SectionKey, slug: string): Metadata {
  const concern = concernAt(section, slug);
  return concern
    ? pageMetadata(pathOf(concern), {
        title: concern.title,
        description: clip(`${concern.summary} Por dónde empezar en Uruguay, dónde atenderse, grupos y recursos.`, 170),
      })
    : { title: 'No encontramos ese tema' };
}

export function ConcernPage({ section, slug }: { section: SectionKey; slug: string }) {
  const concern = concernAt(section, slug);
  if (!concern) notFound();
  const path = pathOf(concern);
  const { label } = SECTIONS[section];
  const services = servicesFor(concern);
  const others = concernsIn(
    section,
    concern.shelf,
    CONCERNS.filter((other) => other !== concern),
  );
  const parts = {
    empezar: 'Por dónde empezar',
    ...(services.length > 0 && { lugares: 'Dónde atenderse y grupos' }),
    senales: 'Cuándo conviene consultar',
    ayuda: 'Qué ayuda existe',
    ...(concern.near?.length && { acompanar: 'Si es alguien cercano' }),
    ...(concern.law?.length && { norma: 'Qué dice la norma' }),
    ...(concern.resources.length > 0 && { recursos: 'Para leer, usar o sumarte' }),
  };
  return (
    <>
      <JsonLd data={trailData(`/${section}` as PagePath, label, path, concern.name)} />
      <Heading title={concern.name}>
        <p>{concern.summary}</p>
        <Small>
          <Inside href={`/${section}`} alone>
            Todo sobre {label.toLowerCase()}
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            <PageIndex sections={parts} />
            <HelpBox />
            <MoreHelp />
            <NotDiagnosis about={path}>
              <p>
                Leímos cada fuente el <Day day={concern.checkedOn} long />. No llamamos a los teléfonos.
              </p>
            </NotDiagnosis>
          </>
        }
      >
        {/* First, not in the side column: on a phone that column comes last. */}
        {concern.urgent?.length ? (
          <Emergency className="mb-9">
            <Bullets
              items={concern.urgent.map((sign) => (
                <Dialable key={sign}>{sign}</Dialable>
              ))}
            />
          </Emergency>
        ) : null}
        {concern.notice && (
          <Box title="Para tener en cuenta" tone="wash" className="mb-9">
            <p>
              <Dialable>{concern.notice}</Dialable>
            </p>
          </Box>
        )}
        <Part id="empezar" title={parts.empezar} items={concern.start} ordered />
        {services.length > 0 && (
          <Section id="lugares" title="Dónde atenderse y grupos">
            <p>Cada ficha dice cómo se entra, cuánto cuesta y qué falta preguntar. No es una recomendación.</p>
            <ServiceList services={services} />
          </Section>
        )}
        <Part id="senales" title={parts.senales} items={concern.signs} />
        <Part id="ayuda" title={parts.ayuda} items={concern.helps} />
        <Part id="acompanar" title="Si es alguien cercano" items={concern.near} />
        <Part id="norma" title="Qué dice la norma" items={concern.law} />
        {concern.resources.length > 0 && (
          <Section id="recursos" title="Para leer, usar o sumarte">
            <ul>
              {concern.resources.map((resource) => (
                <Row key={resource.url} compact>
                  <h3 className="text-h3">
                    <Outside href={resource.url} className="outside link">
                      {resource.title}
                    </Outside>
                  </h3>
                  <p>{resource.detail}</p>
                  <Small muted>{resource.from}</Small>
                </Row>
              ))}
            </ul>
          </Section>
        )}
        <Part id="falta" title="Qué no encontramos" items={concern.unknowns} />
        <Section id="fuentes" title="De dónde sale">
          <Sources sources={concern.sources} />
        </Section>
        {others.length > 0 && (
          <Section id="otros" title="Temas cercanos">
            <ConcernList concerns={others} level={3} />
          </Section>
        )}
      </Columns>
    </>
  );
}
