'use client';

import { useId, useRef, useState, type SubmitEvent } from 'react';
import type { KeyAnswer } from '@/app/api/asistente/clave/route';
import { nameOf, PROVIDER_IDS, PROVIDERS, type Engine, type ProviderId } from '@/lib/engines';
import { canReachPuter, enterPuter, loadPuter } from '@/lib/puter';
import { Field } from './forms';
import { input } from './search-input';
import { Sheet } from './sheet';
import { Icon } from './symbols';
import { Box, Button, Details, Inside, Notice, Outside, Small } from './ui';

type Choose = (engine?: Engine, stays?: boolean) => void;

async function modelsOf(by: ProviderId, key: string): Promise<KeyAnswer> {
  try {
    const response = await fetch('/api/asistente/clave', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ by, key }),
    });
    return (await response.json()) as KeyAnswer;
  } catch {
    return { error: 'No pudimos comprobar la clave. Revisá la conexión y probá de nuevo.' };
  }
}

function PuterWay({ entered, onChoose }: { entered: boolean; onChoose: Choose }) {
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  const enter = async () => {
    // The document has to begin here to talk to Puter: the browser keeps the conversation while it loads.
    if (!canReachPuter()) return window.location.reload();
    setState({ busy: true });
    const error = await loadPuter().then(enterPuter, () => 'No se pudo cargar Puter. Revisá la conexión y probá de nuevo.');
    setState({ error });
    if (!error) onChoose({ by: 'puter' }, true);
  };
  const preload = () => void loadPuter().catch(() => {});
  return (
    <div className="space-y-2">
      <Button strong type="button" disabled={state.busy} onPointerEnter={preload} onFocus={preload} onClick={enter}>
        {state.busy ? 'Esperando a Puter…' : entered ? 'Volver a entrar en Puter' : 'Seguir con Puter, sin clave'}
      </Button>
      <Small>
        Es otra empresa y da un cupo gratis por mes. En su ventana entrás como invitado, si te deja, o con una cuenta tuya. Recibe lo que
        preguntes y se lo pasa a un modelo de OpenAI o de Google. Pide tener 13 años o más.{' '}
        <Inside href="/privacidad#asistente">Qué pasa con lo que escribís</Inside>
      </Small>
      {state.error && <Notice tone="alert">{state.error}</Notice>}
    </div>
  );
}

function KeyWay({ onChoose }: { onChoose: Choose }) {
  const [by, setBy] = useState<ProviderId>('openai');
  const [seen, setSeen] = useState(false);
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  const provider = PROVIDERS[by];
  const box = useRef<HTMLInputElement>(null);
  const send = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const stays = new FormData(event.currentTarget).has('queda');
    const key = box.current!.value.trim();
    if (!key || state.busy) return;
    setState({ busy: true });
    const answer = await modelsOf(by, key);
    setState('error' in answer ? { error: answer.error } : {});
    if ('models' in answer) onChoose({ by, key }, stays);
  };
  return (
    <form onSubmit={send} className="space-y-4">
      <Field label="Empresa">
        {(ids) => (
          <select {...ids} value={by} onChange={({ target }) => setBy(target.value as ProviderId)} className={input}>
            {PROVIDER_IDS.map((id) => (
              <option key={id} value={id}>
                {PROVIDERS[id].name}
              </option>
            ))}
          </select>
        )}
      </Field>
      <div>
        <Field label="Clave" hint={`Se hace en la página de ${provider.name}, que te cobra a vos lo que uses.`} error={state.error}>
          {(ids) => (
            // Without a name: sent before the page is ready, the form would write the key in the address.
            <input
              {...ids}
              ref={box}
              type={seen ? 'text' : 'password'}
              required
              maxLength={300}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className={input}
            />
          )}
        </Field>
        <label className="flex min-h-11 items-center gap-2.5">
          <input type="checkbox" checked={seen} onChange={({ target }) => setSeen(target.checked)} className="tick" />
          Mostrar la clave
        </label>
        <Outside alone href={provider.keys}>
          Crear una clave en {provider.name}
        </Outside>
      </div>
      {by === 'gemini' && (
        <Notice>
          Si tu clave es de las gratis, Google usa lo que escribas para mejorar sus productos, puede leerlo una persona y pide no mandar
          nada personal.
        </Notice>
      )}
      <Small>
        Vale lo que {provider.name} dice que hace con los datos: <Outside href={provider.terms}>leerlo en su página</Outside>. La clave pasa
        por nuestro servidor para hacer cada pregunta y no la guardamos.
      </Small>
      <div>
        <label className="flex min-h-11 items-center gap-2.5">
          <input type="checkbox" name="queda" className="tick" />
          Recordar la clave en este aparato
        </label>
        <Small muted>Si no, se borra al cerrar la pestaña. Quien use este navegador podría usarla.</Small>
      </div>
      <Button strong>{state.busy ? 'Comprobando…' : 'Usar esta clave'}</Button>
    </form>
  );
}

/** Another model of the same company. The list is asked for only by whoever wants it. */
function ModelOf({ engine, onChoose }: { engine: Extract<Engine, { key: string }>; onChoose: (model: string) => void }) {
  const [state, setState] = useState<{ busy?: boolean; error?: string; models?: string[] }>({});
  const id = useId();
  const now = engine.model ?? PROVIDERS[engine.by].model;
  const look = async () => {
    setState({ busy: true });
    setState(await modelsOf(engine.by, engine.key).then((answer) => answer));
  };
  return (
    <div className="space-y-2">
      {state.models ? (
        <div>
          <label htmlFor={id} className="mb-1 block font-bold">
            Modelo
          </label>
          <select id={id} autoFocus value={now} onChange={({ target }) => onChoose(target.value)} className={input}>
            {[...new Set([now, ...state.models])].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
      ) : (
        <>
          <p className="wrap-anywhere">Modelo: {now}</p>
          <Button type="button" disabled={state.busy} onClick={look}>
            {state.busy ? 'Buscando…' : 'Elegir otro modelo'}
          </Button>
        </>
      )}
      {state.error && <Notice tone="alert">{state.error}</Notice>}
    </div>
  );
}

/** In the conversation, when there is no answer until somebody is chosen, or what was chosen has to be put right. */
export const EngineWanted = ({ engine, onChoose, onKey }: { engine?: Engine; onChoose: Choose; onKey: () => void }) => (
  <Box title="Elegí quién te contesta" level={2}>
    <p>Trama busca en el sitio y revisa cada respuesta. La escribe el modelo que elijas.</p>
    <PuterWay entered={engine?.by === 'puter'} onChoose={onChoose} />
    <Button type="button" onClick={onKey}>
      {engine && 'key' in engine ? 'Cambiar la clave o el modelo' : 'Usar una clave de OpenAI, Gemini o Claude'}
    </Button>
  </Box>
);

/**
 * Who answers: Trama's model while it pays for one, the reader's account of Puter, or a key of their own. A small button by
 * the question says who it is, and opens where to change it. `open`: `key` goes straight to the reader's own.
 */
export function EngineChoice({
  engine,
  paid,
  open,
  onOpen,
  onChoose,
  onModel,
  after,
}: {
  engine?: Engine;
  paid: boolean;
  open: false | 'ways' | 'key';
  onOpen: (open: false | 'ways') => void;
  onChoose: Choose;
  onModel: (model: string) => void;
  after: () => HTMLElement | null | undefined;
}) {
  const withKey = engine && 'key' in engine ? engine : undefined;
  return (
    <Sheet
      title="Quién te contesta"
      open={Boolean(open)}
      onOpenChange={(next) => onOpen(next && 'ways')}
      after={after}
      roomy
      button={
        <Button quiet className="min-w-0 text-left wrap-anywhere scriptless:hidden">
          <span>
            {engine ? (
              <>
                <span className="sr-only">Te contesta </span>
                {nameOf(engine)}
              </>
            ) : (
              'Elegí quién contesta'
            )}
          </span>
          <Icon name="open" className="size-4" />
        </Button>
      }
    >
      <div className="min-h-0 space-y-5 overflow-y-auto overscroll-contain px-5 pt-1 pb-5">
        <p>
          {engine && (
            <>
              Te contesta <b>{nameOf(engine)}</b>.{' '}
            </>
          )}
          Trama busca en el sitio y revisa cada respuesta. La escribe el modelo que elijas.
        </p>
        {withKey && <ModelOf key={withKey.key} engine={withKey} onChoose={onModel} />}
        {engine && engine.by !== 'trama' && (
          <Button type="button" onClick={() => onChoose()}>
            {withKey ? 'Borrar la clave' : 'Salir de Puter'}
          </Button>
        )}
        {paid && engine && engine.by !== 'trama' && (
          <Button type="button" onClick={() => onChoose({ by: 'trama' })}>
            Usar la IA de Trama
          </Button>
        )}
        <PuterWay entered={engine?.by === 'puter'} onChoose={onChoose} />
        <Details open={open === 'key'} summary={withKey ? 'Usar otra clave' : 'Usar tu propia clave de OpenAI, Gemini, Claude y otras'}>
          <KeyWay onChoose={onChoose} />
        </Details>
      </div>
    </Sheet>
  );
}
