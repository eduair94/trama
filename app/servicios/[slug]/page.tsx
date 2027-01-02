import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Emergency, HelpBox, LeaveFast, Part, Report } from '@/components/blocks';
import { Agreements, Comments, Gallery, Opinions, Precedents, Score } from '@/components/centre';
import { Phones } from '@/components/service';
import { Amounts, Box, Columns, cx, Day, Heading, Inside, JsonLd, Mail, Outside, Row, Section, Small, Sources } from '@/components/ui';
import { centreBySlug, hasPoints } from '@/lib/inpatient';
import { pageMetadata } from '@/lib/metadata';
import {
  addressOf,
  descriptionOf,
  findServices,
  KINDS,
  PEOPLE,
  RUN_BY,
  searchTitleOf,
  serviceBySlug,
  whereOf,
  type Service,
} from '@/lib/services';
import { serviceData } from '@/lib/structured';
import { isAboutHarm } from '@/lib/violence';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceBySlug((await params).slug);
  return service
    ? pageMetadata(`/servicios/${service.slug}`, {
        title: searchTitleOf(service),
        description: descriptionOf(service),
      })
    : { title: 'No encontramos ese servicio' };
}

const Contact = ({ service }: { service: Service }) => (
  <Box title="Contacto" className="mb-5">
    {service.phones.length > 0 && <Phones phones={service.phones} />}
    {service.hours && <p>{service.hours}</p>}
    {service.mail && (
      <p>
        <Mail address={service.mail} />
      </p>
    )}
    {service.site && (
      <p>
        <Outside href={service.site}>Ir a su página</Outside>
      </p>
    )}
    <Small muted>
      Leído en sus páginas el <Day day={service.checkedOn} long />. No llamamos a los números: confirmá antes de ir.
    </Small>
  </Box>
);

export default async function ServicePage({ params }: Props) {
  const service = serviceBySlug((await params).slug);
  if (!service) notFound();
  const path = `/servicios/${service.slug}`;
  const kind = KINDS[service.kind];
  const centre = centreBySlug(service.slug);
  const families = service.people.includes('familias');
  const ages = service.people.filter((person) => person !== 'familias').map((person) => PEOPLE[person].toLowerCase());
  const others = findServices({ tipo: service.kind }).length - 1;
  return (
    <>
      <JsonLd data={serviceData(service)} />
      <Heading
        title={service.name}
        trail={centre ? { section: '/internacion', label: 'Internación', path } : { section: '/servicios', label: 'Servicios', path }}
      >
        <p>{service.summary}</p>
        <Small>{[kind.label, RUN_BY[service.runBy], whereOf(service)].filter(Boolean).join('. ')}.</Small>
        {(ages.length > 0 || families) && (
          <Small>
            {[
              ages.length > 0 && `Atiende a: ${ages.join(', ')}`,
              families && (ages.length > 0 ? 'Recibe también a familiares' : 'Recibe a familiares'),
            ]
              .filter(Boolean)
              .join('. ')}
            .
          </Small>
        )}
      </Heading>
      <Columns
        aside={
          <>
            <Emergency />
            <HelpBox />
            <Box title="Antes de elegir" tone="wash">
              <p>Trama no recomienda servicios ni cobra por figurar. No probamos lo que cuenta su página.</p>
              <p>
                <Inside href="/servicios#elegir">Qué preguntar antes de elegir</Inside>
              </p>
              <p>
                <Report about={path} alone>
                  Corregir o quitar esta ficha
                </Report>
              </p>
            </Box>
          </>
        }
      >
        {isAboutHarm(service.slug) && <LeaveFast className="mb-5" />}
        {/* First, not in the side column: on a phone that column comes last, and most people come for the number. */}
        <Contact service={service} />
        {centre && (
          <>
            <Gallery photos={centre.photos} />
            <Precedents centre={centre} />
          </>
        )}
        {service.caveat && (
          <Box title="Para tener en cuenta" tone="wash" className="mb-5">
            <p>{service.caveat}</p>
          </Box>
        )}
        <Part id="que-hace" title="Qué hace" items={service.about} />
        <Part id="ofrece" title="Qué ofrece" items={service.offers} />
        <Part id="entrar" title="Cómo se entra" items={service.access} />
        {centre && !centre.publicOf && <Agreements centre={centre} />}
        {/* Nobody asks the price of a public ward before going in. */}
        {(service.cost || !centre?.publicOf) && (
          <Section id="costo" title="Cuánto cuesta">
            <p>
              <Amounts>{service.cost ?? 'Su página no lo dice. Preguntalo antes de empezar.'}</Amounts>
            </p>
          </Section>
        )}
        {service.places.length > 0 && (
          <Section id="lugares" title="Dónde queda">
            <ul className={cx('grid gap-x-8', service.places.length > 1 && 'sm:grid-cols-2')}>
              {service.places.map((place) => (
                <Row key={[place.name, place.address, place.city, place.department].join()} compact>
                  {place.name && <strong className="block">{place.name}</strong>}
                  <p>{[place.address, place.city !== place.department && place.city, place.department].filter(Boolean).join(', ')}</p>
                  {place.hours && <Small>{place.hours}</Small>}
                  {place.phones && <Phones phones={place.phones} />}
                  {place.note && <Small muted>{place.note}</Small>}
                  {place.mail && (
                    <Small>
                      <Mail address={place.mail} />
                    </Small>
                  )}
                </Row>
              ))}
            </ul>
          </Section>
        )}
        {centre && (
          <>
            <Opinions reviews={centre.reviews} />
            <Comments comments={centre.comments} about={path} />
            {hasPoints(centre) && <Score centre={centre} />}
          </>
        )}
        <Part id="profesionales" title="Para profesionales" items={service.professionals} />
        <Part id="falta" title="Qué no dice su página" items={service.unknowns} />
        <Section id="fuentes" title="De dónde sale">
          <Sources sources={service.sources} />
          {others > 0 && (
            <p>
              <Inside href={addressOf({ tipo: service.kind })} alone strong>
                {others === 1 ? 'Otro servicio' : `Otros ${others} servicios`} de «{kind.label}»
              </Inside>
            </p>
          )}
        </Section>
      </Columns>
    </>
  );
}
