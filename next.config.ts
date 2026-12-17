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
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
