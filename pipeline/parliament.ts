import { dayOf, longDate } from '@/lib/dates';
import { clip, plain } from '@/lib/text';
import { fetchJson, mapLimit } from './http';
import type { Found } from './readers';
import { mentionsIn } from './subject';

/*
 * Sessions of both chambers, from the automatic subtitles of their official videos. Con la tuya (another
 * site of the same person) gathers them. Its summary holds some eight topics of a session of up to eight
 * hours, so the transcript is what gets searched: on 2026-12-15 the vote that changed the mental health law
 * was in no summary.
 */
interface Segment {
  /** Second of the video. */
  t: number;
  txt: string;
}
export interface Session {
  videoId: string;
  chamber: string;
  videoTitle: string;
  sessionDate: string;
  summarizedAt: string;
}

/** Mentions further apart than this are two different moments of the session. */
const GAP = 300;
/** Seconds before the first mention, where the subject is announced, and after the last one, where it is voted. */
const LEAD_IN = 25;
const TAIL = 240;
/** Fewer mentions than this are a passing remark in a debate about something else. */
const MIN_MENTIONS = 3;
const MAX_START = 11_000;
const MAX_END = 6_000;

export interface Passage {
  start: number;
  text: string;
}

/** The moments of a session that deal with the subject, each with the vote that may close it. */
export function passagesOf(segments: Segment[]): Passage[] {
  let joined = '';
  const starts = segments.map((segment) => {
    const at = joined.length;
    joined += `${plain(segment.txt)} `;
    return at;
  });
  const moments: { from: number; to: number; mentions: number }[] = [];
  let index = 0;
  for (const place of mentionsIn(joined)) {
    while ((starts[index + 1] ?? Infinity) <= place) index++;
    const { t } = segments[index]!;
    const last = moments.at(-1);
    if (last && t - last.to <= GAP) {
      last.to = t;
      last.mentions++;
    } else moments.push({ from: t, to: t, mentions: 1 });
  }
  return moments.filter((moment) => moment.mentions >= MIN_MENTIONS).map((moment) => cut(segments, moment.from, moment.to));
}

/** The subtitles write "Ley 19,529"; here it is 19.529. */
const THOUSANDS = /(?<=\d),(?=\d{3}(?!\d))/g;

function cut(segments: Segment[], from: number, to: number): Passage {
  const inside = segments.filter((segment) => segment.t >= from - LEAD_IN && segment.t <= to + TAIL);
  // The first sentence is usually cut in half: start with the next one, if it begins before the subject comes up.
  const sentence = inside.findIndex((segment, n) => n > 0 && segment.t <= from && /[.?!]$/.test(inside[n - 1]!.txt.trim()));
  const kept = inside.slice(Math.max(0, sentence));
  const text = kept
    .map((segment) => segment.txt.trim())
    .join(' ')
    .replace(THOUSANDS, '.');
  return { start: kept[0]!.t, text: text.length > MAX_START + MAX_END ? `${clip(text, MAX_START)} […] ${text.slice(-MAX_END)}` : text };
}

const clock = (seconds: number) =>
  [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, Math.floor(seconds) % 60]
    .map((part, n) => (n ? String(part).padStart(2, '0') : part))
    .join(':');

const CHAMBERS: Record<string, string> = { senadores: 'Cámara de Senadores', representantes: 'Cámara de Representantes' };
/** Both channels also broadcast the General Assembly, and only the title says so. */
const chamberOf = (session: Session) =>
  /asamblea general/i.test(session.videoTitle) ? 'Asamblea General' : (CHAMBERS[session.chamber] ?? 'Parlamento');

/** A day read from the title comes as midnight UTC, which is still the day before in Montevideo. */
const sessionDay = ({ sessionDate }: Session) => (sessionDate.includes('T00:00:00') ? sessionDate.slice(0, 10) : dayOf(sessionDate));

export function parseSession(session: Session, segments: Segment[]): Found[] {
  const day = sessionDay(session);
  return passagesOf(segments).map(({ start, text }) => ({
    url: `https://www.youtube.com/watch?v=${session.videoId}&t=${start}s`,
    title: `${chamberOf(session)}, sesión del ${longDate(day)} (video, desde ${clock(start)})`,
    // Both ends: what it is about, and how it was decided.
    excerpt: text.length > 3_000 ? `${clip(text, 1_900)} […] ${text.slice(-1_000)}` : text,
    body: text,
    published: `${day}T12:00:00.000Z`,
  }));
}

/** The list may be served up to a day old, so each read looks again at the sessions of two days before the last one. */
const OVERLAP = 2 * 86_400_000;
export const unread = (sessions: Session[], oldest: string, lastRead?: string) =>
  sessions.filter(
    (session) => sessionDay(session) >= oldest && (!lastRead || Date.parse(session.summarizedAt) >= Date.parse(lastRead) - OVERLAP),
  );

export async function readParliament(api: string, oldest: string, lastRead?: string) {
  const { data } = await fetchJson<{ data: { sessions: Session[] } }>(`${api}?limit=60`);
  // The archive never empties: no sessions means the interface changed.
  if (!data.sessions.length) throw new Error('la lista de sesiones llegó vacía');
  const found = await mapLimit(unread(data.sessions, oldest, lastRead), 2, async (session) => {
    const transcript = await fetchJson<{ data: { segments: Segment[] } }>(`${api}/${session.videoId}/transcripcion`);
    return parseSession(session, transcript.data.segments);
  });
  return found.flat();
}
