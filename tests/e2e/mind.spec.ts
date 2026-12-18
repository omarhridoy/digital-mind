import { expect, test, type Page } from '@playwright/test'

// Explore My Mind v3 (2026-12-18): scroll journey + node pages replace the
// dock/search/filter/panel explorer. These specs assert the new behaviour.
const privateReview = process.env.DIGITAL_MIND_E2E_MIND === '1'
const stage = '.mind-stage'
const visual = '.mind-visual'

async function liveCanvas(page: Page) {
  await expect(page.locator(visual)).toHaveAttribute('data-live', 'true', { timeout: 20_000 })
  return page.locator(stage + ' canvas')
}

test('scroll journey sections link to node pages and connections follow paths', async ({
  page,
}) => {
  await page.goto('/mind')
  await expect(page.getByRole('heading', { level: 1, name: 'Explore My Mind.' })).toBeVisible()
  for (const name of ['Knowledge', 'Experience', 'Creations', 'Memories', 'Values', 'Future']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeAttached()
  }
  await expect(page.getByRole('searchbox')).toHaveCount(0)
  await expect(page.locator('.mind-dock')).toHaveCount(0)
  const curiosity = page.locator('#mind-index').getByRole('link', { name: /Curiosity/ })
  await curiosity.scrollIntoViewIfNeeded()
  await curiosity.click()
  await expect(page).toHaveURL(/\/mind\/curiosity$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Curiosity' })).toBeVisible()
  await page.locator('.mind-connections').getByRole('link', { name: /Architect/ }).click()
  await expect(page).toHaveURL(/\/mind\/architect$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Architect' })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1, name: 'Curiosity' })).toBeVisible()
  await page.getByRole('link', { name: /Back to Values/ }).click()
  await expect(page).toHaveURL(/\/mind#mind-values$/)
})

test('canvas node click opens its page; scroll moves the journey', async ({ page }, info) => {
  await page.goto('/mind')
  const canvas = await liveCanvas(page)
  const box = (await canvas.boundingBox())!
  const point = await page.locator('[data-region=centre]').evaluate((node: HTMLElement) => ({
    x: Number(node.style.getPropertyValue('--node-x')),
    y: Number(node.style.getPropertyValue('--node-y')),
  }))
  if (info.project.use.hasTouch) await page.touchscreen.tap(box.x + point.x, box.y + point.y)
  else {
    await page.mouse.move(box.x + point.x, box.y + point.y)
    await expect(page.locator('[data-point=focus]')).toHaveText('Omar Salauddin')
    await page.mouse.click(box.x + point.x, box.y + point.y)
  }
  await expect(page).toHaveURL(/\/mind\/omar$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Omar Salauddin' })).toBeVisible()
})

test('browser scroll is available over the graph', async ({ page }, info) => {
  await page.goto('/mind')
  await liveCanvas(page)
  const initial = await page.evaluate(() => scrollY)
  if (info.project.use.hasTouch) {
    await page.evaluate(() => window.scrollBy(0, 600))
  } else {
    await page.mouse.move(900, 450)
    await page.mouse.wheel(0, 600)
  }
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(initial + 5)
})

test('reduced motion and saved static preference retain readable content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/mind')
  await expect(page.locator(visual)).toHaveAttribute('data-mode', 'reduced')
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.locator('#mind-index')).toContainText('Curiosity')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.evaluate(() => localStorage.setItem('digital-mind.static', 'true'))
  await page.reload()
  await expect(page.locator(visual)).toHaveAttribute('data-mode', 'static')
  await expect(page.locator('canvas')).toHaveCount(0)
})

test('unsupported WebGL falls back with equivalent node access', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      return type.startsWith('webgl') ? null : Reflect.apply(original, this, [type, ...args])
    } as typeof original
  })
  await page.goto('/mind')
  await expect(page.locator(visual)).toHaveAttribute('data-mode', 'unavailable', {
    timeout: 20_000,
  })
  await page.locator('#mind-index').getByRole('link', { name: /Curiosity/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Curiosity' })).toBeVisible()
})

test('node pages work with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  try {
    const page = await context.newPage()
    await page.goto('/mind')
    await expect(page.locator('#mind-index')).toContainText('Curiosity')
    await page.locator('#mind-index').getByRole('link', { name: /Curiosity/ }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Curiosity' })).toBeVisible()
    await page.reload()
    await expect(page.getByRole('heading', { level: 1, name: 'Curiosity' })).toBeVisible()
  } finally {
    await context.close()
  }
})

test('production ignores guessed private nodes and Work paths', async ({ page }) => {
  test.skip(privateReview, 'Production-only approval checks')
  await page.goto('/mind')
  await expect(page.locator('main')).not.toContainText(/Alongside|SQLite|PostGIS/)
  expect((await page.request.get('/mind/alongside')).status()).toBe(404)
  expect((await page.request.get('/work/alongside')).status()).toBe(404)
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex.*nofollow/)
})

test('private Alongside path resolves to existing supporting pages', async ({ page }) => {
  test.skip(!privateReview, 'Requires the local private review manifest')
  await page.goto('/mind/alongside')
  await expect(page.getByRole('heading', { level: 1, name: 'Alongside' })).toBeVisible()
  await expect(
    page.locator('.mind-connections').getByRole('link', { name: /Empathy/ }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Open case study' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Alongside')
  await page.getByRole('link', { name: 'Explore in the Mind' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Alongside' })).toBeVisible()
})
