import { own } from '../own';
import {
  chatOf,
  chatsOf,
  deleteChat,
  deleteChats,
  Given,
  keepChatsOf,
  keepsChats,
  MAX_BODY,
  notNow,
  renameChat,
  saveChat,
  type Listed,
} from '@/lib/account-chats';
import type { Chat } from '@/lib/chats';
import { field, tooMany } from '@/lib/requests';
import { visitor } from '@/lib/visitor';

/** What each thing that is asked here answers. `lib/remote-chats.ts` is who asks. */
export interface Answers {
  lista: { chats: Listed[] };
  una: { chat?: Chat };
  /** Without a version, another device wrote in it since. */
  guardar: { version?: number };
  nombre: object;
  /** The one that was there. */
  borrar: { chat?: Chat };
  todas: object;
  si: object;
  no: object;
  despues: object;
}
const say = <T extends keyof Answers>(answer: Answers[T], status = 200) =>
  Response.json(answer, { status, headers: { 'Cache-Control': 'private, no-store' } });
const refuse = (status: number) => say<'todas'>({}, status);

/** The page may have been opened by who was in before, in the same browser: theirs do not mix (`cuenta`). */
const isOf = (reader: { id: number }, account: string | null) => account === String(reader.id);

/** The list of whoever asks, or one of them with its words. */
export async function GET(request: Request) {
  const reader = await visitor();
  const asked = new URL(request.url).searchParams;
  if (!reader || !isOf(reader, asked.get('cuenta'))) return refuse(401);
  if (tooMany(request, 'conversaciones', 300)) return refuse(429);
  // They said no in another device.
  if (!keepsChats(reader)) return refuse(409);
  const id = asked.get('id');
  return id ? say<'una'>({ chat: chatOf(reader.id, id) }) : say<'lista'>({ chats: chatsOf(reader.id) });
}

export const POST = own((form, reader) => {
  if (!isOf(reader, field(form, 'cuenta', 20))) return refuse(401);
  const id = field(form, 'id', 40);
  switch (field(form, 'hacer', 10)) {
    case 'si':
    case 'no':
      keepChatsOf(reader.id, field(form, 'hacer', 10) === 'si');
      return say<'si'>({});
    case 'despues':
      notNow(reader.id);
      return say<'despues'>({});
    case 'guardar': {
      const { data } = Given.safeParse(jsonOf(form.get('conversacion')));
      if (!data) return refuse(400);
      const version = saveChat(reader.id, data);
      return version === 'off' ? refuse(409) : say<'guardar'>(version === 'behind' ? {} : { version });
    }
    case 'nombre': {
      const title = field(form, 'nombre', 80);
      if (!title) return refuse(400);
      renameChat(reader.id, id, title);
      return say<'nombre'>({});
    }
    case 'borrar':
      return say<'borrar'>({ chat: deleteChat(reader.id, id) });
    case 'todas':
      deleteChats(reader.id);
      return say<'todas'>({});
    default:
      return refuse(400);
  }
}, MAX_BODY);

function jsonOf(text: unknown): unknown {
  try {
    return JSON.parse(String(text));
  } catch {
    return undefined;
  }
}
