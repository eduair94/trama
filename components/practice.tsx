import { Fragment } from 'react';
import { FIRMNESS, firmnessKeys, PLACES, type Firmness } from '@/content/practice';
import { actionPath, listOf, namedIn, saidBy, worksOf, type Placed } from '@/lib/practice';
import { workPath, type Work } from '@/lib/research';
import { plural } from '@/lib/text';
import { WayList } from './blocks';
import { Citations } from './synthesis';
import { Bullets, Card, Details, Inside, Row, Small } from './ui';

/** How much stands behind an action: a shape and words. More steps filled is firmer. */
export const FirmMark = ({ firm }: { firm: Firmness }) => {
  const filled = firmnessKeys.length - firmnessKeys.indexOf(firm);
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 text-small font-bold">
      <svg viewBox="0 0 26 16" aria-hidden="true" className="h-4 w-6.5 shrink-0">
        {firmnessKeys.map((key, index) => (
          <rect
            key={key}
            x={1 + index * 9}
            y={10 - index * 4.5}
            width="6"
            height={5 + index * 4.5}
            className={index < filled ? 'fill-ink stroke-ink' : 'fill-none stroke-ink'}
            strokeWidth="1.5"
          />
        ))}
      </svg>
      {FIRMNESS[firm].label}
    </span>
  );
};

/** The works an action does not name, before it leads to the catalog, where they all are. */
const MOST_OTHERS = 4;
/** One thing that can be done: how, with what care, and what the works that lead to it found. */
const ActionCard = ({ action }: { action: Placed }) => {
  const { id, title, firm, steps, why, limits, read = [] } = action;
  const works = worksOf(action);
  const others = works.slice(namedIn(action).length);
  return (
    <Card id={id} aria-labelledby={`${id}-titulo`}>
      <h3 id={`${id}-titulo`} className="text-h3">
        {title}
      </h3>
      <p>
        <FirmMark firm={firm} />
      </p>
      <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
        <div className="stack">
          <h4 className="font-bold">Cómo</h4>
          <ol className="list-decimal space-y-1.5 pl-5">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="stack">
          <h4 className="font-bold">Qué tener en cuenta</h4>
          <Bullets items={limits} />
        </div>
      </div>
      {read.length > 0 && <WayList ways={read} />}
      <Details summary={`En qué se basa: ${plural(works.length, 'tesis o estudio', 'tesis y estudios')}`}>
        <ul>
          {why.map(({ text, works }) => (
            <Row key={text} compact>
              <p className="max-w-text">{text}</p>
              <Citations works={works} />
            </Row>
          ))}
          {others.length > 0 && (
            <Row compact>
              <p>También tratan de esto:</p>
              <Bullets
                items={others.slice(0, MOST_OTHERS).map((work) => (
                  <Fragment key={work.id}>
                    <Inside href={workPath(work)} prefetch={false} lang={work.lang}>
                      {work.title}
                    </Inside>{' '}
                    ({work.year})
                  </Fragment>
                ))}
              />
            </Row>
          )}
        </ul>
        <p className="mt-3">
          <Inside href={listOf(action)} prefetch={false} alone>
            {works.length > 1 ? `Ver los ${works.length} en el catálogo` : 'Verlo en el catálogo'}
          </Inside>
        </p>
      </Details>
    </Card>
  );
};
export const ActionList = ({ actions }: { actions: Placed[] }) => (
  <ul className="space-y-4">
    {actions.map((action) => (
      <ActionCard key={action.id} action={action} />
    ))}
  </ul>
);

/** The actions a work leads to: where each one belongs, how firm it is and what this very work found, when the action says it. */
export const ActionsOf = ({ actions, work }: { actions: Placed[]; work: Work }) => (
  <ul>
    {actions.map((action) => (
      <Row key={action.id} compact>
        <Inside href={actionPath(action)} way>
          {action.title}
        </Inside>
        {saidBy(action, work).map((text) => (
          <p key={text} className="max-w-text">
            {text}
          </p>
        ))}
        <Small muted>
          {PLACES[action.place].label}. {FIRMNESS[action.firm].label}.
        </Small>
      </Row>
    ))}
  </ul>
);
