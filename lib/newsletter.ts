import { NOVELTIES } from '@/content/novelties';
import { PROCESSES } from '@/content/processes';
import { addDays, today, weekday } from './dates';
import { all, get, now, run } from './db';
import { deadlinesToTell, type Status } from './processes';
import { inShort, noveltiesToTell, noveltyPath } from './novelties';
import { TOPICS, type Topic } from './site';
import { findStories, storySources, type Story } from './stories';

export type Edition = 'general' | 'profesional';
export const EDITIONS: Record<Edition, string> = { general: 'Edición general', profesional: 'Edición profesional' };
/** The address of an issue, or of the list of issues when there is no day. */
export const issuePath = (edition: Edition, day?: string) =>
  `/boletin${day ? `/${day}` : ''}${edition === 'general' ? '' : `?edicion=${edition}`}`;
export const isEdition = (value: unknown): value is Edition => value === 'general' || value === 'profesional';

/** A story of the week or, with `href`, something from another page of the site. */
export interface Item {
  slug: string;
  title: string;
  summary: string;
  topic?: Topic;
  href?: string;
}
export const itemPath = ({ slug, href }: Item) => href ?? `/noticias/${slug}`;
export interface IssueContent {
  sections: { title: string; stories: Item[] }[];
  deadlines: { process: string; processTitle: string; title: string; date: string; estimated: boolean; status: Status }[];
}
export interface Issue {
  id: number;
  day: string;
  edition: Edition;
  subject: string;
  content: IssueContent;
}

const brief = ({ slug, title, summary, topic }: Story): Item => ({ slug, title, summary, topic });
const byWeight = (a: Story, b: Story) => b.weight - a.weight || b.happened_on.localeCompare(a.happened_on);

const GENERAL: Topic[] = ['atencion', 'normas', 'prevencion', 'comunidad', 'trabajo'];
const LOOK_AHEAD_DAYS = 45;
const DEADLINES = 5;
const SECTION = 5;

/**
 * The new treatments that no issue has told. A norm is also read as a story: when this issue or one of the month before
 * had that story, its entry is not told again.
 */
function newTreatments(day: string): Item[] {
  const told = new Set(
    all<{ content: string }>("SELECT content FROM issues WHERE edition = 'profesional' AND day < ?", day)
      .flatMap(({ content }) => (JSON.parse(content) as IssueContent).sections)
      .flatMap(({ stories }) => stories.flatMap(({ href }) => href ?? [])),
  );
  const asStory = new Set(
    findStories({ since: addDays(day, -35), size: 500 })
      .stories.filter(({ treatment }) => treatment)
      .flatMap(({ id }) => storySources(id).map(({ url }) => url)),
  );
  const unread = NOVELTIES.filter(({ sources }) => !sources.some(({ url }) => asStory.has(url)));
  return noveltiesToTell(day, told, unread).map((novelty) => ({
    slug: novelty.slug,
    title: novelty.title,
    summary: inShort(novelty),
    href: noveltyPath(novelty),
  }));
}

/** Only text that was already published and checked goes into an issue: composing it asks the model nothing. */
export function composeIssue(edition: Edition, day: string): { subject: string; content: IssueContent } | undefined {
  const { stories } = findStories({ since: addDays(day, -6), size: 100 });
  const week = stories.filter((story) => story.happened_on <= day).sort(byWeight);
  const main = week.filter((story) => GENERAL.includes(story.topic));
  // In the professional edition what was decided about a treatment has a section of its own, so it is not told twice.
  const pick = (topics: Topic[], max: number) =>
    week
      .filter((story) => topics.includes(story.topic) && !story.treatment)
      .slice(0, max)
      .map(brief);
  const treatments = (): Item[] => [
    ...week
      .filter((story) => story.treatment)
      .slice(0, SECTION)
      .map(brief),
    ...newTreatments(day),
  ];
  const sections =
    edition === 'general'
      ? [
          { title: 'Lo importante', stories: main.slice(0, 3).map(brief) },
          { title: 'También pasó', stories: main.slice(3, 7).map(brief) },
        ]
      : [
          { title: 'Atención y normas', stories: pick(['atencion', 'normas', 'prevencion'], SECTION) },
          { title: 'Tratamientos y tecnología', stories: treatments() },
          { title: 'Trabajo y gremios', stories: pick(['trabajo'], 3) },
          { title: 'Investigación', stories: pick(['investigacion'], SECTION) },
          { title: 'Llamados, cursos y agenda', stories: pick(['llamados', 'agenda'], 6) },
        ];
  const filled = sections.filter((section) => section.stories.length);
  // A story names the issue and makes it: what comes from a list can wait for the next week.
  const first = filled.flatMap((section) => section.stories).find(({ href }) => !href);
  if (!first) return undefined;
  const soon = deadlinesToTell(PROCESSES, day, LOOK_AHEAD_DAYS, DEADLINES).map(({ process, milestone, status }) => ({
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
