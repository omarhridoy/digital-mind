import { test, expect, type Page } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('digital-mind.tier', 'low'))
})

const anchors = ['home', 'curiosity', 'experience', 'story', 'purpose', 'work', 'contact']
const ids = [
  'home',
  'curiosity',
  'architect',
  'interruption',
  'reconnection',
  'creations',
  'becoming',
]

// 09B.2 dwell shaping: shader chapter uniform follows the shaped
// progress (dwell at poses, travel between), not raw scroll position.
const shaped = (position: number) => {
  const index = Math.min(5, Math.floor(position))
  const p = Math.min(1, Math.max(0, position - index))
  return index + (p - (Math.sin(p * Math.PI * 2) / (Math.PI * 2)) * 0.62)
}

async function frame(page: Page, position: number) {
  await expect
    .poll(() =>
      page.evaluate(() => {
        const value = document.querySelector('canvas')?.dataset.chapterProgress
        return value === undefined ? -1 : Number(value)
      }),
    )
    .toBeCloseTo(shaped(position), 2)
  if (Number.isInteger(position)) {
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-chapter', ids[position])
    await expect(page.locator('.chapter-menu [aria-current=location]')).toHaveAttribute(
      'href',
      '#' + anchors[position],
    )
    await expect(page.locator('#' + anchors[position] + ' :is(h1,h2)')).toBeInViewport({ ratio: 1 })
  }
}

async function traverse(page: Page) {
  await page.goto('/')
  await expect(page.locator('[data-live=true] canvas')).toHaveCount(1, { timeout: 15000 })
  const original = await page.locator('canvas').elementHandle()
  const offsets = await page
    .locator('.journey > section')
    .evaluateAll((sections) =>
      sections.map((s) => s.getBoundingClientRect().top - sections[0].getBoundingClientRect().top),
    )
  expect(offsets.length).toBe(7)
  for (let i = 0; i <= 24; i++) {
    const position = 6 - Math.abs(i - 12) / 2
    const y = (offsets[Math.floor(position)] + offsets[Math.ceil(position)]) / 2
    await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y)
    await frame(page, position)
    if (position > 1 && position % 1 === 0.5 && (page.viewportSize()?.width ?? 0) <= 390) {
      // A transition should show part of the moving form clear of the departing text.
      const canvas = await page.locator('canvas').boundingBox()
      const text = await page
        .locator('.chapter-copy')
        .nth(Math.floor(position) - 1)
        .boundingBox()
      expect(canvas!.y + canvas!.height - text!.y - text!.height).toBeGreaterThan(150)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(await original!.evaluate((el) => el === document.querySelector('canvas'))).toBe(true)
  }
  await expect(page.locator('.concept-links')).toHaveCount(0)
}

test('one canvas carries every chapter and midpoint forward and back', async ({ page }) => {
  // 25 scroll positions against a live shader; software rendering in
  // parallel workers needs more than the default 30s.
  test.setTimeout(90_000)
  await traverse(page)
})

test('360px journey supports touch gestures and direct navigation', async ({ page, isMobile }) => {
  test.setTimeout(90_000)
  test.skip(!isMobile, 'Use the touch-enabled viewport')
  await page.setViewportSize({ width: 360, height: 800 })
  await traverse(page)
  const cdp = await page.context().newCDPSession(page)
  // The first tap during an inertial fling only stops the browser's momentum.
  await page.evaluate(() =>
    document.addEventListener('scrollend', () => (document.body.dataset.swipe = 'done'), {
      once: true,
    }),
  )
  for (const y of [650, 550, 450, 350, 250, 150]) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: y === 650 ? 'touchStart' : 'touchMove',
      touchPoints: [{ x: 190, y }],
    })
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect(page.locator('body')).toHaveAttribute('data-swipe', 'done')
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100)
  await page.locator('.chapter-menu summary').tap()
  await page.locator('.chapter-menu a[href="#work"]').tap()
  await frame(page, 5)
})

test('deep links, chapter menu, Escape and history select the right scene', async ({ page }) => {
  await page.goto('/#interruption')
  await expect(page.locator('[data-live=true] canvas')).toHaveCount(1, { timeout: 15000 })
  await frame(page, 3)
  const summary = page.locator('.chapter-menu summary')
  await summary.press('Enter')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Escape')
  await expect(summary).toBeFocused()
  for (const i of [6, 1, 4]) {
    await summary.press('Enter')
    await page.locator('.chapter-menu a').nth(i).press('Enter')
    await expect(page.locator('.chapter-menu')).not.toHaveAttribute('open', '')
    await expect(page).toHaveURL(new RegExp('#' + anchors[i] + '$'))
    await frame(page, i)
  }
  await page.goBack()
  await frame(page, 1)
  await page.goForward()
  await frame(page, 4)
})

test('loss mid-journey leaves seven readable sections and decoded artwork', async ({ page }) => {
  await page.goto('/#purpose')
  await expect(page.locator('[data-live=true] canvas')).toHaveCount(1, { timeout: 15000 })
  await frame(page, 4)
  await page
    .locator('canvas')
    .evaluate((canvas: HTMLCanvasElement) =>
      canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext(),
    )
  await expect(page.locator('[data-mode=unavailable]')).toHaveCount(1)
  await expect(page.locator('canvas')).toHaveCount(0)
  for (const i of [4, 5, 6, 0, 1, 2, 3]) {
    await page.locator('.chapter-menu summary').click()
    await page.locator('.chapter-menu a').nth(i).click()
    const section = page.locator('#' + anchors[i])
    await expect(section.locator('h1,h2')).toBeInViewport({ ratio: 1 })
    await expect(section.locator('img')).toHaveCSS('opacity', '1')
    await section.locator('img').evaluate((img: HTMLImageElement) => img.decode())
  }
})
