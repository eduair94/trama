import webpush from 'web-push';
import { z } from 'zod';
import { all, get, now, run } from './db';

/** The notices of a browser (Web Push): which ones asked for them, and the keys that prove they are from this site. */
export interface Device {
  id: number;
  endpoint: string;
  p256dh: string;
  auth: string;
}

type Keys = ReturnType<typeof webpush.generateVAPIDKeys>;
const KEYS = 'claves de los avisos';
/** Made the first time somebody needs them, and kept: with other keys every browser would have to ask again. */
export function noticeKeys(): Keys {
  const known = () => get<{ value: string }>('SELECT value FROM settings WHERE name = ?', KEYS)?.value;
  // The site and the jobs may both be the first: one is kept, and both read that one.
  if (!known()) run('INSERT OR IGNORE INTO settings (name, value) VALUES (?, ?)', KEYS, JSON.stringify(webpush.generateVAPIDKeys()));
  return JSON.parse(known()!) as Keys;
}

/**
 * The services of the browsers. The address of a notice comes from the reader's page and this server calls it later, so
 * any other one is refused: it could be a machine of our own network.
 */
const SERVICES = /^(?:fcm\.googleapis\.com|(?:[a-z0-9-]+\.)*(?:push\.services\.mozilla\.com|notify\.windows\.com|push\.apple\.com))$/;
const isService = (address: string) => {
  const url = URL.parse(address);
  return url?.protocol === 'https:' && !url.port && !url.username && SERVICES.test(url.hostname);
};
const key = (bytes: number) =>
  z
    .string()
    .max(200)
    .refine((text) => /^[\w-]+=*$/.test(text) && Buffer.from(text, 'base64url').length === bytes);
/** What the browser gives a page that asks for notices. */
export const subscription = z.object({
  endpoint: z.string().max(1000).refine(isService),
  keys: z.object({ p256dh: key(65), auth: key(16) }),
});

const DEVICES_MAX = 10;
/** One browser is one row: whoever asks last keeps it. */
export function addDevice(account: number, session: string, { endpoint, keys }: z.infer<typeof subscription>) {
  run(
    `INSERT INTO devices (account_id, session, endpoint, p256dh, auth, created_at) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (endpoint) DO UPDATE SET account_id = excluded.account_id, session = excluded.session, p256dh = excluded.p256dh,
       auth = excluded.auth, created_at = excluded.created_at`,
    account,
    session,
    endpoint,
    keys.p256dh,
    keys.auth,
    now(),
  );
  run(
    'DELETE FROM devices WHERE account_id = ?1 AND id NOT IN (SELECT id FROM devices WHERE account_id = ?1 ORDER BY created_at DESC, id DESC LIMIT ?2)',
    account,
    DEVICES_MAX,
  );
}
export const removeDevice = (account: number, endpoint: string) =>
  void run('DELETE FROM devices WHERE account_id = ? AND endpoint = ?', account, endpoint);
export const devicesOf = (account: number) =>
  all<Device>('SELECT id, endpoint, p256dh, auth FROM devices WHERE account_id = ? ORDER BY id', account);
