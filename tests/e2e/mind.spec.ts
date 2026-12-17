import { expect, test, type Page } from '@playwright/test'

const privateReview = process.env.DIGITAL_MIND_E2E_MIND === '1'
const stage = '.mind-stage'
const visual = '.mind-visual'
const selected = (page: Page) => page.locator('#mind-detail-title')

async function liveCanvas(page: Page) {
  await expect(page.locator(visual)).toHaveAttribute('data-live', 'true', { timeout: 20_000 })
  return page.locator(stage + ' canvas')
}

async function centre(page: Page) {
  const canvas = await liveCanvas(page)
  await canvas.scrollIntoViewIfNeeded()
  const box = (await canvas.boundingBox())!
  const point = await page.locator('[data-region=centre]').evaluate((node: HTMLElement) => ({
    x: Number(node.style.getPropertyValue('--node-x')),
    y: Number(node.style.getPropertyValue('--node-y')),
  }))
  return { x: point.x + box.x, y: point.y + box.y }
}

test('keyboard search, filter, related navigation, view history and reset', async ({ page }) => {
  await page.goto('/mind?view=list')
  const search = page.getByRole('searchbox')
  await search.fill('CurIOSity')
  await search.press('Enter')
  await expect(page.getByRole('heading', { name: 'Search results' })).toBeVisible()
  await expect(page.locator('.mind-list')).toContainText('Curiosity')
  const curiosity = page.locator('.mind-list').getByRole('link', { name: 'Curiosity', exact: true })
  await curiosity.focus()
  await curiosity.press('Enter')
  await expect(selected(page)).toHaveText('Curiosity')
  await expect(selected(page)).toBeFocused()
  await page.locator('.mind-detail').getByRole('link', { name: 'Architect', exact: true }).click()
  await expect(selected(page)).toHaveText('Architect')
  await expect(page).not.toHaveURL(/q=/)
  await page.getByRole('button', { name: 'Previous view' }).click()
  await expect(selected(page)).toHaveText('Curiosity')
  await page.goForward()
  await expect(selected(page)).toHaveText('Architect')
  await page.reload()
  await expect(selected(page)).toHaveText('Architect')
  await page
    .getByRole('navigation', { name: 'Filter by domain' })
    .getByRole('link', { name: 'Values' })
    .click()
  await expect(selected(page)).toHaveText('Follow a connection.')
  await expect(page.locator('.mind-list-region')).toHaveCount(1)
  await search.fill('nothing-matches-082')
  await search.press('Enter')
  await expect(page.locator('.mind-status')).toContainText('No matching nodes.')
  await page.getByRole('link', { name: 'Clear', exact: true }).click()
  await expect(page.locator('.mind-list')).toContainText('Curiosity')
  await page.getByRole('link', { name: 'Reset exploration' }).click()
  await expect(page).toHaveURL(/\/mind\?view=list$/)
  await expect(search).toBeEmpty()
})

test('canvas selection, orbit, zoom and mode changes share the same node', async ({
  page,
}, info) => {
  await page.goto('/mind')
  const start = await centre(page)
  if (info.project.use.hasTouch) {
    const session = await page.context().newCDPSession(page)
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] })
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ ...start, x: start.x + 48 }],
    })
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await session.detach()
  } else {
    await page.mouse.move(start.x, start.y)
    await expect(page.locator('[data-point=focus]')).toHaveText('Omar Salauddin')
    await page.mouse.down()
    await page.mouse.move(start.x + 65, start.y + 35, { steps: 6 })
    await page.mouse.up()
  }
  await expect.poll(async () => (await centre(page)).x).not.toBeCloseTo(start.x, 0)
  await page.getByRole('button', { name: 'Zoom in' }).click()
  await page.getByRole('button', { name: 'Zoom out' }).click()
  await page.getByRole('button', { name: 'Reset view', exact: true }).click()
  const point = await centre(page)
  if (info.project.use.hasTouch) await page.touchscreen.tap(point.x, point.y)
  else await page.mouse.click(point.x, point.y)
  await expect(selected(page)).toHaveText('Omar Salauddin')
  await expect(page).toHaveURL(/node=omar/)
  await page.getByRole('link', { name: 'List View' }).click()
  await expect(page.locator('.mind-list [aria-current=true]')).toHaveText(/Omar Salauddin/)
  await page.locator('.mind-list').getByRole('link', { name: 'Curiosity', exact: true }).click()
  await page.getByRole('link', { name: 'Graph View' }).click()
  await liveCanvas(page)
  await expect(page.locator('[data-point=focus]')).toHaveText('Curiosity')
  await expect(page.locator(stage)).toHaveAttribute('data-draws', '4')
  await expect(page.locator('.scene-rail')).toHaveCount(0)
})

test('browser scroll is available over the graph', async ({ page }, info) => {
  await page.goto('/mind?node=curiosity')
  const point = await centre(page)
  const initial = await page.evaluate(() => scrollY)
  if (info.project.use.hasTouch) {
    const session = await page.context().newCDPSession(page)
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] })
    for (const amount of [20, 45, 75, 110, 150]) {
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ ...point, y: point.y - amount }],
      })
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await session.detach()
  } else {
    await page.mouse.move(point.x, point.y)
    await page.mouse.wheel(0, 450)
  }
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(initial + 5)
})

test('reduced motion and saved static preference retain the list', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/mind?node=curiosity')
  await expect(page.locator(visual)).toHaveAttribute('data-mode', 'reduced')
  await expect(page.locator('.mind-list')).toBeVisible()
  await expect(selected(page)).toHaveText('Curiosity')
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.evaluate(() => localStorage.setItem('digital-mind.static', 'true'))
  await page.reload()
  await expect(page.locator(visual)).toHaveAttribute('data-mode', 'static')
  await expect(page.locator('canvas')).toHaveCount(0)
})

test('unsupported WebGL falls back with equivalent selection', async ({ page }) => {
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
  await page.locator('.mind-list').getByRole('link', { name: 'Curiosity', exact: true }).click()
  await expect(selected(page)).toHaveText('Curiosity')
})

test('context loss and repeated route transitions keep the HTML available', async ({ page }) => {
  await page.goto('/mind?node=curiosity')
  const canvas = await liveCanvas(page)
  await canvas.evaluate((element: HTMLCanvasElement) => {
    const lose = element.getContext('webgl2')?.getExtension('WEBGL_lose_context')
    if (!lose) throw new Error('WEBGL_lose_context is required for this scenario')
    lose.loseContext()
  })
  await expect(page.locator(visual)).toHaveAttribute('data-mode', 'unavailable')
  await expect(selected(page)).toHaveText('Curiosity')
  for (const route of ['/work', '/recruiter']) {
    const target = route === '/work' ? 'Work' : 'Recruiter view'
    const menu = page.locator('.mobile-menu summary')
    const mobile = await menu.isVisible()
    if (mobile && (await menu.locator('..').getAttribute('open')) === null) await menu.click()
    await page
      .getByRole('navigation', { name: mobile ? 'Mobile navigation' : 'Main navigation' })
      .getByRole('link', { name: target, exact: true })
      .click()
    await expect(page).toHaveURL(new RegExp(route + '$'))
    await expect(page.locator(stage + ' canvas')).toHaveCount(0)
    await page.goBack()
    await liveCanvas(page)
    await expect(page.locator(stage + ' canvas')).toHaveCount(1)
  }
})

test('HTML form, selection and history work with JavaScript disabled', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  try {
    const page = await context.newPage()
    await page.goto('/mind?node=unavailable-fixture&view=list')
    await expect(page.locator('.mind-status')).toHaveText(/That node is unavailable/)
    await expect(page.locator('.mind-list')).toBeVisible()
    await page.getByRole('searchbox').fill('curiosity')
    await page.getByRole('button', { name: 'Search' }).click()
    await page.locator('.mind-list').getByRole('link', { name: 'Curiosity', exact: true }).click()
    await expect(selected(page)).toHaveText('Curiosity')
    await page.reload()
    await expect(selected(page)).toHaveText('Curiosity')
  } finally {
    await context.close()
  }
})

test('production ignores guessed private nodes and Work paths', async ({ page }) => {
  test.skip(privateReview, 'Production-only approval checks')
  await page.goto('/mind?node=alongside&view=list')
  await expect(page.locator('.mind-status')).toContainText('That node is unavailable.')
  await expect(page.locator('main')).not.toContainText(/Alongside|Empathy|SQLite|PostGIS/)
  await page.getByRole('searchbox').fill('postgis')
  await page.getByRole('button', { name: 'Search' }).click()
  await expect(page.locator('.mind-status')).toContainText('No matching nodes.')
  expect((await page.request.get('/work/alongside')).status()).toBe(404)
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex.*nofollow/)
})

test('private Alongside path and skill evidence resolve to existing supporting pages', async ({
  page,
}) => {
  test.skip(!privateReview, 'Requires the local private review manifest')
  await page.goto('/mind?node=alongside&view=list')
  await expect(selected(page)).toHaveText('Alongside')
  await expect(
    page.locator('.mind-detail').getByRole('link', { name: 'Empathy', exact: true }),
  ).toBeVisible()
  await page.locator('.mind-detail').getByRole('link', { name: 'Purpose', exact: true }).click()
  await expect(selected(page)).toHaveText('Purpose')
  await page.locator('.mind-detail').getByRole('link', { name: 'Alongside', exact: true }).click()
  await page.getByRole('link', { name: 'Open case study' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Alongside')
  await page.getByRole('link', { name: 'Explore in the Mind' }).click()
  await expect(selected(page)).toHaveText('Alongside')
  await page.goto('/mind?node=csharp&view=list')
  await expect(selected(page)).toHaveText('C#')
  await expect(
    page.locator('.mind-detail').getByRole('link', { name: 'Software Developer' }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Read skill evidence' }).click()
  await expect(page).toHaveURL(/\/recruiter#proof-api/)
  await expect(page.locator('#proof-api')).toBeVisible()
})
