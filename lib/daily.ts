import { now, run } from './db';

/** The day of the mail provider's quota, which starts at midnight UTC. */
const quotaDay = () => now().slice(0, 10);

/** Takes one of today's `max` turns for `name`, or says there is none left. In the database, so a restart does not give them back. */
export const takeTurn = (name: string, max: number) =>
  Number(
    run(
      'INSERT INTO day_counts (name, day, n) VALUES (?, ?, 1) ON CONFLICT (name, day) DO UPDATE SET n = n + 1 WHERE n < ?',
      name,
      quotaDay(),
      max,
    ).changes,
  ) > 0;
export const forgetOldTurns = () => void run('DELETE FROM day_counts WHERE day < ?', quotaDay());
