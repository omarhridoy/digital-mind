import type { NextConfig } from 'next'

const reviewDir = process.env.DIGITAL_MIND_GRAPH_REVIEW_FILE
  ? 'private/next-mind-review'
  : process.env.DIGITAL_MIND_PROJECT_REVIEW_FILE
    ? 'private/next-project-review'
    : process.env.DIGITAL_MIND_STORY_REVIEW_FILE
      ? process.env.DIGITAL_MIND_STORY_REVIEW_FILE.endsWith('story-gallery.json')
        ? 'private/next-story-fixture'
        : 'private/next-story-review'
      : process.env.DIGITAL_MIND_REVIEW_FILE
        ? 'private/next-review'
        : null

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV === 'development' && reviewDir
    ? {
        distDir: reviewDir,
        typescript: { tsconfigPath: 'private/tsconfig.review.json' },
      }
    : {}),
  devIndicators: false,
  agentRules: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          ...(process.env.NODE_ENV === 'production'
            ? [
                {
                  key: 'Content-Security-Policy',
                  value: [
                    "default-src 'self'",
                    "script-src 'self' 'unsafe-inline'",
                    "style-src 'self' 'unsafe-inline'",
                    "img-src 'self' data:",
                    "base-uri 'none'",
                    "object-src 'none'",
                    "frame-ancestors 'none'",
                    "form-action 'self'",
                  ].join('; '),
                },
              ]
            : []),
        ],
      },
    ]
  },
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
