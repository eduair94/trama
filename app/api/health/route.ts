import { health } from '@/lib/health';

/** What a deploy waits for, and what a monitor reads: the live commit and `health`. */
export const GET = () => Response.json({ ok: true, ...health() }, { headers: { 'Cache-Control': 'no-store' } });
