import { ImageResponse } from 'next/og';

export const alt = 'Trama: noticias y seguimiento de la salud mental en Uruguay';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const block = (left: number, top: number, width: number, height: number, background: string) => (
  <div style={{ position: 'absolute', left, top, width, height, background, border: '8px solid #1b1e22' }} />
);

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: '#23457f', color: '#f5f8f8' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', width: 730, padding: 60 }}>
        <div style={{ fontSize: 120, fontWeight: 700 }}>Trama</div>
        <div style={{ fontSize: 42, lineHeight: 1.25 }}>Salud mental en Uruguay: qué pasa, qué se prometió y para cuándo</div>
      </div>
      {block(730, -8, 250, 260, '#ecb42f')}
      {block(972, -8, 236, 400, '#a5341d')}
      {block(730, 244, 250, 394, '#cfd7d8')}
      {block(972, 384, 236, 254, '#1b1e22')}
    </div>,
    size,
  );
}
