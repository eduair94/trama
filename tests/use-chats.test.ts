import { beforeEach, describe, expect, test, vi } from 'vitest';
import { accountBy, signIn } from '@/lib/account';
import { chatOf, chatsOf, keepChatsOf, keepsChats } from '@/lib/account-chats';
import type { Turn } from '@/lib/chats';
import { run } from '@/lib/db';
import type { Home } from '@/components/use-chats';

/*
 * What two devices, a lost answer or somebody else in the same browser do to the conversations of a reader. The hook, the
 * endpoint and the database are the real ones. React is not: here it only keeps, for each tab, what the hook gave it.
 */
const react = vi.hoisted(() => ({ kept: [] as any[], at: 0 }));
vi.mock('react', () => {
  const keep = (first: () => any) => {
    const { kept } = react;
    const at = react.at++;
    if (!(at in kept)) kept[at] = first();
    return [kept, at] as const;
  };
  return {
    cache: (work: unknown) => work,
    // The page itself says here when it is seen again (`seen`).
    useEffect: (work: () => void) => void work(),
    useEffectEvent: (work: unknown) => work,
    useRef(first: unknown) {
      const [kept, at] = keep(() => ({ current: first }));
      return kept[at];
    },
    useState(first: unknown) {
      const [kept, at] = keep(() => first);
      return [kept[at], (next: any) => void (kept[at] = typeof next === 'function' ? next(kept[at]) : next)];
    },
  };
});
const cookie = vi.hoisted(() => ({ value: '' }));
vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => cookie }) }));
vi.mock('@/lib/identity', async (original) => ({ ...(await original<object>()), accountsOpen: () => true }));
const lending = vi.hoisted(() => ({ takeBack: vi.fn(), lentAs: vi.fn() }));
vi.mock('@/lib/lend', () => lending);
const { useChats } = await import('@/components/use-chats');
const endpoint = await import('@/app/api/cuenta/conversaciones/route');

/** What the page listens to, by its name. */
const heard = new Map<string, () => void>();
const ear = { addEventListener: (name: string, work: () => void) => void heard.set(name, work), removeEventListener: () => {} };
vi.stubGlobal('window', ear);
vi.stubGlobal('document', { ...ear, visibilityState: 'visible' });
const store = () => {
  const kept = new Map<string, string>();
  return {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => void kept.set(key, value),
    removeItem: (key: string) => void kept.delete(key),
    all: () => [...kept.entries()].filter(([key, value]) => key !== 'asistente-abierta' && value !== '[]'),
  };
};
interface Reader {
  id: number;
  token: string;
}
interface Tab {
  kept: any[];
  reader?: Reader;
  home?: Home;
  session: ReturnType<typeof store>;
  local: ReturnType<typeof store>;
  /** Who the cookie of the browser says that is in. */
  cookie: string;
  /** What happens to what is sent. */
  net: (what: string) => 'ok' | 'fails' | 'answer lost';
}
let active: Tab;
/** The page as it is now in that tab. */
const on = (tab: Tab) => {
  active = tab;
  Object.assign(react, { kept: tab.kept, at: 0 });
  vi.stubGlobal('sessionStorage', tab.session);
  vi.stubGlobal('localStorage', tab.local);
  return useChats(tab.reader && { id: tab.reader.id, home: tab.home! });
};
vi.stubGlobal('fetch', async (path: string, init?: { body: FormData }) => {
  const tab = active;
  const luck = tab.net(String(init?.body.get('hacer') ?? 'leer'));
  if (luck === 'fails') throw new TypeError('no network');
  cookie.value = tab.cookie;
  const address = `https://trama.example${path}`;
  const headers = { accept: 'application/json', origin: 'https://trama.example' };
  const response = await (init
    ? endpoint.POST(new Request(address, { method: 'POST', body: init.body, headers }))
    : endpoint.GET(new Request(address)));
  if (luck === 'answer lost') throw new TypeError('no network');
  return response;
});
/** Opens the page, in a browser of its own or in the one of another tab. */
const open = async (reader?: Reader, { session = store(), local = store() }: Partial<Tab> = {}) => {
  const account = reader && accountBy(reader.token)!;
  const keeps = account && keepsChats(account);
  const home = account && (keeps === undefined ? 'ask' : keeps ? 'on' : 'off');
  const tab: Tab = { kept: [], reader, home, session, local, cookie: reader?.token ?? '', net: () => 'ok' };
  on(tab).load();
  await rest();
  return tab;
};
const rest = async () => {
  for (let turn = 0; turn < 60; turn++) await new Promise((done) => setImmediate(done));
};
const enter = (mail: string, keeps?: boolean): Reader => {
  const token = signIn(mail);
  const { id } = accountBy(token)!;
  if (keeps !== undefined) keepChatsOf(id, keeps);
  return { id, token };
};
const X = '00000000-0000-4000-8000-000000000001';
const Y = '00000000-0000-4000-8000-000000000002';
const turns = (words: string) => words.split(' ').map((text, at): Turn => ({ by: at % 2 ? 'trama' : 'reader', text }));
const wordsOf = (chats: { turns: Turn[] }[]) => chats.map((chat) => chat.turns.map(({ text }) => text).join(' ')).sort();
const screen = (tab: Tab) => wordsOf(on(tab).chats);
const saved = ({ id }: Reader) => wordsOf(chatsOf(id).map((row) => chatOf(id, row.id)!));
const say = async (tab: Tab, words: string, id = X) => {
  // Each thing that is said is later than the one before.
  await new Promise((done) => setTimeout(done, 2));
  on(tab).show(id);
  on(tab).put(id, turns(words));
  await rest();
};
const remove = (tab: Tab, id = X) => on(tab).remove(on(tab).chats.filter((chat) => chat.id === id));
/** What the browser tells a page: that it is seen again, or that another tab wrote on the device. */
const hear = async (tab: Tab, name: 'visibilitychange' | 'storage') => {
  on(tab);
  heard.get(name)!();
  await rest();
};
const come = async (tab: Tab) => {
  on(tab).again();
  await rest();
};
let ana: Reader;
beforeEach(() => {
  run('DELETE FROM accounts');
  vi.clearAllMocks();
  ana = enter('ana@example.org', true);
});

test('what is said in one is in the other, and nothing stays in the browser', async () => {
  const [phone, desk] = [await open(ana), await open(ana)];
  await say(phone, 'q1 a1');
  await come(desk);
  on(desk).open(X);
  await rest();
  await say(desk, 'q1 a1 q2 a2');
  await come(phone);
  expect(screen(phone)).toEqual(['q1 a1 q2 a2']);
  expect([phone.session.all(), desk.session.all()]).toEqual([[], []]);
});

test('both at once: both conversations stay', async () => {
  const [phone, desk] = [await open(ana), await open(ana)];
  await say(phone, 'q1 a1');
  await come(desk);
  on(desk).open(X);
  await rest();
  await say(desk, 'q1 a1 q2 a2');
  await say(phone, 'q1 a1 q3 a3');
  expect(saved(ana)).toEqual(['q1 a1 q2 a2', 'q1 a1 q3 a3']);
  expect(on(phone).news).toBe('twice');
  expect(on(phone).turns).toHaveLength(4);
  // The copy that Trama reads goes on with the one that this tab shows.
  expect(lending.lentAs).toHaveBeenCalledExactlyOnceWith(X, on(phone).shown);
});

test('one that was deleted and brought back is not taken for the one that was read before', async () => {
  const [phone, desk] = [await open(ana), await open(ana)];
  await say(phone, 'q1 a1');
  await come(desk);
  on(desk).open(X);
  await rest();
  await say(desk, 'q1 a1 q2 a2');
  remove(desk);
  await rest();
  on(desk).undo();
  await rest();
  await say(phone, 'q1 a1 q3 a3');
  expect(saved(ana)).toEqual(['q1 a1 q2 a2', 'q1 a1 q3 a3']);
});

test('what comes back is what the account had, also when this page had read less', async () => {
  const [phone, desk] = [await open(ana), await open(ana)];
  await say(phone, 'q1 a1');
  await come(desk);
  on(desk).open(X);
  await rest();
  await say(desk, 'q1 a1 q2 a2');
  remove(phone);
  await rest();
  expect(saved(ana)).toEqual([]);
  on(phone).undo();
  await rest();
  expect(saved(ana)).toEqual(['q1 a1 q2 a2']);
});

test('when the answer of a delete is lost, the conversation is there, on the page and in the account', async () => {
  const phone = await open(ana);
  await say(phone, 'q1 a1');
  phone.net = (what) => (what === 'borrar' ? 'answer lost' : 'ok');
  remove(phone);
  on(phone).undo();
  await rest();
  await come(phone);
  expect([screen(phone), saved(ana)]).toEqual([['q1 a1'], ['q1 a1']]);
});

test('without a network it waits in the tab, also after a reload, and so does a new name', async () => {
  const phone = await open(ana);
  await say(phone, 'q1 a1');
  phone.net = () => 'fails';
  on(phone).rename(X, 'Mi trámite');
  await say(phone, 'q1 a1 q2 a2');
  expect(on(phone).news).toBe('failed');
  phone.net = () => 'ok';
  await come(phone);
  expect(on(phone).news).toBeUndefined();
  expect(chatsOf(ana.id)).toMatchObject([{ title: 'Mi trámite' }]);
  phone.net = () => 'fails';
  await say(phone, 'q1 a1 q2 a2 q3 a3');
  const again = await open(ana, phone);
  expect([screen(again), saved(ana)]).toEqual([['q1 a1 q2 a2 q3 a3'], ['q1 a1 q2 a2 q3 a3']]);
});

test('after a yes, those of the device leave it when they arrive and not before', async () => {
  const beto = enter('beto@example.org');
  const phone = await open(beto);
  await say(phone, 'q1 a1');
  on(phone).keepOnDevice(true);
  phone.net = (what) => (what === 'si' ? 'ok' : 'fails');
  on(phone).keepInAccount();
  await rest();
  await say(phone, 'q1 a1 q2 a2');
  expect(phone.local.all()).toHaveLength(1);
  const again = await open(beto, phone);
  expect(saved(beto)).toEqual(['q1 a1 q2 a2']);
  expect(screen(again)).toEqual(['q1 a1 q2 a2']);
  // The one that stayed is offered, and moving it changes nothing that was said.
  on(again).moveFromDevice();
  await rest();
  expect(saved(beto)).toContain('q1 a1 q2 a2');
  expect([again.local.all(), again.session.all()]).toEqual([[], []]);
});

test('nobody finds in their account, or on their screen, what somebody else said in the same tab', async () => {
  const beto = enter('beto@example.org', true);
  for (const reader of [ana, enter('no@example.org', false)]) {
    const tab = await open(reader);
    on(tab).put(X, turns('secreto'), true);
    expect(screen(await open(undefined, tab))).toEqual([]);
    const other = await open(beto, tab);
    expect([screen(other), saved(beto)]).toEqual([[], []]);
    // Whoever said it finds it when they come back.
    expect(screen(await open(reader, tab))).toEqual(['secreto']);
  }
});

test('a page that somebody else signed out of reads and writes nothing of who is in now', async () => {
  const beto = enter('beto@example.org', true);
  await say(await open(beto), 'de beto', Y);
  const tab = await open(ana);
  await say(tab, 'q1 a1');
  tab.cookie = beto.token;
  await say(tab, 'secreto de ana');
  expect(saved(beto)).toEqual(['de beto']);
  expect([on(tab).news, on(tab).home]).toEqual(['out', undefined]);
  expect(screen(tab)).toEqual(['secreto de ana']);
  expect(screen(await open(ana, tab))).toEqual(['secreto de ana']);
});

test('who goes out in another tab leaves nothing here', async () => {
  const tab = await open(ana);
  await say(tab, 'q1 a1');
  tab.cookie = '';
  await come(tab);
  expect([screen(tab), tab.session.all(), on(tab).shown]).toEqual([[], [], undefined]);
});

test('what was said before signing in goes with whoever signs in', async () => {
  const tab = await open();
  await say(tab, 'q1 a1');
  await open(ana, tab);
  expect(saved(ana)).toEqual(['q1 a1']);
  expect(tab.session.all()).toEqual([]);
});

test('«not now» in a page that did not know of a yes erases nothing', async () => {
  const beto = enter('beto@example.org');
  const [phone, desk] = [await open(beto), await open(beto)];
  await say(phone, 'q1 a1');
  on(phone).keepInAccount();
  await rest();
  on(desk).notInAccount();
  await rest();
  expect(saved(beto)).toEqual(['q1 a1']);
  await come(phone);
  expect(screen(phone)).toEqual(['q1 a1']);
});

test('a no erases them, and one that was on its way is not written', async () => {
  const [phone, desk] = [await open(ana), await open(ana)];
  await say(phone, 'q1 a1');
  const body = new FormData();
  for (const [name, value] of Object.entries({
    hacer: 'guardar',
    cuenta: String(ana.id),
    conversacion: JSON.stringify({ id: Y, title: 'x', at: 1, turns: turns('secreto') }),
  }))
    body.set(name, value);
  const whole = new Request('https://trama.example/', { method: 'POST', body });
  const bytes = new Uint8Array(await whole.arrayBuffer());
  let finish = () => {};
  const slow = new ReadableStream({
    start(way) {
      way.enqueue(bytes.slice(0, 40));
      finish = () => {
        way.enqueue(bytes.slice(40));
        way.close();
      };
    },
  });
  cookie.value = ana.token;
  const headers = {
    'content-type': whole.headers.get('content-type')!,
    accept: 'application/json',
    origin: 'https://trama.example',
  };
  const init = { method: 'POST', body: slow, headers, duplex: 'half' };
  const saving = endpoint.POST(new Request('https://trama.example/api/cuenta/conversaciones', init));
  await rest();
  await come(desk);
  on(desk).removeAll(true);
  await rest();
  finish();
  expect((await saving).status).toBe(409);
  expect(saved(ana)).toEqual([]);
  await come(phone);
  expect([on(phone).home, screen(phone)]).toEqual(['off', []]);
});

test('what is asked while all of them are deleted stays', async () => {
  const phone = await open(ana);
  await say(phone, 'q1 a1');
  on(phone).removeAll();
  await say(phone, 'nueva', Y);
  expect([screen(phone), saved(ana)]).toEqual([['nueva'], ['nueva']]);
});

describe('a device that others use too', () => {
  const HER = { id: Y, title: 'De mamá', at: 1, turns: turns('de mamá') };
  const shared = () => {
    const local = store();
    local.setItem('asistente', JSON.stringify([HER]));
    return local;
  };

  test('keeps what it had when somebody chooses to keep theirs there', async () => {
    const tab = await open(ana, { local: shared() });
    await say(tab, 'q1 a1');
    on(tab).removeAll(true);
    await rest();
    await say(tab, 'q2 a2');
    on(tab).keepOnDevice(true);
    expect(wordsOf(JSON.parse(tab.local.getItem('asistente')!))).toEqual(['de mamá', 'q2 a2']);
  });

  test('gives nothing of it to an account because of a yes somewhere else', async () => {
    const beto = enter('beto@example.org');
    const tab = await open(beto, { local: shared() });
    keepChatsOf(beto.id, true);
    await hear(tab, 'visibilitychange');
    expect([on(tab).home, saved(beto), wordsOf(on(tab).onDevice)]).toEqual(['on', [], ['de mamá']]);
    expect(tab.local.all()).toHaveLength(1);
    on(tab).moveFromDevice();
    await rest();
    expect([saved(beto), tab.local.all()]).toEqual([['de mamá'], []]);
  });

  test.each(['ask', 'off'])('two tabs, and a yes in one: the other (%s) keeps no copies', async (home) => {
    const beto = enter('beto@example.org', home === 'off' ? false : undefined);
    const one = await open(beto);
    await say(one, 'q1 a1');
    on(one).keepOnDevice(true);
    const two = await open(beto, { local: one.local });
    on(one).keepInAccount();
    await rest();
    await hear(two, 'storage');
    expect([on(two).home, two.session.all()]).toEqual(['on', []]);
    remove(one);
    await rest();
    await open(beto, two);
    expect(saved(beto)).toEqual([]);
  });
});

test.each([undefined, true, false])('what one said stays off the device when somebody else chooses it (%s)', async (keeps) => {
  const reader = enter('carla@example.org', keeps);
  const beto = enter('beto@example.org');
  const hers = await open(reader);
  hers.net = (what) => (what === 'guardar' ? 'fails' : 'ok');
  await say(hers, 'secreto de carla');
  hers.cookie = beto.token;
  const his = await open(beto, { local: hers.local });
  await say(his, 'de beto', Y);
  on(his).keepOnDevice(true);
  await hear(hers, 'storage');
  await hear(hers, 'visibilitychange');
  // Also once her page knows that she is out.
  await hear(hers, 'storage');
  await say(hers, 'secreto de carla y más');
  await hear(his, 'storage');
  expect([screen(his), wordsOf(JSON.parse(his.local.getItem('asistente')!))]).toEqual([['de beto'], ['de beto']]);
  expect(screen(hers)).toEqual(['secreto de carla y más']);
  expect(screen(await open(reader, { session: hers.session }))).toEqual(['secreto de carla y más']);
});

test.each([undefined, false])('two tabs that keep them on the device do not write over each other (%s)', async (keeps) => {
  const beto = enter('beto@example.org', keeps);
  const one = await open(beto);
  await say(one, 'uno a');
  on(one).keepOnDevice(true);
  const two = await open(beto, { local: one.local });
  await say(one, 'uno a sigue b');
  // The other tab says something before the account answers it.
  on(two);
  heard.get('storage')!();
  on(two).put(Y, turns('dos c'));
  await rest();
  expect(wordsOf(JSON.parse(one.local.getItem('asistente')!))).toEqual(['dos c', 'uno a sigue b']);
});

test('what is said while the account is asked is kept, off the device that another tab stopped using', async () => {
  const beto = enter('beto@example.org');
  const one = await open(beto);
  await say(one, 'uno a');
  on(one).keepOnDevice(true);
  const two = await open(beto, { local: one.local });
  on(one).keepInAccount();
  await rest();
  on(two);
  heard.get('storage')!();
  on(two).put(X, turns('uno a dos b'));
  await rest();
  expect(saved(beto)).toContain('uno a dos b');
  expect([two.local.all(), two.session.all()]).toEqual([[], []]);
});

test('the one that was open of somebody else is not gone on with', async () => {
  const beto = enter('beto@example.org');
  const tab = await open(beto);
  await say(tab, 'charla de beto');
  const next = await open(undefined, tab);
  expect(on(next).shown).toBeUndefined();
});

test('a session that ended before they answered loses nothing', async () => {
  for (const answer of ['keepInAccount', 'notInAccount'] as const) {
    const beto = enter(`${answer}@example.org`);
    const before = await open();
    await say(before, 'q1 a1');
    const tab = await open(beto, before);
    tab.cookie = '';
    on(tab)[answer]();
    await rest();
    expect([on(tab).news, screen(tab)]).toEqual(['out', ['q1 a1']]);
    expect(screen(await open(beto, tab))).toEqual(['q1 a1']);
  }
});

test('a list on its way when they say no leaves no names on the page', async () => {
  const [phone, desk] = [await open(ana), await open(ana)];
  await say(phone, 'q1 a1');
  on(desk).again();
  on(desk).removeAll(true);
  await rest();
  expect([on(desk).home, on(desk).chats]).toEqual(['off', []]);
});

test('one deleted while it was being saved comes back once', async () => {
  const phone = await open(ana);
  on(phone).put(X, turns('q1 a1'));
  // Its save is on its way.
  await Promise.resolve();
  remove(phone);
  await rest();
  on(phone).undo();
  await rest();
  expect(saved(ana)).toEqual(['q1 a1']);
});

test('an old copy of the device does not take the place of what waits here', async () => {
  const phone = await open(ana);
  await say(phone, 'q1 a1 q2 a2');
  phone.net = (what) => (what === 'guardar' ? 'fails' : 'ok');
  await say(phone, 'q1 a1 q3 a3');
  phone.local.setItem('asistente', JSON.stringify([{ id: X, title: 'x', at: 1, turns: turns('q1 a1') }]));
  await come(phone);
  phone.net = () => 'ok';
  on(phone).moveFromDevice();
  await rest();
  expect(saved(ana)).toContain('q1 a1 q3 a3');
  expect(phone.local.all()).toEqual([]);
});

test('the copies that Trama reads go with the conversations that are deleted, in an account or not', async () => {
  for (const reader of [ana, undefined]) {
    const tab = await open(reader);
    await say(tab, 'q1 a1');
    await say(tab, 'q2 a2', Y);
    vi.clearAllMocks();
    remove(tab);
    expect(lending.takeBack.mock.calls).toEqual([[[X]]]);
    await rest();
  }
  const tab = await open(ana);
  vi.clearAllMocks();
  on(tab).removeAll();
  expect(lending.takeBack.mock.calls).toEqual([[[Y]]]);
  await rest();
});
