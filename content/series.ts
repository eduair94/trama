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

/**
 * Deaths by suicide of 2021 to 2025 added up, by five-year age group (the last one is 95 and over), from the same yearly
 * files. Five years, because one year has few deaths in each group.
 */
export const SUICIDE_BY_AGE_2021_2025 = {
  years: [2021, 2025],
  groups: [
    { from: 10, deaths: [0, 5, 4, 3, 7] },
    { from: 15, deaths: [42, 45, 33, 32, 31] },
    { from: 20, deaths: [66, 71, 77, 85, 63] },
    { from: 25, deaths: [98, 85, 88, 83, 72] },
    { from: 30, deaths: [53, 69, 82, 73, 79] },
    { from: 35, deaths: [73, 69, 62, 60, 63] },
    { from: 40, deaths: [54, 64, 50, 67, 58] },
    { from: 45, deaths: [41, 60, 59, 63, 43] },
    { from: 50, deaths: [47, 53, 64, 48, 55] },
    { from: 55, deaths: [50, 59, 46, 39, 37] },
    { from: 60, deaths: [41, 61, 46, 43, 34] },
    { from: 65, deaths: [54, 53, 44, 52, 23] },
    { from: 70, deaths: [40, 38, 27, 35, 34] },
    { from: 75, deaths: [38, 39, 40, 30, 24] },
    { from: 80, deaths: [35, 27, 21, 23, 23] },
    { from: 85, deaths: [22, 13, 15, 17, 17] },
    { from: 90, deaths: [11, 12, 4, 9, 5] },
    { from: 95, deaths: [0, 0, 1, 2, 0] },
  ],
};

/** Rates per 100,000 people of 2019 to 2024, from page 16. They use the population projections made before the 2023 census. */
export const SUICIDE_BY_DEPARTMENT: { source: Source; rates: Record<string, number[]> } = {
  source: {
    name: 'MSP, 17/07/2025, pág. 16',
    url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/noticias/PRENSA%20-%20Presentacio%CC%81n%20dia%20nacional%2017-7-25.pdf',
  },
  rates: {
    Artigas: [21.5, 20.2, 10.8, 25.8, 31.4, 28.8],
    Canelones: [21.1, 18.9, 19.5, 20.7, 16.6, 20.2],
    'Cerro Largo': [29.0, 17.9, 27.9, 30.1, 25.7, 23.4],
    Colonia: [19.9, 21.3, 25.1, 31.8, 29.4, 24.8],
    Durazno: [28.8, 22.0, 27.1, 32.2, 35.6, 30.5],
    Flores: [15.1, 18.9, 34.0, 30.2, 7.6, 34.0],
    Florida: [23.1, 28.8, 20.2, 20.2, 20.2, 26.0],
    Lavalleja: [35.7, 23.9, 34.2, 36.0, 39.5, 25.8],
    Maldonado: [28.0, 24.1, 22.8, 31.5, 22.3, 20.0],
    Montevideo: [15.5, 16.3, 17.5, 18.4, 17.1, 17.8],
    Paysandú: [14.2, 21.7, 24.1, 23.3, 37.3, 21.5],
    'Río Negro': [17.2, 27.4, 18.8, 27.3, 27.2, 35.5],
    Rivera: [21.1, 15.6, 18.3, 21.0, 21.9, 21.9],
    Rocha: [28.3, 44.5, 41.7, 29.6, 37.6, 34.9],
    Salto: [19.5, 26.9, 21.6, 26.8, 23.0, 20.0],
    'San José': [34.9, 25.4, 22.7, 25.8, 27.3, 23.8],
    Soriano: [25.1, 27.5, 27.5, 33.5, 15.6, 20.4],
    Tacuarembó: [31.2, 26.9, 30.2, 24.8, 28.0, 25.9],
    'Treinta y Tres': [23.8, 25.8, 53.5, 37.6, 31.7, 39.6],
  },
};

/**
 * Hours a month that psychiatrists are hired for, and users of 15 years and over, in ASSE and in the mutualistas of each
 * department. Added up from tables 2 and 3 (pages 11 to 13), which are pictures: read twice. Hours, and not people,
 * because the same person counts once in each place where they work. `children`: child psychiatry; 0 = no row in the table.
 * The picture of table 3 (page 12) is cut at the top: its first row is one of Canelones, so what it said of Artigas is not known.
 */
export const PSYCHIATRY_HOURS: {
  source: Source;
  byDepartment: Record<string, { asse: number; mutual: number; users: [number, number]; children?: [asse: number, mutual: number] }>;
} = {
  source: {
    name: 'MSP, respuesta 6709/2025, págs. 8 a 13, con bases de mayo de 2024 a febrero de 2025',
    url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2026-07/Not.%203-6709-2025_removed.pdf',
  },
  byDepartment: {
    Artigas: { asse: 28 + 232, mutual: 192 + 188, users: [46061, 23395] },
    Canelones: { asse: 173 + 419, mutual: 572 + 1443, users: [173952, 304056], children: [52, 112 + 382] },
    'Cerro Largo': { asse: 274 + 181, mutual: 8, users: [44429, 35394], children: [0, 191] },
    Colonia: { asse: 251 + 131, mutual: 86 + 615, users: [47182, 72643], children: [0, 47 + 207] },
    Durazno: { asse: 343, mutual: 335, users: [24565, 27706], children: [48, 85] },
    Flores: { asse: 212, mutual: 223, users: [11065, 10931], children: [0, 32] },
    Florida: { asse: 436, mutual: 285, users: [30071, 27018], children: [87, 62] },
    Lavalleja: { asse: 104 + 387, mutual: 794, users: [23709, 23474], children: [0, 47] },
    Maldonado: { asse: 363 + 286, mutual: 802 + 877, users: [59339, 126252], children: [69, 4 + 1026] },
    Montevideo: { asse: 2289 + 8878, mutual: 6158 + 9169, users: [356056, 811501], children: [185 + 2726, 561 + 3881] },
    Paysandú: { asse: 724 + 173, mutual: 427 + 201, users: [53575, 52096], children: [290, 99 + 121] },
    'Río Negro': { asse: 198 + 204, mutual: 110 + 122, users: [31236, 14563], children: [104, 41] },
    Rivera: { asse: 208 + 56, mutual: 323 + 536, users: [54423, 46515], children: [87, 12] },
    Rocha: { asse: 193 + 52, mutual: 215 + 439, users: [36438, 37588], children: [104, 124] },
    Salto: { asse: 116 + 398, mutual: 219 + 509, users: [61381, 52846], children: [281, 180] },
    'San José': { asse: 1035 + 1754, mutual: 525 + 393, users: [35763, 57974], children: [104, 114] },
    Soriano: { asse: 105 + 219, mutual: 459 + 254, users: [36274, 37206], children: [0, 3 + 124] },
    Tacuarembó: { asse: 376 + 106, mutual: 533 + 28, users: [54934, 28868], children: [0, 21 + 41] },
    'Treinta y Tres': { asse: 251 + 69, mutual: 223, users: [24022, 18045], children: [0, 139] },
  },
};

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
