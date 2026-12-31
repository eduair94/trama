import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HelpBox, Report } from '@/components/blocks';
import { Box, Bullets, Columns, cx, Day, Heading, Inside, JsonLd, Outside, Phone, Row, Section, Small, Sources } from '@/components/ui';
import { CEILINGS, institution } from '@/content/institutions';
import { LINKEDIN } from '@/content/linkedin';
import type { PrivatePractice } from '@/content/private-practice';
import {
  CARES,
  caresOf,
  departmentsOf,
  DIRECTORY,
  hasWork,
  onlyTeaches,
  PSYCHIATRISTS,
  REGISTER,
  resultOf,
  titlesOf,
  type Care,
  type Place,
  type Practice,
  type Psychiatrist,
} from '@/lib/psychiatrists';
import { FORMATS } from '@/content/research-vocabulary';
import { signedWorks } from '@/lib/authors';
import { pageMetadata } from '@/lib/metadata';
import { workPath } from '@/lib/research';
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
/** Whoever sees children sees adolescents too, so both together would repeat it. */
const listOf = (cares: Care[]) =>
  cares
    .filter((care) => care !== 'adolescentes' || !cares.includes('ninos'))
    .map((care) => CARES[care].toLowerCase())
    .join(' y ');
const summaryOf = (person: Psychiatrist) => {
  if (!hasWork(person)) return `${titlesOf(person)}. Sólo figura en el registro del MSP: no sabemos dónde atiende.`;
  if (onlyTeaches(person)) return 'Psiquiatra. Enseña en la universidad; no sabemos dónde atiende.';
  const places = departmentsOf(person).join(', ');
  const cares = listOf(caresOf(person));
  return ['Psiquiatra.', cares && `Atiende: ${cares}.`, places && `${places}.`].filter(Boolean).join(' ');
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const person = await find(params);
  return person
    ? pageMetadata(`/psiquiatras/${person.slug}`, {
        title: `${person.name}, psiquiatra`,
        description: resultOf(person),
        // No image with the name: the networks would keep it after somebody asks to be removed.
        card: '/psiquiatras',
        // A page that only repeats the register is for whoever looks for it here, not for search engines.
        index: hasWork(person),
      })
    : { title: 'No encontramos esa ficha' };
}

const Places = ({ places }: { places: Place[] }) => (
  <ul className={cx('grid grid-cols-1 gap-x-6 gap-y-3', places.length > 2 && 'sm:grid-cols-2')}>
    {places.map((place) => (
      <li key={place.name + place.department + place.note}>
        <strong>{place.name}</strong>
        {place.name !== place.department && `, ${place.department}`}
        {place.note && <span className="block font-bold">{place.note}</span>}
        {place.address && <span className="block">{place.address}</span>}
        {place.hours && (
          <ul className="text-small">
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
  <div>
    <Sources sources={[source]} />
    <Small muted>
      Leída el <Day day={day} long />.
    </Small>
  </div>
);

const AtInstitution = ({ practice }: { practice: Practice }) => {
  const place = institution(practice.institution);
  return (
    <Row>
      <h3 className="text-h3">{place.name}</h3>
      {practice.role ? <p>{practice.role}.</p> : <p>Atiende: {listOf(practice.care)}.</p>}
      {!practice.role && practice.places.length > 0 && <Places places={practice.places} />}
      {place.ceiling && (
        <p>
          El tope para una consulta con especialista es de $ {decimal(place.ceiling)}, más IVA y timbres. La lista del ministerio no nombra
          a la psiquiatría aparte. <Outside href={CEILINGS.url}>Precios del MSP</Outside>
        </p>
      )}
      {place.kind === 'seguro' && <p>Lo que se paga depende de tu plan. La página no publica precios.</p>}
      {place.caveat && <p className="text-muted">{place.caveat}</p>}
      <ReadOn source={place.source} day={DIRECTORY.readOn[practice.institution]} />
    </Row>
  );
};

const Private = ({ practice }: { practice: PrivatePractice }) => (
  <Row>
    <h3 className="text-h3">{practice.clinic ?? 'Consulta particular'}</h3>
    {practice.care.length > 0 && <p>Atiende: {listOf(practice.care)}.</p>}
    {practice.places.length > 0 && <Places places={practice.places} />}
    {(practice.online || practice.home) && (
      <p>
        {practice.places.length > 0 ? 'También atiende' : 'Atiende'}{' '}
        {[practice.online && 'en línea', practice.home && 'a domicilio'].filter(Boolean).join(' y ')}.
      </p>
    )}
    <p>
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
  </Row>
);

/** The name is the only link between both, so the page never says that it is the same person. */
const LinkedIn = ({ person }: { person: Psychiatrist }) => {
  const profile = LINKEDIN[person.slug];
  const search = `https://www.linkedin.com/search/results/people/?${new URLSearchParams({ keywords: `${person.name} psiquiatra` })}`;
  return (
    <Section id="linkedin" title="LinkedIn">
      {profile ? (
        <>
          <p>
            <Outside href={profile}>Perfil de LinkedIn con el mismo nombre</Outside>
          </p>
          <p>
            Lo encontramos por el nombre y porque dice que trabaja en psiquiatría. No confirmamos que sea la misma persona, y lo que dice
            ese perfil no lo comprobó nadie. Si no es, <Report about={`/psiquiatras/${person.slug}`}>avisanos</Report>.
          </p>
        </>
      ) : (
        <p>
          No encontramos un perfil que podamos unir con esta ficha. Podés <Outside href={search}>buscar el nombre en LinkedIn</Outside>, que
          pide tener una cuenta. Puede haber otra gente que se llame igual.
        </p>
      )}
    </Section>
  );
};

export default async function PsychiatristPage({ params }: Props) {
  const person = await find(params);
  if (!person) notFound();
  const path = `/psiquiatras/${person.slug}`;
  const teaching = person.practices.filter((practice) => practice.role);
  const care = person.practices.filter((practice) => !practice.role);
  const about = person.own.flatMap((own) => own.about);
  const works = signedWorks(person);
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
      <Heading title={person.name} trail={{ section: '/psiquiatras', label: 'Psiquiatras', path }}>
        <p>{summaryOf(person)}</p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Antes de ir" tone="wash">
              {hasWork(person) && <p>Los horarios y lugares cambian seguido. Confirmalos con la institución o el consultorio.</p>}
              {care.some((practice) => practice.places.some((place) => place.hours?.some((hours) => hours.includes('(')))) && (
                <p>Un número entre paréntesis en el horario, como (2°), suele ser la semana del mes.</p>
              )}
              <p>
                Trama no recomienda profesionales ni cobra por figurar.{' '}
                <Inside href="/ayuda#atenderte">Cómo atenderte en tu prestador</Inside>
              </p>
              <p>
                <Inside href="/beneficios/con-tu-psiquiatra">Qué pedirle para una licencia, una pensión u otro trámite</Inside>
              </p>
            </Box>
            <Box title="¿Es tu ficha?">
              <p>Podés pedir que la corrijamos o la quitemos, sin explicar por qué.</p>
              <p>
                <Report about={path} alone>
                  Corregir o quitar esta ficha
                </Report>
              </p>
            </Box>
            <HelpBox />
          </>
        }
      >
        {!hasWork(person) && (
          <Section id="atiende" title="Dónde atiende">
            <p>
              No lo sabemos. Ninguna de las páginas que leemos dice dónde trabaja. Puede atender en una institución que no publica sus
              médicos, como ASSE, tener consulta particular o ya no ejercer: el registro no lo aclara.
            </p>
            <p>
              Podés preguntar en tu prestador si atiende ahí, o <Inside href="/psiquiatras">buscar a quien sabemos dónde atiende</Inside>.
            </p>
          </Section>
        )}
        {(care.length > 0 || person.own.length > 0) && (
          <Section id="atiende" title="Dónde atiende">
            <ul>
              {person.own.map((practice) => (
                <Private key={practice.source.url} practice={practice} />
              ))}
              {care.map((practice) => (
                <AtInstitution key={practice.institution} practice={practice} />
              ))}
            </ul>
          </Section>
        )}
        {teaching.length > 0 && (
          <Section id="docencia" title="Docencia">
            <ul>
              {teaching.map((practice) => (
                <AtInstitution key={practice.institution} practice={practice} />
              ))}
            </ul>
          </Section>
        )}
        {about.length > 0 && (
          <Section id="formacion" title="Formación y trabajo">
            <p>Es lo que dice su página. No lo comprobamos.</p>
            <Bullets items={about} />
            <Sources sources={person.own.map((own) => own.source)} />
          </Section>
        )}
        {works.length > 0 && (
          <Section id="investigaciones" title="Investigaciones que firmó">
            <ul>
              {works.map((work) => (
                <Row key={work.id} compact>
                  <Inside href={workPath(work)} prefetch={false} lang={work.lang}>
                    {work.title}
                  </Inside>
                  <Small muted>
                    {FORMATS[work.format]}, {work.year}. {work.where && `${work.where}.`}
                  </Small>
                </Row>
              ))}
            </ul>
            <Small muted>
              Son las de nuestro <Inside href="/investigacion/trabajos">catálogo</Inside> que pudimos comprobar: puede haber más.{' '}
              <Inside href="/como-trabajamos#firmas">Cómo sabemos quién firma</Inside>.
            </Small>
          </Section>
        )}
        <Section id="titulo" title="Título">
          <p>
            Título habilitado de {titlesOf(person).toLowerCase()}. Figura en el registro como <strong>{person.register}</strong>.
          </p>
          <Sources sources={[REGISTER]} />
          <Small muted>
            El registro del MSP tiene datos al <Day day={DIRECTORY.registerOn} long />. Unimos cada página con el registro por nombre y
            apellido: si ves un error, avisanos.
          </Small>
        </Section>
        <LinkedIn person={person} />
      </Columns>
    </>
  );
}
