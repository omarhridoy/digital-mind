import { expect, test } from '@playwright/test'

test('the release hold covers documents and crawler policy', async ({ request, page }) => {
  const robots = await request.get('/robots.txt')
  expect(robots.ok()).toBe(true)
  expect(await robots.text()).toContain('Disallow: /')
  expect((await request.get('/sitemap.xml')).status()).toBe(404)

  const response = await page.goto('/mind')
  expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow')
  expect(response?.headers()['x-content-type-options']).toBe('nosniff')
  expect(response?.headers()['content-security-policy']).toContain("frame-ancestors 'none'")
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow')
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'Explore My Mind | The Digital Mind',
  )
  const social = await request.get('/images/living-core-social.jpg')
  expect(social.headers()['content-type']).toContain('image/jpeg')
  expect(social.ok()).toBe(true)
  await page.goto('/')
  await expect(page).toHaveTitle('The Digital Mind')
})

test('keyboard node navigation keeps focus in Mind', async ({ page }) => {
  await page.goto('/mind#mind-index')
  const link = page.locator('#mind-index').getByRole('link', { name: /Curiosity/ })
  await link.focus()
  await link.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Curiosity' })).toBeVisible()
  await page.getByRole('link', { name: /Back to Values/ }).press('Enter')
  await expect(page).toHaveURL(/\/mind#mind-values$/)
})

test('mobile navigation closes on Escape and returns focus', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The disclosure is only visible on narrow screens')
  await page.goto('/work')
  const menu = page.locator('.mobile-menu')
  const summary = menu.locator('summary')
  await summary.press('Enter')
  const mind = menu.getByRole('link', { name: 'Mind', exact: true })
  await expect(mind).toBeVisible()
  await mind.press('Escape')
  await expect(mind).toBeHidden()
  await expect(summary).toBeFocused()
})

test('a missing first-view poster does not block content or the live renderer', async ({
  page,
}) => {
  await page.route(/\/images\/living-core(?:-\d+)?\.webp$/, (route) => route.abort())
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Explore the work' })).toBeVisible()
  await expect(page.locator('.scene-rail')).toHaveAttribute('data-live', 'true', {
    timeout: 20_000,
  })
})

test('mind progress links keep names and usable targets at every width', async ({ page }) => {
  await page.goto('/mind')
  const progress = page.getByRole('navigation', { name: 'Mind journey' })
  for (const name of ['The whole mind', 'Knowledge', 'Experience', 'Every node']) {
    const link = progress.getByRole('link', { name, exact: true })
    await expect(link).toBeVisible()
    const box = await link.boundingBox()
    expect(box?.height).toBeGreaterThanOrEqual(24)
    expect(box?.width).toBeGreaterThanOrEqual(24)
  }
  // The Ask prototype stays out of the production page entirely.
  await expect(page.getByLabel('Ask a question about Omar’s work')).toHaveCount(0)
})
