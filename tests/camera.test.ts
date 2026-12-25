import { expect, test } from 'vitest';
import { MOST, moved, scaleOf, wholeOf, zoomed, type Point, type View } from '@/lib/camera';

const MAP = { width: 400, height: 477 };
const PHONE = { width: 390, height: 420 };
const whole = wholeOf(MAP);
/** Place of the map that is `at` so many pixels from the middle of the box. */
const under = (view: View, at: Point) => view.center.map((center, axis) => center + at[axis]! / scaleOf(view, MAP, PHONE));
const close = (got: readonly number[], wanted: readonly number[]) => got.forEach((value, axis) => expect(value).toBeCloseTo(wanted[axis]!));

test('the whole map fits in its box, standing or lying down', () => {
  for (const box of [PHONE, { width: 844, height: 340 }]) {
    const scale = scaleOf(whole, MAP, box);
    expect(MAP.width * scale).toBeLessThanOrEqual(box.width);
    expect(MAP.height * scale).toBeLessThanOrEqual(box.height);
  }
  // A box with no room yet, before it is measured.
  expect(scaleOf(whole, MAP, { width: 0, height: 0 })).toBe(0);
  expect(moved(whole, [5, 5], MAP, { width: 0, height: 0 })).toEqual(whole);
});

test('what is under the finger stays there when it comes closer', () => {
  const at: Point = [70, -90];
  const closer = zoomed(whole, 2.5, MAP, PHONE, at);
  expect(closer.zoom).toBe(2.5);
  close(under(closer, at), under(whole, at));
});

test('the map goes with the finger and never out of sight', () => {
  const closer = zoomed(whole, 3, MAP, PHONE);
  const after = moved(closer, [30, -20], MAP, PHONE);
  close(under(after, [30, -20]), under(closer, [0, 0]));
  expect(moved(closer, [9999, -9999], MAP, PHONE).center).toEqual([0, MAP.height]);
});

test('it stops at the whole country, back in the middle, and at the closest', () => {
  expect(zoomed(moved(zoomed(whole, 3, MAP, PHONE), [80, 80], MAP, PHONE), 0.01, MAP, PHONE)).toEqual(whole);
  expect(zoomed(whole, 1000, MAP, PHONE).zoom).toBe(MOST);
});
