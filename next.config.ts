import type { NextConfig } from 'next';
import { MISSING_HEADER } from './lib/missing-header';

const config: NextConfig = {
  poweredByHeader: false,
  output: 'standalone',
  // The commit this build came from: /api/health answers with it, so a deploy can tell it is live.
  env: { TRAMA_COMMIT: process.env.GIT_COMMIT ?? '' },
  agentRules: false,
  /**
   * A rewrite from `proxy.ts` itself would leave the server: behind the tunnel Next takes its own address for another
   * site, calls it with https on a port that has none, and answers 500.
   */
  async rewrites() {
    return {
      beforeFiles: [{ source: '/:path*', has: [{ type: 'header', key: MISSING_HEADER, value: '1' }], destination: '/no-encontrada' }],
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
    ];
  },
};

export default config;
