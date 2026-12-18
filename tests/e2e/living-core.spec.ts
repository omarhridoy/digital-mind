import { expect, test, type Page } from '@playwright/test'

const rail = '.scene-rail'
async function live(page: Page) {
  await expect(page.locator(rail)).toHaveAttribute('data-live', 'true', { timeout: 15000 })
  await expect(page.locator('canvas')).toHaveCount(1)
}
async function still(page: Page) {
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.locator('.still-frame').first().locator('img')).toHaveCSS('opacity', '1')
  await expect
    .poll(() =>
      page
        .locator('.hero-art')
        .first()
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0)
  await expect(page.getByRole('link', { name: 'Explore the work' })).toHaveAttribute(
    'href',
    '/work',
  )
}

// Read the value used by the actual shader, so scrolling HTML alone cannot pass.
function signal(page: Page) {
  return page.evaluate(() => {
    const gl = document.querySelector('canvas')?.getContext('webgl2')
    if (!gl) return null
    const program = gl.getParameter(gl.CURRENT_PROGRAM)
    const location = program && gl.getUniformLocation(program, 'signal')
    return location && gl.getUniform(program, location)
  })
}

test('native scroll drives the shader in both directions and supports history', async ({
  page,
}) => {
  await page.goto('/')
  await live(page)
  await expect.poll(() => signal(page)).toBeCloseTo(0.18, 2)
  await page.evaluate(() =>
    scrollTo({ top: document.getElementById('home')!.offsetHeight / 2, behavior: 'instant' }),
  )
  await expect.poll(() => signal(page)).toBeCloseTo(0.59, 2)
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(() => signal(page)).toBeCloseTo(0.18, 2)
  await page.getByRole('link', { name: 'Scroll to explore' }).click()
  await expect(page).toHaveURL(/#curiosity$/)
  await expect.poll(() => signal(page)).toBeCloseTo(1, 2)
  await expect(page.getByRole('heading', { name: 'Curiosity', exact: true })).toBeInViewport()
  await page.goBack()
  await expect(page).toHaveURL(/\/$/)
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(() => signal(page)).toBeCloseTo(0.18, 2)
  await page.goForward()
  await expect.poll(() => signal(page)).toBeCloseTo(1, 2)
})

test('direct chapter entry, resize and repeated navigation keep one homepage canvas', async ({
  page,
}) => {
  await page.goto('/#curiosity')
  await live(page)
  await expect.poll(() => signal(page)).toBeCloseTo(1, 2)
  await page.setViewportSize({ width: 360, height: 800 })
  await page.evaluate(() =>
    document.getElementById('curiosity')!.scrollIntoView({ behavior: 'instant' }),
  )
  await expect.poll(() => signal(page)).toBeCloseTo(1, 2)
  await expect
    .poll(async () => {
      const canvas = await page.locator('canvas').boundingBox()
      const title = await page.locator('#curiosity-title').boundingBox()
      return canvas && title && canvas.y + canvas.height < title.y
    })
    .toBe(true)
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(() => signal(page)).toBeCloseTo(0.18, 2)
  await expect(page.locator('.hero-actions')).toBeInViewport({ ratio: 1 })
  await expect(page.locator('canvas')).toBeInViewport({ ratio: 0.99 })
  for (let n = 0; n < 2; n++) {
    await page.getByRole('link', { name: 'Explore the work' }).click()
    await expect(page).toHaveURL(/\/work$/)
    await expect(page.locator('canvas')).toHaveCount(0)
    await page.locator('.brand').click()
    await live(page)
  }
})

test('motion is keyboard accessible, persists and honors changes to reduced motion', async ({
  page,
}) => {
  await page.goto('/')
  await live(page)
  const button = page.getByRole('button', { name: 'Pause motion' })
  await button.focus()
  await button.press('Space')
  await expect(page.getByRole('button', { name: 'Play motion' })).toBeFocused()
  await still(page)
  await page.reload()
  await expect(page.locator(rail)).toHaveAttribute('data-mode', 'static')
  await still(page)
  await page.getByRole('button', { name: 'Play motion' }).press('Enter')
  await live(page)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator(rail)).toHaveAttribute('data-mode', 'reduced')
  await still(page)
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
})

test('reduced motion skips WebGL and keeps focus, chapter and recruiter access', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator(rail)).toHaveAttribute('data-mode', 'reduced')
  await still(page)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
  await page.getByRole('link', { name: 'Scroll to explore' }).click()
  await expect(page.locator('.still-detail img')).toBeInViewport()
  await page.getByRole('link', { name: 'Continue to work' }).click()
  await expect(page.locator('#selected-work')).toBeInViewport()
  await page.locator('.site-footer a').click()
  await expect(page).toHaveURL(/\/recruiter$/)
  await expect(page.locator('canvas')).toHaveCount(0)
})

test('leaving the journey stops the shader clock and returning restarts it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 620 })
  await page.goto('/')
  await live(page)
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await expect(page.locator(rail)).toHaveAttribute('data-active', 'false')
  const readClock = () =>
    page.evaluate(() => {
      const gl = document.querySelector('canvas')!.getContext('webgl2')!
      const program = gl.getParameter(gl.CURRENT_PROGRAM)
      return gl.getUniform(program, gl.getUniformLocation(program, 'clockTime')!)
    })
  const time = await readClock()
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  )
  expect(await readClock()).toBe(time)
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(readClock).toBeGreaterThan(time)
})

test('a real WebGL context loss restores the poster and preserves navigation', async ({ page }) => {
  await page.goto('/')
  await live(page)
  await page.locator('canvas').evaluate((canvas: HTMLCanvasElement) => {
    canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext()
  })
  await expect(page.locator(rail)).toHaveAttribute('data-mode', 'unavailable')
  await still(page)
  await page.getByRole('link', { name: 'Enter the mind' }).click()
  await expect(page).toHaveURL(/\/mind$/)
  await page.goBack()
  await live(page)
})

test('missing WebGL is contained inside the visual boundary', async ({ page }) => {
  await page.addInitScript(() => {
    const proto = HTMLCanvasElement.prototype
    proto.getContext = new Proxy(proto.getContext, {
      apply(target, canvas, args) {
        return args[0].includes('webgl') ? null : Reflect.apply(target, canvas, args)
      },
    })
  })
  await page.goto('/')
  await expect(page.locator(rail)).toHaveAttribute('data-mode', 'unavailable')
  await still(page)
})

test('HTML without JavaScript retains the heading, artwork and links', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  })
  try {
    await page.goto('/')
    await still(page)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('main')).toHaveCount(1)
    await page.getByRole('link', { name: 'Scroll to explore' }).click()
    await expect(page.locator('#curiosity-title')).toBeInViewport()
    await page.getByRole('link', { name: 'Explore the work' }).click()
    await expect(page).toHaveURL(/\/work$/)
  } finally {
    await page.close()
  }
})
