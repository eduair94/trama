import type { NextConfig } from 'next';
import { MISSING_HEADER } from './lib/missing-header';

const config: NextConfig = {
  poweredByHeader: false,
  output: 'standalone',
  // Back to a page seen a moment ago is at once, without asking the server again.
  experimental: { staleTimes: { dynamic: 30 } },
  // The commit this build came from: /api/health answers with it, so a deploy can tell it is live.
  env: { TRAMA_COMMIT: process.env.GIT_COMMIT ?? '' },
  agentRules: false,
  /**
   * A rewrite from `proxy.ts` itself would leave the server: behind the tunnel Next takes its own address for another
   * site, calls it with https on a port that has none, and answers 500. Only for the addresses `proxy.ts` sees (its
   * `matcher`): it takes the header away from whoever sends it, and a file kept by Cloudflare must not turn into a 404.
   */
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/((?!api|mcp$|sw\\.js$|_next/static|_next/image|icon|.*\\.(?:png|svg|webp|csv|xml|txt|webmanifest)$).*)',
          has: [{ type: 'header', key: MISSING_HEADER, value: '1' }],
          destination: '/no-encontrada',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          // Nobody else learns which page of a mental health site the reader came from.
          { key: 'Referrer-Policy', value: 'same-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        ],
      },
      // The window where a reader enters Puter has to answer the page that opened it. Of two rules, the last one counts.
      {
        source: '/asistente',
        headers: [
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          // A question can be said there (lib/dictation.ts). The browser asks the reader too.
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
        ],
      },
      // A new picture has a new name. A week, so that one a centre asks us to take down is soon gone from every cache.
      { source: '/fotos/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};

export default config;
