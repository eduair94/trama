import { createServer } from 'node:http';

/** Stands for the reader of Trustpilot (lib/opinions.ts): a page with made-up opinions, one of which must not be shown. */
const opinion = (id: string, rating: number, text: string, day: string) => ({
  id,
  rating,
  title: '',
  text,
  language: 'es',
  isPending: false,
  dates: { publishedDate: `${day}T12:00:00.000Z` },
  consumer: { displayName: 'Nombre Inventado' },
});
const reviews = [
  opinion('una', 5, 'Encontré rápido qué papeles pedir para el boleto.', '2026-12-20'),
  opinion('dos', 2, 'Me costó encontrar el buscador en el celular.', '2026-12-18'),
  opinion('tres', 5, 'Mi psiquiatra me lo recomendó.', '2026-12-19'),
];

createServer((_, response) => {
  response.setHeader('Content-Type', 'application/json');
  response.end(JSON.stringify({ data: { pageProps: { businessUnit: { numberOfReviews: reviews.length, trustScore: 4.1 }, reviews } } }));
}).listen(Number(process.env.TRUSTPILOT_PORT), '127.0.0.1');
