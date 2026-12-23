import { expect, test } from '@playwright/test'

// Island/demo behaviour needs the local-preview projects, which only exist
// on a dev server. Run those with:
//   DIGITAL_MIND_E2E_WORLD=1 DIGITAL_MIND_E2E_PORT=3100 npx playwright test tests/e2e/world.spec.ts
// against `npm run dev -- --port 3100`. The default production run covers
// the picker, modes, fast paths, held-for-review state and fallback, and
// proves local-preview copy stays out of production.
const preview = process.env.DIGITAL_MIND_E2E_WORLD === '1'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('digital-mind.tier', 'low')
    if (!sessionStorage.getItem('world-e2e-init')) {
      sessionStorage.setItem('world-e2e-init', '1')
      localStorage.removeItem('digital-mind.world-mode')
    }
  })
})

test('world picker offers modes and a fast exit, never a gate', async ({ page }) => {
  await page.goto('/world')
  await expect(page.getByRole('heading', { name: /build with curiosity/i })).toBeVisible()
  for (const label of ['Recruiter', 'Builder', 'Explorer']) {
    await expect(page.getByRole('button', { name: new RegExp(label) })).toBeVisible()
  }
  await expect(page.getByRole('link', { name: 'Just show me the work' })).toHaveAttribute(
    'href',
    '/work',
  )
  await expect(page.locator('.world')).toHaveAttribute('data-world-mode', 'picker')
})

test('direct mode URL skips the picker and remembers the mode', async ({ page }) => {
  await page.goto('/world?mode=builder')
  await expect(page.locator('.world')).toHaveAttribute('data-world-mode', 'builder')
  await page.goto('/world')
  await expect(page.locator('.world')).toHaveAttribute('data-world-mode', 'builder')
})

test('reduced motion gets the static archipelago with working controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/world?mode=explorer')
  await expect(page.locator('.world')).toHaveAttribute('data-quality', 'reduced')
  await expect(page.locator('.world canvas')).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'Fast paths' }).getByRole('link', { name: 'Work' })).toBeVisible()
  await expect(page.locator('.world-index')).toBeVisible()
})

test('bottom HUD fits inside the viewport without overlap', async ({ page }) => {
  await page.goto('/world?mode=explorer')
  const viewport = page.viewportSize()!
  const islands = await page.locator('.world-islands').boundingBox()
  const motion = await page.locator('.world-motion-switch').boundingBox()
  expect(islands).not.toBeNull()
  expect(motion).not.toBeNull()
  for (const box of [islands!, motion!]) {
    expect(box.y).toBeGreaterThanOrEqual(0)
    expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 1)
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 1)
  }
  const overlap =
    islands!.x < motion!.x + motion!.width &&
    motion!.x < islands!.x + islands!.width &&
    islands!.y < motion!.y + motion!.height &&
    motion!.y < islands!.y + islands!.height
  expect(overlap).toBe(false)
})

test('no horizontal overflow', async ({ page }) => {
  await page.goto('/world?mode=explorer')
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
})

test.describe('production content boundary', () => {
  test.skip(preview, 'production-only assertions')
  test('project islands are held for review and preview copy is absent', async ({ page }) => {
    await page.goto('/world?mode=explorer')
    await expect(page.getByText('Project islands are held for review.').first()).toBeVisible()
    const html = await page.content()
    for (const leaked of [
      'calm care companion',
      'personal record concept',
      'fictional neighborhood discovery',
      'Software Engineer · Product Builder',
      'Scan a fictional meal',
      'Sunrise bowl',
      'Harbour lunch',
      'Protein estimate',
      'Complete the circle',
      'Walking buddy',
    ]) {
      expect(html).not.toContain(leaked)
    }
  })
})

test.describe('local preview islands', () => {
  test.skip(!preview, 'needs dev server with local-preview projects')

  test('island opens by keyboard, Escape closes and returns focus', async ({ page }) => {
    await page.goto('/world?mode=explorer')
    const island = page.getByRole('button', { name: /Rupo/ })
    await island.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('heading', { name: 'Rupo' })).toBeVisible()
    await expect(page).toHaveURL(/focus=rupo/)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('heading', { name: 'Rupo' })).toHaveCount(0)
    await expect(island).toBeFocused()
  })

  test('recruiter tour walks identity to contact with skip and exit', async ({ page }) => {
    await page.goto('/world?mode=recruiter')
    await expect(page.locator('.world-tour')).toContainText('1 / 5')
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await expect(page.locator('.world-tour')).toContainText('2 / 5')
    await page.getByRole('button', { name: 'Back', exact: true }).click()
    await expect(page.locator('.world-tour')).toContainText('1 / 5')
    await page.getByRole('button', { name: 'Skip tour' }).click()
    await expect(page.locator('.world-tour')).toHaveCount(0)
  })

  test('territory demo claims, rival responds, reset restores', async ({ page }) => {
    await page.goto('/world?mode=explorer&focus=territory')
    await expect(page.locator('.world-demo-score')).toContainText('You 1 · Rival 1 · Moves 0/8')
    await page.locator('.world-hex:not(:disabled)').first().click()
    await expect(page.locator('.world-demo-score')).toContainText('Moves 1/8')
    await page.getByRole('button', { name: 'Reset demo' }).click()
    await expect(page.locator('.world-demo-score')).toContainText('You 1 · Rival 1 · Moves 0/8')
  })

  test('rupo demo scans, adjusts, logs and resets', async ({ page }) => {
    await page.goto('/world?mode=explorer&focus=rupo')
    await expect(page.getByRole('heading', { name: 'Scan a fictional meal' })).toBeVisible()
    await expect(page.locator('.world-demo-score')).toContainText('0g of 75g')
    const meal = page.getByRole('button', { name: /Harbour lunch/ })
    await meal.focus()
    await page.keyboard.press('Enter')
    await page.getByRole('button', { name: 'Scan meal' }).click()
    await expect(page.getByText('Estimate range 28–38g')).toBeVisible()
    await page.getByRole('button', { name: 'Increase estimate' }).click()
    await expect(page.locator('.world-demo-stepper output')).toHaveText('35g')
    await page.getByRole('button', { name: 'Log to day ring' }).click()
    await expect(page.locator('.world-demo-score')).toContainText('35g of 75g')
    await expect(page.locator('.world-demo-logged')).toContainText('Harbour lunch')
    await page.getByRole('button', { name: 'Reset demo' }).click()
    await expect(page.locator('.world-demo-score')).toContainText('0g of 75g')
    await expect(page.getByText('Nothing logged yet.')).toBeVisible()
  })

  test('alongside demo checks in the circle and resets', async ({ page }) => {
    await page.goto('/world?mode=explorer&focus=alongside')
    await expect(page.getByRole('heading', { name: 'Complete the circle' })).toBeVisible()
    await expect(page.locator('.world-demo-score')).toContainText('0 of 5 checked in')
    const neighbour = page.getByRole('button', { name: 'Check in: Neighbour' })
    await neighbour.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByText('All good here — thanks for checking in.')).toBeVisible()
    await expect(page.locator('.world-demo-score')).toContainText('1 of 5 checked in')
    for (const role of ['Sibling', 'Friend', 'Cousin', 'Walking buddy']) {
      await page.getByRole('button', { name: `Check in: ${role}` }).click()
    }
    await expect(page.locator('.world-demo-score')).toContainText('Circle complete')
    await page.getByRole('button', { name: 'Reset demo' }).click()
    await expect(page.locator('.world-demo-score')).toContainText('0 of 5 checked in')
  })

  test('memory spark collects from the panel', async ({ page }) => {
    await page.goto('/world?mode=explorer&focus=alongside')
    await page.getByRole('button', { name: 'Collect memory spark' }).click()
    await expect(page.getByText('Memory spark found')).toBeVisible()
    await expect(page.locator('.world-sparks')).toContainText('Sparks 1/3')
  })
})
