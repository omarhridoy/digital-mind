import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'

const port = process.env.DIGITAL_MIND_E2E_PORT ?? '4173'

// Keep only counters and weak keys. Holding elements in the test driver skews heap readings.
function instrument() {
  const audit = (window.audit = { created: 0, lost: 0, draws: 0, frames: 0, resources: {} })
  const proto = WebGL2RenderingContext.prototype
  const canvases = new WeakSet()
  const original = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (...args) {
    const gl = original.apply(this, args)
    if (gl && args[0] === 'webgl2' && !canvases.has(this)) {
      canvases.add(this)
      audit.created++
      this.addEventListener('webglcontextlost', () => audit.lost++, { once: true })
    }
    return gl
  }
  for (const kind of [
    'Buffer',
    'VertexArray',
    'Program',
    'Shader',
    'Texture',
    'Framebuffer',
    'Renderbuffer',
  ]) {
    const counts = (audit.resources[kind] = [0, 0])
    for (const [index, verb] of ['create', 'delete'].entries()) {
      const name = verb + kind
      const method = proto[name]
      proto[name] = function (...args) {
        const result = method.apply(this, args)
        if (index ? args[0] : result) counts[index]++
        return result
      }
    }
  }
  const draw = proto.drawArrays
  proto.drawArrays = function (...args) {
    audit.draws++
    return draw.apply(this, args)
  }
  const frame = requestAnimationFrame.bind(window)
  window.requestAnimationFrame = (fn) =>
    frame((time) => {
      audit.frames++
      fn(time)
    })
  window.sampleIdle = async () => {
    const draws = audit.draws,
      frames = audit.frames
    for (let i = 0; i < 8; i++) await new Promise(frame)
    return { draws: audit.draws - draws, frames: audit.frames - frames }
  }
}

async function exercise({ count, action }) {
  const next = () => new Promise(requestAnimationFrame)
  async function until(check) {
    const start = performance.now()
    while (!check()) {
      if (performance.now() - start > 10000)
        throw Error('Page did not settle: ' + location.pathname)
      await next()
    }
  }
  const one = (selector) => document.querySelector(selector)
  const mounted = () =>
    action === 'control' ? one('[data-mode=reduced]') : one('[data-live=true] canvas')
  if (action !== 'exit') await until(mounted)
  for (let i = 0; i < count; i++) {
    if (action === 'toggle') one('.motion-switch').click()
    else one('.hero-actions a').click()
    await until(
      () =>
        !one('canvas') &&
        window.audit.created === window.audit.lost &&
        (action === 'toggle' ? one('[data-mode=static]') : one('.work-page, .inner-page')),
    )
    if (action === 'toggle') one('.motion-switch').click()
    else one('.brand').click()
    await until(mounted)
  }
  if (action === 'exit') {
    one('.hero-actions a').click()
    await until(
      () => !one('canvas') && one('.inner-page') && window.audit.created === window.audit.lost,
    )
  }
}

async function run(browser, action, cycles) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: action === 'control' ? 'reduce' : 'no-preference',
  })
  const session = await page.context().newCDPSession(page)
  await page.addInitScript(instrument)
  await page.goto(`http://127.0.0.1:${port}/`)
  const samples = []
  for (let i = 0; i <= cycles; i += 40) {
    await page.evaluate(exercise, { count: i ? 40 : 0, action })
    await session.send('HeapProfiler.collectGarbage')
    const heap = await session.send('Runtime.getHeapUsage')
    const { nodes, jsEventListeners } = await session.send('Memory.getDOMCounters')
    const contexts = await page.evaluate(() => window.audit.created - window.audit.lost)
    samples.push([
      i,
      Math.round(heap.usedSize / 1024),
      Math.round(heap.backingStorageSize / 1024),
      nodes,
      jsEventListeners,
      contexts,
    ])
    assert.equal(contexts, action === 'control' ? 0 : 1)
  }
  await page.evaluate(exercise, { count: 0, action: 'exit' })
  await session.send('HeapProfiler.collectGarbage')
  const idle = await page.evaluate(() => window.sampleIdle())
  const { created, lost, resources } = await page.evaluate(() => window.audit)
  console.log(JSON.stringify({ action, samples, created, lost, resources, idle }))
  assert.equal(created, lost)
  assert.equal(idle.draws, 0)
  await page.close()
}

const browser = await chromium.launch({ channel: 'chromium' })
try {
  console.log('Cycles, JS KiB, backing KiB, DOM nodes, listeners, live contexts')
  for (const action of ['routes', 'toggle', 'control']) await run(browser, action, 240)
} finally {
  await browser.close()
}
