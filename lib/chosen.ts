import { PROVIDER_IDS, type Engine } from './engines';

/*
 * Who the reader chose to answer, with their key when it is one: in their browser, and in the server only while it asks.
 * Like the conversations, it lasts as long as the tab unless they say that it stays on the device.
 */

const PLACE = 'asistente-motor';
const isEngine = (one: unknown): one is Engine => {
  const { by, key } = (one ?? {}) as { by?: string; key?: unknown };
  return by === 'trama' || by === 'puter' || (PROVIDER_IDS.some((id) => id === by) && typeof key === 'string');
};
const read = (store: Storage) => {
  try {
    const found: unknown = JSON.parse(store.getItem(PLACE) ?? 'null');
    return isEngine(found) ? found : undefined;
  } catch {
    return undefined;
  }
};
export const chosenEngine = () => {
  try {
    return read(sessionStorage) ?? read(localStorage);
  } catch {
    return undefined;
  }
};
/** Whether it stays on the device. */
export const isKept = () => {
  try {
    return Boolean(read(localStorage));
  } catch {
    return false;
  }
};
/** Without an engine, forgets the one there was. */
export function chooseEngine(engine?: Engine, stays = false) {
  try {
    sessionStorage.removeItem(PLACE);
    localStorage.removeItem(PLACE);
    if (engine) (stays ? localStorage : sessionStorage).setItem(PLACE, JSON.stringify(engine));
  } catch {
    // Closed or full: it lasts as long as the page.
  }
}
