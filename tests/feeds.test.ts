import { expect, test } from 'vitest';
import { GET as csv } from '@/app/datos/muertes-por-suicidio.csv/route';
import { POST as leads } from '@/app/api/pistas/route';
import { get } from '@/lib/db';

test('the CSV has a header and a row per year', async () => {
  const lines = (await csv().text()).trim().split('\n');
  expect(lines[0]).toContain('anio,muertes,tasa_cada_100000');
  expect(lines).toHaveLength(27);
  expect(lines.at(-1)).toBe('2025,668,19.16,526,142,31.15,7.9');
});

const send = (token: string, body: unknown) =>
  leads(new Request('https://x/api/pistas', { method: 'POST', headers: { authorization: `Bearer ${token}` }, body: JSON.stringify(body) }));
const lead = {
  source: 'elpais',
  url: 'https://www.elpais.com.uy/a',
  title: 'Salud mental en agenda',
  published: '2026-12-24T10:00:00-03:00',
};
test('leads need the token, a known source and an https address', async () => {
  process.env.LEADS_TOKEN = 't'.repeat(32);
  expect((await send('no', { items: [lead] })).status).toBe(401);
  expect((await send(process.env.LEADS_TOKEN, { items: [{ ...lead, source: 'msp' }] })).status).toBe(400);
  expect((await send(process.env.LEADS_TOKEN, { items: [{ ...lead, url: 'javascript:alert(1)' }] })).status).toBe(400);
  const offSubject = { ...lead, url: 'https://www.elpais.com.uy/b', title: 'Resultados de la quiniela' };
  expect(await (await send(process.env.LEADS_TOKEN, { items: [lead, lead, offSubject] })).json()).toEqual({
    received: 3,
    relevant: 2,
    saved: 1,
  });
  expect(get('SELECT published_at FROM items')).toEqual({ published_at: '2026-12-24T13:00:00.000Z' });
});
