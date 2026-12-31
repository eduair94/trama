import { ACTIONS, NO_ACTION, PLACES, placeKeys, type Action, type NoActionKey, type PlaceKey } from '@/content/practice';
import { choicesOf, type Question } from './filters';
import { reasonOf, usesOf, WORKS, worksAddress, worksWith, type Work } from './research';

export type Placed = Action & { place: PlaceKey };
export const ALL_ACTIONS: Placed[] = placeKeys.flatMap((place) => ACTIONS[place].map((action) => ({ ...action, place })));
export const isPlace = (value: string): value is PlaceKey => Object.hasOwn(PLACES, value);

export const PRACTICE = '/investigacion/en-la-practica';
export const placePath = <Place extends PlaceKey>(place: Place) => `${PRACTICE}/${place}` as const;
export const actionPath = ({ place, id }: Placed) => `${placePath(place)}#${id}`;

/** The works an action names, each one once, in the order it names them. */
export const namedIn = ({ why }: Action) => worksWith([...new Set(why.flatMap(({ works }) => works))]);
export const actionsOf = (work: Work) => ALL_ACTIONS.filter(({ id }) => usesOf(work).includes(id));

const LED = new Map<string, Work[]>();
for (const work of WORKS) for (const id of usesOf(work)) LED.set(id, [...(LED.get(id) ?? []), work]);
/** The works of the catalog that lead to an action: first the ones it names, then the rest, the newest first. */
export const worksOf = (action: Action) => {
  const named = namedIn(action);
  return [...named, ...(LED.get(action.id) ?? []).filter((work) => !named.includes(work)).sort((a, b) => b.year - a.year)];
};
/** The same list in the catalog, with its filters. */
export const listOf = ({ id }: Action) => worksAddress({ accion: id });
/** What an action says that this work found. */
export const saidBy = ({ why }: Action, { id }: Work) => why.filter(({ works }) => works.includes(id)).map(({ text }) => text);

/** The part of the works of each action that is about each theme. */
const SHARES = ALL_ACTIONS.map((action) => {
  const works = worksOf(action);
  const about = new Map<string, number>();
  for (const { themes } of works) for (const theme of themes) about.set(theme, (about.get(theme) ?? 0) + 1 / works.length);
  return { action, about };
});
const COMMON = new Map<string, number>();
for (const { themes } of WORKS) for (const theme of themes) COMMON.set(theme, (COMMON.get(theme) ?? 0) + 1);
/** Actions about the themes of a work that leads to none. They share the theme and nothing else, and whoever shows them says so. */
export const nearTo = (work: Work, most = 3) =>
  SHARES.map(({ action, about }) => {
    const shares = work.themes.map((theme) => ({ share: about.get(theme) ?? 0, worth: Math.log(WORKS.length / COMMON.get(theme)!) }));
    // Half of its works at least: with less, the theme is only passing by.
    return {
      action,
      worth: shares.some(({ share }) => share >= 0.5) ? shares.reduce((sum, { share, worth }) => sum + share * worth, 0) : 0,
    };
  })
    .filter(({ worth }) => worth > 0)
    .sort((a, b) => b.worth - a.worth)
    .slice(0, most)
    .map(({ action }) => action);

export const LEADING = WORKS.filter((work) => usesOf(work).length).length;
/** Why the rest lead to none, the most common reason first. */
export const REASONS = (Object.keys(NO_ACTION) as NoActionKey[])
  .map((key) => ({ key, count: WORKS.filter((work) => reasonOf(work) === key).length }))
  .filter(({ count }) => count)
  .sort((a, b) => b.count - a.count);

/** The question of the catalog about what each work is good for. */
export const PRACTICE_QUESTION: Question = {
  name: 'accion',
  title: 'Qué se puede hacer',
  none: 'Cualquier acción',
  groups: [
    ...placeKeys.map((place) => ({
      label: PLACES[place].label,
      options: ACTIONS[place].map(({ id, title }) => ({ value: id, label: title })),
    })),
    {
      label: 'No llevan a una acción',
      options: choicesOf(Object.fromEntries(Object.entries(NO_ACTION).map(([key, { label }]) => [key, label]))),
    },
  ],
};
