import type { SVGProps } from 'react';

/** The symbols of the wall, on a 40 by 40 grid. Drawn for this site after the constructive tradition of the Escuela del Sur. */
export const SYMBOLS = {
  casa: 'M6 20 20 8l14 12v14H6zM16 34V24h8v10',
  persona: 'M20 6a5 5 0 1 0 .1 0M20 16v11M9 20h22M20 27l-8 9M20 27l8 9',
  barco: 'M5 26h30l-6 9H11zM20 5v21M20 8l11 14H20',
  libro: 'M20 11v22M20 11C15 7 9 7 5 9v22c4-2 10-2 15 2 5-4 11-4 15-2V9c-4-2-10-2-15 2',
  reloj: 'M20 6a14 14 0 1 0 .1 0M20 12v8l7 4',
  ley: 'M20 6v28M12 34h16M7 12h26M7 12 3 23h8zM33 12l-4 11h8z',
  escalera: 'M13 4v32M27 4v32M13 11h14M13 20h14M13 29h14',
  sol: 'M20 13a7 7 0 1 0 .1 0M20 3v5M20 32v5M3 20h5M32 20h5M8 8l4 4M28 28l4 4M32 8l-4 4M12 28l-4 4',
  carta: 'M5 10h30v21H5zM5 10l15 12 15-12',
  barras: 'M5 34h30M8 34V22h6v12M17 34V14h6v20M26 34V6h6v28',
  faro: 'M14 35l3-20h6l3 20M9 35h22M14 15h12M17 15V8h6v7M4 7l8 3M36 7l-8 3M20 8V4',
  llave: 'M13 12a7 7 0 1 0 .1 0M18 24l16-16M28 14l5 5M23 19l4 4',
} as const;
export type SymbolName = keyof typeof SYMBOLS;

/** On a page the class sets the size; in a share image, where there are no classes, the numbers do. */
type Size = Pick<SVGProps<SVGSVGElement>, 'className' | 'width' | 'height'>;

export const Drawing = ({ name, className }: { name: SymbolName; className?: string }) => (
  <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true" className={className}>
    <path d={SYMBOLS[name]} />
  </svg>
);

/** The colours of the wall, for drawings that cannot read the tokens of `globals.css`: they are the same in light and dark. */
export const PALETTE = {
  blue: '#1443ad',
  red: '#a92c17',
  yellow: '#ffc933',
  black: '#141a2e',
  stone: '#cdd7e8',
  cream: '#f7faff',
} as const;
const { blue: BLUE, red: RED, yellow: YELLOW, black: NIGHT, stone: STONE, cream: CREAM } = PALETTE;

/** A symbol in its frame, beside the title of a story or a commitment. */
export const SymbolTile = ({ name }: { name: SymbolName }) => (
  <Drawing name={name} className="size-11 shrink-0 rounded-control bg-tint p-1.5 text-link" />
);

/** x, y, width, height, plane, symbol, stroke */
const WALL: [number, number, number, number, string, SymbolName | null, string][] = [
  [0, 0, 150, 120, YELLOW, 'sol', NIGHT],
  [150, 0, 90, 190, CREAM, 'persona', NIGHT],
  [240, 0, 150, 84, RED, 'barco', CREAM],
  [390, 0, 90, 140, STONE, 'escalera', NIGHT],
  [0, 120, 64, 210, RED, null, NIGHT],
  [64, 120, 86, 100, STONE, 'reloj', NIGHT],
  [240, 84, 150, 140, YELLOW, 'casa', NIGHT],
  [150, 190, 90, 140, BLUE, 'libro', CREAM],
  [64, 220, 86, 110, CREAM, 'carta', NIGHT],
  [390, 140, 90, 84, NIGHT, null, NIGHT],
  [240, 224, 96, 106, NIGHT, 'ley', CREAM],
  [336, 224, 144, 106, BLUE, null, CREAM],
  [336, 274, 70, 56, CREAM, null, NIGHT],
];

/** Decoration: the page says in words everything the wall suggests. */
export const Wall = (size: Size) => (
  <svg {...size} viewBox="0 0 480 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {WALL.map(([x, y, width, height, plane, symbol, stroke]) => {
      const scale = (Math.min(width, height) * 0.68) / 40;
      return (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={width} height={height} fill={plane} stroke={NIGHT} strokeWidth="4" />
          {symbol && (
            <path
              d={SYMBOLS[symbol]}
              transform={`translate(${x + width / 2 - 20 * scale} ${y + height / 2 - 20 * scale}) scale(${scale})`}
              fill="none"
              stroke={stroke}
              strokeWidth={4 / scale}
            />
          )}
        </g>
      );
    })}
  </svg>
);

export const Mark = (size: Size) => (
  <svg {...size} viewBox="0 0 34 34" aria-hidden="true">
    <path fill={BLUE} d="M0 0h20v13H0z" />
    <path fill={YELLOW} d="M20 0h14v22H20z" />
    <path fill={RED} d="M0 13h11v21H0z" />
    <path fill={STONE} d="M11 13h9v21h-9z" />
    <path fill={NIGHT} d="M20 22h14v12H20z" />
    <path d="M20 0v34M0 13h20M11 13v21M20 22h14M1.5 1.5h31v31h-31z" fill="none" stroke={NIGHT} strokeWidth="3" />
  </svg>
);

/** Done, or chosen. */
export const Tick = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className={`shrink-0 ${className}`}>
    <path d="m2 8.5 4 4 8-9" />
  </svg>
);

/** Searches the whole site. */
export const Lens = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d="M10.5 4a6.5 6.5 0 1 0 .1 0M15.5 15.5 20.5 20.5" />
  </svg>
);

/** Closes, or takes off. */
export const Cross = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d="M2 2l12 12M14 2L2 14" />
  </svg>
);

/** What the small buttons do, on a 20 by 20 grid. Always beside its words, or with a name for who listens. */
const ICONS = {
  share: 'M10 12.5V2.5M6 6l4-4 4 4M4 10v7h12v-7',
  link: 'M8.5 11.5l3-3M9 6l1.8-1.8a3.5 3.5 0 0 1 5 5L14 11M11 14l-1.8 1.8a3.5 3.5 0 0 1-5-5L6 9',
  whatsapp: 'M3 17l1.2-3.6A7 7 0 1 1 7 16.1zM7.5 8c0 2.6 2 4.5 4.5 4.5',
  mail: 'M2.5 4.5h15v11h-15zM2.5 5l7.5 6 7.5-6',
  more: 'M4 10h.01M10 10h.01M16 10h.01',
  print: 'M6 7.5v-5h8v5M6 14H3V7.5h14V14h-3M6 11.5h8v6H6z',
  chats: 'M3 3.5h14v10H9.5L6 17v-3.5H3zM6.5 7h7M6.5 10h4.5',
  add: 'M10 4v12M4 10h12',
  info: 'M10 2.8a7.2 7.2 0 1 0 .1 0M10 9.3v4.5M10 6.2h.01',
  copy: 'M7.5 7h9v10h-9zM12.5 7V3h-9v10h4',
  again: 'M15.8 7A6.6 6.6 0 1 0 16.6 11M16.3 3v4.2h-4.2',
  up: 'M10 16.5v-13M4.5 9L10 3.5 15.5 9',
  down: 'M10 3.5v13M4.5 11l5.5 5.5 5.5-5.5',
  open: 'M5.5 8l4.5 4.5L14.5 8',
  picture: 'M2.5 4h15v12h-15zM2.5 13.5l4-4 4 4 2.5-2.5 4 4M13 7.6h.01',
  mic: 'M10 2.5a2.5 2.5 0 0 0-2.5 2.5v4.5a2.5 2.5 0 0 0 5 0V5A2.5 2.5 0 0 0 10 2.5zM4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v2.5M7 17.5h6',
  listen: 'M3 8v4h3l4 3.5v-11L6 8zM13 7.5a3.6 3.6 0 0 1 0 5M15.3 5a7 7 0 0 1 0 10',
  letters: 'M2 15.5L6.5 4.5 11 15.5M3.6 11.8h5.8M12 15.5l3-7 3 7M13 13.2h4',
  play: 'M6 4l10 6-10 6z',
  pause: 'M7 4v12M13 4v12',
  back: 'M15 5l-7 5 7 5zM5 5v10',
  next: 'M5 5l7 5-7 5zM15 5v10',
  whole: 'M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4',
} as const;
export const Icon = ({ name, className = 'size-5' }: { name: keyof typeof ICONS; className?: string }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth={name === 'more' ? 3 : 1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d={ICONS[name]} />
  </svg>
);
