import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { stat } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const path = resolve(process.argv[2] ?? 'private/phase-07-review/index.html')
const url = pathToFileURL(path).href
const browser = await chromium.launch({ channel: 'chromium' })
try {
  const context = await browser.newContext({ offline: true })
  const page = await context.newPage()
  await page.goto(url)
  const resources = await page
    .locator('a[href]')
    .evaluateAll((links) => links.map((link) => link.href).filter((href) => !href.includes('#')))
  for (const resource of resources) {
    if (!(await stat(new URL(resource))).size) throw Error('Empty review file: ' + resource)
  }
  const counts = await page.evaluate(async () => {
    const images = Array.from(document.images)
    for (const image of images) {
      image.loading = 'eager'
      await image.decode()
      if (!image.naturalWidth) throw Error('Missing review still')
    }
    const videos = Array.from(document.querySelectorAll('video'))
    for (const video of videos) {
      if (video.readyState < 1)
        await new Promise((resolve, reject) => {
          video.addEventListener('loadedmetadata', resolve, { once: true })
          video.addEventListener('error', reject, { once: true })
        })
      if (!Number.isFinite(video.duration) || video.duration <= 2)
        throw Error('Missing review recording')
      video.muted = true
      await video.play()
      video.pause()
      const seeked = new Promise((resolve) =>
        video.addEventListener('seeked', resolve, { once: true }),
      )
      video.currentTime = video.duration / 2
      await seeked
    }
    return { images: images.length, videos: videos.length }
  })
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const fits = await page.evaluate(() => document.documentElement.scrollWidth === innerWidth)
    if (!fits) throw Error('Offline gallery overflows at ' + width)
  }
  console.log(JSON.stringify({ links: resources.length, ...counts, widths: [320, 390, 768, 1440] }))
} finally {
  await browser.close()
}
