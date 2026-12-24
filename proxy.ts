import { NextResponse, type NextRequest } from 'next/server';
import { ANSWER_COOKIE, hasAgreed, MEASUREMENT_HOSTS } from '@/lib/measurement';

/**
 * A Content-Security-Policy per request: only scripts carrying this request's nonce run, and they reach no other
 * site unless this reader agreed to be measured.
 */
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const dev = process.env.NODE_ENV === 'development';
  const measured = hasAgreed(request.cookies.get(ANSWER_COOKIE)?.value, request.headers) ? ` ${MEASUREMENT_HOSTS}` : '';
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    // React writes style attributes (bar widths); no inline <style> comes from content.
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data:${measured}`,
    "font-src 'self'",
    `connect-src 'self'${dev ? ' ws:' : ''}${measured}`,
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
  const headers = new Headers(request.headers);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', policy);
  // Pages can come back at once with the back button; the review panel is never stored.
  response.headers.set('Cache-Control', request.nextUrl.pathname.startsWith('/revision') ? 'private, no-store' : 'private, no-cache');
  return response;
}

export const config = { matcher: [{ source: '/((?!api|_next/static|_next/image|icon|.*\\.(?:png|svg|csv|xml|txt|webmanifest)$).*)' }] };
