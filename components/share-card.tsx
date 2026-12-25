import { NATIONAL_LINE } from '@/content/help';
import type { Card } from '@/lib/cards';
import type { Tone } from '@/lib/pages';
import { Mark, PALETTE, SYMBOLS, Wall } from './symbols';

const { black, blue, cream, red, stone, yellow } = PALETTE;
const SURFACES: Record<Tone, { back: string; text: string; tile: string }> = {
  blue: { back: blue, text: cream, tile: yellow },
  red: { back: red, text: cream, tile: stone },
  yellow: { back: yellow, text: black, tile: cream },
  black: { back: black, text: cream, tile: stone },
};
const LINE = `8px solid ${black}`;
/** A long title gets smaller letters, so all of it fits. */
const sizeOf = (title: string) => (title.length <= 45 ? 78 : title.length <= 75 ? 64 : title.length <= 110 ? 54 : 46);

/**
 * The picture a link shows when somebody shares it. Drawn by `next/og`, which knows only inline styles and flexbox:
 * the one place where style is not in `globals.css`.
 */
export const ShareCard = ({ card }: { card: Card }) => {
  const { back, text, tile } = SURFACES[card.tone];
  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', background: back, color: text, fontFamily: 'Rambla' }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 800 }}>
        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, padding: '48px 48px 40px 56px' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 44, fontWeight: 700 }}>
            <div style={{ display: 'flex', width: 60, height: 60, marginRight: 18, border: `3px solid ${cream}` }}>
              <Mark width={54} height={54} />
            </div>
            Trama
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto' }}>
            {card.kicker && <div style={{ fontSize: 32, marginBottom: 12 }}>{card.kicker}</div>}
            <div style={{ fontSize: sizeOf(card.title), fontWeight: 700, lineHeight: 1.1 }}>{card.title}</div>
            {card.note && <div style={{ fontSize: 32, marginTop: 20 }}>{card.note}</div>}
          </div>
        </div>
        {card.sensitive && (
          <div
            style={{
              display: 'flex',
              padding: '18px 56px',
              fontSize: 32,
              fontWeight: 700,
              background: card.tone === 'yellow' ? black : yellow,
              color: card.tone === 'yellow' ? cream : black,
            }}
          >
            Si necesitás hablar ahora: {NATIONAL_LINE.number}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', width: 400, borderLeft: LINE }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 360, background: tile, borderBottom: LINE }}>
          <svg width="250" height="250" viewBox="0 0 40 40" fill="none" stroke={black} strokeWidth="2.2" strokeLinecap="square">
            <path d={SYMBOLS[card.symbol]} />
          </svg>
        </div>
        <Wall width={392} height={270} />
      </div>
    </div>
  );
};
