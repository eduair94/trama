import { NextResponse, type NextRequest } from 'next/server';

/** A Content-Security-Policy per request: only scripts carrying this request's nonce run. */
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const dev = process.env.NODE_ENV === 'development';
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    // React writes style attributes (bar widths); no inline <style> comes from content.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self'${dev ? ' ws:' : ''}`,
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
  // `no-transform`: Cloudflare would otherwise replace every mail address with one only its own script can
  // read, and the policy above rightly blocks that script. Only the review panel must never be stored.
  const isPanel = request.nextUrl.pathname.startsWith('/revision');
  response.headers.set('Cache-Control', isPanel ? 'private, no-store, no-transform' : 'private, no-cache, no-transform');
  return response;
}

export const config = { matcher: [{ source: '/((?!api|_next/static|_next/image|icon|.*\\.(?:png|svg|csv|xml|txt|webmanifest)$).*)' }] };
