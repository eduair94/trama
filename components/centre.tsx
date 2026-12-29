import {
  ANSWERS,
  criteria,
  CRITERIA,
  hasPoints,
  isOpen,
  PENALTY,
  providersOf,
  type AnswerKey,
  type Centre,
  type Comment,
  type Listed,
  type Photo,
  type Reviews,
  type Shown,
} from '@/lib/inpatient';
import { whereOf } from '@/lib/services';
import { decimal, plural } from '@/lib/text';
import { Bars } from './bars';
import { Report } from './blocks';
import { PhotoWindow } from './photo-window';
import { Drawing } from './symbols';
import { Bullets, cx, Day, Details, Inside, Outside, Phone, Row, Section, Small, Sources, TitleLink } from './ui';

/* A place with psychiatric admission: its card in `/internacion` and what its own page adds to the one of a service. */

const address = ({ file }: Photo, width: 480 | 960) => `/fotos/${file}-${width}.webp`;
/** `sizes`: how wide it is drawn. `first`: it is in sight when the page opens, so it does not wait. */
export const Picture = ({ photo, sizes, first, className }: { photo: Photo; sizes: string; first?: boolean; className?: string }) => (
  <img
    src={address(photo, 480)}
    srcSet={`${address(photo, 480)} 480w, ${address(photo, 960)} 960w`}
    sizes={sizes}
    width={960}
    height={640}
    alt={photo.alt}
    loading={first ? 'eager' : 'lazy'}
    fetchPriority={first ? 'high' : undefined}
    decoding="async"
    className={cx('aspect-3/2 w-full object-cover', className)}
  />
);
/** In the place of a picture, when the centre publishes none that can be used. */
const NoPicture = () => (
  <div
    data-room="Ocupa el lugar de una foto"
    className="relative isolate flex aspect-3/2 w-full items-center justify-center bg-blue text-cream"
  >
    <span aria-hidden="true" className="cuts absolute inset-0 -z-10 opacity-20 forced-colors:hidden" />
    <Drawing name="casa" className="h-2/5" />
  </div>
);

const STAR = 'M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z';
const Stars = ({ rating }: { rating: number }) => {
  const five = [0, 20, 40, 60, 80].map((left) => <path key={left} d={STAR} transform={`translate(${left})`} fill="currentColor" />);
  const width = rating * 20;
  return (
    <svg viewBox="0 0 100 20" aria-hidden="true" className="h-4.5 w-22.5 max-w-none forced-colors:hidden">
      <g className="text-hair">{five}</g>
      <svg viewBox={`0 0 ${width} 20`} width={width} height="20" className="text-link">
        {five}
      </svg>
    </svg>
  );
};
/** The figure says it; the stars only repeat it. */
export const Rating = ({ reviews, big }: { reviews: Reviews; big?: boolean }) => (
  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
    <span className="text-small">
      <strong className={cx('font-display leading-none', big ? 'text-h1' : 'text-h2')}>{decimal(reviews.rating, 1)}</strong> de 5
    </span>
    <Stars rating={reviews.rating} />
    <span className="text-small">{plural(reviews.count, 'opinión', 'opiniones')} en Google</span>
  </p>
);

/** Words that go together and are not to be pressed. */
const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((item) => (
      <li key={item} className="leading-tight rounded-control bg-wash px-2.5 py-1 text-small">
        {item}
      </li>
    ))}
  </ul>
);

const Meter = ({ total }: { total: number }) => (
  <div>
    <p className="flex flex-wrap justify-between gap-x-3 text-small">
      <span>Puntaje</span>
      <strong className="tabular-nums">{total} de 100</strong>
    </p>
    <span aria-hidden="true" className="mt-1.5 block h-2 overflow-hidden rounded-full bg-wash forced-colors:hidden">
      <span className="block h-full rounded-full bg-link" style={{ width: `${total}%` }} />
    </span>
  </div>
);

/** What is said of a centre that has no position, with its shape and its words. */
export const OpenCase = ({ children }: { children?: string }) => (
  <p className="flex items-start gap-2 text-small font-bold text-alert">
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 size-4 shrink-0">
      <path d="M8 1.5 15 14.5H1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 6v4M8 11.5V13" stroke="currentColor" strokeWidth="2" />
    </svg>
    Investigación abierta{children}
  </p>
);

const MOST_TAGS = 4;
const Providers = ({ centre }: { centre: Centre }) => {
  const providers = providersOf(centre);
  const shown = providers.length > MOST_TAGS + 1 ? providers.slice(0, MOST_TAGS) : providers;
  return (
    <div>
      <p className="mb-1.5 text-small font-bold">{providers.length ? 'Internan acá' : 'Convenios: no encontramos ninguno actual'}</p>
      {providers.length > 0 && (
        <Tags items={[...shown, ...(shown.length < providers.length ? [`y ${providers.length - shown.length} más`] : [])]} />
      )}
      {centre.claims && <Small className="mt-1.5">Dice que recibe de muchas mutualistas, sin nombrarlas.</Small>}
    </div>
  );
};
export const CentreCard = ({ centre, first }: { centre: Shown | Listed; first?: boolean }) => {
  const { service, photos, reviews, neighbourhood } = centre;
  const position = hasPoints(centre) ? centre.position : undefined;
  const label = centre.closed ? 'Ya no recibe ingresos' : centre.works ? 'Sala en obras' : position && `Puesto ${position}`;
  const phone = service.phones[0] ?? service.places[0]?.phones?.[0];
  return (
    <li className="entry entry-photo">
      <div className="relative overflow-hidden">
        {photos[0] ? (
          <Picture photo={photos[0]} first={first} sizes="(width >= 75rem) 380px, (width >= 40rem) 46vw, 92vw" className="photo" />
        ) : (
          <NoPicture />
        )}
        {label && <p className="absolute top-3 left-3 rounded-control bg-cream px-3 py-1.5 font-display font-bold text-night">{label}</p>}
      </div>
      <div className="stack grow p-5">
        <TitleLink href={`/servicios/${service.slug}`} prefetch={false} level={3}>
          {service.name}
        </TitleLink>
        <Small muted>{[neighbourhood, whereOf(service)].filter(Boolean).join(', ')}</Small>
        {isOpen(centre) && <OpenCase>{centre.publicOf ? undefined : ': sin puesto'}</OpenCase>}
        {reviews && <Rating reviews={reviews} />}
        {!reviews && !centre.publicOf && <Small muted>No encontramos opiniones en Google</Small>}
        {centre.publicOf ? <Small>{service.summary}</Small> : <Providers centre={centre} />}
        {/* Over the link of the title, which covers the card. */}
        {centre.publicOf && phone && (
          <p className="relative w-fit">
            <Phone number={phone.number} />
          </p>
        )}
      </div>
      {hasPoints(centre) && (
        <div className="px-5 pb-5">
          <Meter total={centre.total} />
        </div>
      )}
    </li>
  );
};
/** A free licence asks for its credit wherever the picture is; the ones of an institution are credited in its page. */
export const CentreCards = ({ centres, first }: { centres: (Shown | Listed)[]; first?: boolean }) => (
  <>
    <ul className="tiles-three pt-3">
      {centres.map((centre, index) => (
        <CentreCard key={centre.slug} centre={centre} first={first && index < 1} />
      ))}
    </ul>
    <Credits photos={centres.flatMap(({ photos }) => photos.slice(0, 1)).filter(({ licence }) => licence)} />
  </>
);

/** Who took or published each picture. The free licences ask for the name, the licence and to say that it was cut. */
export const Credits = ({ photos }: { photos: Photo[] }) => {
  const sources = photos
    .filter(({ licence }) => !licence)
    .map(({ source }) => source)
    .filter((source, index, all) => all.findIndex(({ url }) => url === source.url) === index);
  const free = photos.flatMap(({ file, source, licence }) => (licence ? [{ file, source, ...licence }] : []));
  return (
    <>
      {sources.length > 0 && (
        <Small muted>
          Fotos que publica la institución:{' '}
          {sources.map((source, index) => (
            <span key={source.url}>
              {index > 0 && '; '}
              <Outside href={source.url}>{source.name}</Outside>
            </span>
          ))}
          .
        </Small>
      )}
      {free.length > 0 && (
        <Small muted>
          Fotos con licencia libre, recortadas:{' '}
          {free.map(({ file, source, by, year, name, url }, index) => (
            <span key={file}>
              {index > 0 && '; '}
              <Outside href={source.url}>{source.name}</Outside>, de {by}, {year}, <Outside href={url}>{name}</Outside>
            </span>
          ))}
          .
        </Small>
      )}
    </>
  );
};

/** Its pictures at the top of its page: one large and the others under it. A press opens them over the whole window. */
export const Gallery = ({ photos }: { photos: Photo[] }) =>
  photos.length > 0 && (
    <figure className="mb-5">
      <PhotoWindow
        slides={photos.map((photo, index) => ({
          file: photo.file,
          alt: photo.alt,
          large: address(photo, 960),
          small: (
            <Picture
              photo={photo}
              first={!index}
              sizes={index ? '(width >= 75rem) 240px, 30vw' : '(width >= 75rem) 740px, (width >= 54rem) 58vw, 92vw'}
            />
          ),
          credit: <Credits photos={[photo]} />,
        }))}
      />
      <figcaption className="mt-2">
        <Credits photos={photos} />
      </figcaption>
    </figure>
  );

/** Before what the centre says of itself: whoever is choosing has to know. */
export const Precedents = ({ centre }: { centre: Centre }) =>
  centre.precedents.length > 0 && (
    <Section id="antecedentes" title="Fallas y hechos graves publicados" className="mb-6">
      <ul>
        {centre.precedents.map(({ year, text, stage, sources }) => (
          <Row key={text}>
            <p className="font-bold">{stage === 'open' ? `${year}. La investigación sigue abierta` : year}</p>
            <p className="max-w-text">{text}</p>
            <Sources sources={sources} />
          </Row>
        ))}
      </ul>
      <Small muted>Que no figure ninguno en otra ficha no prueba que no los haya: sólo contamos lo que se publicó.</Small>
    </Section>
  );

export const Agreements = ({ centre }: { centre: Centre }) => (
  <Section id="convenios" title="Quién interna acá">
    {centre.agreements.length > 0 ? (
      <ul>
        {centre.agreements.map(({ provider, says, year, source }) => (
          <Row key={provider + source.url}>
            <h3 className="text-h3">{provider}</h3>
            <p className="max-w-text">{says}</p>
            <Small muted>
              {year}. <Outside href={source.url}>{source.name}</Outside>
            </Small>
          </Row>
        ))}
      </ul>
    ) : (
      <p>No encontramos ningún documento que nombre un prestador que interne acá. Preguntá en tu mutualista y en la clínica.</p>
    )}
    {centre.claims && (
      <p className="max-w-text">
        {centre.claims.says} <Outside href={centre.claims.source.url}>{centre.claims.source.name}</Outside>.
      </p>
    )}
    <p className="max-w-text">Los convenios cambian. Confirmalo con tu prestador antes de ir: es quien autoriza y paga la internación.</p>
  </Section>
);

/** `data-nosnippet`: neither a search engine nor our assistant (`pipeline/passages.ts`) repeats it without its warning. */
export const Comments = ({ comments = [], about }: { comments?: Comment[]; about: string }) =>
  comments.length > 0 && (
    <Section id="comentarios" data-nosnippet title="Comentarios anónimos sin confirmar">
      <p className="max-w-text">
        Llegaron por el formulario de Trama y los contamos con nuestras palabras. No encontramos ningún documento público que los confirme
        ni que los desmienta. No suman ni restan puntos.
      </p>
      <ul>
        {comments.map(({ received, says }) => (
          <Row key={received + says[0]}>
            <p className="font-bold">
              Una persona, en <Day day={received} long />
            </p>
            <Bullets items={says} />
          </Row>
        ))}
      </ul>
      <Small>
        <Report about={about} alone>
          Responder o corregir, si sos de la clínica
        </Report>
      </Small>
    </Section>
  );

const STARS = ['5 ★', '4 ★', '3 ★', '2 ★', '1 ★'];
export const Opinions = ({ reviews }: { reviews?: Reviews }) =>
  reviews && (
    <Section id="opiniones" title="Opiniones en Google">
      <Rating reviews={reviews} big />
      <Bars rows={reviews.stars.map((value, index) => ({ label: STARS[index]!, value }))} className="max-w-text" />
      <p className="max-w-text">
        Son de personas que eligieron escribir, y nadie comprueba si estuvieron ahí. No las copiamos porque cuentan la historia de otros.
      </p>
      <Small>
        <Outside href={reviews.url} alone>
          Leer las opiniones en Google Maps
        </Outside>
      </Small>
      <Small muted>
        Leído el <Day day={reviews.readOn} long />.
      </Small>
    </Section>
  );

export const Score = ({ centre }: { centre: Listed }) => {
  const missing = (Object.keys(ANSWERS) as AnswerKey[]).filter((key) => !centre.answers.includes(key));
  return (
    <Section id="puntaje" title="Su puntaje">
      <p>
        <strong>{centre.total} de 100.</strong>{' '}
        {centre.position ? `Puesto ${centre.position} de la lista.` : 'No tiene puesto mientras haya una investigación abierta.'} No mide la
        calidad de la atención.
      </p>
      <ul>
        {criteria.map((key) => (
          <Row key={key} compact>
            <p className="flex flex-wrap justify-between gap-x-4">
              <span>{CRITERIA[key].label}</span>
              <strong className="tabular-nums">
                {centre.points[key]} de {CRITERIA[key].most}
              </strong>
            </p>
          </Row>
        ))}
        {centre.penalty > 0 && (
          <Row compact>
            <p className="flex flex-wrap justify-between gap-x-4">
              <span>Falla encontrada por un juez u organismo público, últimos {PENALTY.years} años</span>
              <strong className="tabular-nums">−{centre.penalty}</strong>
            </p>
          </Row>
        )}
      </ul>
      {missing.length > 0 && (
        <Details summary="Qué respuestas no encontramos en su página">
          <Bullets items={missing.map((key) => ANSWERS[key])} />
        </Details>
      )}
      {centre.listed && (
        <p className="max-w-text">
          {centre.listed.says} <Outside href={centre.listed.source.url}>{centre.listed.source.name}</Outside>.
        </p>
      )}
      <p>
        <Inside href="/internacion#puntaje" alone strong>
          Ver todos los centros y cómo se calcula
        </Inside>
      </p>
    </Section>
  );
};
