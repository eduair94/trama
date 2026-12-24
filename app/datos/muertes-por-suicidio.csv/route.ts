import { SUICIDE_DEATHS } from '@/content/series';

export function GET() {
  const rows = SUICIDE_DEATHS.map((row) => [row.year, row.deaths, row.rate, row.men, row.women, row.menRate, row.womenRate].join(','));
  return new Response(`\uFEFFanio,muertes,tasa_cada_100000,varones,mujeres,tasa_varones,tasa_mujeres\n${rows.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="muertes-por-suicidio-uruguay.csv"',
    },
  });
}
