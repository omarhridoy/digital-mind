import { chromium } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

// Record the actual development preview, including the local-only role line.
const stem = 'docs/phase-reports/assets/phase-04-'
const browser = await chromium.launch({ channel: 'chromium' })
async function capture(width, height) {
  const mobile = width < 760
  const viewport = { width, height }
  const name = mobile ? 'mobile-' + width : 'desktop'
  const context = await browser.newContext({
    viewport,
    hasTouch: mobile,
    isMobile: mobile,
    recordVideo: process.argv.includes('--stills')
      ? undefined
      : { dir: 'test-results/recordings', size: viewport },
  })
  const page = await context.newPage()

  const url = 'http://localhost:3000/'
  await page.goto(url)
  await page.waitForSelector('.role-line')
  await page.waitForSelector('[data-live=true] canvas')
  await page.waitForFunction(
    () => getComputedStyle(document.querySelector('.live-core')).opacity === '1',
  )
  await page.evaluate(() => document.fonts.ready.then(() => true))
  const offsets = await page
    .locator('.journey > section')
    .evaluateAll((sections) =>
      sections.map((s) => s.getBoundingClientRect().top - sections[0].getBoundingClientRect().top),
    )
  async function gallery(view, staticOnly) {
    for (let i = 0; i < offsets.length; i++) {
      const section = view.locator('.journey > section').nth(i)
      await section.evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
      if (staticOnly) await section.locator('img').evaluate((img) => img.decode())
      else
        await view.waitForFunction((index) => {
          const gl = document.querySelector('canvas').getContext('webgl2')
          const program = gl.getParameter(gl.CURRENT_PROGRAM)
          return (
            program &&
            Math.abs(gl.getUniform(program, gl.getUniformLocation(program, 'chapter')) - index) <
              0.0001
          )
        }, i)
      const fit = await section.evaluate((el) => {
        const text = el.querySelector('.hero-copy,.chapter-copy').getBoundingClientRect()
        const art = el.querySelector('.still-frame')
        return (
          text.top >= document.querySelector('header').getBoundingClientRect().bottom - 1 &&
          text.bottom <= innerHeight &&
          text.right <= innerWidth &&
          document.documentElement.scrollWidth <= innerWidth &&
          !!art
        )
      })
      if (!fit) throw Error('Copy exceeded viewport ' + name + ' ' + i)
      await view.screenshot({
        path: stem + name + (staticOnly ? '-static' : '') + '-0' + (i + 1) + '.jpg',
        quality: 94,
      })
    }
  }
  await gallery(page, false)
  if (page.video()) {
    // The offsets and easing belong to this recording only. Visitors control their own pace.
    await page.evaluate(
      async ({ mobile, offsets }) => {
        scrollTo({ top: 0, behavior: 'instant' })
        const start = performance.now()
        await new Promise((resolveFrame) => {
          function frame(now) {
            const time = Math.max(0, (now - start) / 1000)
            if (!mobile)
              window.dispatchEvent(
                new PointerEvent('pointermove', {
                  pointerType: 'mouse',
                  clientX: innerWidth * (0.5 + 0.43 * Math.sin(time * 1.2)),
                  clientY: innerHeight * (0.5 - 0.32 * Math.sin(time * 0.84)),
                }),
              )
            const slot = Math.max(0, (time - 2.5) / 4)
            const i = Math.min(5, Math.floor(slot))
            const blend = 0.5 - 0.5 * Math.cos(Math.min(1, (slot - i) * 2) * Math.PI)
            scrollTo({
              top: offsets[i] + (offsets[i + 1] - offsets[i]) * blend,
              behavior: 'instant',
            })
            if (time < 26.5) requestAnimationFrame(frame)
            else resolveFrame()
          }
          requestAnimationFrame(frame)
        })
      },
      { mobile, offsets },
    )
    await page.waitForSelector('[data-live=true][data-chapter=becoming] canvas')
  }
  const video = page.video()
  await context.close()
  if (video) {
    // Omit browser startup. VP9 4:4:4 avoids a green strip during hardware
    // playback of the recorder's original 4:2:0 stream on the review laptop.
    const ffmpeg = resolve(chromium.executablePath(), '../../../ffmpeg-1013/ffmpeg-win64.exe')
    execFileSync(
      ffmpeg,
      [
        '-loglevel',
        'error',
        '-sseof',
        '-26',
        '-i',
        await video.path(),
        '-an',
        '-pix_fmt',
        'yuv444p',
        '-c:v',
        'libvpx-vp9',
        '-threads',
        '4',
        '-row-mt',
        '1',
        '-deadline',
        'realtime',
        '-cpu-used',
        '5',
        '-crf',
        '16',
        '-b:v',
        '4200k',
        '-y',
        stem + name + '.webm',
      ],
      { windowsHide: true },
    )
  }

  const still = await browser.newPage({
    viewport,
    hasTouch: mobile,
    isMobile: mobile,
    reducedMotion: 'reduce',
  })
  await still.goto(url)
  await still.waitForSelector('[data-mode=reduced]')
  await still.evaluate(() => document.fonts.ready.then(() => true))
  if (await still.locator('canvas').count()) throw Error('Unexpected WebGL in static mode')
  await gallery(still, true)
  await still.close()
  console.log('Captured', name)
}
try {
  await capture(1440, 900)
  await capture(390, 844)
  await capture(360, 800)
} finally {
  await browser.close()
}
