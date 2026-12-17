import { chromium, expect } from '@playwright/test'

const production = 'http://127.0.0.1:' + (process.env.DIGITAL_MIND_E2E_PORT ?? '4173')
const review = 'http://127.0.0.1:4189'
const browser = await chromium.launch({ channel: 'chromium' })

function probe() {
  const samples = (window.mindSample = { initial: 0, updates: 0, draws: 0 })
  const webgl = WebGL2RenderingContext.prototype
  const data = webgl.bufferData
  webgl.bufferData = function (...args) {
    samples.initial += args[1]?.byteLength ?? 0
    return data.apply(this, args)
  }
  const subData = webgl.bufferSubData
  webgl.bufferSubData = function (...args) {
    samples.updates += (args[4] ?? args[2]?.length ?? 0) * (args[2]?.BYTES_PER_ELEMENT ?? 0)
    return subData.apply(this, args)
  }
  const draw = webgl.drawArrays
  webgl.drawArrays = function (...args) {
    samples.draws++
    return draw.apply(this, args)
  }
}

async function transfers(page) {
  return page.evaluate(() => {
    const js = performance
      .getEntriesByType('resource')
      .filter(({ name }) => new URL(name).pathname.endsWith('.js'))
    return {
      resources: js.length,
      encoded: js.reduce((sum, item) => sum + item.encodedBodySize, 0),
      decoded: js.reduce((sum, item) => sum + item.decodedBodySize, 0),
    }
  })
}

async function profile(url, width, height, low = false) {
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: width < 700,
    hasTouch: width < 700,
    deviceScaleFactor: width < 700 ? 3 : 1,
  })
  try {
    const page = await context.newPage()
    await page.addInitScript(probe)
    if (low)
      await page.addInitScript(() =>
        Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 4 }),
      )
    await page.goto(url + '/mind')
    const scene = page.locator('.mind-visual')
    await expect(scene).toHaveAttribute('data-live', 'true', { timeout: 20_000 })
    const transfer = await transfers(page)
    const stage = page.locator('.mind-stage')
    const canvas = stage.locator('canvas')
    await canvas.scrollIntoViewIfNeeded()
    const box = await canvas.boundingBox()
    const gpu = await canvas.evaluate((element) => {
      const gl = element.getContext('webgl2')
      const info = gl?.getExtension('WEBGL_debug_renderer_info')
      return info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'Unavailable'
    })
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 12, y)
    const interaction = await canvas.evaluate(
      async (element, position) => {
        const root = document.querySelector('.mind-stage')
        const before = { ...window.mindSample }
        const samples = []
        let previous = Number(root.dataset.frames)
        const start = performance.now()
        let count = previous
        await new Promise((resolve) => {
          function step(now) {
            count = Number(root.dataset.frames)
            if (count !== previous) {
              samples.push(now)
              previous = count
            }
            if (now - start >= 4200) return resolve()
            const dx = Math.sin((now - start) / 600) * 70
            element.dispatchEvent(
              new PointerEvent('pointermove', {
                bubbles: true,
                pointerId: 1,
                isPrimary: true,
                pointerType: 'mouse',
                clientX: position.x + dx,
                clientY: position.y + Math.cos((now - start) / 550) * 25,
              }),
            )
            requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        })
        const times = samples
          .slice(1)
          .map((time, i) => time - samples[i])
          .sort((a, b) => a - b)
        return {
          frames: samples.length,
          fps:
            samples.length > 1
              ? +((1000 * (samples.length - 1)) / (samples.at(-1) - samples[0])).toFixed(2)
              : null,
          p95Ms: times.length ? +times[Math.floor(times.length * 0.95)].toFixed(2) : null,
          geometryBytesDuringOrbit: window.mindSample.initial - before.initial,
          changedBytesDuringOrbit: window.mindSample.updates - before.updates,
          drawsPerFrame: Number(root.dataset.draws),
          geometries: Number(root.dataset.geometries),
        }
      },
      { x, y },
    )
    await page.mouse.up()
    const picking = await canvas.evaluate(
      (element, position) => {
        const durations = []
        for (let i = 0; i < 120; i++) {
          element.dispatchEvent(
            new PointerEvent('pointermove', {
              pointerType: 'mouse',
              isPrimary: true,
              clientX: position.x + (i % 30),
              clientY: position.y - (i % 20),
            }),
          )
          durations.push(Number(document.querySelector('.mind-stage').dataset.pickMs))
        }
        durations.sort((a, b) => a - b)
        return { p95Ms: durations[113], maxMs: durations.at(-1), samples: durations.length }
      },
      { x, y },
    )
    // Allow a scheduled hover frame to finish before measuring a stable idle window.
    const idleFrames = await stage.evaluate(async (element) => {
      for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame)
      const before = Number(element.dataset.frames)
      await new Promise((resolve) => setTimeout(resolve, 700))
      return Number(element.dataset.frames) - before
    })
    const preFilter = await page.evaluate(() => ({ ...window.mindSample }))
    const preFrames = Number(await stage.getAttribute('data-frames'))
    await page
      .getByRole('navigation', { name: 'Filter by domain' })
      .getByRole('link', { name: 'Knowledge' })
      .click()
    await expect(page).toHaveURL(/domain=knowledge/)
    await expect
      .poll(async () => Number(await stage.getAttribute('data-frames')))
      .toBeGreaterThan(preFrames)
    const filter = await page.evaluate(
      (before) => ({
        geometryBytes: window.mindSample.initial - before.initial,
        attributeBytes: window.mindSample.updates - before.updates,
        draws: window.mindSample.draws - before.draws,
      }),
      preFilter,
    )
    const mode = await scene.getAttribute('data-mode')
    const navigation = []
    for (const path of ['/work', '/recruiter', '/work']) {
      await canvas.evaluate((element) => {
        window.previousMindContext = element.getContext('webgl2')
      })
      if (width < 700) {
        const menu = page.locator('.mobile-menu')
        if ((await menu.getAttribute('open')) === null) await menu.locator('summary').click()
      }
      await page
        .getByRole('navigation', { name: width < 700 ? 'Mobile navigation' : 'Main navigation' })
        .getByRole('link', { name: path === '/work' ? 'Work' : 'Recruiter view', exact: true })
        .click()
      await expect(page).toHaveURL(new RegExp(path + '$'))
      const departed = await page.locator('canvas').count()
      await page.goBack()
      await expect(scene).toHaveAttribute('data-live', 'true')
      await expect
        .poll(() => page.evaluate(() => window.previousMindContext?.isContextLost() ?? false))
        .toBe(true)
      navigation.push({ away: departed, returned: await canvas.count(), oldContextLost: true })
    }
    console.log(
      JSON.stringify({
        url,
        width,
        height,
        mode,
        gpu,
        transfer,
        interaction,
        picking,
        idleFrames,
        filter,
        navigation,
      }),
    )
  } finally {
    await context.close()
  }
}

try {
  console.log(browser.version())
  await profile(production, 1440, 900)
  await profile(review, 1440, 900)
  await profile(review, 390, 844)
  await profile(review, 360, 800, true)
  for (const path of ['/mind?view=list', '/mind', '/work', '/recruiter']) {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    await page.goto(production + path)
    await page.waitForLoadState('networkidle')
    console.log(
      JSON.stringify({
        path,
        mode: 'reduced',
        canvases: await page.locator('canvas').count(),
        transfer: await transfers(page),
      }),
    )
    await page.close()
  }
} finally {
  await browser.close()
}
