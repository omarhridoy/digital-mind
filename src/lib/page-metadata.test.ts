import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

test('local builds have page metadata without a public origin', async () => {
  vi.stubEnv('DIGITAL_MIND_SITE_ORIGIN', undefined)
  const { metadataBase, pageMetadata } = await import('./page-metadata')
  const metadata = pageMetadata('/mind', 'Explore My Mind')
  expect(metadataBase).toBeUndefined()
  expect(metadata.title).toBe('Explore My Mind')
  expect(metadata.alternates).toBeUndefined()
  expect(metadata.openGraph?.images).toBeUndefined()
})

test('an explicit HTTPS origin produces canonical and sharing URLs', async () => {
  vi.stubEnv('DIGITAL_MIND_SITE_ORIGIN', 'https://example.test')
  const { pageMetadata } = await import('./page-metadata')
  const metadata = pageMetadata('/mind', 'Explore My Mind')
  expect(metadata.alternates?.canonical).toEqual(new URL('https://example.test/mind'))
  expect(metadata.openGraph?.images).toMatchObject([
    {
      url: new URL('https://example.test/images/living-core-social.jpg'),
      width: 1200,
      height: 630,
    },
  ])
})

test.each(['http://example.test', 'https://example.test/path', 'https://user@example.test'])(
  'configuration rejects unexpected origins: %s',
  async (origin) => {
    vi.stubEnv('DIGITAL_MIND_SITE_ORIGIN', origin)
    await expect(import('./page-metadata')).rejects.toThrow('must be an HTTPS origin')
  },
)
