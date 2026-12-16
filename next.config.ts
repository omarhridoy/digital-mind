import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV === 'development' && process.env.DIGITAL_MIND_REVIEW_FILE
    ? {
        distDir: 'private/next-review',
        typescript: { tsconfigPath: 'private/tsconfig.review.json' },
      }
    : {}),
  devIndicators: false,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
