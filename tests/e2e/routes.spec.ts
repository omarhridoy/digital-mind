import { expect, test } from '@playwright/test'

function screenshotName(testInfo: { project: { name: string } }, route: string): string {
  const size = testInfo.project.name === 'Desktop Chrome' ? 'desktop' : 'mobile-390x844'
  return `test-results/routes/${route}-${size}.png`
}

async function expectNoHorizontalOverflow(page: import('@playwright/test').Page) {
  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth)
}

test('home shows the approved headline, static artwork, and route links', async ({
  page,
}, testInfo) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'I build with curiosity. I rebuild with purpose.',
    }),
  ).toBeVisible()
  await expect(page.getByRole('img', { name: /asymmetric living network/i })).toBeVisible()
  await expect(page.locator('.brand')).toHaveAccessibleName('OM The Digital Mind')
  await expect(page.getByRole('link', { name: /Explore the work/ })).toHaveAttribute(
    'href',
    '/work',
  )
  await expect(page.getByRole('link', { name: /Enter the mind/ })).toHaveAttribute('href', '/mind')
  await expect(page.getByText('Software Engineer · Product Builder')).toHaveCount(0)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'The Digital Mind',
  )
  await expectNoHorizontalOverflow(page)

  const artwork = await page.locator('.scene-stage .hero-art-wrap').boundingBox()
  expect(artwork).not.toBeNull()
  if (page.viewportSize()?.width && page.viewportSize()!.width <= 390) {
    expect(artwork!.y + artwork!.height).toBeLessThanOrEqual(page.viewportSize()!.height)
  }

  await page.screenshot({ path: screenshotName(testInfo, 'home'), fullPage: true })
})

test('work has an honest empty public state when no project is approved', async ({
  page,
}, testInfo) => {
  await page.goto('/work')

  await expect(
    page.getByRole('heading', { level: 1, name: 'Ideas with a human point of view.' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Project details are held for review.' }),
  ).toBeVisible()
  await expect(
    page.getByText('There are no project claims or case studies in this production build.'),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: /Open recruiter view/ })).toHaveAttribute(
    'href',
    '/recruiter',
  )
  await expectNoHorizontalOverflow(page)
  await page.screenshot({ path: screenshotName(testInfo, 'work'), fullPage: true })
})

test('mind is directly accessible with linked HTML details', async ({ page }, testInfo) => {
  await page.goto('/mind?view=list&node=curiosity')
  await expect(page.getByRole('heading', { level: 1, name: 'Explore My Mind.' })).toBeVisible()
  await expect(page.locator('.mind-detail h2')).toHaveText('Curiosity')
  await expect(page.getByRole('link', { name: 'Read the chapter' })).toHaveAttribute(
    'href',
    '/#curiosity',
  )
  await expect(page.getByRole('navigation', { name: 'Filter by domain' })).toBeVisible()
  await expectNoHorizontalOverflow(page)
  await page.screenshot({ path: screenshotName(testInfo, 'mind'), fullPage: true })
})

test('recruiter route links to work without unpublished personal details', async ({
  page,
}, testInfo) => {
  await page.goto('/recruiter')

  await expect(page.getByRole('heading', { level: 1, name: 'Omar Salauddin' })).toBeVisible()
  await expect(page.getByRole('link', { name: /View selected work/ })).toHaveAttribute(
    'href',
    '/work',
  )
  await expect(page.getByText('Software Engineer · Product Builder')).toHaveCount(0)
  await expectNoHorizontalOverflow(page)
  await page.screenshot({ path: screenshotName(testInfo, 'recruiter'), fullPage: true })
})

test('unapproved case study slugs are not served by the production build', async ({ page }) => {
  const response = await page.goto('/work/alongside')

  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'That path is not in the map.' })).toBeVisible()
})

test('mobile menu opens with the keyboard', async ({ page }) => {
  test.skip(
    (page.viewportSize()?.width ?? 1440) > 760,
    'The mobile navigation is the narrow-layout version.',
  )
  await page.goto('/')

  const menu = page.locator('.mobile-menu')
  const summary = menu.locator('summary')
  await summary.focus()
  await summary.press('Enter')
  await expect(menu).toHaveAttribute('open', '')
  await expect(menu.getByRole('link', { name: 'Recruiter view' })).toBeVisible()
})
