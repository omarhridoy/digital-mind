import type { Metadata } from 'next'
import { site } from './site'

function configuredOrigin(value: string | undefined) {
  if (!value) return undefined

  const url = URL.parse(value)
  if (url?.protocol !== 'https:' || url.username || url.password || url.href !== url.origin + '/') {
    throw new Error('DIGITAL_MIND_SITE_ORIGIN must be an HTTPS origin.')
  }
  return url
}

export const metadataBase = configuredOrigin(process.env.DIGITAL_MIND_SITE_ORIGIN)

export function pageMetadata(
  path: string,
  title?: string,
  description: string = site.description,
): Metadata {
  const label = title ? `${title} | ${site.name}` : site.name
  const url = metadataBase && new URL(path, metadataBase)
  return {
    title: title ?? { absolute: site.name },
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      siteName: site.name,
      title: label,
      description,
      ...(url && {
        url,
        images: [
          {
            url: new URL('/images/living-core-social.jpg', metadataBase),
            width: 1200,
            height: 630,
            alt: 'Blue and amber filaments in the Living Core.',
          },
        ],
      }),
    },
  }
}
