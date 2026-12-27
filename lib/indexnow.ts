import { randomUUID } from 'node:crypto';
import { get, run } from './db';

/*
 * IndexNow (indexnow.org): one message tells Bing and the search engines that share with it which pages are new, changed or
 * gone. The key only proves that whoever writes to them also runs this site, so the site makes its own and shows it.
 */

export const KEY_PATH = '/indexnow.txt';
const KEY = 'indexnow_key';
export const shownKey = () => get<{ value: string }>('SELECT value FROM settings WHERE name = ?', KEY)?.value;
export function ownKey() {
  run('INSERT OR IGNORE INTO settings (name, value) VALUES (?, ?)', KEY, randomUUID());
  return shownKey()!;
}
