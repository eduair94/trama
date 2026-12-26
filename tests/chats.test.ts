import { beforeEach, expect, test, vi } from 'vitest';
import {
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
