/*
 * What a positive result of a test is worth, worked out with the rule of Bayes. The same test is worth much less where what
 * it looks for is rare: that is why the figure of a paper does not say what would happen in a school or a clinic.
 */

export interface Test {
  /** Of 100 who have it, how many the test finds. */
  sensitivity: number;
  /** Of 100 who do not have it, how many it leaves in peace. */
  specificity: number;
}
export interface Outcome {
  /** They have it and the test says so. */
  found: number;
  missed: number;
  /** They do not have it and the test says they do. */
  alarmed: number;
  cleared: number;
  /** Of 100 positives, how many are right. `null` when there is no positive. */
  positive: number | null;
  /** Of 100 negatives, how many are right. */
  negative: number | null;
}

/** People in the example of the page. */
export const EXAMPLE = 1000;
const share = (part: number, rest: number) => (part + rest ? (part / (part + rest)) * 100 : null);

/** `prevalence`: of 100 people who take the test, how many have what it looks for. People are not rounded here. */
export function outcomeOf({ sensitivity, specificity }: Test, prevalence: number, people = EXAMPLE): Outcome {
  const ill = (people * prevalence) / 100;
  const well = people - ill;
  const found = (ill * sensitivity) / 100;
  const cleared = (well * specificity) / 100;
  const missed = (ill * (100 - sensitivity)) / 100;
  const alarmed = (well * (100 - specificity)) / 100;
  return { found, missed, alarmed, cleared, positive: share(found, alarmed), negative: share(cleared, missed) };
}

/** The same in whole people, who still add up: each group is rounded once and the other gets the rest. */
export function inPeople({ found, missed, alarmed, cleared }: Outcome) {
  const ill = Math.round(found + missed);
  const all = Math.round(found + missed + alarmed + cleared);
  const right = Math.min(ill, Math.round(found));
  const wrong = Math.min(all - ill, Math.round(alarmed));
  return { found: right, missed: ill - right, alarmed: wrong, cleared: all - ill - wrong, warned: right + wrong };
}

/** A percentage that somebody typed, with a comma or a point; `undefined` when it is not one. */
export function percentFrom(word: string | readonly string[] | undefined) {
  const text = typeof word === 'string' ? word.trim().replace(',', '.').replace(/ ?%$/, '') : '';
  const value = /^\d{1,3}(?:\.\d{1,2})?$/.test(text) ? Number(text) : NaN;
  return value >= 0 && value <= 100 ? value : undefined;
}

/**
 * How many people with the problem a study needs to say a sensitivity with a margin of `margin` points, 95 times out of
 * 100: the usual formula for a proportion. The same sum with people without it gives the margin of the specificity.
 */
export const peopleFor = (expected: number, margin: number) => Math.ceil((1.96 ** 2 * expected * (100 - expected)) / margin ** 2);
/** How many people have to take part to find `people` with the problem, when `prevalence` of every 100 have it. */
export const invited = (people: number, prevalence: number) => Math.ceil((people * 100) / prevalence);
