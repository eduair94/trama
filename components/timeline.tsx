import type { ReactNode } from 'react';
import { statusOf, timeline, type Milestone, type Process } from '@/lib/processes';
import { cx, Day, Outside, Sources, StatusMark, whenOf } from './ui';

const Row = ({ when, dot, children, highlight }: { when: ReactNode; dot: string; children: ReactNode; highlight?: boolean }) => (
  <li
    className={cx(
      // With very big letters the day goes above its text instead of beside it.
      'grid grid-cols-[5.25rem_--spacing(5)_minmax(0,1fr)] gap-2.5 md:grid-cols-[8rem_--spacing(5)_minmax(0,1fr)] md:gap-3.5 @max-[14rem]:grid-cols-[--spacing(5)_minmax(0,1fr)]',
      highlight && 'mb-5 bg-wash py-2',
    )}
  >
    <div className="pt-0.5 text-right font-sans text-small font-bold md:text-body @max-[14rem]:col-start-2 @max-[14rem]:text-left">
      {when}
    </div>
    <div
      aria-hidden="true"
      className={cx(
        'relative before:absolute before:top-0 before:left-2 before:w-1 before:bg-line @max-[14rem]:col-start-1 @max-[14rem]:row-span-2 @max-[14rem]:row-start-1',
        highlight ? 'before:-bottom-7' : 'before:bottom-0',
      )}
    >
      {/* Level with the day at its side, whatever the size of the letters. */}
      <span className={cx('absolute top-[calc(0.75rem-8px)] left-0 size-5 border-3 border-line', dot)} />
    </div>
    <div className={cx('stack', !highlight && 'pb-7')}>{children}</div>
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
  return (
    <ol className="@container mt-5">
      {past.map((milestone) => (
        <Entry key={milestone.title} milestone={milestone} day={day} />
      ))}
      <Row when={<Day day={day} />} dot="bg-ink" highlight>
        <p className="font-sans font-bold">Hoy</p>
      </Row>
      {[...next, ...undated].map((milestone) => (
        <Entry key={milestone.title} milestone={milestone} day={day} />
      ))}
    </ol>
  );
}
