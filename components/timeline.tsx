import type { ReactNode } from 'react';
import { statusOf, timeline, type Milestone, type Process } from '@/lib/processes';
import { cx, Day, Outside, Sources, StatusMark, whenOf } from './ui';

/** `goesOn`: of the highlighted one, whether the line goes on to another under it. */
const Row = ({
  when,
  dot,
  children,
  highlight,
  goesOn,
}: {
  when: ReactNode;
  dot: string;
  children: ReactNode;
  highlight?: boolean;
  goesOn?: boolean;
}) => (
  <li
    className={cx(
      // On a phone, and with very big letters, the day goes above its text: beside it, it would take a third of the width.
      'grid grid-cols-[--spacing(5)_minmax(0,1fr)] gap-x-3 gap-y-0.5 @min-[26rem]:grid-cols-[7rem_--spacing(5)_minmax(0,1fr)] @min-[26rem]:gap-3.5',
      '[&:last-child>:last-child]:pb-0',
      highlight && 'rounded-control bg-wash py-2',
      goesOn && 'mb-5',
    )}
  >
    <div className="col-start-2 pt-0.5 text-small font-bold md:text-body @min-[26rem]:col-start-1 @min-[26rem]:text-right">{when}</div>
    <div
      aria-hidden="true"
      className={cx(
        'relative col-start-1 row-span-2 row-start-1 before:absolute before:top-0 before:left-2 before:w-1 before:bg-line @min-[26rem]:col-start-2 @min-[26rem]:row-span-1',
        goesOn ? 'before:-bottom-7' : 'before:bottom-0',
      )}
    >
      <span className={cx('absolute top-1 left-0 size-5 rounded-full border-3 border-line', dot)} />
    </div>
    <div className={cx('stack col-start-2 @min-[26rem]:col-start-3', !highlight && 'pb-5')}>{children}</div>
  </li>
);

const Entry = ({ milestone, day }: { milestone: Milestone; day: string }) => {
  const status = statusOf(milestone, day);
  const dot = !status || status === 'kept' ? 'bg-blue' : status === 'soon' || status === 'late' ? 'bg-red' : 'bg-paper';
  return (
    <Row when={whenOf(milestone)} dot={dot}>
      <h3 className="text-h3">{milestone.title}</h3>
      <p className="max-w-text">
        {milestone.owner && <>Responsable: {milestone.owner}. </>}
        {milestone.detail}
      </p>
      {milestone.kept && (
        <p>
          Cumplido el <Day day={milestone.kept.on} long />. <Outside href={milestone.kept.source.url}>{milestone.kept.source.name}</Outside>
        </p>
      )}
      {status && <StatusMark status={status} />}
      <Sources sources={milestone.sources} />
    </Row>
  );
};

export function Timeline({ process, day }: { process: Process; day: string }) {
  const { past, next, undated } = timeline(process, day);
  const after = [...next, ...undated];
  return (
    <ol className="@container mt-4">
      {past.map((milestone) => (
        <Entry key={milestone.title} milestone={milestone} day={day} />
      ))}
      <Row when={<Day day={day} />} dot="bg-ink" highlight goesOn={after.length > 0}>
        <p className="font-bold">Hoy</p>
      </Row>
      {after.map((milestone) => (
        <Entry key={milestone.title} milestone={milestone} day={day} />
      ))}
    </ol>
  );
}
