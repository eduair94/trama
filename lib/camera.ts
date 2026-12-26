/* What part of a map, or of a picture, is in view. The view is kept in units of the map, so a window that turns or changes size needs no sum. */

export type Point = readonly [x: number, y: number];
export interface Size {
  width: number;
  height: number;
}
export interface View {
  /** 1 is the whole map in its box. */
  zoom: number;
  /** Place of the map in the middle of the box. */
  center: Point;
}

export const MOST = 8;
/** Room around the whole map, in px. */
const MARGIN = 24;

const between = (value: number, least: number, most: number) => Math.min(Math.max(value, least), most);
export const wholeOf = (map: Size): View => ({ zoom: 1, center: [map.width / 2, map.height / 2] });

/** Pixels of the screen for each unit of the map. */
export const scaleOf = ({ zoom }: View, map: Size, box: Size) =>
  zoom * Math.max(0, Math.min((box.width - MARGIN) / map.width, (box.height - MARGIN) / map.height));

/** The middle of the box never leaves the map, so the reader cannot lose it. */
const lookAt = (zoom: number, [x, y]: Point, map: Size): View => ({
  zoom,
  center: [between(x, 0, map.width), between(y, 0, map.height)],
});

/** The map goes with the finger, `by` so many pixels. */
export const moved = (view: View, [x, y]: Point, map: Size, box: Size): View => {
  const scale = scaleOf(view, map, box);
  return scale ? lookAt(view.zoom, [view.center[0] - x / scale, view.center[1] - y / scale], map) : view;
};

/** Closer or farther by `factor`. What is `at` that place, in pixels from the middle of the box, stays there. */
export const zoomed = (view: View, factor: number, map: Size, box: Size, at: Point = [0, 0], most = MOST): View => {
  const zoom = between(view.zoom * factor, 1, most);
  if (zoom === 1) return wholeOf(map);
  const [before, after] = [scaleOf(view, map, box), scaleOf({ ...view, zoom }, map, box)];
  if (!before) return view;
  const stays = (center: number, away: number) => center + away / before - away / after;
  return lookAt(zoom, [stays(view.center[0], at[0]), stays(view.center[1], at[1])], map);
};
