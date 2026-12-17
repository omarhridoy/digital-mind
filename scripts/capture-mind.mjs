import { mkdir, writeFile } from 'node:fs/promises'
import { chromium, expect } from '@playwright/test'

const origin = 'http://127.0.0.1:4189'
const gallery = 'private/phase-08-review'
const evidence = 'private/phase-08-evidence'
const desktop = { viewport: { width: 1440, height: 900 } }
const mobile = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
const stills = []
const videos = []
const browser = await chromium.launch({ channel: 'chromium' })
const status = (page) => page.locator('.mind-status')
const detail = (page) => page.locator('.mind-detail')

async function visit(page, path) {
  const response = await page.goto(origin + path)
  if (!response?.ok()) throw Error('Could not load ' + path)
  await page.evaluate(() => document.fonts.ready)
}

async function live(page) {
  await expect(page.locator('.mind-visual')).toHaveAttribute('data-live', 'true', {
    timeout: 20_000,
  })
  return page.locator('.mind-stage canvas')
}

async function capture(page, id, title, fullPage = false) {
  await page.screenshot({ path: `${gallery}/media/${id}.jpg`, fullPage, quality: 90 })
  stills.push({ id, title, device: page.viewportSize().width < 600 ? 'Mobile' : 'Desktop' })
}

async function point(page) {
  const canvas = await live(page)
  await canvas.scrollIntoViewIfNeeded()
  const box = await canvas.boundingBox()
  const position = await page
    .locator('[data-region=centre]')
    .evaluate((label) =>
      ['--node-x', '--node-y'].map((key) => Number(label.style.getPropertyValue(key))),
    )
  return { x: box.x + position[0], y: box.y + position[1] }
}

async function query(page, text) {
  await page.getByRole('searchbox').fill(text)
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await expect(page).toHaveURL(/q=/)
}

async function orbit(page, touch = false) {
  const start = await point(page)
  if (touch) {
    const session = await page.context().newCDPSession(page)
    try {
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] })
      for (const offset of [10, 25, 48, 70]) {
        await session.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ ...start, x: start.x + offset }],
        })
      }
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    } finally {
      await session.detach()
    }
  } else {
    await page.mouse.move(start.x, start.y)
    await page.mouse.down()
    await page.mouse.move(start.x + 92, start.y + 24, { steps: 12 })
    await page.mouse.up()
  }
}

async function chooseCentre(page, touch = false) {
  const { x, y } = await point(page)
  if (touch) await page.touchscreen.tap(x, y)
  else await page.mouse.click(x, y)
  await expect(detail(page).getByRole('heading', { name: 'Omar Salauddin' })).toBeVisible()
}

async function chooseRelated(page, name) {
  await detail(page).getByRole('link', { name, exact: true }).click()
  await expect(detail(page).getByRole('heading', { name, exact: true })).toBeVisible()
}

async function reviewScreens(device, prefix) {
  const context = await browser.newContext(device)
  try {
    const page = await context.newPage()
    await visit(page, '/mind')
    await live(page)
    await capture(page, prefix + '-overview', 'Overview and labelled domain clusters')
    await chooseCentre(page, prefix === 'mobile')
    await capture(page, prefix + '-centre', 'Central consciousness and its connections')
    for (const [id, name] of [
      ['alongside', 'Alongside'],
      ['rupo', 'Rupo'],
      ['territory', 'Territory'],
      ['csharp', 'C#'],
    ]) {
      await visit(page, '/mind?node=' + id)
      await live(page)
      await expect(detail(page).getByRole('heading', { name, exact: true })).toBeVisible()
      await capture(
        page,
        prefix + '-' + id,
        id === 'alongside'
          ? 'Alongside · Purpose, Empathy and engineering evidence'
          : name + ' · focused relationships',
        true,
      )
    }
    await visit(page, '/mind?node=alongside')
    await live(page)
    await chooseRelated(page, 'Empathy')
    await capture(page, prefix + '-empathy', 'Alongside to Empathy', true)
    await chooseRelated(page, 'Alongside')
    await chooseRelated(page, 'Purpose')
    await capture(page, prefix + '-purpose', 'Alongside to Purpose', true)
    await visit(page, '/mind')
    await live(page)
    await orbit(page, prefix === 'mobile')
    await capture(page, prefix + '-orbit', 'Bounded camera exploration')
    await page
      .getByRole('navigation', { name: 'Filter by domain' })
      .getByRole('link', { name: 'Knowledge' })
      .click()
    await expect(page).toHaveURL(/domain=knowledge/)
    await capture(page, prefix + '-filter', 'Knowledge domain filter')
    await page.getByRole('link', { name: 'List View' }).click()
    await query(page, 'sql')
    await capture(page, prefix + '-search', 'Search results rendered in HTML', true)
    await visit(page, '/mind?node=alongside&view=list')
    await capture(page, prefix + '-list', 'List View and the same selected details', true)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await visit(page, '/mind?node=curiosity')
    await expect(page.locator('.mind-visual')).toHaveAttribute('data-mode', 'reduced')
    await capture(page, prefix + '-reduced', 'Reduced-motion deep link', true)
    await visit(page, '/mind?node=unavailable-review-example')
    await expect(status(page)).toContainText('That node is unavailable')
    await capture(page, prefix + '-unknown', 'Unknown node handling')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type.startsWith('webgl') ? null : getContext.call(this, type, ...args)
      }
    })
    await visit(page, '/mind?node=curiosity')
    await expect(page.locator('.mind-visual')).toHaveAttribute('data-mode', 'unavailable')
    await capture(page, prefix + '-fallback', 'WebGL unavailable with accessible details', true)
  } finally {
    await context.close()
  }
}

const hold = (ms = 1050) => new Promise((resolve) => setTimeout(resolve, ms))
async function record(id, title, device, play) {
  const context = await browser.newContext({
    ...device,
    recordVideo: {
      dir: evidence + '/recordings',
      size: device.isMobile ? device.viewport : { width: 1152, height: 720 },
    },
  })
  const page = await context.newPage()
  const video = page.video()
  try {
    await play(page)
    await hold(1600)
  } finally {
    await context.close()
  }
  await video.saveAs(`${gallery}/media/${id}.webm`)
  videos.push({ id, title })
}

async function responsive() {
  const results = []
  for (const width of [320, 360, 390, 540, 768, 820, 1024, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 540 ? 460 : 844 },
      reducedMotion: 'reduce',
    })
    try {
      const page = await context.newPage()
      for (const path of ['/mind', '/mind?node=alongside&view=list']) {
        await visit(page, path)
        const measured = await page.evaluate(() => ({
          width: innerWidth,
          document: document.documentElement.scrollWidth,
        }))
        if (measured.document > measured.width)
          throw Error('Horizontal overflow at ' + width + ' on ' + path)
        results.push({ path, ...measured })
      }
    } finally {
      await context.close()
    }
  }
  await writeFile(evidence + '/responsive.json', JSON.stringify(results, null, 2))
}

async function writeGallery() {
  const screenshots = (device) =>
    stills
      .filter((item) => item.device === device)
      .map(
        ({ id, title }) =>
          `<figure><a href="media/${id}.jpg"><img loading="lazy" alt="${title}" src="media/${id}.jpg"></a><figcaption>${title}</figcaption></figure>`,
      )
      .join('\n')
  const recordings = videos
    .map(
      ({ id, title }) =>
        `<figure><video controls preload="metadata" aria-label="${title}" src="media/${id}.webm"></video><figcaption>${title} · <a href="media/${id}.webm">Open recording</a></figcaption></figure>`,
    )
    .join('\n')
  await writeFile(
    gallery + '/index.html',
    `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Explore My Mind · Phase 08 owner review</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;max-width:86rem;padding:clamp(.8rem,4vw,3rem);background:#080b12;color:#f3f5f7;font:1rem/1.6 system-ui,sans-serif;color-scheme:dark}
a{color:#a6e6ff}a:focus-visible{outline:2px solid #a6e6ff;outline-offset:4px}header{padding:1.5rem 0}h1{font-size:clamp(2rem,5vw,4rem);line-height:1.05;margin:.3em 0}h2{margin-top:2.5rem}
header p,figcaption{color:#a9b5c6}.eyebrow{letter-spacing:.12em;text-transform:uppercase;color:#76dbff;font-size:.8rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));gap:1rem}
figure{overflow:hidden;border:1px solid #263343;border-radius:.6rem;background:#101722;margin:0;align-self:start}img,video{display:block;width:100%;background:#080b12}img{aspect-ratio:16/10;object-fit:cover;object-position:top}video{aspect-ratio:16/10}figcaption{padding:.65rem .9rem}
</style></head><body><header><p class="eyebrow">The Digital Mind · Private owner review</p><h1>Explore My Mind.</h1><p>Phase 08 screenshots and silent walkthroughs captured on the local review build. Open a still for its full size.</p>
<nav aria-label="Gallery"><a href="#recordings">Recordings</a> · <a href="#desktop">Desktop</a> · <a href="#mobile">Mobile</a> · <a href="technical-report.md">Technical report</a> · <a href="owner-review.md">Owner questionnaire</a> · <a href="review-evidence.json">Verification evidence</a></nav></header>
<main><section id="recordings"><h2>Walkthroughs</h2><div class="grid">${recordings}</div></section>
<section id="desktop"><h2>Desktop review</h2><div class="grid">${screenshots('Desktop')}</div></section>
<section id="mobile"><h2>Mobile review</h2><div class="grid">${screenshots('Mobile')}</div></section></main></body></html>`,
  )
}

try {
  await mkdir(gallery + '/media', { recursive: true })
  await mkdir(evidence + '/recordings', { recursive: true })
  await reviewScreens(desktop, 'desktop')
  await reviewScreens(mobile, 'mobile')
  await record('from-home', 'From the Living Core into Explore My Mind', desktop, async (page) => {
    await visit(page, '/')
    await expect(page.locator('.scene-rail')).toHaveAttribute('data-live', 'true', {
      timeout: 20_000,
    })
    await hold()
    await page.getByRole('link', { name: 'Enter the mind' }).click()
    await live(page)
  })
  await record('orbit', 'Free orbit, zoom, reset and node selection', desktop, async (page) => {
    await visit(page, '/mind')
    await live(page)
    await hold()
    await orbit(page)
    await page.getByRole('button', { name: 'Zoom in' }).click()
    await hold()
    await chooseCentre(page)
  })
  await record(
    'relationship-path',
    'Purpose to Alongside to Empathy and the case study',
    desktop,
    async (page) => {
      await visit(page, '/mind?node=purpose')
      await live(page)
      await chooseRelated(page, 'Alongside')
      await hold()
      await chooseRelated(page, 'Empathy')
      await hold()
      await chooseRelated(page, 'Alongside')
      await page.getByRole('link', { name: 'Open case study' }).click()
      await expect(page.locator('h1')).toHaveText('Alongside')
    },
  )
  await record(
    'search-filter',
    'Domain filtering, search, empty state and reset',
    desktop,
    async (page) => {
      await visit(page, '/mind')
      await live(page)
      await page
        .getByRole('navigation', { name: 'Filter by domain' })
        .getByRole('link', { name: 'Knowledge' })
        .click()
      await hold()
      await query(page, 'C#')
      await hold()
      await query(page, 'No matching item')
      await hold()
      await page.getByRole('link', { name: 'Reset exploration' }).click()
    },
  )
  await record(
    'keyboard-list',
    'Keyboard selection and professional evidence in List View',
    desktop,
    async (page) => {
      await visit(page, '/mind?view=list')
      const input = page.getByRole('searchbox')
      await input.focus()
      await input.pressSequentially('C#', { delay: 200 })
      await input.press('Enter')
      const result = page.locator('.mind-list').getByRole('link', { name: 'C#', exact: true })
      await result.focus()
      await hold()
      await result.press('Enter')
      const link = page.getByRole('link', { name: 'Read skill evidence' })
      await link.focus()
      await hold()
      await link.press('Enter')
      await expect(page.locator('#proof-api')).toBeVisible()
    },
  )
  await record('mobile-touch', 'Mobile orbit, tap and the inline details', mobile, async (page) => {
    await visit(page, '/mind')
    await live(page)
    await orbit(page, true)
    await hold()
    await chooseCentre(page, true)
    await hold()
    await chooseRelated(page, 'Purpose')
  })
  await responsive()
  await writeGallery()
  console.log(
    JSON.stringify({
      browser: browser.version(),
      stills: stills.length,
      recordings: videos.length,
      responsive: 16,
    }),
  )
} finally {
  await browser.close()
}
