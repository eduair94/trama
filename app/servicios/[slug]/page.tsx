import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HelpBox, Report } from '@/components/blocks';
import { Box, Bullets, Columns, Day, Heading, Inside, JsonLd, Mail, Outside, Phone, Row, Section, Small, Sources } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { addressOf, findServices, KINDS, PEOPLE, RUN_BY, serviceBySlug, whereOf, type Service, type ServicePhone } from '@/lib/services';
import { serviceData, trailData } from '@/lib/structured';
import { clip } from '@/lib/text';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceBySlug((await params).slug);
  return service
    ? pageMetadata(`/servicios/${service.slug}`, {
        title: service.searchTitle ?? service.name,
        description: clip(`${service.summary} ${whereOf(service)}.`, 170),
      })
    : { title: 'No encontramos ese servicio' };
}

const Phones = ({ phones }: { phones: ServicePhone[] }) => (
  <ul>
    {phones.map(({ number, note }) => (
      <li key={number + note}>
        <Phone number={number} className="text-link underline" />
        {note && <span className="font-sans text-small"> {note}</span>}
      </li>
    ))}
  </ul>
);

const Contact = ({ service }: { service: Service }) => (
  <Box title="Contacto" className="mb-9">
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

/** Two parts of the page in the same shape: a title and what its pages say. */
const Part = ({ id, title, items }: { id: string; title: string; items?: string[] }) =>
  items?.length ? (
    <Section id={id} title={title}>
      <Bullets items={items} />
    </Section>
  ) : null;

export default async function ServicePage({ params }: Props) {
  const service = serviceBySlug((await params).slug);
  if (!service) notFound();
  const path = `/servicios/${service.slug}`;
  const kind = KINDS[service.kind];
  const families = service.people.includes('familias');
  const ages = service.people.filter((person) => person !== 'familias').map((person) => PEOPLE[person].toLowerCase());
  const others = findServices({ tipo: service.kind }).length - 1;
  return (
    <>
      <JsonLd data={serviceData(service)} />
      <JsonLd data={trailData('/servicios', 'Servicios', path, service.name)} />
      <Heading title={service.name}>
        <p>{service.summary}</p>
        <Small className="mt-2">{[kind.label, RUN_BY[service.runBy], whereOf(service)].filter(Boolean).join('. ')}.</Small>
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
        <Small>
          <Inside href="/servicios" alone>
            Todos los servicios
          </Inside>
        </Small>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Si es urgente">
              <p>
                No esperes una respuesta de esta página. Si hay peligro ahora, llamá al <Phone inline number="911" /> o a la emergencia de
                tu prestador, o andá a la puerta de emergencia más cercana.
              </p>
            </Box>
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
        {/* First, not in the side column: on a phone that column comes last, and most people come for the number. */}
        <Contact service={service} />
        {service.caveat && (
          <Box title="Para tener en cuenta" tone="wash" className="mb-9">
            <p>{service.caveat}</p>
          </Box>
        )}
        <Part id="que-hace" title="Qué hace" items={service.about} />
        <Part id="ofrece" title="Qué ofrece" items={service.offers} />
        <Part id="entrar" title="Cómo se entra" items={service.access} />
        <Section id="costo" title="Cuánto cuesta">
          <p>{service.cost ?? 'Su página no lo dice. Preguntalo antes de empezar.'}</p>
        </Section>
        {service.places.length > 0 && (
          <Section id="lugares" title="Dónde queda">
            <ul>
              {service.places.map((place) => (
                <Row key={[place.name, place.address, place.city, place.department].join()} compact>
                  {place.name && <strong className="block font-sans">{place.name}</strong>}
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
        <Part id="profesionales" title="Para profesionales" items={service.professionals} />
        <Part id="falta" title="Qué no dice su página" items={service.unknowns} />
        <Section id="fuentes" title="De dónde sale">
          <Sources sources={service.sources} />
          {others > 0 && (
            <p className="mt-6">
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
