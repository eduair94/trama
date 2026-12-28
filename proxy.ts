import { NextResponse, type NextRequest } from 'next/server';
import { ANSWER_COOKIE, answerCookies, hasAgreed, MEASUREMENT_HOSTS, measurementTools, refusesSharing } from '@/lib/measurement';
import { isMissing, meantPath } from '@/lib/missing';
import { MISSING_HEADER } from '@/lib/missing-header';

/**
 * A Content-Security-Policy per request: only scripts carrying this request's nonce run, and they reach no other
 * site unless this reader agreed to be measured.
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const meant = meantPath(pathname, searchParams);
  if (meant) {
    const to = request.nextUrl.clone();
    to.pathname = meant;
    return NextResponse.redirect(to, 308);
  }
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const dev = process.env.NODE_ENV === 'development';
  const answer = request.cookies.get(ANSWER_COOKIE)?.value;
  const agreed = hasAgreed(answer, request.headers);
  // Whoever chooses Puter to answer talks to it from their own browser (lib/puter.ts), and only from this page.
  const puter = pathname === '/asistente' ? ' https://api.puter.com https://puter.com' : '';
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    // React writes style attributes (bar widths); no inline <style> comes from content.
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data:${agreed ? ` ${MEASUREMENT_HOSTS.image}` : ''}`,
    "font-src 'self'",
    `connect-src 'self'${dev ? ' ws:' : ''}${agreed ? ` ${MEASUREMENT_HOSTS.connect}` : ''}${puter}`,
    // The one that shows notices (app/sw.js). By default it would follow the rule of scripts, which asks for a nonce.
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
  const headers = new Headers(request.headers);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', policy);
  // No page has that address, so next.config.ts gives it the whole «No encontramos esa página», readable without JavaScript.
  if (isMissing(pathname, searchParams)) headers.set(MISSING_HEADER, '1');
  else headers.delete(MISSING_HEADER);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', policy);
  // Pages can come back at once with the back button; the review panel and somebody's account are never stored.
  response.headers.set('Cache-Control', /^\/(?:revision|cuenta)(?:\/|$)/.test(pathname) ? 'private, no-store' : 'private, no-cache');
  // A yes from before the browser began to refuse: it becomes a no, and Analytics' cookies end.
  if (answer && answer !== 'no' && refusesSharing(request.headers))
    for (const cookie of answerCookies('no', measurementTools())) response.headers.append('Set-Cookie', cookie);
  return response;
}

export const config = {
  matcher: [{ source: '/((?!api|mcp$|sw\\.js$|_next/static|_next/image|icon|.*\\.(?:png|svg|webp|csv|xml|txt|webmanifest)$).*)' }],
};
