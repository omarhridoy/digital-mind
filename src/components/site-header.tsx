import Link from 'next/link'
import type { NavigationItem } from '@/content/schema'
import { ChapterMenu } from './living-core/chapter-menu'

export function SiteHeader({
  navigation,
  isLocalPreview,
  hasPrivateCaseStudies,
}: {
  navigation: NavigationItem[]
  isLocalPreview: boolean
  hasPrivateCaseStudies: boolean
}) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" prefetch={false}>
          <span className="brand-mark">OM</span>
          <span className="brand-name">The Digital Mind</span>
        </Link>
        <ChapterMenu />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              className={item.href === '/recruiter' ? 'nav-recruiter' : undefined}
              href={item.href}
              prefetch={item.href === '/' || item.href === '/mind' ? false : null}
              key={item.id}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <details name="site-menu" className="mobile-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.id}
                prefetch={item.href === '/' || item.href === '/mind' ? false : null}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
      {isLocalPreview ? (
        <p className="preview-ribbon">
          {hasPrivateCaseStudies
            ? 'Private preview · case study drafts'
            : 'Local preview · draft project concepts'}
        </p>
      ) : null}
    </header>
  )
}
