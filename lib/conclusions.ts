import {
  ATTEMPT_RATES_2024,
  ATTEMPTS_AND_PEOPLE,
  DEATHS_WITHOUT_AGE_1997_2001,
  POPULATION_BY_DEPARTMENT,
  SCHOOL_SURVEY,
  SUICIDE_BY_DEPARTMENT,
  SUICIDE_RISK,
  UNCLEAR_DEATHS,
} from '@/content/series';

/* The sums behind `content/conclusions.ts`. Every figure of that page that is ours is worked out here, from official series. */

type Sex = 'men' | 'women';
const BOTH: Sex[] = ['men', 'women'];
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const BANDS = [
  { label: '10 a 19', from: 10, to: 19 },
  { label: '20 a 34', from: 20, to: 34 },
  { label: '35 a 64', from: 35, to: 64 },
  { label: '65 o más', from: 65, to: 120 },
];
const OLD = 0;
const RECENT = 1;
const LAST = 2;
type Period = typeof OLD | typeof RECENT | typeof LAST;
type Ages = { from: number; to: number };
const EVERYONE: Ages = { from: 10, to: 120 };

const groupsOf = ({ from, to }: Ages) => SUICIDE_RISK.filter((group) => group.from >= from && group.from <= to);
const deathsIn = (ages: Ages, periods: Period[], sexes = BOTH) =>
  sum(groupsOf(ages).flatMap((group) => sexes.flatMap((sex) => periods.map((period) => group[sex][period][0]))));
const yearsIn = (ages: Ages, periods: Period[], sexes = BOTH) =>
  sum(groupsOf(ages).flatMap((group) => sexes.flatMap((sex) => periods.map((period) => group[sex][period][1]))));
const rateIn = (ages: Ages, periods: Period[], sexes = BOTH) => (deathsIn(ages, periods, sexes) / yearsIn(ages, periods, sexes)) * 100_000;

/** Deaths there would have been in `now` if each age and sex had kept the rate it had in `before`. */
const expectedIn = (ages: Ages, now: Period[], before: Period[], sexes = BOTH) =>
  sum(
    groupsOf(ages).flatMap((group) =>
      sexes.map((sex) => {
        const total = (periods: Period[], index: 0 | 1) => sum(periods.map((period) => group[sex][period][index]));
        return (total(before, 0) / total(before, 1)) * total(now, 1);
      }),
    ),
  );

/** 1997-2001 against 2021-2025. */
const FIVE_YEARS: Period[] = [RECENT, LAST];
const extraIn = (ages: Ages) => deathsIn(ages, FIVE_YEARS) - expectedIn(ages, FIVE_YEARS, [OLD]);
export const rise = {
  before: rateIn(EVERYONE, [OLD]),
  now: rateIn(EVERYONE, FIVE_YEARS),
  /** What the rate would be today if only the ages of the population had changed. */
  byAgeing: (expectedIn(EVERYONE, FIVE_YEARS, [OLD]) / yearsIn(EVERYONE, FIVE_YEARS)) * 100_000,
  extra: extraIn(EVERYONE),
  bands: BANDS.map((band) => ({
    label: band.label,
    before: rateIn(band, [OLD]),
    now: rateIn(band, FIVE_YEARS),
    extra: extraIn(band),
    /** Of the deaths added by the groups whose rate rose; the others take some away from the total. */
    share: Math.max(0, extraIn(band)) / sum(BANDS.map((one) => Math.max(0, extraIn(one)))),
  })),
  /** What `extra` would lose if the first period's deaths without an age were spread like the rest. */
  withoutAge: sum(
    BOTH.map(
      (sex) => (expectedIn(EVERYONE, FIVE_YEARS, [OLD], [sex]) * DEATHS_WITHOUT_AGE_1997_2001[sex]) / deathsIn(EVERYONE, [OLD], [sex]),
    ),
  ),
  youngMen: rateIn(BANDS[1]!, FIVE_YEARS, ['men']),
  olderMen: { before: rateIn(BANDS[3]!, [OLD], ['men']), now: rateIn(BANDS[3]!, FIVE_YEARS, ['men']) },
};

/** 2025 against the four years before. */
const dropOf = (ages: Ages) => {
  const before = rateIn(ages, [RECENT]);
  const now = rateIn(ages, [LAST]);
  return { before, now, change: now / before - 1, fewer: (before * yearsIn(ages, [LAST])) / 100_000 - deathsIn(ages, [LAST]) };
};
export const drop = {
  bands: BANDS.map((band) => ({ label: band.label, deaths: deathsIn(band, [LAST]), ...dropOf(band) })),
  under65: dropOf({ from: 10, to: 64 }),
  over65: dropOf(BANDS[3]!),
};

/**
 * Whether the rates of a department move from year to year more than chance would move them. Each year has as many deaths as its
 * rate says; if nothing had changed in six years, the sum of the squared gaps would be close to the number of free years.
 */
const departmentNames = Object.keys(SUICIDE_BY_DEPARTMENT.rates);
const gaps = departmentNames.flatMap((name) => {
  const deaths = SUICIDE_BY_DEPARTMENT.rates[name]!.map((rate) => (rate * POPULATION_BY_DEPARTMENT[name]!) / 100_000);
  const usual = sum(deaths) / deaths.length;
  return deaths.map((count) => (count - usual) ** 2 / usual);
});
const YEARS = SUICIDE_BY_DEPARTMENT.rates[departmentNames[0]!]!.length;
const averageOf = (name: string) => sum(SUICIDE_BY_DEPARTMENT.rates[name]!) / YEARS;
const firstThree = Array.from({ length: YEARS }, (_, year) =>
  departmentNames.toSorted((a, b) => SUICIDE_BY_DEPARTMENT.rates[b]![year]! - SUICIDE_BY_DEPARTMENT.rates[a]![year]!).slice(0, 3),
);
export const departmentsNoise = {
  observed: sum(gaps),
  byChance: departmentNames.length * (YEARS - 1),
  everInTopThree: new Set(firstThree.flat()).size,
  rows: departmentNames
    .map((name) => ({
      name,
      average: averageOf(name),
      lowest: Math.min(...SUICIDE_BY_DEPARTMENT.rates[name]!),
      highest: Math.max(...SUICIDE_BY_DEPARTMENT.rates[name]!),
      timesInTopThree: firstThree.filter((names) => names.includes(name)).length,
    }))
    .sort((a, b) => b.average - a.average),
};

/** Records of attempts of 2024 for each death by suicide in an average year of 2021 to 2025. */
export const attemptsPerDeath = BANDS.flatMap((band) =>
  (['women', 'men'] as const).map((sex) => {
    const records = sum(
      groupsOf(band).map((group) => {
        const people = group[sex][RECENT][1] / 4;
        return (ATTEMPT_RATES_2024[sex][(group.from - 10) / 5]! * people) / 100_000;
      }),
    );
    const deaths = deathsIn(band, FIVE_YEARS, [sex]) / 5;
    return { age: band.label, sex, records, deaths, ratio: records / deaths };
  }),
);

/** How many times higher the survey's share (13 to 17 years) is than the register's rate from 15 to 19, which is higher than from 10 to 14. */
const adolescents = (sex: Sex) => {
  const registered = ATTEMPT_RATES_2024[sex][1]! / 1000;
  return {
    surveyed: SCHOOL_SURVEY[sex],
    registered,
    times: SCHOOL_SURVEY[sex].share / registered,
    atLeast: SCHOOL_SURVEY[sex].low / registered,
  };
};
export const schoolAndRegister = { women: adolescents('women'), men: adolescents('men') };

/** Records beyond the first one of each person, in the same calendar year. */
export const repeats = ATTEMPTS_AND_PEOPLE.map(({ year, records, people }) => ({
  year,
  records,
  people,
  repeated: records - people,
  share: (records - people) / records,
}));

const yearly = (from: number, to: number) => {
  const rows = UNCLEAR_DEATHS.filter(({ year }) => year >= from && year <= to);
  return sum(rows.map(({ intent }) => intent)) / rows.length;
};
export const unclear = {
  before: yearly(2010, 2018),
  now: yearly(2021, 2025),
  /** For every hundred deaths by suicide of the same years. */
  perHundredSuicides: (yearly(2021, 2025) * 5 * 100) / deathsIn(EVERYONE, FIVE_YEARS),
  causeShare: (year: number) => {
    const row = UNCLEAR_DEATHS.find((one) => one.year === year)!;
    return row.cause / row.all;
  },
};
