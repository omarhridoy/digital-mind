import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'

const port = process.env.DIGITAL_MIND_E2E_PORT ?? '4173'

// Separate from heap sampling. Hold each handle only until its canvas reports
// context loss, then verify it using the corresponding WebGL object predicate.
const b = await chromium.launch({ channel: 'chromium' })
try {
  const page = await b.newPage()
  const c = await page.context().newCDPSession(page)
  await page.addInitScript(() => {
    const p = WebGL2RenderingContext.prototype
    window.results = []
    const seen = new WeakMap()
    for (const key of ['Buffer', 'Program', 'Texture', 'Framebuffer', 'VertexArray', 'Shader']) {
      const name = 'create' + key,
        fn = p[name]
      p[name] = function (...a) {
        const handle = fn.apply(this, a)
        if (!seen.has(this)) {
          const arr = []
          seen.set(this, arr)
          this.canvas.addEventListener(
            'webglcontextlost',
            () => {
              window.results.push([
                this.isContextLost(),
                arr.length,
                arr.filter(([k, h]) => this['is' + k](h)).length,
              ])
              arr.length = 0
            },
            { once: true },
          )
        }
        seen.get(this).push([key, handle])
        return handle
      }
    }
  })
  await page.goto(`http://127.0.0.1:${port}/work`)
  async function listeners() {
    const counts = []
    for (const expression of ['window', 'document']) {
      const { result } = await c.send('Runtime.evaluate', { expression })
      const { listeners } = await c.send('DOMDebugger.getEventListeners', {
        objectId: result.objectId,
      })
      counts.push(
        listeners
          .filter((e) =>
            ['pointerleave', 'visibilitychange', 'pointermove', 'scroll', 'pageshow'].includes(
              e.type,
            ),
          )
          .map((e) => e.type)
          .sort(),
      )
      await c.send('Runtime.releaseObject', { objectId: result.objectId })
    }
    return counts
  }
  console.log('baseline', await listeners())
  for (let i = 0; i < 5; i++) {
    await page.evaluate(() => document.querySelector('.brand').click())
    await page.waitForFunction(() => !!document.querySelector('[data-live=true] canvas'))
    if (i === 4) console.log('mounted', await listeners())
    await page.evaluate(() => document.querySelector('.hero-actions a').click())
    await page.waitForFunction((n) => window.results.length > n, i)
  }
  const results = await page.evaluate(() => window.results)
  console.log('exit', await listeners(), results)
  for (const [lost, total, valid] of results) {
    assert.equal(lost, true)
    assert.ok(total > 0)
    assert.equal(valid, 0)
  }
} finally {
  await b.close()
}
