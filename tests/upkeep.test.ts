import { expect, test, vi } from 'vitest';

vi.stubEnv('TRAMA_DATA', ':memory:');
vi.stubEnv('TRUSTPILOT_READER_URL', 'http://lector.invalid');
vi.stubEnv('ALERT_MAIL_TO', '');
const { decideOpinion, wordsOf } = await import('@/lib/opinions');
const { alert } = await import('@/pipeline/upkeep');

test('the daily notice reads Trustpilot and says how many opinions wait for a person', async () => {
  const review = (id: string, text: string) => ({ id, rating: 4, text, dates: { publishedDate: '2026-12-20T10:00:00.000Z' } });
  const reviews = [review('una', 'Todo muy claro.'), review('dos', 'Me costó encontrar.')];
  vi.stubGlobal('fetch', async () =>
    Response.json({ data: { pageProps: { businessUnit: { numberOfReviews: 2, trustScore: 4 }, reviews } } }),
  );
  expect(await alert()).toEqual(['Opiniones de Trustpilot sin leer: 2']);
  decideOpinion('una', wordsOf({ text: 'Todo muy claro.' }), true);
  expect(await alert()).toEqual(['Opiniones de Trustpilot sin leer: 1']);
  decideOpinion('dos', wordsOf({ text: 'Me costó encontrar.' }), false);
  expect(await alert()).toEqual(['nada pendiente']);
});
