import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import { withSentryConfig } from '@sentry/nextjs';
import path from 'node:path';
import { OPTIMIZED_REMOTE_HOSTS } from './lib/images/optimizedHosts';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // TASK-0592: the data cache (unstable_cache) lives outside the build folder (~/dk-next-cache) so a Hostinger
  // deploy (new hbuilds/versions/<n>/) no longer starts with an empty cache. Production only; falls back to the
  // standard cache by itself if the folder is not writable. See lib/cache/next-cache-handler.cjs.
  ...(process.env.NODE_ENV === 'production'
    ? { cacheHandler: path.join(process.cwd(), 'lib/cache/next-cache-handler.cjs') }
    : {}),
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    trustHostHeader: true,
    webpackMemoryOptimizations: true,
    preloadEntriesOnStart: false,
    // TASK-0463: Hostinger build — loader-lər ayrıca Node prosesində yox, worker thread-də (proses limiti)
    turbopackPluginRuntimeStrategy: 'workerThreads',
    cpus: 2,
  },
  productionBrowserSourceMaps: false,
  serverExternalPackages: ['nodemailer'],
  images: {
    // Cache resized external images for a day so the optimizer is not re-hit per request.
    minimumCacheTTL: 86400,
    // TASK-0552 (owner approved 2026-11-01): explicit allowlist only. The previous `hostname: '**'`
    // (TASK-0516) turned /_next/image into an open resize proxy for any https image. RSS news
    // covers now render `unoptimized` (see lib/images/optimizedHosts.ts → canOptimizeImage).
    remotePatterns: OPTIMIZED_REMOTE_HOSTS.map((hostname) => ({ protocol: 'https' as const, hostname })),
    formats: ['image/avif', 'image/webp'],
  },
  allowedDevOrigins: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://172.24.112.1:3000",
    "http://192.168.100.67:3000",
  ],
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "img-src 'self' data: blob: https:",
              "media-src 'self' blob: https:",
              "font-src 'self' data:",
              "style-src 'self' 'unsafe-inline'",
              // TASK-0551: Cloudflare Web Analytics beacon (its report goes to cloudflareinsights.com, covered by connect-src https:).
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://mc.yandex.ru https://mc.yandex.com https://static.cloudflareinsights.com",
              "connect-src 'self' https: https://mc.yandex.ru https://mc.yandex.com https://mc.webvisor.org https://*.sentry.io",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default withSentryConfig(withNextIntl(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  silent: !process.env.CI,
  disableSourceMapUpload: !process.env.SENTRY_AUTH_TOKEN,
  tunnelRoute: '/api/monitoring',
  disableLogger: true,
  autoInstrumentServerFunctions: true,
  autoInstrumentMiddleware: true,
  autoInstrumentAppDirectory: true,
});
