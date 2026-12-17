import { mkdir, writeFile } from 'node:fs/promises'
import { chromium, expect } from '@playwright/test'

const origin = 'http://127.0.0.1:4188'
const out = 'private/phase-07-review/media'
const evidence = 'private/phase-07-evidence'
const cases = ['alongside', 'rupo', 'territory']
const routes = ['/work', ...cases.map((slug) => '/work/' + slug)]
const browser = await chromium.launch({ channel: 'chromium' })
const views = [
  { name: 'desktop', viewport: { width: 1440, height: 900 } },
  { name: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
]

async function photograph(page, name, fullPage = false) {
  await page.screenshot({ path: `${out}/${name}.jpg`, fullPage, quality: 89 })
}

async function go(page, route) {
  const response = await page.goto(origin + route)
  if (!response?.ok()) throw Error('Review route could not load: ' + route)
  await page.evaluate(() => document.fonts.ready)
}

async function thumbnails({ name, ...options }) {
  const context = await browser.newContext(options)
  try {
    const page = await context.newPage()
    await go(page, '/#work')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-live', 'true', {
      timeout: 15000,
    })
    await expect(page.locator('#work .creation-branches')).toBeInViewport()
    await photograph(page, name + '-creations')
    await go(page, '/work')
    await photograph(page, name + '-work', true)
    for (const slug of cases) {
      await go(page, '/work/' + slug)
      for (const disclosure of await page.locator('.case-notes summary').all()) {
        if ((await disclosure.locator('..').getAttribute('open')) === null) await disclosure.click()
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      await photograph(page, `${name}-${slug}`, true)
      if (name === 'desktop') {
        await page.locator('#architecture').screenshot({
          path: `${out}/architecture-${slug}.jpg`,
          quality: 90,
        })
      }
    }
    await go(page, '/recruiter#projects')
    await expect(page.locator('#projects .project-summaries a')).toHaveCount(3)
    await page
      .locator('#projects')
      .screenshot({ path: `${out}/${name}-recruiter.jpg`, quality: 90 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await go(page, '/#work')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'reduced')
    await photograph(page, name + '-reduced')
  } finally {
    await context.close()
  }
}

async function record({ name, ...options }) {
  const context = await browser.newContext({
    ...options,
    recordVideo: {
      dir: `${evidence}/recordings`,
      size: options.isMobile ? options.viewport : { width: 1104, height: 690 },
    },
  })
  const page = await context.newPage()
  const video = page.video()
  try {
    await go(page, '/#purpose')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-live', 'true', {
      timeout: 15000,
    })
    await page.evaluate(async () => {
      const origin = scrollY
      const travel =
        document.querySelector('#work').getBoundingClientRect().top -
        document.querySelector('#purpose').getBoundingClientRect().top
      const start = performance.now()
      await new Promise((resolve) => {
        function frame(time) {
          const t = Math.min((time - start) / 10000, 1)
          // Advance, reverse and re-enter Creations at native scroll offsets.
          const fraction = (1 - Math.cos(t * Math.PI * 3)) / 2
          scrollTo({ top: origin + travel * fraction, behavior: 'instant' })
          if (t < 1) requestAnimationFrame(frame)
          else resolve()
        }
        requestAnimationFrame(frame)
      })
    })
    const link = page.locator('#work a[href="/work/alongside"]')
    if (options.hasTouch) await link.tap()
    else {
      await link.focus()
      await page.keyboard.press('Enter')
    }
    await expect(page.getByRole('heading', { name: 'Alongside', exact: true })).toBeVisible()
    await page.locator('#architecture').scrollIntoViewIfNeeded()
    await page.locator('summary').filter({ hasText: 'Security & privacy' }).click()
    await expect(page.locator('.case-notes details[open]')).toHaveCount(2)
  } finally {
    await context.close()
  }
  await video.saveAs(`${out}/${name}-interaction.webm`)
}

async function matrix() {
  const results = []
  for (const width of [320, 360, 390, 540, 768, 820, 1024, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: width < 540 ? 844 : 900 },
      javaScriptEnabled: false,
      isMobile: width < 540,
      hasTouch: width < 540,
    })
    try {
      const page = await context.newPage()
      for (const path of routes) {
        await go(page, path)
        const fit = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          content: document.documentElement.scrollWidth,
          headings: document.querySelectorAll('main h1').length,
          canvases: document.querySelectorAll('canvas').length,
        }))
        if (fit.viewport !== fit.content || fit.headings !== 1 || fit.canvases !== 0)
          throw Error(JSON.stringify({ width, path, fit }))
        results.push({ width, path, ...fit })
      }
    } finally {
      await context.close()
    }
  }
  await writeFile(`${evidence}/responsive.json`, JSON.stringify(results, null, 2))
  console.log(`${results.length} script-free viewport and route checks passed.`)
}

try {
  await mkdir(out, { recursive: true })
  await mkdir(evidence, { recursive: true })
  for (const view of views) {
    await thumbnails(view)
    if (!process.argv.includes('--stills')) await record(view)
  }
  await matrix()
} finally {
  await browser.close()
}
