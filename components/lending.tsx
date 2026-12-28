'use client';

import { useState, useSyncExternalStore } from 'react';
import { decide, lends, onLending } from '@/lib/lend';
import { Box, Button, Inside, Small } from './ui';

/** What the reader said, wherever they said it. */
export const useLending = () => useSyncExternalStore(onLending, lends, () => undefined);

const How = () => <Inside href="/privacidad#copias">Qué guardamos</Inside>;

/** Asked once, under an answer: what somebody asks here may tell something about their health, so nothing is kept before a yes. */
export const AskToLend = ({ onAnswer }: { onAnswer: (yes: boolean) => void }) => (
  <Box title="¿Podemos leer esta conversación para mejorar las respuestas?" tone="wash">
    <p>Guardaríamos una copia de esta y de las próximas, sin tu cuenta ni tu dirección de internet. La lee una persona de Trama.</p>
    <Small>
      Pueden decir algo de tu salud. Sacamos correos, teléfonos y cédulas; un nombre se nos puede pasar. Se borran a los 90 días, o cuando
      digas que no. <How />
    </Small>
    <div className="flex flex-wrap gap-2">
      <Button type="button" onClick={() => onAnswer(true)}>
        Sí, pueden leerla
      </Button>
      <Button type="button" onClick={() => onAnswer(false)}>
        No
      </Button>
    </div>
  </Box>
);

/** To change it on any other day. */
export function Lending() {
  const yes = useLending();
  const [left, setLeft] = useState(false);
  return (
    <div className="space-y-2 scriptless:hidden">
      <label className="flex min-h-11 items-center gap-2.5">
        <input
          type="checkbox"
          checked={Boolean(yes)}
          onChange={async ({ target }) => setLeft(!(await decide(target.checked)))}
          className="tick"
        />
        Trama puede leer mis conversaciones para mejorar
      </label>
      <Small muted>
        {yes
          ? 'Guardamos una copia sin tu cuenta ni tu dirección de internet. Si lo sacás, borramos las que mandó este navegador.'
          : 'No guardamos ninguna copia.'}{' '}
        <How />
      </Small>
      <div role="status">
        {left && <p>No pudimos borrar las copias que ya había. Lo intentamos de nuevo la próxima vez que abras el asistente.</p>}
      </div>
    </div>
  );
}
