import { test, expect } from '@playwright/test'

test('Work and Recruiter are one action away, including at narrow widths', async ({
  page,
  isMobile,
}) => {
  if (isMobile) await page.setViewportSize({ width: 320, height: 680 })
  await page.goto('/#experience')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  for (const target of ['/work', '/recruiter']) {
    const link = nav.locator('a[href="' + target + '"]')
    await expect(link).toBeInViewport({ ratio: 1 })
    await expect(link).toBeVisible()
  }
  await expect(page.locator('#experience .career-link')).toHaveAttribute('href', '/recruiter')
  await nav.getByRole('link', { name: 'Recruiter view' }).press('Enter')
  await expect(page).toHaveURL(/\/recruiter$/)
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.locator('.recruiter')).toBeVisible()
  await nav.getByRole('link', { name: 'Work', exact: true }).click()
  await expect(page).toHaveURL(/\/work$/)
})
test('production withholds private review records and unavailable PDF; approved contact shows', async ({
  page,
  request,
}) => {
  const response = await page.goto('/recruiter')
  expect(await response!.text()).not.toMatch(
    /Private draft|End date pending|draft project concepts|Software Engineer · Product Builder/,
  )
  await expect(page.locator('canvas, .skill-index, [download], .project-summaries')).toHaveCount(0)
  // Owner-approved current role and contact are published (2026-12-18).
  await expect(page.locator('.history')).toContainText('Aptus Business Solutions')
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(1)
  await expect(page.getByText('Résumé download is currently unavailable.')).toBeVisible()
  const pdf = await request.get('/recruiter/resume')
  expect(pdf.status()).toBe(404)
  expect(pdf.headers()['content-type']).not.toContain('application/pdf')
  await expect(page.getByRole('link', { name: 'View selected work' })).toHaveAttribute(
    'href',
    '/work',
  )
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow')
})
test('keyboard, print and no-script profile do not need the scene', async ({
  page,
  browser,
  baseURL,
}) => {
  await page.goto('/recruiter')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
  await page
    .getByRole('navigation', { name: 'Profile sections' })
    .getByRole('link', { name: 'Contact' })
    .press('Enter')
  await expect(page.locator('#contact-heading')).toBeInViewport()
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.site-header')).toBeHidden()
  await expect(page.locator('.print-profile')).toBeHidden()
  await expect(page.locator('h1')).toBeVisible()
  const plain = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  })
  try {
    await plain.goto('/recruiter')
    await expect(plain.locator('.print-profile')).toBeHidden()
    await expect(plain.locator('h1')).toHaveText('Omar Salauddin')
    await plain.getByRole('link', { name: 'View selected work' }).click()
    await expect(plain).toHaveURL(/\/work$/)
  } finally {
    await plain.close()
  }
})
