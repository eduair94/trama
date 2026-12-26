'use client';

import { Menu } from '@base-ui/react/menu';
import { useId, useRef, useState, type SubmitEvent } from 'react';
import { textOf, type Chat } from '@/lib/chats';
import { dayOf, shortDate } from '@/lib/dates';
import { input } from './search-input';
import { Icon } from './symbols';
import { Button, Notice, Small } from './ui';

/** Leaves it as a file of the reader. */
function save(chat: Chat) {
  const address = URL.createObjectURL(new Blob([textOf(chat, window.location.origin)], { type: 'text/plain' }));
  const link = Object.assign(document.createElement('a'), { href: address, download: 'conversacion-con-trama.txt' });
  link.click();
  setTimeout(() => URL.revokeObjectURL(address), 60_000);
}

const ITEM = 'flex min-h-11 w-full cursor-pointer items-center rounded-control px-3 text-left outline-none data-highlighted:bg-wash';

/** One conversation: a press opens it, and the rest of what can be done with it is in its menu. */
function Kept({
  chat,
  open,
  onOpen,
  onRename,
  onDelete,
}: {
  chat: Chat;
  open: boolean;
  onOpen: () => void;
  onRename: (title: string) => void;
  onDelete: () => void;
}) {
  const [naming, setNaming] = useState(false);
  const id = useId();
  const rename = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = String(new FormData(event.currentTarget).get('nombre')).trim();
    if (title) onRename(title);
    setNaming(false);
  };
  if (naming)
    return (
      <li className="py-2">
        <form onSubmit={rename} data-in-place className="space-y-2">
          <div>
            <label htmlFor={id} className="mb-1 block font-bold">
              Nombre nuevo
            </label>
            <input id={id} name="nombre" defaultValue={chat.title} maxLength={60} autoFocus autoComplete="off" className={input} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button strong>Guardar</Button>
            <Button type="button" onClick={() => setNaming(false)}>
              Cancelar
            </Button>
          </div>
        </form>
      </li>
    );
  return (
    <li className="flex items-center gap-1">
      <button
        type="button"
        onClick={onOpen}
        aria-current={open || undefined}
        className="press leading-tight min-h-12 min-w-0 flex-1 cursor-pointer rounded-control px-3 py-2 text-left wrap-anywhere hover:bg-wash aria-current:bg-tint aria-current:font-bold"
      >
        {chat.title}
        <span className="mt-0.5 block text-small font-normal text-muted">{shortDate(dayOf(new Date(chat.at)))}</span>
      </button>
      <Menu.Root>
        <Menu.Trigger
          aria-label={`Opciones de «${chat.title}»`}
          className="press flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-wash data-popup-open:bg-wash"
        >
          <Icon name="more" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={4} collisionPadding={8} className="z-50">
            <Menu.Popup className="panel w-60 overflow-y-auto border border-hair bg-surface p-1.5 text-ink">
              <Menu.Item className={ITEM} onClick={() => setNaming(true)}>
                Cambiar el nombre
              </Menu.Item>
              <Menu.Item className={ITEM} onClick={() => save(chat)}>
                Descargar
              </Menu.Item>
              <Menu.Item className={ITEM} onClick={onDelete}>
                Borrar
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </li>
  );
}

/** The conversations of this browser, and whether they stay in it. `deleted`: what can still be brought back. */
export function Chats({
  chats,
  shown,
  kept,
  deleted,
  onOpen,
  onRename,
  onDelete,
  onUndo,
  onKeep,
}: {
  chats: Chat[];
  shown?: string;
  kept: boolean;
  deleted?: Chat[];
  onOpen: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onDelete: (gone: Chat[]) => void;
  onUndo: () => void;
  onKeep: (kept: boolean) => void;
}) {
  const list = useRef<HTMLUListElement>(null);
  return (
    <div className="space-y-3">
      {deleted && (
        <div className="space-y-2">
          <Notice>{deleted.length > 1 ? 'Borraste todas las conversaciones.' : 'Borraste la conversación.'}</Notice>
          <Button
            type="button"
            autoFocus
            onClick={() => {
              onUndo();
              list.current?.focus();
            }}
          >
            Deshacer
          </Button>
        </div>
      )}
      {!chats.length && !deleted && <p>Todavía no hay ninguna. Lo que preguntes queda acá, para volver a leerlo.</p>}
      <ul ref={list} tabIndex={-1} aria-label="Tus conversaciones" className="space-y-1 outline-none focus-visible:shadow-none">
        {chats.map((chat) => (
          <Kept
            key={chat.id}
            chat={chat}
            open={chat.id === shown}
            onOpen={() => onOpen(chat.id)}
            onRename={(title) => onRename(chat.id, title)}
            onDelete={() => onDelete([chat])}
          />
        ))}
      </ul>
      {chats.length > 0 && (
        <div className="border-t border-hair pt-2">
          <label className="flex min-h-11 items-center gap-2.5">
            <input type="checkbox" checked={kept} onChange={({ target }) => onKeep(target.checked)} className="tick" />
            Guardarlas en este aparato
          </label>
          <Small muted>
            {kept
              ? 'Quedan en este navegador hasta que las borres. Cualquiera que lo use puede leerlas.'
              : 'Se borran al cerrar la pestaña. Guardalas sólo si nadie más usa este aparato.'}
          </Small>
          {chats.length > 1 && (
            <Button type="button" quiet className="mt-1 -ml-2.5" onClick={() => onDelete(chats)}>
              Borrar todas
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
