import { TriangleAlert } from 'lucide-react';
import { Fragment } from 'react';
import { FIRMNESS, firmnessKeys, PLACES, type Firmness } from '@/content/practice';
import { actionPath, listOf, namedIn, saidBy, worksOf, type Placed } from '@/lib/practice';
import { workPath, type Work } from '@/lib/research';
import { plural } from '@/lib/text';
import { Numbered, WayList } from './blocks';
import { Citations } from './synthesis';
import { Told } from './medicine';
import { Box, Bullets, Details, Inside, Row, Small } from './ui';

/** How much stands behind something: a shape and words. More steps filled is firmer. */
export const StepsMark = ({ filled, of, children }: { filled: number; of: number; children: string }) => (
  <span className="inline-flex items-center gap-x-2 text-small font-bold">
    <svg viewBox="0 0 26 16" aria-hidden="true" className="h-4 w-6.5 shrink-0">
      {Array.from({ length: of }, (_, index) => (
        <rect
          key={index}
          x={1 + index * 9}
          y={10 - index * 4.5}
          width="6"
          height={5 + index * 4.5}
          className={index < filled ? 'fill-ink stroke-ink' : 'fill-none stroke-ink'}
          strokeWidth="1.5"
        />
      ))}
    </svg>
    <span className="min-w-0">{children}</span>
  </span>
);
export const FirmMark = ({ firm }: { firm: Firmness }) => (
  <StepsMark filled={firmnessKeys.length - firmnessKeys.indexOf(firm)} of={firmnessKeys.length}>
    {FIRMNESS[firm].label}
  </StepsMark>
);

/** What each mark means. `actions`: says too how many of them have it. */
export const FirmLegend = ({ actions }: { actions?: Placed[] }) => (
  <dl className="space-y-3">
    {firmnessKeys.map((firm) => (
      <div key={firm}>
        <dt>
          <FirmMark firm={firm} />
        </dt>
        <dd>
          {FIRMNESS[firm].means}
          {actions && ` Son ${actions.filter((action) => action.firm === firm).length} de ${actions.length}.`}
        </dd>
      </div>
    ))}
  </dl>
);

/** The works an action does not name, before it leads to the catalog, where they all are. */
const MOST_OTHERS = 4;
/**
 * One thing that can be done. Closed, what it is and how firm; open, how, with what care, and what the works that lead to it
 * found. The steps and the care open together: nobody reads one without the other.
 */
const ActionFold = ({ action }: { action: Placed }) => {
  const { id, title, firm, steps, why, limits, read = [] } = action;
  const works = worksOf(action);
  const others = works.slice(namedIn(action).length);
  return (
    <Details
      id={id}
      summary={
        <span>
          <h3 className="text-h3">{title}</h3>
          <span className="mt-1.5 block">
            <FirmMark firm={firm} />
          </span>
        </span>
      }
    >
      <div className="space-y-6">
        <div>
          <h4 className="mb-3 font-bold">Cómo hacerlo</h4>
          <Numbered joined items={steps.map((step) => ({ key: step, body: <p className="max-w-text">{step}</p> }))} />
        </div>
        <Box tone="wash">
          <h4 className="flex items-center gap-2.5 font-bold">
            <TriangleAlert aria-hidden="true" className="size-5 shrink-0" />
            Qué tener en cuenta
          </h4>
          <Bullets items={limits} />
        </Box>
        {read.length > 0 && <WayList ways={read} />}
        <Details summary={`En qué se basa: ${plural(works.length, 'tesis o estudio', 'tesis y estudios')}`}>
          <ul>
            {why.map(({ text, works }) => (
              <Row key={text} compact>
                <p className="max-w-text">
                  <Told>{text}</Told>
                </p>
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
      </div>
    </Details>
  );
};
export const ActionList = ({ actions }: { actions: Placed[] }) => (
  <ul className="space-y-2">
    {actions.map((action) => (
      <li key={action.id}>
        <ActionFold action={action} />
      </li>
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
