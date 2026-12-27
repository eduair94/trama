import { concernsIn, SECTIONS, waysInto, type SectionKey, type Shelf } from '@/lib/concerns';
import { serviceBySlug, whereOf } from '@/lib/services';
import { guidePath, readerKeys, READERS, sourcesOf, type Place, type Reader, type Situation, type Tip } from '@/lib/situations';
import { Emergency, HelpBox, Numbered, PageIndex, Part, Ways } from './blocks';
import { MoreHelp, NotDiagnosis } from './about-health';
import {
  Box,
  Bullets,
  Card,
  Choices,
  Columns,
  Day,
  Details,
  Dialable,
  Entries,
  Entry,
  Heading,
  Inside,
  Phone,
  Row,
  Section,
  Sources,
  TitleLink,
} from './ui';

/* The guides of `/que-hacer`: what to do when something cannot wait, for whoever is close and for whoever lives it. */

const LABEL = 'Qué hacer';

/** The two doors of one subject. Their words are the same in every one, so who listens also hears what it is about. */
export const Doorways = ({ about, ways }: { about: string; ways: Partial<Record<Reader, string>> }) => (
  <p className="flex flex-wrap gap-2">
    {readerKeys.map(
      (reader) =>
        ways[reader] && (
          <Inside key={reader} href={ways[reader]} alone>
            <span>
              {READERS[reader]}
              <span className="sr-only">: {about}</span>
            </span>
          </Inside>
        ),
    )}
  </p>
);

/** The guides, one card each. */
export const SituationCards = ({ situations }: { situations: Situation[] }) => (
  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
    {situations.map((situation) => (
      <Card key={situation.slug} className="sm:last:odd:col-span-2">
        <h3 className="text-h3">{situation.name}</h3>
        <p className="mb-3">{situation.summary}</p>
        <div className="mt-auto">
          <Doorways about={situation.name} ways={{ cerca: guidePath(situation), mi: guidePath(situation, 'mi') }} />
        </div>
      </Card>
    ))}
  </ul>
);

/** Every addiction or disorder with its two doors, by shelf. */
export const ConcernDoors = ({ section }: { section: SectionKey }) =>
  Object.entries(SECTIONS[section].shelves).map(([shelf, label]) => (
    <Details key={shelf} summary={label}>
      <ul>
        {concernsIn(section, shelf as Shelf).map((concern) => (
          <Row key={concern.slug} compact>
            <h3 className="text-h3">{concern.name}</h3>
            <Doorways about={concern.name} ways={waysInto(concern)} />
          </Row>
        ))}
      </ul>
    </Details>
  ));

const TipText = ({ tip }: { tip: Tip }) => (
  <>
    <h3 className="text-h3">
      <Dialable>{tip.title}</Dialable>
    </h3>
    {tip.detail && (
      <p className="max-w-text">
        <Dialable>{tip.detail}</Dialable>
      </p>
    )}
    <p className="max-w-text">
      <strong>Por qué:</strong> <Dialable>{tip.why}</Dialable>
    </p>
    <Sources sources={tip.sources} />
  </>
);

/** Who can help, and why that one. A number is dialled from here; a page is pressed anywhere. */
const Places = ({ places }: { places: Place[] }) => (
  <Entries>
    {places.map((place) => {
      if ('phone' in place)
        return (
          <Card key={place.phone}>
            <h3 className="text-h3">{place.name}</h3>
            <p>
              <Phone number={place.phone} className="text-h3" />
            </p>
            <p>
              <Dialable>{place.why}</Dialable>
            </p>
            <Sources sources={[place.source]} />
          </Card>
        );
      const service = 'service' in place ? serviceBySlug(place.service) : undefined;
      // One that left the directory leaves this list too.
      if ('service' in place && !service) return null;
      const where = service && whereOf(service);
      const [href, name] = 'service' in place ? [`/servicios/${service!.slug}`, service!.name] : [place.href, place.name];
      return (
        <Entry key={href}>
          <TitleLink href={href} level={3}>
            {name}
          </TitleLink>
          <p>
            {place.why}
            {where && ` ${where}.`}
          </p>
        </Entry>
      );
    })}
  </Entries>
);

export function SituationPage({ situation, reader }: { situation: Situation; reader: Reader }) {
  const side = situation.sides[reader];
  const path = guidePath(situation, reader);
  const parts = {
    ...Object.fromEntries(side.moments.map(({ id, title }) => [id, title])),
    evitar: 'Qué evitar',
    lugares: 'A dónde acudir y por qué',
    ...(situation.unknowns.length > 0 && { falta: 'Qué no encontramos' }),
    fuentes: 'De dónde sale',
  };
  const phones = situation.places.flatMap((place) => ('phone' in place ? [place.phone] : []));
  /** First aid: the ambulance goes before the line to talk, which on a phone is the first number of the page. */
  const body = phones[0] === '105';
  const emergency = (
    <Emergency className={body ? undefined : 'mb-9'}>
      {phones.includes('105') && (
        <p>
          <Dialable>También podés llamar al 105, emergencia médica.</Dialable>
        </p>
      )}
      <Bullets
        items={situation.urgent[reader].map((sign) => (
          <Dialable key={sign}>{sign}</Dialable>
        ))}
      />
    </Emergency>
  );
  return (
    <>
      <Heading title={side.heading} trail={{ section: '/que-hacer', label: LABEL, path }}>
        <p>
          <Dialable>{side.lead}</Dialable>
        </p>
      </Heading>
      <Columns
        first={
          <>
            <Choices
              label="Para quién es"
              options={readerKeys.map((key) => ({ href: guidePath(situation, key), label: READERS[key], current: key === reader }))}
            />
            {body ? emergency : <HelpBox />}
            <PageIndex sections={parts} />
          </>
        }
        aside={
          <>
            {body && <HelpBox />}
            <Ways title="Para saber más" ways={situation.related} />
            <MoreHelp />
            <NotDiagnosis about={path}>
              <p>
                La armamos con las fuentes que figuran en cada paso, leídas el <Day day={situation.checkedOn} long />. No la revisó un
                profesional de la salud y no llamamos a los teléfonos.
              </p>
            </NotDiagnosis>
          </>
        }
      >
        {!body && emergency}
        {side.moments.map(({ id, title, tips }) => (
          <Section key={id} id={id} title={title}>
            <Numbered items={tips.map((tip) => ({ key: tip.title, body: <TipText tip={tip} /> }))} />
          </Section>
        ))}
        <Section id="evitar" title={parts.evitar}>
          <ul>
            {side.avoid.map((tip) => (
              <Row key={tip.title}>
                <TipText tip={tip} />
              </Row>
            ))}
          </ul>
        </Section>
        <Section id="lugares" title={parts.lugares}>
          <Places places={situation.places} />
        </Section>
        <Part id="falta" title="Qué no encontramos" items={situation.unknowns} />
        <Section id="fuentes" title={parts.fuentes}>
          <Sources sources={sourcesOf(side)} />
        </Section>
      </Columns>
    </>
  );
}

/** From the page of an addiction or a disorder: the guides for when it is happening now. */
export const HappeningNow = ({ situations }: { situations: Situation[] }) =>
  situations.length > 0 && (
    <Box title="Si está pasando ahora" className="mb-9">
      <p>Qué hacer paso a paso, y por qué.</p>
      <ul className="space-y-4">
        {situations.map((situation) => (
          <li key={situation.slug} className="stack">
            <p className="font-bold">{situation.name}</p>
            <Doorways about={situation.name} ways={{ cerca: guidePath(situation), mi: guidePath(situation, 'mi') }} />
          </li>
        ))}
      </ul>
    </Box>
  );
