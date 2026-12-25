/**
 * What the browser keeps running to show a notice when the site is closed. It has no `fetch` handler: it does not see
 * which pages are opened, and it never serves an old one.
 */
const WORKER = `
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('push', (event) => {
  let news = 0;
  try { news = event.data.json().news; } catch {}
  event.waitUntil(self.registration.showNotification('Trama', {
    body: news === 1 ? 'Hay una novedad en lo que seguís.' : news > 1 ? 'Hay ' + news + ' novedades en lo que seguís.' : 'Hay novedades en lo que seguís.',
    icon: '/icons/192.png',
    lang: 'es-UY',
    tag: 'novedades',
  }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow('/cuenta#novedades'));
});
`.trimStart();

/** Asked again every time: a browser must not go on with an old one. */
export const GET = () =>
  new Response(WORKER, { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });
