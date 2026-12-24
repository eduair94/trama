import { describe, expect, test } from 'vitest';
import { parseSession, passagesOf, unread, type Session } from '@/pipeline/parliament';

const session: Session = {
  videoId: '7IJh59mBJTA',
  chamber: 'representantes',
  videoTitle: 'Cámara de Representantes. Sesión extraordinaria. Martes 15 de diciembre de 2026, hora 10:00.',
  sessionDate: '2026-12-15T00:00:00.000Z',
  summarizedAt: '2026-12-22T09:42:02.132Z',
};
const says = (t: number, txt: string) => ({ t, txt });
/** A subtitle every ten seconds about something else. */
const other = (from: number, to: number) =>
  Array.from({ length: (to - from) / 10 }, (_, n) => says(from + n * 10, 'Seguimos con el régimen de tránsito.'));

const law = [
  ...other(0, 1000),
  says(1000, 'El punto nueve, establecimientos'),
  says(1003, 'asilares y monovalentes de salud'),
  says(1005, 'mental. Se prohíben nuevas internaciones.'),
  says(1100, 'Es el artículo 38 de la Ley 19,529, la Ley de Salud Mental.'),
  says(1200, 'Hubo 6,140 intentos en 2025.'),
  says(1300, 'Finaliza la votación. 79 votos afirmativos, cero negativo.'),
  ...other(1700, 3000),
];

describe('passagesOf', () => {
  test('finds the subject even when the subtitles cut it in two, and keeps the vote that comes after', () => {
    const [passage, ...rest] = passagesOf(law);
    expect(rest).toEqual([]);
    expect(passage!.text).toContain('monovalentes de salud mental. Se prohíben');
    expect(passage!.text).toContain('79 votos afirmativos, cero negativo.');
  });
  test('writes thousands as they are written here', () => {
    expect(passagesOf(law)[0]!.text).toMatch(/Ley 19\.529.*6\.140 intentos/);
  });
  test('a passing remark is not a passage, and San Bautista is not autism', () => {
    expect(passagesOf([...other(0, 500), says(500, 'También la salud mental.'), ...other(510, 900)])).toEqual([]);
    expect(passagesOf([1, 2, 3, 4].map((t) => says(t, 'Vecinos de San Bautista.')))).toEqual([]);
  });
  test('two moments of the same session are two passages, and a very long one keeps both ends', () => {
    const speech = (from: number, words: string) => [0, 10, 20].map((more) => says(from + more, `${words} salud mental.`));
    expect(passagesOf([...speech(100, 'Primero,'), ...other(200, 2000), ...speech(2000, 'Después,')])).toHaveLength(2);
    const debate = Array.from({ length: 400 }, (_, n) => says(n * 10, `Intervención ${n} sobre la salud mental en todo el país.`));
    const [passage] = passagesOf(debate);
    expect(passage!.text.length).toBeLessThan(17_100);
    expect(passage!.text).toMatch(/^Intervención 0 .*\[…\].*Intervención 399 .*país\.$/);
  });
});

test('a passage links to its second of the official video, on the day of the session', () => {
  const [found] = parseSession(session, law);
  expect(found).toMatchObject({
    url: 'https://www.youtube.com/watch?v=7IJh59mBJTA&t=990s',
    title: 'Cámara de Representantes, sesión del 15 de diciembre de 2026 (video, desde 0:16:30)',
    published: '2026-12-15T12:00:00.000Z',
  });
  const joint = { ...session, videoTitle: 'La Asamblea General se reunirá en sesión extraordinaria' };
  expect(parseSession(joint, law)[0]!.title).toMatch(/^Asamblea General, /);
});

test('only the sessions that are new since the last read are downloaded', () => {
  const old = { ...session, videoId: 'old', sessionDate: '2026-08-18T00:00:00.000Z' };
  const known = { ...session, videoId: 'known', summarizedAt: '2026-12-16T00:00:00.000Z' };
  const ids = (lastRead?: string) => unread([session, old, known], '2026-11-09', lastRead).map((one) => one.videoId);
  expect(ids()).toEqual([session.videoId, 'known']);
  expect(ids('2026-12-23T12:00:00.000Z')).toEqual([session.videoId]);
  expect(ids('2026-12-25T12:00:00.000Z')).toEqual([]);
});
