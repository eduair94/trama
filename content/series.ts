import type { Source } from '@/lib/processes';

export interface YearCount {
  year: number;
  deaths: number;
  /** Per 100,000 people, on the population projections made after the 2023 census. */
  rate: number;
  men: number;
  women: number;
  menRate: number;
  womenRate: number;
}

/** Vital statistics files of the Ministry of Public Health, read on 2026-12-24. A year may have a death with no sex on record. */
export const VITAL_STATISTICS: Source = {
  name: 'MSP, Estadísticas Vitales, 1992-2025',
  url: 'https://uins.msp.gub.uy/EstVitales/defunciones.html',
};

/** Deaths by suicide in Uruguay. */
export const SUICIDE_DEATHS: YearCount[] = [
  { year: 2000, deaths: 565, rate: 17.02, men: 470, women: 95, menRate: 28.95, womenRate: 5.8 },
  { year: 2001, deaths: 505, rate: 15.04, men: 395, women: 110, menRate: 24.32, womenRate: 6.31 },
  { year: 2002, deaths: 691, rate: 20.62, men: 545, women: 145, menRate: 33.57, womenRate: 8.4 },
  { year: 2003, deaths: 539, rate: 16.12, men: 416, women: 123, menRate: 25.69, womenRate: 7.14 },
  { year: 2004, deaths: 530, rate: 15.71, men: 419, women: 110, menRate: 25.8, womenRate: 6.2 },
  { year: 2005, deaths: 503, rate: 15.12, men: 388, women: 115, menRate: 24.06, womenRate: 6.76 },
  { year: 2006, deaths: 539, rate: 16.23, men: 400, women: 138, menRate: 24.89, womenRate: 8.07 },
  { year: 2007, deaths: 587, rate: 17.51, men: 453, women: 134, menRate: 28.03, womenRate: 7.66 },
  { year: 2008, deaths: 539, rate: 15.94, men: 423, women: 116, menRate: 25.97, womenRate: 6.56 },
  { year: 2009, deaths: 537, rate: 15.72, men: 431, women: 106, menRate: 26.16, womenRate: 5.96 },
  { year: 2010, deaths: 559, rate: 16.19, men: 433, women: 126, menRate: 25.84, womenRate: 7.18 },
  { year: 2011, deaths: 593, rate: 17.38, men: 452, women: 141, menRate: 27.42, womenRate: 7.99 },
  { year: 2012, deaths: 608, rate: 17.74, men: 484, women: 124, menRate: 29.23, womenRate: 7.0 },
  { year: 2013, deaths: 555, rate: 16.12, men: 431, women: 124, menRate: 25.91, womenRate: 6.97 },
  { year: 2014, deaths: 601, rate: 17.38, men: 466, women: 135, menRate: 27.89, womenRate: 7.56 },
  { year: 2015, deaths: 643, rate: 18.52, men: 510, women: 132, menRate: 30.38, womenRate: 7.36 },
  { year: 2016, deaths: 715, rate: 20.51, men: 551, women: 163, menRate: 32.68, womenRate: 9.05 },
  { year: 2017, deaths: 688, rate: 19.68, men: 554, women: 134, menRate: 32.75, womenRate: 7.42 },
  { year: 2018, deaths: 710, rate: 20.26, men: 545, women: 165, menRate: 32.14, womenRate: 9.12 },
  { year: 2019, deaths: 723, rate: 20.61, men: 574, women: 149, menRate: 33.81, womenRate: 8.23 },
  { year: 2020, deaths: 718, rate: 20.45, men: 581, women: 137, menRate: 34.19, womenRate: 7.56 },
  { year: 2021, deaths: 765, rate: 21.81, men: 635, women: 130, menRate: 37.39, womenRate: 7.18 },
  { year: 2022, deaths: 823, rate: 23.5, men: 641, women: 182, menRate: 37.82, womenRate: 10.07 },
  { year: 2023, deaths: 763, rate: 21.82, men: 571, women: 192, menRate: 33.73, womenRate: 10.65 },
  { year: 2024, deaths: 764, rate: 21.88, men: 578, women: 186, menRate: 34.18, womenRate: 10.33 },
  { year: 2025, deaths: 668, rate: 19.16, men: 526, women: 142, menRate: 31.15, womenRate: 7.9 },
];

export const SUICIDE_BY_AGE_2025 = [
  { group: '10-14', deaths: 7 },
  { group: '15-19', deaths: 31 },
  { group: '20-24', deaths: 63 },
  { group: '25-29', deaths: 72 },
  { group: '30-34', deaths: 79 },
  { group: '35-39', deaths: 63 },
  { group: '40-44', deaths: 58 },
  { group: '45-49', deaths: 43 },
  { group: '50-54', deaths: 55 },
  { group: '55-59', deaths: 37 },
  { group: '60-64', deaths: 34 },
  { group: '65-69', deaths: 23 },
  { group: '70-74', deaths: 34 },
  { group: '75-79', deaths: 24 },
  { group: '80-84', deaths: 23 },
  { group: '85-89', deaths: 17 },
  { group: '90+', deaths: 5 },
];

/** Records of suicide attempts seen by the health system. One person can have more than one. */
export const ATTEMPTS: { year: number; records: number; note?: string; source: Source }[] = [
  {
    year: 2023,
    records: 4723,
    source: {
      name: 'MSP, respuesta a la Cámara de Representantes, setiembre de 2025',
      url: 'https://documentos.diputados.gub.uy/docs/L50/Original/02448.pdf',
    },
  },
  {
    year: 2024,
    records: 5704,
    source: {
      name: 'MSP, 17/07/2025',
      url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/noticias/PRENSA%20-%20Presentacio%CC%81n%20dia%20nacional%2017-7-25.pdf',
    },
  },
  {
    year: 2025,
    records: 6140,
    note: 'Corresponden a 5.144 personas.',
    source: {
      name: 'MSP, 17/07/2026',
      url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/encuentro-trabajo-dia-nacional-prevencion-del-suicidio',
    },
  },
];
