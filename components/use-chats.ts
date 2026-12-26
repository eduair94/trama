'use client';

import { useEffect, useEffectEvent, useRef, useState } from 'react';
import {
  chatsOnDevice,
  forgetDevice,
  joined,
  keepChats,
  keepOpen,
  keepWaiting,
  openedChat,
  readChats,
  withTurns,
  type Chat,
  type Turn,
} from '@/lib/chats';
import { isTrouble, remote, type Trouble } from '@/lib/remote-chats';

/** What the reader wants in their account: `on`, `off`, or `ask` until they say. Nothing when they are not in one. */
export type Home = 'ask' | 'on' | 'off';
/** `twice`: it went on in two devices at once, and both stay. */
export type News = Exclude<Trouble, 'wrong'> | 'twice';

/**
 * The conversations of the reader: in this browser, or in their account when they said so. There, each thing waits for the
 * one before, the page never waits for any, and what could not be saved stays in the tab until it is.
 */
export function useChats(account?: Home) {
  const [state, setState] = useState<{ chats: Chat[]; kept: boolean; shown?: string; home?: Home }>({
    chats: [],
    kept: false,
    home: account,
  });
  /** The same as in the state, for what goes on while something else does. */
  const now = useRef(state);
  /** What can still be brought back. */
  const [deleted, showDeleted] = useState<Chat[]>();
  const gone = useRef<Chat[]>(undefined);
  const setDeleted = (chats?: Chat[]) => showDeleted((gone.current = chats));
  const [news, setNews] = useState<News>();
  /** Whether the account already said which ones there are. */
  const [listed, setListed] = useState(false);
  /** Those that somebody kept on this device before, and are not in the account. */
  const [onDevice, setOnDevice] = useState<Chat[]>([]);
  /** The one whose answer is on its way: it is saved with it. */
  const answering = useRef<string>(undefined);
  /** On their way out: a list asked for before does not bring them back. */
  const leaving = useRef(new Set<string>());
  /** The account did not take them as they are: they wait until something is added. */
  const stuck = useRef(new Set<string>());

  const change = (next: Partial<typeof state>) => {
    now.current = { ...now.current, ...next };
    if (now.current.home === 'on') keepWaiting(now.current.chats.filter(({ unsaved }) => unsaved));
    else keepChats(now.current.chats, now.current.kept);
    setState(now.current);
  };
  const setShown = (shown?: string) => {
    now.current = { ...now.current, shown };
    keepOpen(shown);
    setState(now.current);
  };
  const known = (id?: string) => now.current.chats.find((chat) => chat.id === id);
  const replace = (id: string, work: (chat: Chat) => Chat) =>
    change({ chats: now.current.chats.map((chat) => (chat.id === id ? work(chat) : chat)) });
  /** Back to this browser, with what it has. */
  const leaveAccount = (home?: Home) => {
    now.current = { ...now.current, home };
    change(readChats());
    setOnDevice([]);
    if (!known(now.current.shown)) setShown(undefined);
  };
  /** Whether it could not be done, and what follows. What was saved is not left on the screen of whoever is out. */
  const failed = <T extends object>(answer: T | Trouble): answer is Trouble => {
    if (!isTrouble(answer)) return false;
    setNews(answer === 'wrong' ? 'failed' : answer);
    if (answer === 'out') leaveAccount();
    if (answer === 'off') leaveAccount('off');
    return true;
  };

  const worked = () => setNews((before) => (before === 'failed' && !stuck.current.size ? undefined : before));

  const line = useRef<Promise<unknown>>(Promise.resolve());
  const inLine = (work: () => Promise<void>) => void (line.current = line.current.then(work).catch(() => setNews('failed')));

  const save = () =>
    inLine(async () => {
      while (now.current.home === 'on') {
        const chat = now.current.chats.find(({ id, unsaved }) => unsaved && id !== answering.current && !stuck.current.has(id));
        if (!chat) return worked();
        const answer = await remote.save(chat);
        if (failed(answer)) {
          if (answer !== 'wrong') return;
          stuck.current.add(chat.id);
        } else if (answer.version) {
          replace(chat.id, (mine) => ({ ...mine, version: answer.version, unsaved: mine.turns !== chat.turns }));
        } else if (answering.current === chat.id) {
          return;
        } else {
          // Another device went on with it: this one stays as a conversation of its own.
          const id = crypto.randomUUID();
          replace(chat.id, (mine) => ({ ...mine, id, version: undefined }));
          if (now.current.shown === chat.id) setShown(id);
          setNews('twice');
        }
      }
    });
  /** The words of one that is only in the account. */
  const read = async (id?: string) => {
    if (!id || !known(id)?.away) return;
    const answer = await remote.read(id);
    if (failed(answer)) return;
    if (answer.chat) return replace(id, (mine) => (mine.away ? answer.chat! : mine));
    change({ chats: now.current.chats.filter((chat) => chat.id !== id) });
    if (now.current.shown === id) setShown(undefined);
  };
  const refresh = () =>
    inLine(async () => {
      if (now.current.home !== 'on') return;
      const answer = await remote.list();
      if (failed(answer)) return;
      change({
        chats: joined(
          now.current.chats,
          answer.chats.filter(({ id }) => !leaving.current.has(id)),
        ),
      });
      const mine = chatsOnDevice().filter((chat) => !answer.chats.some(({ id, at }) => id === chat.id && at >= chat.at));
      if (!mine.length) forgetDevice();
      setOnDevice(mine);
      setListed(true);
      if (!known(now.current.shown)) setShown(undefined);
      worked();
      await read(now.current.shown);
    });
  const sync = () => {
    save();
    refresh();
  };
  /** They go to the account, and leave the device once they are there (`refresh`). */
  const move = (chats: Chat[]) => {
    const others = now.current.chats.filter(({ id }) => !chats.some((chat) => chat.id === id));
    change({
      home: 'on',
      kept: false,
      chats: [...chats.map((chat) => ({ ...chat, version: undefined, unsaved: true })), ...others].sort((a, b) => b.at - a.at),
    });
    setOnDevice([]);
    sync();
  };

  const load = useEffectEvent(() => {
    const { chats, kept } = readChats();
    if (now.current.home !== 'on') return change({ chats, kept });
    const device = new Set(chatsOnDevice().map(({ id }) => id));
    change({ chats: chats.filter(({ id }) => !device.has(id)).map((chat) => ({ ...chat, unsaved: true })), kept: false });
    sync();
  });
  const onStorage = useEffectEvent(() => {
    if (now.current.home === 'on') return;
    // When another tab stops keeping them, this one stays with those it shows.
    if (now.current.kept && !readChats().kept) change({ kept: false });
    else change(readChats());
  });
  /** Whoever comes back from another device finds what they said there. */
  const onBack = useEffectEvent(() => {
    if (document.visibilityState === 'visible' && now.current.home === 'on') sync();
  });
  useEffect(() => {
    const events = [
      [window, 'storage', () => onStorage()],
      [window, 'online', () => onBack()],
      [document, 'visibilitychange', () => onBack()],
    ] as const;
    for (const [where, name, work] of events) where.addEventListener(name, work);
    return () => {
      for (const [where, name, work] of events) where.removeEventListener(name, work);
    };
  }, []);

  const chat = state.chats.find(({ id }) => id === state.shown);
  return {
    ...state,
    turns: chat?.turns ?? [],
    deleted,
    news,
    onDevice,
    /** Which ones there are is not known yet. */
    looking: state.home === 'on' && !listed && news !== 'failed',
    /** The words of the one that is open are on their way. */
    opening:
      state.home === 'on' && news !== 'failed' && Boolean(state.shown) && !chat?.turns.length && (chat ? Boolean(chat.away) : !listed),
    now: () => now.current,

    /** What this browser has, and the one that was open in this tab. */
    load() {
      setShown(openedChat());
      load();
    },
    /** `goesOn`: its answer is on its way. */
    put(id: string, said: Turn[], goesOn = false) {
      answering.current = goesOn ? id : undefined;
      stuck.current.delete(id);
      const [first, ...rest] = withTurns(now.current.chats, id, said, Date.now());
      change({ chats: [now.current.home === 'on' ? { ...first!, unsaved: true } : first!, ...rest] });
      if (!goesOn) return save();
      setDeleted(undefined);
      setNews((before) => (before === 'failed' ? before : undefined));
    },
    /** The answer that was on its way is not waited for any more. */
    settle() {
      answering.current = undefined;
      save();
    },
    open(id?: string) {
      setShown(id);
      setDeleted(undefined);
      if (known(id)?.away) inLine(() => read(id));
    },
    show: setShown,
    rename(id: string, title: string) {
      replace(id, (mine) => ({ ...mine, title }));
      if (now.current.home !== 'on') return;
      inLine(async () => {
        // A list that came meanwhile has the name of before.
        if (!failed(await remote.rename(id, title))) replace(id, (mine) => ({ ...mine, title }));
      });
    },
    /** In the browser, any of them. In the account, one: all of them is `removeAll`. */
    remove(chats: Chat[]) {
      const ids = new Set(chats.map(({ id }) => id));
      if (now.current.shown && ids.has(now.current.shown)) setShown(undefined);
      change({ chats: now.current.chats.filter(({ id }) => !ids.has(id)) });
      setDeleted(chats);
      if (now.current.home !== 'on') return;
      for (const chat of chats) {
        leaving.current.add(chat.id);
        inLine(async () => {
          const answer = await remote.remove(chat.id);
          leaving.current.delete(chat.id);
          if (!failed(answer)) {
            // Whoever changes their mind gets all of it, also what this page had not read.
            if (chat.away && answer.chat && gone.current === chats) setDeleted([answer.chat]);
            return;
          }
          setDeleted(undefined);
          if (now.current.home === 'on') change({ chats: [chat, ...now.current.chats].sort((a, b) => b.at - a.at) });
        });
      }
    },
    undo() {
      const back = (chats: Chat[] = []) => {
        change({ chats: [...now.current.chats, ...chats].sort((a, b) => b.at - a.at) });
        setDeleted(undefined);
      };
      if (now.current.home !== 'on') return back(gone.current);
      inLine(async () => {
        back(gone.current?.map((chat) => ({ ...chat, version: undefined, unsaved: true })));
        save();
      });
    },
    keepOnDevice: (kept: boolean) => change({ kept }),
    /** All of one, to take it away as a file. */
    async whole(chat: Chat) {
      if (!chat.away) return chat;
      const answer = await remote.read(chat.id);
      return failed(answer) ? undefined : answer.chat;
    },

    /** Yes: what this browser has goes to the account. No: what the account has is erased. */
    keepInAccount(on: boolean) {
      inLine(async () => {
        if (failed(await remote.keep(on))) return;
        setNews(undefined);
        if (on) return move(now.current.chats);
        const had = now.current.home === 'on';
        now.current = { ...now.current, home: 'off' };
        if (!had) return setState(now.current);
        keepWaiting([]);
        leaveAccount('off');
      });
    },
    /** Those that were on this device go to the account. */
    moveFromDevice: () => move(onDevice),
    removeAll() {
      inLine(async () => {
        if (failed(await remote.removeAll())) return;
        change({ chats: [] });
        setShown(undefined);
      });
    },
    again: sync,
  };
}
export type Conversations = ReturnType<typeof useChats>;
