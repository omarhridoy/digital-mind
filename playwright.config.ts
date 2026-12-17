import { defineConfig } from '@playwright/test'

const projectReview = process.env.DIGITAL_MIND_E2E_PREVIEW === '1'
const mindReview = process.env.DIGITAL_MIND_E2E_MIND === '1'
const port = mindReview
  ? '4189'
  : projectReview
    ? '4188'
    : (process.env.DIGITAL_MIND_E2E_PORT ?? '4173')
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: mindReview
    ? './private/test-results-mind-review'
    : projectReview
      ? './private/test-results-project-review'
      : './test-results',
  fullyParallel: true,
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Desktop Chrome',
      use: {
        browserName: 'chromium',
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'Mobile Chrome 390x844',
      use: {
        browserName: 'chromium',
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: mindReview
      ? 'node scripts/review-projects.mjs --mind'
      : projectReview
        ? 'node scripts/review-projects.mjs'
        : `npm run start -- --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
