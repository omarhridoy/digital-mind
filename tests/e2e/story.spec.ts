import { expect, test } from '@playwright/test'

test('both narrative anchors and work bypass survive with static artwork', async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#story')
  await expect(page.getByRole('heading', { name: 'Interruption', exact: true })).toBeInViewport()
  const story = page.locator('#story')
  const purpose = page.locator('#purpose')
  await expect(story.getByRole('heading')).toBeVisible()
  await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'reduced')
  await expect(page.locator('canvas')).toHaveCount(0)
  const next = story.getByRole('link', { name: 'Reconnection' })
  if (isMobile) await next.tap()
  else await next.press('Enter')
  await expect(page).toHaveURL(/#purpose$/)
  await expect(purpose.getByRole('heading')).toBeInViewport()
  await page.goBack()
  await expect(page).toHaveURL(/#story$/)
  const skip = story.getByRole('link', { name: 'Skip to work' })
  if (isMobile) await skip.tap()
  else await skip.press('Enter')
  await expect(page).toHaveURL(/#work$/)
  await expect(page.locator('#work')).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Creations' })).toBeInViewport()
})

test('production withholds the private story, gallery and project bridge', async ({
  page,
  request,
}) => {
  await page.goto('/#purpose')
  await expect(page.locator('#purpose h2')).toHaveText('Reconnection')
  await expect(page.locator('.story-editorial, .memory-gallery, .story-bridge')).toHaveCount(0)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  for (const route of ['/story', '/private/planning/story-review.json', '/work/alongside']) {
    expect((await request.get(route)).status()).toBe(404)
  }
})
