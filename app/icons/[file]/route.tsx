import { ImageResponse } from 'next/og';
import { Mark, PALETTE } from '@/components/symbols';

/** The mark as a PNG, for what does not read `app/icon.svg`: a site added to a phone, and its notices. */
const FILES: Record<string, { size: number; mark: number }> = {
  '192.png': { size: 192, mark: 192 },
  '512.png': { size: 512, mark: 512 },
  // Phones cut these two to their own shape, so the mark keeps away from the edges.
  'recortable.png': { size: 512, mark: 300 },
  'apple.png': { size: 180, mark: 120 },
};

/** Drawn once, when the site is built. */
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(FILES).map((file) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { size, mark } = FILES[(await params).file]!;
  return new ImageResponse(
    <div
      style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: PALETTE.cream }}
    >
      <Mark width={mark} height={mark} />
    </div>,
    { width: size, height: size },
  );
}
