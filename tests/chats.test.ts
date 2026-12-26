import { beforeEach, expect, test, vi } from 'vitest';
import {
  chatsInTab,
  chatsOnDevice,
  dropFromDevice,
  fitted,
  forgetDevice,
  joined,
  keepChats,
  keepOpen,
  leaveQuestion,
  openedChat,
  readChats,
  saidIn,
  takeQuestion,
  textOf,
  titleOf,
  withTurns,
  type Chat,
  type Turn,
} from '@/lib/chats';

const store = () => {
  const kept = new Map<string, string>();
  return {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => void kept.set(key, value),
    removeItem: (key: string) => void kept.delete(key),
  };
};
beforeEach(() => {
  vi.stubGlobal('localStorage', store());
  vi.stubGlobal('sessionStorage', store());
  vi.stubGlobal('window', new EventTarget());
});
const turns: Turn[] = [{ by: 'reader', text: '¿Cómo   pido\nhora?' }];
const chat: Chat = { id: 'a', title: 'Hora', at: 1, turns };

test('conversations are in one place of the browser, never in both', () => {
  expect(readChats()).toEqual({ chats: [], kept: false });
  keepChats([chat], false);
  expect(localStorage.getItem('asistente')).toBeNull();
  expect(readChats()).toEqual({ chats: [chat], kept: false });
  keepChats([chat], true);
  expect(sessionStorage.getItem('asistente')).toBeNull();
  expect(readChats()).toEqual({ chats: [chat], kept: true });
});

test('when they do not fit, the oldest leave their pictures and nothing that was said', () => {
  const heavy = (id: string): Chat => ({ ...chat, id, turns: [{ ...turns[0]!, pictures: ['x'.repeat(1_000)], seen: 'Una carta.' }] });
  const room = sessionStorage.setItem.bind(sessionStorage);
  sessionStorage.setItem = (key, value) => {
    if (value.length > 1_800) throw new Error('QuotaExceededError');
    room(key, value);
  };
  keepChats([heavy('nueva'), heavy('vieja')], false);
  const [first, second] = readChats().chats;
  expect(first!.turns[0]!.pictures).toHaveLength(1);
  expect(second!.turns).toEqual([{ ...turns[0], seen: 'Una carta.' }]);
});

test('each account has its place in a tab, and what was said before signing in goes to it', () => {
  keepChats([chat], false);
  expect(chatsInTab(7)).toEqual([chat]);
  keepChats([chat], false, 7);
  expect([chatsInTab(), chatsInTab(8), chatsInTab(7)]).toEqual([[], [], [chat]]);
});

test('one leaves the device only as it was, and the others stay', () => {
  const other = { ...chat, id: 'b', at: 5 };
  keepChats([other, chat], true);
  dropFromDevice({ ...other, at: 4 });
  dropFromDevice(chat);
  expect(chatsOnDevice()).toEqual([other]);
  // What waits in the tab leaves alone what somebody kept on the device.
  keepChats([chat], false);
  expect(chatsOnDevice()).toEqual([other]);
  // Of two copies, the last one to change.
  const later = { ...other, at: 6 };
  keepChats([later], false);
  expect(readChats()).toEqual({ chats: [later], kept: true });
  dropFromDevice(other);
  expect(localStorage.getItem('asistente')).toBeNull();
  keepChats([chat], true);
  forgetDevice();
  expect(readChats().kept).toBe(false);
});

test('what the account says joins what the page knows, and nothing unsaved is lost', () => {
  const read = { ...chat, version: 2 };
  const row = { id: 'a', title: 'Otro nombre', at: 1, version: 2 };
  expect(joined([read], [row])).toEqual([{ ...read, title: 'Otro nombre' }]);
  // Another device went on: these turns are still of the version before, so they cannot be saved over the new ones.
  expect(joined([read], [{ ...row, at: 5, version: 3 }])).toEqual([{ ...row, at: 5, version: 2, turns, away: true }]);
  expect(joined([], [row])).toEqual([{ ...row, version: undefined, turns: [], away: true }]);
  const mine = { ...read, at: 9, unsaved: true };
  const fresh = { ...chat, id: 'b', at: 7, unsaved: true };
  expect(joined([fresh, mine, { ...read, id: 'c' }], [{ ...row, version: 3 }])).toEqual([mine, fresh]);
});

test('one that is too big for an account leaves its pictures first, and then its oldest questions', () => {
  const heavy: Turn[] = Array.from({ length: 10 }, (_, at) => ({ by: at % 2 ? 'trama' : 'reader', text: `${at} ${'x'.repeat(30_000)}` }));
  const drawn = { ...chat, turns: [{ ...heavy[0]!, pictures: ['y'.repeat(150_000)] }, ...heavy.slice(1)] };
  expect(fitted(drawn).turns).toEqual(heavy);
  const long = fitted({ ...chat, turns: [...heavy, ...heavy] }).turns;
  expect(long[0]!.by).toBe('reader');
  expect(long.at(-1)).toEqual(heavy.at(-1));
  expect(JSON.stringify(long).length).toBeLessThanOrEqual(400_000);
  expect(fitted(chat)).toEqual(chat);
});

test('when another tab chose to keep them, those of this one join the rest', () => {
  const other = { ...chat, id: 'b', at: 2 };
  localStorage.setItem('asistente', JSON.stringify([chat]));
  sessionStorage.setItem('asistente', JSON.stringify([other, { ...chat, title: 'Vieja' }]));
  expect(readChats()).toEqual({ chats: [other, chat], kept: true });
});

test('what an older version left, or a closed storage, is no history and breaks nothing', () => {
  sessionStorage.setItem('asistente', '[{"id":1},null]');
  expect(readChats().chats).toEqual([]);
  sessionStorage.setItem('asistente', 'no es JSON');
  expect(readChats().chats).toEqual([]);
  vi.stubGlobal('localStorage', undefined);
  vi.stubGlobal('sessionStorage', undefined);
  expect(readChats()).toEqual({ chats: [], kept: false });
  expect(() => keepChats([chat], true)).not.toThrow();
});

test('a question left by another page is answered once', () => {
  leaveQuestion('¿Qué es el SNIS?');
  expect(takeQuestion()).toBe('¿Qué es el SNIS?');
  expect(takeQuestion()).toBeUndefined();
});

test('the one that was open in this tab is known until another starts', () => {
  keepOpen('a');
  expect(openedChat()).toBe('a');
  keepOpen(undefined);
  expect(openedChat()).toBeUndefined();
});

test('the last one to speak goes first, and keeps the name somebody gave it', () => {
  const [first, second] = withTurns([chat], 'b', turns, 2);
  expect(first).toMatchObject({ id: 'b', title: '¿Cómo pido hora?', at: 2 });
  expect(second).toBe(chat);
  expect(withTurns([first!, chat], 'a', turns, 3)[0]).toMatchObject({ id: 'a', title: 'Hora', at: 3 });
  expect(titleOf('palabra '.repeat(30)).length).toBeLessThanOrEqual(61);
});

test('what failed does not go back to the assistant', () => {
  const said = saidIn([...turns, { by: 'trama', text: 'No se pudo.', failed: true }, { by: 'reader', text: 'Otra', help: true }]);
  expect(said).toEqual([
    { by: 'reader', text: turns[0]!.text },
    { by: 'reader', text: 'Otra' },
  ]);
});

test('a conversation goes to a file with its pages, who wrote it and nothing that failed', () => {
  const text = textOf(
    {
      ...chat,
      turns: [
        { by: 'reader', text: '¿Dónde pido hora?' },
        { by: 'trama', text: 'No se pudo.', failed: true },
        { by: 'trama', text: 'En **tu prestador**.', from: [{ title: 'Ayuda', href: '/ayuda' }], with: 'Puter' },
      ],
    },
    'https://trama.example',
  );
  expect(text).toContain('Pregunta\n¿Dónde pido hora?');
  expect(text).toContain('Respuesta (Puter)\nEn tu prestador.\nPáginas:\n- Ayuda: https://trama.example/ayuda');
  expect(text).not.toContain('No se pudo.');
});
