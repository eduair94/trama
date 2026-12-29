import { sendNotification, WebPushError } from 'web-push';
import { newsSince } from '@/lib/account';
import { dayOf } from '@/lib/dates';
import { all, run } from '@/lib/db';
import { devicesOf, noticeKeys, type Device } from '@/lib/notices';
import { SITE } from '@/lib/site';
import { mapLimit } from './http';

/** Nobody is woken up or called at dinner: from 9 to 20:59 in Uruguay, and once a day at most. */
const HOURS = { from: 9, until: 21 };
const hourIn = (time: Date) =>
  Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'America/Montevideo' }).format(time));
/** Whether it is an hour to write to somebody. */
export const isWakingHour = (time: Date) => hourIn(time) >= HOURS.from && hourIn(time) < HOURS.until;
/** The moment the day of `time` began in Uruguay. */
export const startOfDay = (time: Date) => new Date(`${dayOf(time)}T00:00:00-03:00`).toISOString();
const HALF_A_DAY = 12 * 3600;

type Send = (device: Device, payload: string) => Promise<unknown>;
const send: Send = ({ endpoint, p256dh, auth }, payload) =>
  sendNotification({ endpoint, keys: { p256dh, auth } }, payload, {
    vapidDetails: { subject: SITE.url, ...noticeKeys() },
    TTL: HALF_A_DAY,
    urgency: 'low',
    topic: 'novedades',
    timeout: 10_000,
  });

/** Browsers that answer this were told by their owner to stop, or no longer exist. */
const isGone = (error: unknown) => error instanceof WebPushError && [404, 410].includes(error.statusCode);

/**
 * Tells whoever asked for it that there is something new in what they follow: how many, and nothing else. The words
 * show on a locked screen, next to other people, so the notice never says about what.
 */
export async function notify(time = new Date(), deliver: Send = send) {
  if (!isWakingHour(time)) return ['avisos: fuera de hora'];
  const waiting = all<{ id: number; since: string }>(
    `SELECT id, max(seen_at, coalesce(notified_at, '')) since FROM accounts
     WHERE id IN (SELECT account_id FROM devices) AND (notified_at IS NULL OR notified_at < ?)`,
    startOfDay(time),
  );
  const count = { sent: 0, gone: 0, failed: 0 };
  await mapLimit(waiting, 8, async ({ id, since }) => {
    const news = newsSince(id, since);
    if (!news) return;
    // Noted first: if this stops half way, nobody gets the same notice twice.
    run('UPDATE accounts SET notified_at = ? WHERE id = ?', time.toISOString(), id);
    for (const device of devicesOf(id))
      try {
        await deliver(device, JSON.stringify({ news }));
        count.sent++;
      } catch (error) {
        if (isGone(error)) {
          run('DELETE FROM devices WHERE id = ?', device.id);
          count.gone++;
        } else {
          count.failed++;
          console.error('[avisos]', (error as Error).message.slice(0, 200));
        }
      }
  });
  return [`avisos: ${count.sent} enviados, ${count.gone} navegadores que ya no están, ${count.failed} con error`];
}
