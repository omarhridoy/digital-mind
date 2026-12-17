// Export the last five poses straight from the two-pass WebGL renderer.
// Retain the approved Living Core poster and Curiosity detail crop.
import { chromium } from '@playwright/test'
import { writeFile } from 'node:fs/promises'

const browser = await chromium.launch({ channel: 'chromium' })
const storyOnly = process.argv.includes('--phase-06')
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  })
  await page.addInitScript(() => {
    const proto = WebGL2RenderingContext.prototype
    const draw = proto.drawArrays
    proto.drawArrays = function (mode, first, count) {
      draw.call(this, mode, first, count)
      if (mode !== this.POINTS || !window.target) return
      const program = this.getParameter(this.CURRENT_PROGRAM)
      const index = this.getUniform(program, this.getUniformLocation(program, 'chapter'))
      if (Math.abs(index - window.target) > 0.0001) return
      window.pose = this.canvas.toDataURL('image/webp', 0.96)
      window.target = null
    }
  })
  await page.goto(storyOnly ? 'http://127.0.0.1:4186/' : 'http://localhost:3000/')
  await page.waitForSelector('[data-live=true] canvas')
  await page.evaluate(() => document.fonts.ready.then(() => true))
  const sections = page.locator('.journey > section')
  for (let i = 2; i < (await sections.count()); i++) {
    if (storyOnly && i !== 3 && i !== 4) continue
    const id = await sections.nth(i).evaluate((el, index) => {
      window.target = index
      el.scrollIntoView({ behavior: 'instant' })
      return el.querySelector('.chapter-alias').id
    }, i)
    await page.waitForFunction(() => !window.target)
    const url = await page.evaluate(() => window.pose)
    if (!url.startsWith('data:image/webp;')) throw Error('WebP export failed')
    const buffer = Buffer.from(url.split(',')[1], 'base64')
    await writeFile('public/images/' + id + '.webp', buffer)
    console.log(id, buffer.length)
  }
} finally {
  await browser.close()
}
