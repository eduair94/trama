import type { SymbolName } from '@/components/symbols';
import { addDays, daysBetween } from './dates';

export interface Source {
  name: string;
  url: string;
}
export interface Milestone {
  /** ISO day, or only its year or month. Absent when nobody published one. */
  date?: string;
  /** What to write instead of the date ("Cada 30 días", "Sin fecha"). */
  when?: string;
  estimated?: boolean;
  title: string;
  detail: string;
  owner?: string;
  /** `fact` already happened; `promise` is something somebody has to do. */
  kind: 'fact' | 'promise';
  /** How a kept promise was proved. */
  kept?: { on: string; source: Source };
  sources: Source[];
}
export interface Process {
  slug: string;
  title: string;
  /** Title for search results, with the words people look for. */
  searchTitle: string;
  symbol: SymbolName;
  summary: string;
  plain: string[];
  pro: string[];
  milestones: Milestone[];
  positions: { who: string; says: string; source: Source }[];
  unknowns: string[];
  checkedOn: string;
  sensitive?: boolean;
}

export const STATUSES = {
  kept: 'Cumplido',
  late: 'Venció, sin prueba de cumplimiento',
  soon: 'Vence pronto',
  open: 'En plazo',
  undated: 'Sin fecha publicada',
} as const;
export type Status = keyof typeof STATUSES;

const SOON_DAYS = 14;
/** The last day a date can mean: "2030" is a promise for the end of 2030. */
export const lastDayOf = (date: string) =>
  date.length === 4 ? `${date}-12-31` : date.length === 7 ? addDays(addDays(`${date}-28`, 7).slice(0, 8) + '01', -1) : date;

export function statusOf(milestone: Milestone, day: string): Status | undefined {
  if (milestone.kind === 'fact') return undefined;
  if (milestone.kept) return 'kept';
  if (!milestone.date) return 'undated';
  const left = daysBetween(day, lastDayOf(milestone.date));
  return left < 0 ? 'late' : left <= SOON_DAYS ? 'soon' : 'open';
}

export interface Deadline {
  process: Process;
  milestone: Milestone & { date: string };
  status: Status;
}

/** Open promises with a date, overdue ones first, then the nearest. */
export const deadlines = (processes: Process[], day: string): Deadline[] =>
  processes
    .flatMap((process) =>
      process.milestones.flatMap((milestone) => {
        const status = statusOf(milestone, day);
        return milestone.date && status && status !== 'kept'
          ? [{ process, milestone: { ...milestone, date: milestone.date }, status }]
          : [];
      }),
    )
    .sort((a, b) => lastDayOf(a.milestone.date).localeCompare(lastDayOf(b.milestone.date)));

/**
 * The few deadlines a letter has room for: first those that come within `ahead` days, then those already over, one of each
 * process before a second of any. By date alone, the old ones of one plan would hide what is due this week.
 */
export function deadlinesToTell(processes: Process[], day: string, ahead: number, room: number): Deadline[] {
  const all = deadlines(processes, day);
  const coming = all.filter(({ status, milestone }) => status !== 'late' && lastDayOf(milestone.date) <= addDays(day, ahead));
  const over = processes.map((process) =>
    all
      .filter((entry) => entry.status === 'late' && entry.process === process)
      .sort((a, b) => lastDayOf(b.milestone.date).localeCompare(lastDayOf(a.milestone.date))),
  );
  const turns = Array.from({ length: Math.max(0, ...over.map((late) => late.length)) }, (_, turn) =>
    over.flatMap((late) => late[turn] ?? []),
  );
  return [...coming, ...turns.flat()].slice(0, room);
}

/** The status that sums a process up: the most urgent of its promises. */
export function processStatus(process: Process, day: string): Status {
  const found = new Set(process.milestones.map((milestone) => statusOf(milestone, day)));
  return (['late', 'soon', 'open', 'undated', 'kept'] as const).find((status) => found.has(status)) ?? 'undated';
}

/** Milestones in order with "today" between what passed and what comes. */
export function timeline(process: Process, day: string) {
  const dated = process.milestones.filter((m) => m.date).sort((a, b) => lastDayOf(a.date!).localeCompare(lastDayOf(b.date!)));
  const isPast = (m: Milestone) => (m.kind === 'fact' ? true : lastDayOf(m.date!) < day);
  return { past: dated.filter(isPast), next: dated.filter((m) => !isPast(m)), undated: process.milestones.filter((m) => !m.date) };
}
