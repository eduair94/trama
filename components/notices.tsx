'use client';

import { useEffect, useState } from 'react';
import { Button, Notice, Small } from './ui';

type State = 'asking' | 'cannot' | 'blocked' | 'off' | 'on';

/** The browser wants the key as bytes. */
const bytesOf = (key: string) => Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), (letter) => letter.charCodeAt(0));

const tell = async (device: string, on: boolean) => {
  const body = new FormData();
  body.set('navegador', device);
  body.set('poner', on ? 'si' : 'no');
  const response = await fetch('/api/cuenta/avisos', { method: 'POST', body });
  // A session that ended answers with another page.
  if (!response.ok || response.redirected) throw new Error(`HTTP ${response.status}`);
};

/**
 * Turns on the notices of this browser. It needs a script: the browser itself asks for permission and gives the address
 * to call. `known`: the browsers of this account that already have them.
 */
export function Notices({ publicKey, known }: { publicKey: string; known: string[] }) {
  const [state, setState] = useState<State>('asking');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    void (async () => {
      if (!('serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window)) return setState('cannot');
      if (Notification.permission === 'denied') return setState('blocked');
      const worker = await navigator.serviceWorker.getRegistration('/');
      const device = await worker?.pushManager.getSubscription();
      setState(device && known.includes(device.endpoint) ? 'on' : 'off');
    })().catch(() => setState('cannot'));
  }, [known]);

  const change = (work: () => Promise<State>) => async () => {
    setBusy(true);
    setFailed(false);
    try {
      setState(await work());
    } catch {
      setFailed(true);
    }
    setBusy(false);
  };
  const turnOn = change(async () => {
    const answer = await Notification.requestPermission();
    if (answer !== 'granted') return answer === 'denied' ? 'blocked' : 'off';
    await navigator.serviceWorker.register('/sw.js');
    const worker = await navigator.serviceWorker.ready;
    const device = await worker.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytesOf(publicKey) });
    await tell(JSON.stringify(device), true);
    return 'on';
  });
  const turnOff = change(async () => {
    const worker = await navigator.serviceWorker.getRegistration('/');
    const device = await worker?.pushManager.getSubscription();
    if (device) {
      await tell(device.endpoint, false);
      await device.unsubscribe();
    }
    return 'off';
  });

  return (
    <div className="stack">
      {state === 'cannot' && (
        <p>
          Este navegador no puede mostrar avisos. En un iPhone o iPad funcionan si agregás Trama a la pantalla de inicio (Compartir, Agregar
          a inicio) y la abrís desde ahí.
        </p>
      )}
      {state === 'blocked' && (
        <p>Este navegador tiene bloqueados los avisos de Trama. Para recibirlos, permitilos en la configuración del sitio y volvé acá.</p>
      )}
      {(state === 'on' || state === 'off') && (
        <p>
          <Button type="button" pressed={state === 'on'} disabled={busy} aria-busy={busy} onClick={state === 'on' ? turnOff : turnOn}>
            Avisarme en este navegador
          </Button>
        </p>
      )}
      {failed && <Notice tone="alert">No pudimos cambiar los avisos. Revisá la conexión y probá de nuevo.</Notice>}
      <Small>
        Uno por día como mucho, de 9 a 21, y sólo si hay algo nuevo. Dice cuántas novedades hay, nunca sobre qué tema: puede verse con la
        pantalla bloqueada.
      </Small>
    </div>
  );
}
