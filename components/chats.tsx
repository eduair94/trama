'use client';

import { Menu } from '@base-ui/react/menu';
import { useId, useRef, useState, type SubmitEvent } from 'react';
import { textOf, type Chat } from '@/lib/chats';
import { dayOf, shortDate } from '@/lib/dates';
import { input } from './search-input';
import { Icon } from './symbols';
import { Box, Button, Inside, Notice, Small } from './ui';
import type { Conversations, News } from './use-chats';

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
  onSave,
}: {
  chat: Chat;
  open: boolean;
  onOpen: () => void;
  onRename: (title: string) => void;
  onDelete: () => void;
  onSave: () => void;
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
            <input
              id={id}
              name="nombre"
              defaultValue={chat.title}
              maxLength={60}
              placeholder="Trámites de mi madre"
              autoFocus
              autoComplete="off"
              className={input}
            />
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
              <Menu.Item className={ITEM} onClick={onSave}>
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

/** Asked once: what somebody asks here may tell something about their health, so nothing goes to the account before a yes. */
export const KeepInAccount = ({ talks }: { talks: Conversations }) => (
  <Box title="¿Guardo tus conversaciones en tu cuenta?" tone="wash">
    <p>Así las seguís desde cualquier aparato donde entres.</p>
    <Small>
      Pueden decir algo de tu salud. Quedan en el servidor de Trama, nadie más las ve en el sitio y las podés borrar cuando quieras.{' '}
      <Inside href="/privacidad#conversaciones">Cómo las guardamos</Inside>
    </Small>
    <div className="flex flex-wrap gap-2">
      <Button type="button" strong onClick={talks.keepInAccount}>
        Guardar en mi cuenta
      </Button>
      <Button type="button" onClick={talks.notInAccount}>
        Ahora no
      </Button>
    </div>
  </Box>
);

const NEWS: Record<News, string> = {
  failed: 'No pudimos llegar a tu cuenta. Lo que hables queda en esta pestaña hasta que se pueda guardar.',
  out: 'Se cerró tu sesión. Entrá de nuevo para ver tus conversaciones y guardar lo que hables.',
  off: 'Elegiste no guardar conversaciones en tu cuenta. Lo que hables queda sólo en este navegador.',
  twice: 'Esta conversación siguió también en otro aparato. Quedaron las dos en tu cuenta.',
};
/** What happened with the account, over the box where they write. */
export const NewsOfChats = ({ news, enter, onAgain }: { news?: News; enter?: string; onAgain: () => void }) => (
  <div aria-live="polite" className="text-small not-empty:pb-2">
    {news && (
      <p className="flex flex-wrap items-center gap-x-2">
        {NEWS[news]}
        {news === 'failed' && (
          <Button type="button" quiet onClick={onAgain}>
            Probar de nuevo
          </Button>
        )}
        {news === 'out' && enter && (
          <Inside href={enter} alone>
            Entrar de nuevo
          </Inside>
        )}
      </p>
    )}
  </div>
);

/** What cannot be brought back is asked twice. */
function Sure({ children, sure, onYes }: { children: string; sure: string; onYes: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking)
    return (
      <Button type="button" quiet className="-ml-2.5 text-left" onClick={() => setAsking(true)}>
        {children}
      </Button>
    );
  return (
    <div className="space-y-2 py-2">
      <Notice tone="alert">{sure}</Notice>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          strong
          onClick={() => {
            setAsking(false);
            onYes();
          }}
        >
          Sí, borrarlas
        </Button>
        <Button type="button" autoFocus onClick={() => setAsking(false)}>
          No
        </Button>
      </div>
    </div>
  );
}

/** Where they are, and how to change it. */
function Where({ talks, enter, onLeave }: { talks: Conversations; enter?: string; onLeave: () => void }) {
  const { chats, home, kept, onDevice } = talks;
  if (home === 'on')
    return (
      <div className="space-y-1">
        <Small muted>Están en tu cuenta: las seguís desde cualquier aparato donde entres.</Small>
        {onDevice.length > 0 && (
          <div className="space-y-2 py-2">
            <p>
              En este aparato {onDevice.length === 1 ? 'hay una conversación guardada' : `hay ${onDevice.length} conversaciones guardadas`}.
            </p>
            <Button type="button" onClick={talks.moveFromDevice}>
              Pasar a mi cuenta
            </Button>
          </div>
        )}
        {chats.length > 0 && (
          <Sure
            sure="Se borran todas de tu cuenta. No se puede deshacer."
            onYes={() => {
              onLeave();
              talks.removeAll();
            }}
          >
            Borrar todas
          </Sure>
        )}
        <Sure
          sure="Se borran las que hay en tu cuenta y las próximas quedan sólo en el navegador. No se puede deshacer."
          onYes={() => {
            onLeave();
            talks.removeAll(true);
          }}
        >
          Dejar de guardarlas en mi cuenta
        </Sure>
      </div>
    );
  return (
    <div className="space-y-2">
      {chats.length > 0 && (
        <div>
          <label className="flex min-h-11 items-center gap-2.5">
            <input type="checkbox" checked={kept} onChange={({ target }) => talks.keepOnDevice(target.checked)} className="tick" />
            Guardarlas en este aparato
          </label>
          <Small muted>
            {kept
              ? 'Quedan en este navegador hasta que las borres. Cualquiera que lo use puede leerlas.'
              : 'Se borran al cerrar la pestaña. Guardalas sólo si nadie más usa este aparato.'}
          </Small>
          {chats.length > 1 && (
            <Button
              type="button"
              quiet
              className="mt-1 -ml-2.5"
              onClick={() => {
                onLeave();
                talks.remove(chats);
              }}
            >
              Borrar todas
            </Button>
          )}
        </div>
      )}
      {home && (
        <div className="space-y-2">
          <Button type="button" onClick={talks.keepInAccount}>
            Guardarlas en mi cuenta
          </Button>
          <Small muted>
            Para seguirlas desde otro aparato. Pueden decir algo de tu salud.{' '}
            <Inside href="/privacidad#conversaciones">Cómo las guardamos</Inside>
          </Small>
        </div>
      )}
      {!home && enter && (
        <p>
          <Inside href={enter} alone>
            Entrá para seguirlas desde otro aparato
          </Inside>
        </p>
      )}
    </div>
  );
}

/** The conversations of the reader, and where they are. `enter`: where to sign in. `onLeave`: before the open one goes. */
export function Chats({
  talks,
  enter,
  onOpen,
  onLeave,
}: {
  talks: Conversations;
  enter?: string;
  onOpen: (id: string) => void;
  onLeave: () => void;
}) {
  const { chats, shown, deleted } = talks;
  const list = useRef<HTMLUListElement>(null);
  return (
    <div className="space-y-3">
      {deleted && (
        <div className="space-y-2">
          <Notice>{deleted.length > 1 && talks.home !== 'on' ? 'Borraste todas las conversaciones.' : 'Borraste la conversación.'}</Notice>
          <Button
            type="button"
            autoFocus
            onClick={() => {
              talks.undo();
              list.current?.focus();
            }}
          >
            Deshacer
          </Button>
        </div>
      )}
      {!chats.length && !deleted && (
        <p>
          {talks.looking ? 'Buscando tus conversaciones…' : 'Todavía no hay ninguna. Lo que preguntes queda acá, para volver a leerlo.'}
        </p>
      )}
      <ul ref={list} tabIndex={-1} aria-label="Tus conversaciones" className="space-y-1 outline-none focus-visible:shadow-none">
        {chats.map((chat) => (
          <Kept
            key={chat.id}
            chat={chat}
            open={chat.id === shown}
            onOpen={() => onOpen(chat.id)}
            onRename={(title) => talks.rename(chat.id, title)}
            onDelete={() => {
              if (chat.id === shown) onLeave();
              talks.remove([chat]);
            }}
            onSave={async () => {
              const whole = await talks.whole(chat);
              if (whole) save(whole);
            }}
          />
        ))}
      </ul>
      <div className="border-t border-hair pt-2">
        <Where talks={talks} enter={enter} onLeave={onLeave} />
      </div>
    </div>
  );
}
