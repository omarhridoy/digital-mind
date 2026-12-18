import { expect, test } from '@playwright/test'

test('the release hold covers documents and crawler policy', async ({ request, page }) => {
  const robots = await request.get('/robots.txt')
  expect(robots.ok()).toBe(true)
  expect(await robots.text()).toContain('Disallow: /')
  expect((await request.get('/sitemap.xml')).status()).toBe(404)

  const response = await page.goto('/mind?view=list')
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

test('keyboard search and clearing a selection keep focus in Mind', async ({ page }) => {
  await page.goto('/mind?view=list')
  const input = page.getByRole('searchbox')
  await input.fill('Curiosity')
  await input.press('Enter')
  await expect(page).toHaveURL(/q=Curiosity/)
  await expect(input).toBeFocused()
  await page.locator('.mind-list').getByRole('link', { name: 'Curiosity' }).press('Enter')
  const detail = page.locator('.mind-detail')
  await expect(detail.getByRole('heading', { name: 'Curiosity' })).toBeFocused()
  await detail.getByRole('link', { name: 'Clear selection' }).press('Enter')
  await expect(detail.getByRole('heading', { name: 'Follow a connection.' })).toBeFocused()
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
