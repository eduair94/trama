import { PROCESSES } from '@/content/processes';
import { addDays, today, weekday } from './dates';
import { all, get, now, run } from './db';
import { deadlines, type Status } from './processes';
import { TOPICS, type Topic } from './site';
import { findStories, type Story } from './stories';

export type Edition = 'general' | 'profesional';
export const EDITIONS: Record<Edition, string> = { general: 'Edición general', profesional: 'Edición profesional' };
/** The address of an issue, or of the list of issues when there is no day. */
export const issuePath = (edition: Edition, day?: string) =>
  `/boletin${day ? `/${day}` : ''}${edition === 'general' ? '' : `?edicion=${edition}`}`;
export const isEdition = (value: unknown): value is Edition => value === 'general' || value === 'profesional';

export interface IssueContent {
  sections: { title: string; stories: { slug: string; title: string; summary: string; topic: Topic }[] }[];
  deadlines: { process: string; processTitle: string; title: string; date: string; estimated: boolean; status: Status }[];
}
export interface Issue {
  id: number;
  day: string;
  edition: Edition;
  subject: string;
  content: IssueContent;
}

const brief = ({ slug, title, summary, topic }: Story) => ({ slug, title, summary, topic });
const byWeight = (a: Story, b: Story) => b.weight - a.weight || b.happened_on.localeCompare(a.happened_on);

const GENERAL: Topic[] = ['atencion', 'normas', 'prevencion', 'comunidad', 'trabajo'];
const LOOK_AHEAD_DAYS = 45;

/** Only text that was already published and checked goes into an issue: composing it asks the model nothing. */
export function composeIssue(edition: Edition, day: string): { subject: string; content: IssueContent } | undefined {
  const { stories } = findStories({ since: addDays(day, -6), size: 100 });
  const week = stories.filter((story) => story.happened_on <= day).sort(byWeight);
  const main = week.filter((story) => GENERAL.includes(story.topic));
  const pick = (topics: Topic[], max: number) => week.filter((story) => topics.includes(story.topic)).slice(0, max);
  const sections =
    edition === 'general'
      ? [
          { title: 'Lo importante', stories: main.slice(0, 3) },
          { title: 'También pasó', stories: main.slice(3, 7) },
        ]
      : [
          { title: 'Atención y normas', stories: pick(['atencion', 'normas', 'prevencion'], 5) },
          { title: 'Trabajo y gremios', stories: pick(['trabajo'], 3) },
          { title: 'Investigación', stories: pick(['investigacion'], 5) },
          { title: 'Llamados, cursos y agenda', stories: pick(['llamados', 'agenda'], 6) },
        ];
  const filled = sections
    .filter((section) => section.stories.length)
    .map((section) => ({ ...section, stories: section.stories.map(brief) }));
  const first = filled[0]?.stories[0];
  if (!first) return undefined;
  const soon = deadlines(PROCESSES, day)
    .filter((entry) => entry.status === 'late' || entry.milestone.date <= addDays(day, LOOK_AHEAD_DAYS))
    .slice(0, 5)
    .map(({ process, milestone, status }) => ({
      process: process.slug,
      processTitle: process.title,
      title: milestone.title,
      date: milestone.date,
      estimated: Boolean(milestone.estimated),
      status,
    }));
  return { subject: first.title, content: { sections: filled, deadlines: soon } };
}

interface Row extends Omit<Issue, 'content'> {
  content: string;
}
const read = (row: Row): Issue => ({ ...row, content: JSON.parse(row.content) as IssueContent });

export const issues = (edition: Edition) =>
  all<Row>('SELECT * FROM issues WHERE edition = ? ORDER BY day DESC LIMIT 200', edition).map(read);
export function issueOf(day: string, edition: Edition) {
  const row = get<Row>('SELECT * FROM issues WHERE day = ? AND edition = ?', day, edition);
  return row && read(row);
}

/** The Friday an issue made on `day` belongs to. */
export const fridayOf = (day: string) => addDays(day, -((weekday(day) + 2) % 7));

export interface Undelivered {
  id: number;
  email: string;
  token: string;
  edition: Edition;
}
/** Who confirmed before the issue of `day` closed and has had none of that day: later ones start with the next, and changing edition brings no second mail. */
export const undelivered = (day: string) =>
  all<Undelivered>(
    `SELECT s.id, s.email, s.token, s.edition FROM subscribers s JOIN issues i ON i.edition = s.edition AND i.day = ?
     WHERE s.confirmed_at <= i.created_at AND NOT EXISTS
       (SELECT 1 FROM deliveries d JOIN issues had ON had.id = d.issue_id WHERE d.subscriber_id = s.id AND had.day = i.day)
     ORDER BY s.id`,
    day,
  );

/** How many still wait for the issue of `day`, also when it was never made although the week had stories for it. */
export function waitingFor(day: string) {
  const unmade = (Object.keys(EDITIONS) as Edition[]).filter((edition) => !issueOf(day, edition) && composeIssue(edition, day));
  const without = unmade.map(
    (edition) => get<{ n: number }>('SELECT count(*) n FROM subscribers WHERE edition = ? AND confirmed_at < ?', edition, day)!.n,
  );
  return without.reduce((sum, n) => sum + n, undelivered(day).length);
}

/** Closes this week's issue of each edition, once. */
export function closeIssues(day = fridayOf(today())) {
  return (Object.keys(EDITIONS) as Edition[]).map((edition) => {
    if (issueOf(day, edition)) return `${edition} ${day}: ya estaba`;
    const issue = composeIssue(edition, day);
    if (!issue) return `${edition} ${day}: semana sin notas, no hay edición`;
    run(
      'INSERT INTO issues (day, edition, subject, content, created_at) VALUES (?, ?, ?, ?, ?)',
      day,
      edition,
      issue.subject,
      JSON.stringify(issue.content),
      now(),
    );
    return `${edition} ${day}: «${issue.subject}»`;
  });
}

export const topicLabel = (topic: Topic) => TOPICS[topic].label;
