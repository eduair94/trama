import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { generateVAPIDKeys, WebPushError } from 'web-push';
import {
  accountBy,
  dataOf,
  deleteAccount,
  follow,
  followOnly,
  followsOf,
  forgetOldSessions,
  hasAccount,
  hasSaved,
  isFollowable,
  noteVisit,
  save,
  savedBy,
  signIn,
  signOut,
  signOutEverywhere,
} from '@/lib/account';
import { all, get, run } from '@/lib/db';
import { addDevice, devicesOf, noticeKeys, removeDevice, subscription } from '@/lib/notices';
import { publishedSince } from '@/lib/stories';
import { editionOf, subscribeProved } from '@/lib/subscribers';
import { notify } from '@/pipeline/notify';
import { joinStories } from '@/pipeline/write';

const ana = 'ana@example.org';
const enter = (email = ana) => accountBy(signIn(email))!;
const story = (slug: string, topic: string, published: string | null, process: string | null = null, status = 'published') =>
  Number(
    run(
      `INSERT INTO stories (slug, title, topic, process, status, happened_on, created_at, updated_at, published_at)
       VALUES (?, ?, ?, ?, ?, '2026-12-01', '', '', ?)`,
      slug,
      slug,
      topic,
      process,
      status,
      published,
    ).lastInsertRowid,
  );
const keys = generateVAPIDKeys();
const device = (name: string) => ({
  endpoint: `https://fcm.googleapis.com/fcm/send/${name}`,
  keys: { p256dh: keys.publicKey, auth: Buffer.alloc(16, 1).toString('base64url') },
});

beforeEach(() => {
  for (const table of ['accounts', 'aliases', 'stories', 'subscribers']) run(`DELETE FROM ${table}`);
});
afterEach(() => void vi.useRealTimers());

describe('sessions', () => {
  test('the database keeps a digest, not what opens the session', () => {
    const token = signIn(ana);
    expect(accountBy(token)).toMatchObject({ email: ana });
    expect(JSON.stringify(all('SELECT * FROM sessions'))).not.toContain(token);
    expect(accountBy('otra')).toBeUndefined();
  });
  test('the address is the account', () => {
    expect(enter().id).toBe(enter().id);
    expect(enter('beto@example.org').id).not.toBe(enter().id);
  });
  test('one is closed, or all of them, and an old one opens nothing', () => {
    const [here, there, old] = [signIn(ana), signIn(ana), signIn(ana)];
    signOut(accountBy(here)!.session);
    expect(accountBy(here)).toBeUndefined();
    run("UPDATE sessions SET expires_at = '2026-01-01' WHERE digest = ?", accountBy(old)!.session);
    expect(accountBy(old)).toBeUndefined();
    expect(forgetOldSessions()).toBe(1);
    signOutEverywhere(accountBy(there)!.id);
    expect(accountBy(there)).toBeUndefined();
  });
  test('what is new counts from the visit before, and an hour is one visit', () => {
    vi.useFakeTimers({ now: new Date('2026-12-01T12:00:00Z') });
    const token = signIn(ana);
    vi.setSystemTime(new Date('2026-12-05T12:00:00Z'));
    expect(noteVisit(accountBy(token)!)).toBe('2026-12-01T12:00:00.000Z');
    vi.setSystemTime(new Date('2026-12-05T12:30:00Z'));
    expect(noteVisit(accountBy(token)!)).toBe('2026-12-01T12:00:00.000Z');
    vi.setSystemTime(new Date('2026-12-06T12:00:00Z'));
    expect(noteVisit(accountBy(token)!)).toBe('2026-12-05T12:00:00.000Z');
  });
});

describe('what a reader keeps', () => {
  test('only public matters can be followed', () => {
    expect(isFollowable('tema', 'normas')).toBe(true);
    expect(isFollowable('proceso', 'vilardebo')).toBe(true);
    for (const [kind, key] of [
      ['tema', 'depresion'],
      ['trastorno', 'depresion'],
      ['proceso', 'constructor'],
      ['constructor', 'name'],
    ])
      expect(isFollowable(kind!, key!), `${kind} ${key}`).toBe(false);
  });
  test('follows are added, taken away and replaced', () => {
    const { id } = enter();
    follow(id, 'tema', 'normas', true);
    follow(id, 'tema', 'normas', true);
    follow(id, 'proceso', 'vilardebo', true);
    expect(followsOf(id)).toEqual({ tema: ['normas'], proceso: ['vilardebo'] });
    follow(id, 'tema', 'normas', false);
    followOnly(id, { tema: ['agenda'], proceso: [] });
    expect(followsOf(id)).toEqual({ tema: ['agenda'], proceso: [] });
  });
  test('what came out after a moment, of what somebody follows', () => {
    story('vieja', 'normas', '2026-12-01');
    story('nueva', 'normas', '2026-12-03');
    story('del-proceso', 'agenda', '2026-12-04', 'vilardebo');
    story('de-otro-tema', 'agenda', '2026-12-04');
    story('frenada', 'normas', null, null, 'held');
    // Published by a release that did not know the column.
    run("UPDATE stories SET published_at = NULL, created_at = '2026-12-03' WHERE slug = 'nueva'");
    const found = publishedSince({ tema: ['normas'], proceso: ['vilardebo'] }, '2026-12-02', 10);
    expect(found.map(({ slug }) => slug)).toEqual(['del-proceso', 'nueva']);
  });
  test('a saved story follows the one it was joined to, and a withdrawn one is not shown', () => {
    const { id } = enter();
    const [kept, twin, hidden] = [story('una', 'normas', ''), story('repetida', 'normas', ''), story('retirada', 'normas', '')];
    for (const saved of [twin, hidden]) save(id, { id: saved }, true);
    joinStories(kept, twin);
    run("UPDATE stories SET status = 'hidden' WHERE id = ?", hidden);
    expect(savedBy(id).map(({ slug }) => slug)).toEqual(['una']);
    save(id, { id: kept }, false);
    expect(hasSaved(id, kept)).toBe(false);
  });
  test('deleting takes everything, and nothing of somebody else', () => {
    const reader = enter();
    const other = enter('beto@example.org');
    for (const { id, session, email } of [reader, other]) {
      follow(id, 'tema', 'normas', true);
      addDevice(id, session, device(email));
      subscribeProved(email, 'general');
    }
    expect(dataOf(reader)).toMatchObject({ correo: ana, temas: ['normas'], boletin: { edicion: 'general' } });
    deleteAccount(reader);
    expect(hasAccount(ana)).toBe(false);
    expect(editionOf(ana)).toBeUndefined();
    for (const table of ['accounts', 'sessions', 'follows', 'devices', 'subscribers'])
      expect(get(`SELECT count(*) n FROM ${table}`), table).toEqual({ n: 1 });
    expect(followsOf(other.id).tema).toEqual(['normas']);
  });
});

describe('notices', () => {
  const NOON = new Date('2026-12-10T15:00:00Z');
  /** A reader who follows the norms, with one new story since they came. */
  const waiting = () => {
    vi.useFakeTimers({ now: new Date('2026-12-09T15:00:00Z') });
    const reader = enter();
    follow(reader.id, 'tema', 'normas', true);
    addDevice(reader.id, reader.session, device('ana'));
    story('nueva', 'normas', '2026-12-10T10:00:00.000Z');
    vi.setSystemTime(NOON);
    return reader;
  };

  test('only the services of the browsers are called', () => {
    const at = (endpoint: string) => subscription.safeParse({ ...device('x'), endpoint }).success;
    for (const good of [
      'https://fcm.googleapis.com/fcm/send/x',
      'https://updates.push.services.mozilla.com/wpush/v2/x',
      'https://web.push.apple.com/x',
      'https://db5p.notify.windows.com/w/?token=x',
    ])
      expect(at(good), good).toBe(true);
    for (const bad of [
      'http://fcm.googleapis.com/x',
      'https://127.0.0.1/x',
      'https://fcm.googleapis.com:8443/x',
      'https://fcm.googleapis.com.otro.uy/x',
      'https://otrofcm.googleapis.com/x',
      'https://a@fcm.googleapis.com/x',
      'file:///etc/passwd',
      '',
    ])
      expect(at(bad), bad).toBe(false);
    expect(subscription.safeParse({ ...device('x'), keys: { p256dh: 'corta', auth: 'x' } }).success).toBe(false);
  });
  test('the keys are made once', () => expect(noticeKeys()).toEqual(noticeKeys()));
  test('it says how many and not about what, once a day', async () => {
    waiting();
    const sent: string[] = [];
    const deliver = async (_: unknown, payload: string) => void sent.push(payload);
    await notify(NOON, deliver);
    await notify(new Date('2026-12-10T18:00:00Z'), deliver);
    expect(sent).toEqual(['{"news":1}']);
    story('otra', 'normas', '2026-12-10T19:00:00.000Z');
    await notify(new Date('2026-12-10T20:00:00Z'), deliver);
    expect(sent).toHaveLength(1);
    await notify(new Date('2026-12-11T13:00:00Z'), deliver);
    expect(sent).toHaveLength(2);
  });
  test('what was already out when they began to follow is not news, and choosing again forgets nothing', async () => {
    const reader = waiting();
    const sent: string[] = [];
    const deliver = async (_: unknown, payload: string) => void sent.push(payload);
    story('de-antes', 'agenda', '2026-12-10T11:00:00.000Z');
    followOnly(reader.id, { tema: ['normas', 'agenda'], proceso: [] });
    save(reader.id, { id: story('otra', 'atencion', '2026-12-10T11:00:00.000Z') }, true);
    await notify(NOON, deliver);
    expect(sent).toEqual(['{"news":1}']);
  });
  test('nobody is told at night, nor of what they already saw', async () => {
    const reader = waiting();
    const deliver = vi.fn(async () => undefined);
    for (const night of ['2026-12-10T03:00:00Z', '2026-12-10T11:59:00Z', '2026-12-11T00:00:00Z']) await notify(new Date(night), deliver);
    noteVisit(reader);
    await notify(NOON, deliver);
    expect(deliver).not.toHaveBeenCalled();
  });
  test('a browser that is gone is forgotten, and one that failed is not', async () => {
    const reader = waiting();
    addDevice(reader.id, reader.session, device('otro'));
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    await notify(NOON, async ({ endpoint }) => {
      throw endpoint.endsWith('ana') ? new WebPushError('gone', 410, {}, '', endpoint) : new Error('sin red');
    });
    expect(devicesOf(reader.id).map(({ endpoint }) => endpoint)).toEqual([device('otro').endpoint]);
    expect(log).toHaveBeenCalledOnce();
  });
  test('they end with the session they were asked in, or when asked', () => {
    const [phone, desk] = [enter(), enter()];
    addDevice(phone.id, phone.session, device('telefono'));
    addDevice(desk.id, desk.session, device('escritorio'));
    signOut(phone.session);
    expect(devicesOf(desk.id)).toHaveLength(1);
    removeDevice(desk.id, device('escritorio').endpoint);
    expect(devicesOf(desk.id)).toEqual([]);
  });
});
