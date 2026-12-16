import { chromium } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

// Record the actual development preview, including the local-only role line.
const stem = 'docs/phase-reports/assets/phase-03-'
const browser = await chromium.launch({ channel: 'chromium' })
async function capture(width, height) {
  const mobile = width < 760
  const viewport = { width, height }
  const name = mobile ? 'mobile-' + width : 'desktop'
  const context = await browser.newContext({
    viewport,
    hasTouch: mobile,
    isMobile: mobile,
    recordVideo: width === 360 ? undefined : { dir: 'test-results/recordings', size: viewport },
  })
  const page = await context.newPage()
  const shot = (label) => page.screenshot({ path: stem + name + '-' + label + '.png' })
  await page.goto('http://localhost:3000/')
  await page.waitForSelector('.role-line')
  await page.waitForSelector('[data-live="true"] .live-core')
  await page.waitForFunction(
    () => getComputedStyle(document.querySelector('.live-core')).opacity === '1',
  )
  await page.evaluate(() => document.fonts.ready.then(() => true))
  await shot('home')
  if (width !== 360) {
    // Durations are the playback timing for the review clip.
    await page.evaluate(async (mobile) => {
      const distance = document.querySelector('#home').offsetHeight
      const start = performance.now()
      await new Promise((resolve) => {
        function frame(now) {
          const time = Math.max(0, (now - start) / 1000)
          if (!mobile) {
            window.dispatchEvent(
              new PointerEvent('pointermove', {
                pointerType: 'mouse',
                clientX: innerWidth * (0.5 + 0.44 * Math.sin(time * 1.35)),
                clientY: innerHeight * (0.5 - 0.38 * Math.sin(time * 1.7)),
              }),
            )
          }
          const t = Math.max(0, Math.min(1, (time - 3) / 3.6))
          scrollTo({ top: distance * (0.5 - 0.5 * Math.cos(Math.PI * t)), behavior: 'instant' })
          if (time < 9) requestAnimationFrame(frame)
          else resolve()
        }
        requestAnimationFrame(frame)
      })
    }, mobile)
    await page.locator('[data-live="true"] canvas').waitFor()
    await shot('curiosity')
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
        '-9',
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
  await still.goto('http://localhost:3000/')
  await still.waitForSelector('[data-mode="reduced"]')
  await still.evaluate(async () => {
    await document.fonts.ready
    await document.querySelector('.hero-art').decode()
  })
  if (await still.locator('canvas').count()) throw Error('Unexpected canvas in static mode')
  await still.screenshot({ path: stem + name + '-static.png' })
  if (width !== 360) {
    await still.locator('.scroll-cue').click()
    await still.screenshot({ path: stem + name + '-static-curiosity.png' })
  }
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
