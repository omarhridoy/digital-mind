import { expect, test } from '@playwright/test'

const flagship = [
  ['alongside', 'Alongside'],
  ['rupo', 'Rupo'],
  ['territory', 'Territory'],
] as const
const review =
  process.env.DIGITAL_MIND_E2E_PREVIEW === '1' || process.env.DIGITAL_MIND_E2E_MIND === '1'

test('production withholds all private cases, registers and data files', async ({ request }) => {
  test.skip(review, 'Production-only assertion')
  for (const path of [
    ...flagship.map(([slug]) => `/work/${slug}`),
    '/private/planning/project-review.json',
    '/private/phase-07-review/index.html',
  ]) {
    expect((await request.get(path)).status()).toBe(404)
  }
  for (const path of ['/', '/work', '/recruiter', '/mind']) {
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    expect(await response.text()).not.toMatch(
      /Private case study draft|\/work\/(alongside|rupo|territory)/,
    )
  }
})

test.describe('local case studies', () => {
  test.skip(!review, 'Requires the loopback project review server')

  test('standalone Work exposes three cases and history keeps direct navigation usable', async ({
    page,
  }) => {
    await page.goto('/work')
    const main = page.getByRole('main')
    await expect(main.getByRole('heading', { level: 1 })).toHaveText('Selected work')
    for (const [slug, name] of flagship) {
      await main.getByRole('link', { name: `Read case study for ${name}` }).click()
      await expect(page).toHaveURL(new RegExp(`/work/${slug}$`))
      await expect(main.getByRole('heading', { level: 1 })).toHaveText(name)
      await page.goBack()
      await expect(main.getByRole('heading', { level: 1 })).toHaveText('Selected work')
      await page.goForward()
      await expect(main.getByRole('heading', { level: 1 })).toHaveText(name)
      await page.goBack()
    }
    expect((await page.goto('/work/unknown-project'))?.status()).toBe(404)
  })

  test('case studies have HTML diagrams and illustrative fallbacks with JavaScript disabled', async ({
    browser,
    baseURL,
    isMobile,
  }) => {
    const context = await browser.newContext({
      baseURL,
      javaScriptEnabled: false,
      hasTouch: isMobile,
      isMobile,
      viewport: { width: isMobile ? 390 : 1440, height: 900 },
    })
    try {
      const page = await context.newPage()
      for (const [slug, name] of flagship) {
        expect((await page.goto(`/work/${slug}`))?.status()).toBe(200)
        await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
        const diagram = page.locator('#architecture')
        await expect(diagram.getByRole('figure')).toHaveCount(1)
        expect(await diagram.ariaSnapshot()).toMatch(
          /heading "Engineering architecture"[\s\S]+listitem:[\s\S]+Code verified/,
        )
        await expect(diagram.getByText(/Receives/).first()).toBeVisible()
        await expect(page.getByText('Illustrative preview')).toBeVisible()
        await expect(page.locator('.case-preview img, canvas, .case-evidence')).toHaveCount(0)
        const disclosure = page.locator('summary').filter({ hasText: 'What comes next' })
        if (isMobile) await disclosure.tap()
        else {
          await disclosure.focus()
          await page.keyboard.press('Enter')
        }
        await expect(disclosure.locator('..')).toHaveAttribute('open', '')
      }
    } finally {
      await context.close()
    }
  })

  test('recruiter links open individual cases with a direct return to the profile', async ({
    page,
  }) => {
    await page.goto('/recruiter')
    const sections = page.locator('#projects')
    for (const [slug, name] of flagship) {
      await sections.getByRole('link', { name, exact: false }).click()
      await expect(page).toHaveURL(new RegExp(`/work/${slug}$`))
      await page
        .getByRole('navigation', { name: 'Work navigation' })
        .getByRole('link', { name: /Recruiter view/ })
        .click()
      await expect(page).toHaveURL(/\/recruiter$/)
    }
  })

  test('Creations links remain actionable with reduced motion and unavailable WebGL', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#work')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'reduced')
    const featured = page.getByRole('list', { name: 'Featured projects' })
    await expect(featured.getByRole('link')).toHaveCount(3)
    const alongside = featured.getByRole('link', { name: /Alongside/ })
    await alongside.press('Tab')
    await page.keyboard.press('Shift+Tab')
    await expect(alongside).toBeFocused()
    expect(await alongside.evaluate((link) => getComputedStyle(link).outlineStyle)).not.toBe('none')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/work\/alongside$/)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null
    })
    let blocked = 0
    await page.route('**/_next/image?**', (route) => {
      if (new URL(route.request().url()).searchParams.get('url') === '/images/creations.webp') {
        blocked++
        return route.abort()
      }
      return route.continue()
    })
    await page.goto('/#work')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'unavailable')
    await expect.poll(() => blocked).toBeGreaterThan(0)
    await featured.getByRole('link', { name: /Territory/ }).click()
    await expect(page).toHaveURL(/\/work\/territory$/)
  })

  test('Reconnection and Creations share one reversible live scene', async ({ page }) => {
    await page.goto('/#purpose')
    const scene = page.locator('.scene-rail')
    await expect(scene).toHaveAttribute('data-live', 'true', { timeout: 15000 })
    await expect(scene).toHaveAttribute('data-chapter', 'reconnection')
    const original = await scene.locator('canvas').elementHandle()
    await page.locator('#purpose .chapter-actions a[href="#work"]').click()
    await expect(scene).toHaveAttribute('data-chapter', 'creations')
    await expect(page.getByRole('list', { name: 'Featured projects' })).toBeInViewport()
    await page.goBack()
    await expect(scene).toHaveAttribute('data-chapter', 'reconnection')
    expect(await original?.evaluate((canvas) => canvas === document.querySelector('canvas'))).toBe(
      true,
    )
    await expect(page.locator('canvas')).toHaveCount(1)
  })
})
