import Link from 'next/link'
import type { NavigationItem } from '@/content/schema'
import { ChapterMenu } from './living-core/chapter-menu'
import { NavigationMenu } from './navigation-menu'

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
              prefetch={false}
              key={item.id}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <NavigationMenu className="mobile-menu" label="Menu">
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link href={item.href} key={item.id} prefetch={false}>
                {item.label}
              </Link>
            ))}
          </nav>
        </NavigationMenu>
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
