'use client';

import { useState, useSyncExternalStore } from 'react';
import type { Chat } from '@/lib/chats';
import { hasCopies, isLent, lendable, lendFrom, onLending, saidNo, sayNo, takeBack } from '@/lib/lend';
import { Box, Button, Inside, Small } from './ui';

const How = () => <Inside href="/privacidad#copias">Qué guardamos</Inside>;
const LEFT = 'No pudimos borrar todo todavía. Lo intentamos de nuevo la próxima vez que abras el asistente.';

/**
 * Whether Trama may read a copy of this conversation. What somebody asks here may tell something about their health, so
 * nothing is kept before a yes, and once there is one the way back stays in sight. `ask`: whether this is a moment to ask.
 */
export function LendChat({ chat, ask, onDone }: { chat: Pick<Chat, 'id' | 'turns'>; ask: boolean; onDone: () => void }) {
  const lent = useSyncExternalStore(
    onLending,
    () => isLent(chat.id),
    () => false,
  );
  const no = useSyncExternalStore(onLending, saidNo, () => true);
  const [news, setNews] = useState('');
  if (lent)
    return (
      <div className="flex flex-wrap items-center gap-x-2">
        <Small muted>Nos dejaste leer una copia de esta conversación.</Small>
        <Button
          type="button"
          quiet
          className="-ml-2.5"
          onClick={async () => {
            sayNo();
            onDone();
            setNews((await takeBack([chat.id])) ? 'Borramos la copia.' : LEFT);
          }}
        >
          Borrar la copia
        </Button>
      </div>
    );
  if (news)
    return (
      <Small muted>
        <span role="status">{news}</span>
      </Small>
    );
  if (!ask || no || !lendable(chat.turns).length) return null;
  return (
    <Box title="¿Podemos leer esta conversación para mejorar las respuestas?" tone="wash">
      <p>Guardaríamos una copia de lo que hablaste acá y de lo que sigas hablando en ella. La lee una persona de Trama.</p>
      <Small>
        Puede decir algo de tu salud. No guardamos tu cuenta ni tu dirección de internet, y sacamos correos, teléfonos y cédulas. Un nombre
        se nos puede pasar. Se borra a los 90 días, o antes si nos decís. <How />
      </Small>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={() => {
            if (!lendFrom(chat)) {
              sayNo();
              setNews('No se pudo: tu navegador no deja guardar datos de este sitio. No guardamos nada.');
            }
            onDone();
          }}
        >
          Sí, pueden leerla
        </Button>
        <Button
          type="button"
          onClick={() => {
            sayNo();
            onDone();
          }}
        >
          No, gracias
        </Button>
      </div>
    </Box>
  );
}

/** For whoever closed the conversation and changed their mind, or erased their account: it does not know of the copies. */
export function TakeBack() {
  const some = useSyncExternalStore(onLending, hasCopies, () => false);
  const [news, setNews] = useState('');
  if (!some && !news) return null;
  return (
    <div className="space-y-2 scriptless:hidden">
      {some && (
        <>
          <p>Desde este navegador nos dejaron leer copias de conversaciones.</p>
          <Button type="button" onClick={async () => setNews((await takeBack()) ? 'Borramos las copias.' : LEFT)}>
            Borrar esas copias
          </Button>
        </>
      )}
      <p role="status">{news}</p>
    </div>
  );
}
