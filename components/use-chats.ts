'use client';

import { useEffect, useEffectEvent, useRef, useState } from 'react';
import {
  byTime,
  chatsInTab,
  chatsOnDevice,
  dropFromDevice,
  forgetDevice,
  goesOn,
  joined,
  keepChats,
  keepOpen,
  newest,
  openedChat,
  readChats,
  withTurns,
  type Chat,
  type Turn,
} from '@/lib/chats';
import { lentAs, takeBack } from '@/lib/lend';
import { isTrouble, remoteOf, type Trouble } from '@/lib/remote-chats';

/** What the reader wants in their account: `on`, `off`, or `ask` until they say. */
export type Home = 'ask' | 'on' | 'off';
export interface Owner {
  id: number;
  home: Home;
}
/** `twice`: it went on in two devices at once, and both stay. */
export type News = Exclude<Trouble, 'wrong'> | 'twice';

const toSave = (chat: Chat): Chat => ({ ...chat, away: undefined, unsaved: true });

/**
 * The conversations of the reader: in this browser, or in their account when they said so. There, each thing waits for the
 * one before, the page never waits for any, and what could not be saved stays in the tab until it is. `tests/use-chats.test.ts`
 * tries what two devices, a lost answer or somebody else in the same browser do to them.
 */
export function useChats(owner?: Owner) {
  const [state, setState] = useState<{ chats: Chat[]; kept: boolean; shown?: string; home?: Home }>({
    chats: [],
    kept: false,
    home: owner?.home,
  });
  /** The same as in the state, for what goes on while something else does. */
  const now = useRef(state);
  /** Also after they went out: what they say on this page is theirs, and waits for them. */
  const who = owner?.id;
  const remote = remoteOf(who ?? 0);
  /** What can still be brought back. */
  const [deleted, showDeleted] = useState<Chat[]>();
  const gone = useRef<Chat[]>(undefined);
  const setDeleted = (chats?: Chat[]) => showDeleted((gone.current = chats));
  const [news, setNews] = useState<News>();
  /** Whether the account already said which ones there are. */
  const [listed, setListed] = useState(false);
  /** Those that somebody kept on this device before. */
  const [onDevice, setOnDevice] = useState<Chat[]>([]);
  /** Of those, the ones on their way to the account, by the `id` they have there. They leave the device when they arrive. */
  const moving = useRef(new Map<string, Chat>());
  /** The one whose answer is on its way: it is saved with it. */
  const answering = useRef<string>(undefined);
  /** On their way out: a list asked for before does not bring them back. */
  const leaving = useRef(new Set<string>());
  /** The account did not take them as they are: they wait until something is added. */
  const stuck = useRef(new Set<string>());
  /** New names that the account does not have yet. */
  const names = useRef(new Map<string, string>());
  /** Another tab took these off the device: maybe because they are in the account now, which is being asked. */
  const taken = useRef(new Set<Chat>());

  const change = (next: Partial<typeof state>) => {
    now.current = { ...now.current, ...next };
    const { chats, kept, home } = now.current;
    if (home === 'on')
      keepChats(
        chats.filter(({ unsaved }) => unsaved),
        false,
        who,
      );
    else keepChats(chats, kept, who);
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
  const add = (chats: Chat[]) => change({ chats: byTime([...chats, ...now.current.chats]) });
  /** Those, off the screen. */
  const without = (ids: Set<string>) => {
    if (now.current.shown && ids.has(now.current.shown)) setShown(undefined);
    change({ chats: now.current.chats.filter(({ id }) => !ids.has(id)) });
  };
  /** Back to this browser. What the account has goes from the screen: somebody else may be looking. */
  const leaveAccount = (home?: Home) => {
    const saved = now.current.home === 'on' ? now.current.chats.filter(({ unsaved }) => !unsaved) : [];
    now.current = { ...now.current, home };
    without(new Set(saved.map(({ id }) => id)));
    setOnDevice([]);
  };
  /** Whether it could not be done, and what follows. */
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
        const before = moving.current.get(chat.id);
        if (failed(answer)) {
          if (answer !== 'wrong') return;
          stuck.current.add(chat.id);
        } else if (answer.version) {
          replace(chat.id, (mine) => ({ ...mine, version: answer.version, unsaved: mine.turns !== chat.turns }));
          if (before) dropFromDevice(before);
          moving.current.delete(chat.id);
        } else if (answering.current === chat.id) {
          return;
        } else {
          // Another device went on with it: this one stays as a conversation of its own.
          const id = crypto.randomUUID();
          replace(chat.id, (mine) => ({ ...mine, id, version: undefined }));
          if (before) moving.current.set(id, before);
          moving.current.delete(chat.id);
          lentAs(chat.id, id);
          if (now.current.shown === chat.id) setShown(id);
          setNews('twice');
        }
      }
    });
  const saveNames = () =>
    inLine(async () => {
      for (const [id, title] of names.current) {
        if (now.current.home !== 'on' || failed(await remote.rename(id, title))) return;
        if (names.current.get(id) === title) names.current.delete(id);
      }
    });
  /** The words of one that is only in the account. */
  const read = async (id?: string) => {
    if (!id || !known(id)?.away) return;
    const answer = await remote.read(id);
    if (failed(answer)) return;
    if (answer.chat) replace(id, (mine) => (mine.away ? { ...answer.chat!, title: mine.title } : mine));
    else without(new Set([id]));
  };
  const refresh = () =>
    inLine(async () => {
      if (now.current.home !== 'on') return;
      const answer = await remote.list();
      if (failed(answer)) return;
      const rows = answer.chats
        .filter(({ id }) => !leaving.current.has(id))
        .map((row) => ({ ...row, title: names.current.get(row.id) ?? row.title }));
      change({ chats: joined(now.current.chats, rows) });
      setOnDevice(chatsOnDevice().filter((chat) => ![...moving.current.values()].some(({ id }) => id === chat.id)));
      setListed(true);
      worked();
      if (!known(now.current.shown)) setShown(undefined);
      await read(now.current.shown);
    });
  const sync = () => {
    save();
    saveNames();
    refresh();
  };
  /** They go to the account, with those that were there. The copy that the device has of one leaves it only if nothing in it is lost. */
  const move = (chats: Chat[]) => {
    const ids = new Set(chats.map(({ id }) => id));
    for (const kept of chatsOnDevice()) {
      const chat = chats.find(({ id }) => id === kept.id);
      if (chat && goesOn(chat, kept)) moving.current.set(chat.id, kept);
    }
    change({
      home: 'on',
      kept: false,
      chats: byTime([...chats.map((chat) => toSave(chat)), ...now.current.chats.filter(({ id }) => !ids.has(id))]),
    });
    setOnDevice([]);
    sync();
  };
  /** They said here that not now: this page does not ask the account again. */
  const declined = useRef(false);
  /**
   * They may have said yes in another tab or device. Then what is of this tab goes to the account; what is on the device may
   * be of somebody else, so it stays there until they press.
   */
  const lookForYes = async () => {
    const waits = () => now.current.home === 'ask' || (now.current.home === 'off' && !declined.current);
    if (!waits() || isTrouble(await remote.list()) || !waits()) return;
    const { chats, kept } = now.current;
    const ofDevice = (chat: Chat) => (kept || taken.current.has(chat)) && chat.id !== answering.current;
    change({ home: 'on', kept: false, chats: chats.filter((chat) => !ofDevice(chat)).map((chat) => toSave(chat)) });
    sync();
  };

  const load = useEffectEvent(() => {
    if (now.current.home !== 'on') {
      change(readChats(who));
      // The tab may remember one of who was in before.
      if (!known(now.current.shown)) setShown(undefined);
      return;
    }
    change({ chats: chatsInTab(who).map((chat) => toSave(chat)), kept: false });
    sync();
  });
  const onStorage = useEffectEvent(() => {
    const { home, kept, chats } = now.current;
    if (home === 'on') return;
    // At once: what this tab says next is written over what the other one just did.
    const there = readChats(who);
    if (!there.kept) {
      if (kept) {
        // This one stays with those it shows.
        taken.current = new Set(chats);
        change({ kept: false });
      }
      // In a page of an account, only its reader chooses the device: somebody else may be in now, and the choice be theirs.
    } else if (kept || who === undefined) change(there);
    inLine(async () => {
      await lookForYes();
      taken.current.clear();
    });
  });
  /** Whoever comes back from another device finds what they said there. */
  const onBack = useEffectEvent(() => {
    if (document.visibilityState !== 'visible') return;
    if (now.current.home === 'on') sync();
    else inLine(lookForYes);
  });
  useEffect(() => {
    const events = [
      [window, 'storage', () => onStorage()],
      [window, 'online', () => onBack()],
      // A page that the browser had put away, and shows again as it was.
      [window, 'pageshow', () => onBack()],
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
      // After they went out too: it is for their account.
      change({ chats: [who === undefined ? first! : toSave(first!), ...rest] });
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
      names.current.set(id, title);
      saveNames();
    },
    /** In the browser, any of them. In the account, one: all of them is `removeAll`. */
    remove(chats: Chat[]) {
      without(new Set(chats.map(({ id }) => id)));
      setDeleted(chats);
      // What we were lent of them goes too. Brought back, it is not lent any more.
      void takeBack(chats.map(({ id }) => id));
      if (now.current.home !== 'on') return;
      for (const chat of chats) {
        leaving.current.add(chat.id);
        inLine(async () => {
          const answer = await remote.remove(chat.id);
          leaving.current.delete(chat.id);
          if (failed(answer)) {
            if (gone.current === chats) setDeleted(undefined);
            // Maybe only the answer was lost. Saved again, it is there in both cases, as this page now says.
            if (now.current.home === 'on') add([chat.away ? chat : toSave(chat)]);
            return;
          }
          // What comes back is what the account had, that another device may have gone on with.
          const there = answer.chat;
          if (gone.current !== chats || !there || there.version === chat.version || (!chat.away && goesOn(chat, there))) return;
          setDeleted(chat.unsaved && !chat.away ? [there, { ...chat, id: crypto.randomUUID() }] : [there]);
        });
      }
    },
    undo() {
      if (now.current.home !== 'on') {
        add(gone.current ?? []);
        return setDeleted(undefined);
      }
      inLine(async () => {
        // One that nobody had read and is nowhere any more has nothing to bring back.
        const back = (gone.current ?? []).filter(({ turns }) => turns.length);
        add(back.map((chat) => ({ ...toSave(chat), version: undefined })));
        setDeleted(undefined);
        save();
      });
    },
    keepOnDevice(kept: boolean) {
      if (!kept) forgetDevice();
      // Those that were there stay.
      change({ kept, chats: kept ? newest([...now.current.chats, ...chatsOnDevice()]) : now.current.chats });
    },
    /** All of one, to take it away as a file. */
    async whole(chat: Chat) {
      if (!chat.away) return chat;
      const answer = await remote.read(chat.id);
      return failed(answer) ? undefined : answer.chat;
    },

    /** What this browser has goes to the account. */
    keepInAccount() {
      inLine(async () => {
        if (failed(await remote.keep('si'))) return;
        setNews(undefined);
        // Another tab may have gone on with one of the device.
        move(now.current.kept ? newest([...now.current.chats, ...chatsOnDevice()]) : now.current.chats);
      });
    },
    /** To the question that is asked once: it erases nothing. */
    notInAccount() {
      inLine(async () => {
        if (failed(await remote.keep('despues'))) return;
        declined.current = true;
        now.current = { ...now.current, home: 'off' };
        setState(now.current);
      });
    },
    /** Those that were on this device go to the account. */
    moveFromDevice() {
      move(
        onDevice.flatMap((kept) => {
          const mine = known(kept.id);
          if (!mine?.unsaved) return [{ ...kept, version: undefined }];
          // This page has more of it, or something else, that is not saved yet.
          if (goesOn(mine, kept)) return [mine];
          const id = crypto.randomUUID();
          moving.current.set(id, kept);
          return [mine, { ...kept, id, version: undefined }];
        }),
      );
    },
    /** Those of the account are erased. `stop`: and no more are kept there. What is asked meanwhile stays. */
    removeAll(stop = false) {
      const { chats } = now.current;
      const ids = new Set(chats.map(({ id }) => id));
      without(ids);
      // All of them: the account may have some that are not on the screen yet.
      void takeBack();
      for (const id of ids) leaving.current.add(id);
      inLine(async () => {
        const answer = await (stop ? remote.keep('no') : remote.removeAll());
        for (const id of ids) leaving.current.delete(id);
        if (failed(answer)) {
          if (now.current.home === 'on') add(chats);
        } else if (stop) {
          declined.current = true;
          // With those that a list on its way had brought.
          leaveAccount('off');
        }
      });
    },
    again: sync,
  };
}
export type Conversations = ReturnType<typeof useChats>;
