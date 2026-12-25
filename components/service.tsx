import { RUN_BY, whereOf, type Service, type ServicePhone } from '@/lib/services';
import { Phone, Row, Small, TitleLink } from './ui';

export const ServiceList = ({ services }: { services: Service[] }) => (
  <ul>
    {services.map((service) => (
      <Row key={service.slug} compact>
        <TitleLink href={`/servicios/${service.slug}`} level={3} prefetch={false}>
          {service.name}
        </TitleLink>
        <p className="mt-1">{service.summary}</p>
        <Small muted>{[whereOf(service), RUN_BY[service.runBy], service.free && 'Gratis'].filter(Boolean).join('. ')}.</Small>
      </Row>
    ))}
  </ul>
);

export const Phones = ({ phones }: { phones: ServicePhone[] }) => (
  <ul>
    {phones.map(({ number, note }) => (
      <li key={number + note}>
        <Phone number={number} className="text-link underline" />
        {note && <span className="font-sans text-small"> {note}</span>}
      </li>
    ))}
  </ul>
);
