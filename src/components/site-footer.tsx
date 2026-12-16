import Link from 'next/link'

export function SiteFooter({ isLocalPreview }: { isLocalPreview: boolean }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>The Digital Mind</p>
        <p>{isLocalPreview ? 'Local development preview' : 'A portfolio in progress'}</p>
        <Link href="/recruiter">Recruiter view</Link>
      </div>
    </footer>
  )
}
