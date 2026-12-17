import { chromium } from '@playwright/test'

// Local production preview only. These probes never ship with the page.
const url = `http://127.0.0.1:${process.env.DIGITAL_MIND_E2E_PORT ?? '4173'}/`
function observeDraws() {
  const probe = (window.coreProbe = {
    calls: 0,
    bytes: 0,
    frames: [],
    longTasks: [],
    points: 0,
    lines: 0,
  })
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) probe.longTasks.push(Math.round(entry.duration))
  }).observe({ type: 'longtask', buffered: true })
  const proto = WebGL2RenderingContext.prototype
  const upload = proto.bufferData
  proto.bufferData = function (...args) {
    probe.bytes += args[1]?.byteLength ?? 0
    return upload.apply(this, args)
  }
  const draw = proto.drawArrays
  proto.drawArrays = function (mode, first, count) {
    probe.calls++
    if (mode === this.LINES) probe.lines = count / 2
    if (mode === this.POINTS) {
      probe.points = count
      probe.frames.push(performance.now())
    }
    return draw.call(this, mode, first, count)
  }
}

async function profile(browser, width, height, low = false) {
  const mobile = width < 760
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: mobile ? 3 : 1,
  })
  const page = await context.newPage()
  if (low)
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'hardwareConcurrency', { value: 4 }),
    )
  await page.addInitScript(observeDraws)
  const session = await context.newCDPSession(page)
  const heap = async () => Math.round((await session.send('Runtime.getHeapUsage')).usedSize / 1024)
  await page.goto(url)
  await page.waitForFunction(() => window.coreProbe.frames.length >= 25)
  const startHeap = await heap()
  const stats = await page.evaluate(async (slice) => {
    const probe = window.coreProbe
    const rail = document.querySelector('.scene-rail')
    const canvas = document.querySelector('canvas')
    const gl = canvas.getContext('webgl2')
    const gpu = gl.getParameter(
      gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL,
    )
    const initial = rail.dataset.mode
    const firstDraw = probe.frames[0]
    const mark = probe.frames.length
    const calls = probe.calls
    const initialBytes = probe.bytes
    const travel =
      document.querySelector(slice ? '#curiosity' : '#contact').getBoundingClientRect().top -
      document.querySelector('#home').getBoundingClientRect().top
    const start = performance.now()
    const duration = slice ? 10000 : 24000
    await new Promise((resolve) => {
      function tick(now) {
        const fraction = Math.max(0, Math.min(1, (now - start) / duration))
        scrollTo({
          top: travel * (0.5 - 0.5 * Math.cos(fraction * 2 * Math.PI)),
          behavior: 'instant',
        })
        if (fraction < 1) requestAnimationFrame(tick)
        else resolve()
      }
      requestAnimationFrame(tick)
    })
    const frames = probe.frames.slice(mark)
    const dt = frames
      .slice(1)
      .map((t, i) => t - frames[i])
      .sort((a, b) => a - b)
    const round = (value) => Math.round(value * 100) / 100
    const js = performance
      .getEntriesByType('resource')
      .filter((e) => new URL(e.name).pathname.endsWith('.js'))
    return {
      gpu,
      initial,
      final: rail.dataset.mode,
      backing: [canvas.width, canvas.height],
      firstDrawMs: round(firstDraw),
      frames: frames.length,
      calls: probe.calls - calls,
      points: probe.points,
      lines: probe.lines,
      fps: round((1000 * (frames.length - 1)) / (frames.at(-1) - frames[0])),
      medianMs: round(dt[Math.floor(dt.length * 0.5)]),
      p95Ms: round(dt[Math.floor(dt.length * 0.95)]),
      p99Ms: round(dt[Math.floor(dt.length * 0.99)]),
      maxMs: round(dt.at(-1)),
      over50ms: dt.filter((ms) => ms > 50).length,
      uploadedBytes: probe.bytes,
      bytesDuringScroll: probe.bytes - initialBytes,
      longTasksMs: probe.longTasks,
      jsEncodedBytes: js.reduce((s, e) => s + e.encodedBodySize, 0),
      imageBytes: performance
        .getEntriesByType('resource')
        .filter((e) => e.initiatorType === 'img')
        .reduce((s, e) => s + e.encodedBodySize, 0),
    }
  }, process.argv.includes('--slice'))
  console.log(JSON.stringify({ width, height, low, ...stats, heapKiB: [startHeap, await heap()] }))
  await context.close()
}

// Use in-page clicks to avoid accumulating remote element handles in the profiler.
async function routeMemory(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const session = await page.context().newCDPSession(page)
  await page.addInitScript(() => {
    window.contexts = { created: 0, lost: 0 }
    const seen = new WeakSet()
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (...args) {
      const context = original.apply(this, args)
      if (context && args[0] === 'webgl2' && !seen.has(this)) {
        seen.add(this)
        window.contexts.created++
        this.addEventListener('webglcontextlost', () => window.contexts.lost++)
      }
      return context
    }
  })
  await page.goto(url)
  for (let returns = 0; returns <= 80; returns++) {
    await page.waitForFunction(() => document.querySelector('[data-live=true] canvas') !== null)
    await session.send('HeapProfiler.collectGarbage')
    if (returns % 20 === 0) {
      const usage = await session.send('Runtime.getHeapUsage')
      console.log(
        JSON.stringify({
          returns,
          heapKiB: Math.round(usage.usedSize / 1024),
          backingKiB: Math.round(usage.backingStorageSize / 1024),
          contexts: await page.evaluate(() => window.contexts),
          canvases: await page.locator('canvas').count(),
          dom: await session.send('Memory.getDOMCounters'),
        }),
      )
    }
    if (returns === 80) break
    await page.evaluate(() => document.querySelector('.hero-actions a').click())
    await page.waitForURL('**/work')
    await page.waitForFunction(() => document.querySelector('canvas') === null)
    await page.evaluate(() => document.querySelector('.brand').click())
  }
  await page.close()
}

const browser = await chromium.launch(
  process.argv.includes('--software') ? {} : { channel: 'chromium' },
)
try {
  console.log(browser.version())
  if (process.argv.includes('--routes')) {
    await routeMemory(browser)
  } else {
    await profile(browser, 1440, 900)
    await profile(browser, 390, 844)
    await profile(browser, 360, 800, true)
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    await page.goto(url)
    await page.waitForSelector('[data-mode="reduced"]', { state: 'attached' })
    console.log(
      'Reduced motion',
      await page.evaluate(() => ({
        canvases: document.querySelectorAll('canvas').length,
        jsEncodedBytes: performance
          .getEntriesByType('resource')
          .filter((e) => new URL(e.name).pathname.endsWith('.js'))
          .reduce((s, e) => s + e.encodedBodySize, 0),
      })),
    )
  }
} finally {
  await browser.close()
}
