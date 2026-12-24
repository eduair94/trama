import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Box, Columns, Day, Heading, HelpBox, JsonLd, Outside, Phone, Sources } from '@/components/ui';
import { CEILINGS, institution } from '@/content/institutions';
import type { PrivatePractice } from '@/content/private-practice';
import {
  CARES,
  caresOf,
  departmentsOf,
  DIRECTORY,
  onlyTeaches,
  PSYCHIATRISTS,
  REGISTER,
  type Care,
  type Place,
  type Practice,
  type Psychiatrist,
} from '@/lib/psychiatrists';
import type { Source } from '@/lib/processes';
import { absolute } from '@/lib/site';
import { decimal, thousands } from '@/lib/text';

interface Props {
  params: Promise<{ slug: string }>;
}
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return PSYCHIATRISTS.find((person) => person.slug === slug);
};
const SPECIALTY: Record<Care, string> = {
  adultos: 'Psiquiatría',
  ninos: 'Psiquiatría pediátrica',
  adolescentes: 'Psiquiatría de adolescentes',
};
/** Whoever sees children sees adolescents too, so both together would repeat it. */
const listOf = (cares: Care[]) =>
  cares
    .filter((care) => care !== 'adolescentes' || !cares.includes('ninos'))
    .map((care) => CARES[care].toLowerCase())
    .join(' y ');
const summaryOf = (person: Psychiatrist) => {
  if (onlyTeaches(person)) return 'Psiquiatra. Enseña en la universidad; no sabemos dónde atiende.';
  const places = departmentsOf(person).join(', ');
  const cares = listOf(caresOf(person));
  return ['Psiquiatra.', cares && `Atiende: ${cares}.`, places && `${places}.`].filter(Boolean).join(' ');
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const person = await find(params);
  return person
    ? {
        title: `${person.name}, psiquiatra`,
        description: `${summaryOf(person)} ${onlyTeaches(person) ? 'Cargo docente' : 'Lugares y horarios publicados'}, título registrado en el MSP y fuentes.`,
        alternates: { canonical: `/psiquiatras/${person.slug}` },
      }
    : { title: 'No encontramos esa ficha' };
}

const Places = ({ places }: { places: Place[] }) => (
  <ul className="mt-2 space-y-3">
    {places.map((place) => (
      <li key={place.name + place.department + place.note}>
        <strong className="font-sans">{place.name}</strong>
        {place.name !== place.department && `, ${place.department}`}
        {place.note && <span className="block font-bold">{place.note}</span>}
        {place.address && <span className="block">{place.address}</span>}
        {place.hours && (
          <ul className="font-sans text-small">
            {place.hours.map((hours) => (
              <li key={hours}>{hours}</li>
            ))}
          </ul>
        )}
      </li>
    ))}
  </ul>
);

/** Where it comes from and the day it was read: pages change and some are read by hand. */
const ReadOn = ({ source, day }: { source: Source; day: string }) => (
  <div className="mt-2">
    <Sources sources={[source]} />
    <p className="font-sans text-small text-muted">
      Leída el <Day day={day} long />.
    </p>
  </div>
);

const AtInstitution = ({ practice }: { practice: Practice }) => {
  const place = institution(practice.institution);
  return (
    <li className="border-t border-hair pt-4">
      <h3 className="text-h3">{place.name}</h3>
      {practice.role ? <p>{practice.role}.</p> : <p>Atiende: {listOf(practice.care)}.</p>}
      {!practice.role && practice.places.length > 0 && <Places places={practice.places} />}
      {place.ceiling && (
        <p className="mt-2">
          El tope para una consulta con especialista es de $ {decimal(place.ceiling)}, más IVA y timbres. La lista del ministerio no nombra
          a la psiquiatría aparte. <Outside href={CEILINGS.url}>Precios del MSP</Outside>
        </p>
      )}
      {place.kind === 'seguro' && <p className="mt-2">Lo que se paga depende de tu plan. La página no publica precios.</p>}
      {place.caveat && <p className="mt-2 text-muted">{place.caveat}</p>}
      <ReadOn source={place.source} day={place.readOn ?? DIRECTORY.checkedOn} />
    </li>
  );
};

const Private = ({ practice }: { practice: PrivatePractice }) => (
  <li className="border-t border-hair pt-4">
    <h3 className="text-h3">{practice.clinic ?? 'Consulta particular'}</h3>
    {practice.care.length > 0 && <p>Atiende: {listOf(practice.care)}.</p>}
    {practice.places.length > 0 && <Places places={practice.places} />}
    {(practice.online || practice.home) && (
      <p className="mt-2">
        {practice.places.length > 0 ? 'También atiende' : 'Atiende'}{' '}
        {[practice.online && 'en línea', practice.home && 'a domicilio'].filter(Boolean).join(' y ')}.
      </p>
    )}
    <p className="mt-2">
      {practice.price ? `Precio: $ ${thousands(practice.price.amount)}. ${practice.price.detail}` : 'No publica el precio de la consulta.'}
    </p>
    {practice.phone && (
      <p>
        {practice.clinic ? 'Teléfono de la clínica: ' : 'Teléfono: '}
        <Phone inline number={practice.phone} />
      </p>
    )}
    {practice.site && practice.site !== practice.source.url && (
      <p>
        <Outside href={practice.site}>Sitio propio</Outside>
      </p>
    )}
    <ReadOn source={practice.source} day={practice.checkedOn} />
  </li>
);

export default async function PsychiatristPage({ params }: Props) {
  const person = await find(params);
  if (!person) notFound();
  const path = `/psiquiatras/${person.slug}`;
  const teaching = person.practices.filter((practice) => practice.role);
  const care = person.practices.filter((practice) => !practice.role);
  const about = person.own.flatMap((own) => own.about);
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: person.name,
          jobTitle: 'Psiquiatra',
          url: absolute(path),
          worksFor: [
            ...person.practices.map((practice) => institution(practice.institution).name),
            ...person.own.flatMap((own) => own.clinic ?? []),
          ].map((name) => ({ '@type': 'Organization', name })),
        }}
      />
      <Heading title={person.name}>
        <p>{summaryOf(person)}</p>
        <p className="font-sans text-small">
          <Link href="/psiquiatras" className="inline-flex min-h-11 items-center link">
            Todos los psiquiatras
          </Link>
        </p>
      </Heading>
      <Columns
        aside={
          <div className="space-y-8">
            <Box title="Antes de ir" tone="wash">
              <p>Los horarios y lugares cambian seguido. Confirmalos con la institución o el consultorio.</p>
              {care.some((practice) => practice.places.some((place) => place.hours?.some((hours) => hours.includes('(')))) && (
                <p>Un número entre paréntesis en el horario, como (2°), suele ser la semana del mes.</p>
              )}
              <p>
                Trama no recomienda profesionales ni cobra por figurar.{' '}
                <Link href="/ayuda#atenderte" className="link">
                  Cómo atenderte en tu prestador
                </Link>
              </p>
            </Box>
            <Box title="¿Es tu ficha?">
              <p>Podés pedir que la corrijamos o la quitemos, sin explicar por qué.</p>
              <p>
                <Link href={`/contacto?sobre=${encodeURIComponent(path)}`} className="inline-flex min-h-11 items-center link">
                  Corregir o quitar esta ficha
                </Link>
              </p>
            </Box>
            <HelpBox />
          </div>
        }
      >
        {(care.length > 0 || person.own.length > 0) && (
          <section aria-labelledby="atiende" className="mb-10">
            <h2 id="atiende" className="text-h2">
              Dónde atiende
            </h2>
            <ul className="mt-4 space-y-5">
              {person.own.map((practice) => (
                <Private key={practice.source.url} practice={practice} />
              ))}
              {care.map((practice) => (
                <AtInstitution key={practice.institution} practice={practice} />
              ))}
            </ul>
          </section>
        )}
        {teaching.length > 0 && (
          <section aria-labelledby="docencia" className="mb-10">
            <h2 id="docencia" className="text-h2">
              Docencia
            </h2>
            <ul className="mt-4 space-y-5">
              {teaching.map((practice) => (
                <AtInstitution key={practice.institution} practice={practice} />
              ))}
            </ul>
          </section>
        )}
        {about.length > 0 && (
          <section aria-labelledby="formacion" className="mb-10">
            <h2 id="formacion" className="text-h2">
              Formación y trabajo
            </h2>
            <p className="mt-2">Es lo que dice su página. No lo comprobamos.</p>
            <ul className="mt-2 list-[square] space-y-1.5 pl-5">
              {about.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <Sources sources={person.own.map((own) => own.source)} className="mt-2" />
          </section>
        )}
        <section aria-labelledby="titulo">
          <h2 id="titulo" className="text-h2">
            Título
          </h2>
          <p className="mt-2">
            Título habilitado de {person.titles.map((title) => SPECIALTY[title]).join(' y ')}. Figura en el registro como{' '}
            <strong>{person.register}</strong>.
          </p>
          <Sources sources={[REGISTER]} className="mt-2" />
          <p className="mt-6 border-t border-hair pt-4 font-sans text-small text-muted">
            El registro del MSP tiene datos al <Day day={DIRECTORY.registerOn} long />. Unimos cada página con el registro por nombre y
            apellido: si ves un error, avisanos.
          </p>
        </section>
      </Columns>
    </>
  );
}
