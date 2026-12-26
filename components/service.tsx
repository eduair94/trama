import { centreBySlug, isOpen } from '@/lib/inpatient';
import { RUN_BY, whereOf, type Service, type ServicePhone } from '@/lib/services';
import { OpenCase } from './centre';
import { Entries, Entry, Phone, Small, TitleLink } from './ui';

export const ServiceList = ({ services }: { services: Service[] }) => (
  <Entries>
    {services.map((service) => {
      const centre = centreBySlug(service.slug);
      return (
        <Entry key={service.slug}>
          <TitleLink href={`/servicios/${service.slug}`} level={3} prefetch={false}>
            {service.name}
          </TitleLink>
          <p>{service.summary}</p>
          {centre && isOpen(centre) && <OpenCase />}
          <Small muted>{[whereOf(service), RUN_BY[service.runBy], service.free && 'Gratis'].filter(Boolean).join('. ')}.</Small>
        </Entry>
      );
    })}
  </Entries>
);

/** Side by side while they fit. One that says whose it is takes the whole line. */
export const Phones = ({ phones }: { phones: ServicePhone[] }) => (
  <ul className="flex flex-wrap gap-2">
    {phones.map(({ number, note }) => (
      <li key={number + note} className={note ? 'basis-full' : undefined}>
        <Phone number={number} />
        {note && <span className="text-small"> {note}</span>}
      </li>
    ))}
  </ul>
);
