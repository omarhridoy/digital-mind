import { chromium, expect } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const owner = 'http://127.0.0.1:4186'
const fixture = 'http://127.0.0.1:4187'
const out = resolve('private/phase-06-review/media')
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chromium' })
const journey = ['experience', 'story', 'purpose', 'work']
const options = (width, height) => ({
  viewport: { width, height },
  isMobile: width <= 760,
  hasTouch: width <= 760,
})

async function chapter(page, anchor) {
  const index = journey.indexOf(anchor) + 2
  await page.waitForSelector('[data-live=true] canvas')
  await page
    .locator('#' + anchor)
    .evaluate((section) => section.scrollIntoView({ behavior: 'instant' }))
  await page.waitForFunction((target) => {
    const rail = document.querySelector('.scene-rail')
    const gl = rail.querySelector('canvas')?.getContext('webgl2')
    if (rail.dataset.live !== 'true' || !gl) return false
    const shader = gl.getParameter(gl.CURRENT_PROGRAM)
    return (
      shader &&
      Math.abs(gl.getUniform(shader, gl.getUniformLocation(shader, 'chapter')) - target) < 0.006
    )
  }, index)
}

async function screenshots(name, width, height) {
  const context = await browser.newContext(options(width, height))
  const page = await context.newPage()
  try {
    await page.goto(owner + '/#story')
    await expect(page.getByRole('heading', { name: 'The Interruption' })).toBeInViewport()
    await page.waitForFunction(() => document.fonts.status === 'loaded')
    for (const anchor of journey) {
      await chapter(page, anchor)
      await page.screenshot({ path: `${out}/${name}-live-${anchor}.jpg`, quality: 91 })
    }
    await page.getByRole('button', { name: 'Pause motion' }).click()
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'static')
    for (const anchor of ['story', 'purpose']) {
      await page.locator('#' + anchor).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
      await page.locator('#' + anchor + ' .hero-art').evaluate((img) => img.decode())
      await page.screenshot({ path: `${out}/${name}-static-${anchor}.jpg`, quality: 91 })
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(owner + '/#purpose')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'reduced')
    await expect(page.locator('canvas')).toHaveCount(0)
    for (const anchor of ['story', 'purpose']) {
      await page.locator('#' + anchor).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
      await page.locator('#' + anchor + ' .hero-art').evaluate((img) => img.decode())
      await page.screenshot({ path: `${out}/${name}-reduced-${anchor}.jpg`, quality: 91 })
    }
    const bridge = page.getByRole('link', { name: 'Explore Alongside' })
    await expect(bridge).toHaveAttribute('href', '/work/alongside')
    await bridge.scrollIntoViewIfNeeded()
    await page.screenshot({ path: `${out}/${name}-alongside-bridge.jpg`, quality: 91 })
    await bridge.click()
    await expect(page).toHaveURL(/\/work\/alongside$/)
    await expect(page.getByRole('heading', { name: 'Alongside', exact: true })).toBeVisible()
    await page.screenshot({ path: `${out}/${name}-alongside-entry.jpg`, quality: 91 })

    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.evaluate(() => localStorage.removeItem('digital-mind.static'))
    await page.goto(owner + '/#purpose')
    await chapter(page, 'purpose')
    await page.locator('canvas').evaluate((canvas) => {
      canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()
    })
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'unavailable')
    await expect(page.locator('canvas')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'The Reconnection' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Explore Alongside' })).toBeVisible()
  } finally {
    await context.close()
  }
}

async function record(name, width, height) {
  const recorder = await chromium.launch({ channel: 'chromium' })
  const context = await recorder.newContext({
    ...options(width, height),
    recordVideo: { dir: 'private/phase-06-evidence/raw-recordings', size: { width, height } },
  })
  const page = await context.newPage()
  const video = page.video()
  try {
    await page.goto(owner + '/#experience')
    await chapter(page, 'experience')
    await page.bringToFront()
    await page.evaluate(async (anchors) => {
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      const chapters = anchors.map((id) => document.getElementById(id))
      const offsets = chapters.map((el) => el.getBoundingClientRect().top + scrollY - top)
      const reading = chapters.map((el, i) => {
        const bottom = el.querySelector('.chapter-copy').getBoundingClientRect().bottom + scrollY
        return Math.max(offsets[i], bottom - innerHeight + 30)
      })
      const stops = [
        [0, offsets[0]],
        [2, offsets[0]],
        [5, offsets[1]],
        [7, offsets[1]],
        [9, reading[1]],
        [11, reading[1]],
        [14, offsets[2]],
        [16, offsets[2]],
        [18, reading[2]],
        [20, reading[2]],
        [23, offsets[3]],
        [25, offsets[3]],
        [28, offsets[2]],
        [30, offsets[1]],
        [33, offsets[0]],
        [34, offsets[0]],
      ]
      const start = performance.now()
      await new Promise((done) => {
        function draw(now) {
          const seconds = (now - start) / 1000
          const i = stops.findIndex(([end]) => end > seconds)
          if (i < 1) return done()
          const [t0, a] = stops[i - 1]
          const [t1, b] = stops[i]
          const f = (seconds - t0) / (t1 - t0)
          scrollTo({ top: a + (b - a) * f * f * (3 - 2 * f), behavior: 'instant' })
          requestAnimationFrame(draw)
        }
        requestAnimationFrame(draw)
      })
    }, journey)
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-chapter', 'architect')
  } finally {
    try {
      await context.close()
      await video.saveAs(`${out}/${name}-journey.webm`)
    } finally {
      await recorder.close()
    }
  }
}

async function fixtureImages(page) {
  const art = await page.evaluate(() => {
    return [
      [600, 800, '#0c334e', '#a6e6ff'],
      [900, 550, '#34281d', '#e8b76b'],
    ].map(([w, h, a, b]) => {
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')
      const gradient = ctx.createLinearGradient(0, 0, w, h)
      gradient.addColorStop(0, a)
      gradient.addColorStop(1, '#080b12')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 15; i++) {
        ctx.strokeStyle = b
        ctx.globalAlpha = 0.2 + i / 44
        ctx.beginPath()
        ctx.ellipse(w / 2, h / 2, w * (0.16 + i / 55), h * 0.26, i * 0.15, 0, 2 * Math.PI)
        ctx.stroke()
      }
      return canvas.toDataURL('image/webp').split(',')[1]
    })
  })
  for (const [i, key] of ['a', 'b'].entries()) {
    await page.route(
      (url) => {
        const path = url.searchParams.get('url') ?? url.pathname
        return path.endsWith(key.repeat(64) + '.webp')
      },
      (route) => route.fulfill({ body: Buffer.from(art[i], 'base64'), contentType: 'image/webp' }),
    )
  }
}

async function gallery(name, width, height) {
  const page = await browser.newPage({ ...options(width, height), reducedMotion: 'reduce' })
  try {
    await fixtureImages(page)
    await page.goto(fixture + '/#story')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-mode', 'reduced')
    const memories = page.getByRole('region', { name: 'Memories' })
    const links = memories.getByRole('link')
    const portrait = links.first()
    await expect(portrait).toHaveAccessibleName(/portrait/)
    await expect(links.last()).toHaveAccessibleName(/landscape/)
    await memories.scrollIntoViewIfNeeded()
    for (const image of await memories.locator('a img').all())
      await image.evaluate((el) => el.decode())
    await page.screenshot({ path: `${out}/${name}-gallery-fixtures.jpg`, quality: 91 })
    if (width > 760) await portrait.press('Enter')
    else await portrait.tap()
    const viewer = page.getByRole('dialog', { name: 'Photograph' })
    await expect(viewer).toBeVisible()
    const close = viewer.getByRole('button', { name: 'Close' })
    await expect(close).toBeFocused()
    await expect(viewer.getByRole('img')).toHaveAccessibleName(/portrait/)
    for (let i = 0; i < 3; i++) await page.keyboard.press('Tab')
    await expect(page.locator('header :focus')).toHaveCount(0)
    await close.focus()
    await page.keyboard.press('ArrowRight')
    await expect(viewer.getByRole('img')).toHaveAccessibleName(/landscape/)
    await expect(viewer.getByRole('button', { name: 'Next photograph' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await page.keyboard.press('ArrowLeft')
    await viewer.getByRole('img').evaluate((img) => img.decode())
    await page.screenshot({ path: `${out}/${name}-gallery-viewer.jpg`, quality: 91 })
    if (width > 760) await page.keyboard.press('Escape')
    else await close.tap()
    await expect(viewer).toBeHidden()
    await expect(portrait).toBeFocused()
    await page.route(/.*b{64}\.webp.*/, (route) => route.abort('failed'))
    await page.reload()
    await memories.scrollIntoViewIfNeeded()
    await expect(memories.getByRole('status')).toContainText('Image unavailable')
    await expect(memories.getByText('Synthetic landscape for layout review.')).toBeVisible()
    await links.last().press('Enter')
    await expect(viewer.getByRole('status')).toContainText('Image unavailable')
    await close.click()
    await expect(links.last()).toBeFocused()
    await expect(page.getByRole('link', { name: 'Skip to work' }).last()).toBeVisible()
    await page.screenshot({ path: `${out}/${name}-gallery-failure.jpg`, quality: 91 })
  } finally {
    await page.close()
  }
}

async function reading() {
  for (const width of [320, 360, 390, 540, 768, 820, 1024, 1440]) {
    const page = await browser.newPage({ ...options(width, 900), javaScriptEnabled: false })
    try {
      await page.goto(owner + '/#purpose')
      await expect(page.locator('#purpose .story-prose p')).toHaveCount(6)
      await expect(page.locator('canvas, .memory-gallery')).toHaveCount(0)
      if (!(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)))
        throw Error('Overflow at ' + width)
      await page.locator('#purpose .story-bridge a').click()
      await expect(page).toHaveURL(/\/work\/alongside$/)
      await page.goto(owner + '/#story')
      await page.locator('#story .story-skip').click()
      await expect(page).toHaveURL(/#work$/)
      const recruiter = page
        .getByRole('navigation', { name: 'Main navigation' })
        .getByRole('link', { name: 'Recruiter view' })
      await recruiter.click()
      await expect(page.locator('canvas, .story-editorial')).toHaveCount(0)
    } finally {
      await page.close()
    }
  }
}

try {
  const views = [
    ['desktop', 1440, 900],
    ['mobile', 390, 844],
  ]
  const recording = process.argv.find((arg) => arg.startsWith('--record-only='))?.split('=')[1]
  if (!recording) {
    for (const [name, width, height] of views) {
      await screenshots(name, width, height)
      await gallery(name, width, height)
      console.log('Verified screenshots, Alongside and gallery', name)
    }
    await reading()
    console.log(
      'Verified script-free reading, no horizontal overflow, Work bypass and Recruiter at eight widths',
    )
  }
  if (!process.argv.includes('--stills')) {
    for (const [name, width, height] of views) {
      if (recording && recording !== name) continue
      await record(name, width, height)
      console.log('Recorded forward and reverse transitions', name)
    }
  }
} finally {
  await browser.close()
}
