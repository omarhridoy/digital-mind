// Local review only. Run with both loopback servers described in README.md.
import { chromium, expect } from '@playwright/test'
import { mkdir, readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

const out = 'private/phase-05-review'
const draft = 'http://127.0.0.1:4185'
const production = 'http://127.0.0.1:4173'

// Snapshot check for this review. Revisit these exclusions when claims are approved.
async function checkBuild() {
  const input = JSON.parse(await readFile('private/planning/career-review.json', 'utf8'))
  const markers = [
    input.summary.text,
    ...input.experience.flatMap((role) => [role.title, ...role.statements.map((s) => s.text)]),
    ...input.evidence.map((e) => e.id),
    'career-review.json',
    'private/planning',
    'Software Engineer · Product Builder',
    'A calm care companion concept',
    'A personal record concept',
    'A fictional neighborhood discovery concept',
  ]
  let checked = 0
  for (const root of ['.next/server', '.next/static']) {
    for (const file of await readdir(root, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue
      const data = await readFile(join(file.parentPath, file.name), 'utf8')
      if (markers.some((marker) => data.includes(marker)))
        throw Error('Private review marker found in production output. Inspect ' + file.name)
      checked++
    }
  }
  console.log('Checked', checked, 'production files for', markers.length, 'review markers')
}

await checkBuild()
await mkdir(out, { recursive: true })
await mkdir('test-results', { recursive: true })
const browser = await chromium.launch()

async function layout(page) {
  await page.evaluate(() => document.fonts.ready.then(() => true))
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  for (const target of ['/work', '/recruiter']) {
    await expect(page.locator('.desktop-nav a[href="' + target + '"]')).toBeInViewport({ ratio: 1 })
  }
}

async function checkSkills(page) {
  const chips = page.locator('.skill-index a:visible')
  const total = await chips.count()
  expect(total).toBeGreaterThan(0)
  const broken = await chips.evaluateAll((links) =>
    links.some((a) => !document.querySelector(a.hash)?.classList.contains('proof')),
  )
  expect(broken).toBe(false)
  const all = page.getByRole('radio', { name: 'All' })
  await all.focus()
  const counts = []
  for (const kind of ['Experience', 'Projects']) {
    await page.keyboard.press('ArrowRight')
    await expect(page.getByRole('radio', { name: kind })).toBeChecked()
    const visible = await chips.evaluateAll((links) => links.map((a) => a.dataset.kind))
    expect(visible.length).toBeGreaterThan(0)
    expect([...new Set(visible)]).toEqual([kind])
    counts.push(visible.length)
  }
  console.log('All, experience, project skill counts', total, ...counts)
  return total
}

async function print(page, total) {
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.site-header')).toBeHidden()
  await expect(page.locator('.skill-filter')).toBeHidden()
  await expect(page.locator('.skill-index a:visible')).toHaveCount(total)
  await page.evaluate(() => document.fonts.ready.then(() => true))
  await page.pdf({
    path: 'test-results/phase-05-print.pdf',
    format: 'A4',
    preferCSSPageSize: true,
    tagged: true,
  })
  await page.emulateMedia({ media: 'screen' })
}

try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [360, 800],
    [320, 680],
    [541, 900],
    [600, 900],
    [768, 1024],
    [901, 900],
  ]) {
    console.log('Viewport', width, height)
    const phone = width < 541
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: phone,
      hasTouch: phone,
    })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.name))
    page.on('console', (message) => {
      if (message.type() === 'error')
        errors.push('Console error on ' + new URL(page.url()).pathname)
    })
    const shot = (name, fullPage = false) =>
      page.screenshot({
        path: join(out, name + '-' + width + '.png'),
        fullPage,
        // Preserve server-rendered radio attributes if a capture overlaps hydration.
        caret: 'initial',
        animations: 'disabled',
      })
    await page.goto(draft + '/recruiter')
    await expect(page.locator('.review-status')).toBeVisible()
    await layout(page)
    await expect(page.locator('.history > li')).toHaveCount(4)
    await expect(page.locator('.history')).not.toContainText(/\bPresent\b/i)
    await expect(page.locator('.employer, canvas, [download], a[href^="mailto:"]')).toHaveCount(0)
    if ([1440, 390, 360].includes(width)) {
      await shot('recruiter', true)
      await shot('opening')
      const total = await checkSkills(page)
      if (width === 1440) await print(page, total)
      const example = page.locator('.skill-index a:visible').first()
      const target = await example.getAttribute('href')
      await example.press('Enter')
      await expect(page.locator(target)).toBeFocused()
      await expect(page.locator(target)).toBeInViewport()
      await page.goto(draft + '/#experience')
      await expect(
        page.locator('.scene-rail[data-live=true][data-chapter=architect] canvas'),
      ).toHaveCount(1, { timeout: 30000 })
      await expect(page.locator('.live-core')).toHaveCSS('opacity', '1')
      await layout(page)
      const link = page.locator('#experience .career-link')
      await expect(link).toBeInViewport({ ratio: 1 })
      await expect(link).toContainText('Experience & skills')
      await shot('architect')
      await link.press('Enter')
      await expect(page.locator('.history')).toBeVisible({ timeout: 15000 })
      await expect(page.locator('canvas')).toHaveCount(0)
      await page.goto(production + '/recruiter')
      await layout(page)
      await expect(
        page.locator('.review-status, .history, .skill-index, canvas, [download]'),
      ).toHaveCount(0)
      await shot('production', true)
    }
    expect(errors).toEqual([])
    await page.close()
  }

  const plain = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 800 },
  })
  await plain.goto(draft + '/recruiter')
  await expect(plain.locator('.history')).toBeVisible()
  await expect(plain.locator('.print-profile')).toBeHidden()
  await checkSkills(plain)
  console.log('Passed, including no-script profile and filters')
} finally {
  await browser.close()
}
