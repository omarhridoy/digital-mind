import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { getSiteContent } from '@/content'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'
import './projects.css'
import { site } from '@/lib/site'

const spaceGrotesk = localFont({
  src: '../../public/fonts/space-grotesk-latin-variable.woff2',
  weight: '300 700',
  display: 'swap',
  variable: '--font-display',
  preload: true,
})

const inter = localFont({
  src: '../../public/fonts/inter-latin-variable.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-body',
  preload: false,
})

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getSiteContent()
  const isLocalPreview = process.env.NODE_ENV === 'development'

  return (
    <html lang="en-AU" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader
          navigation={content.navigation}
          isLocalPreview={isLocalPreview}
          hasPrivateCaseStudies={content.projects.some(
            (project) => project.caseStudy?.approval === 'pending',
          )}
        />
        {children}
        <SiteFooter isLocalPreview={isLocalPreview} />
      </body>
    </html>
  )
}
