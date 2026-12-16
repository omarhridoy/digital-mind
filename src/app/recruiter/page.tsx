import type { Metadata } from 'next'
import Link from 'next/link'
import { getSiteContent } from '@/content'

export const metadata: Metadata = {
  title: 'Recruiter view',
  description: 'A compact HTML-first portfolio overview.',
}

export default async function RecruiterPage() {
  const { profile } = await getSiteContent()

  return (
    <main id="main" className="page-shell inner-page recruiter-page">
      <header className="recruiter-intro">
        <p className="eyebrow">A focused view</p>
        <h1>{profile.displayName}</h1>
        {profile.roleLine ? <p className="role-line">{profile.roleLine}</p> : null}
        <p className="intro-copy">
          An HTML-first entry point to selected work. Career evidence, résumé and contact details
          are held for owner review.
        </p>
      </header>
      <section className="recruiter-panel" aria-labelledby="recruiter-work-title">
        <div>
          <p className="eyebrow">Start here</p>
          <h2 id="recruiter-work-title">Project concepts</h2>
          <p>Explore the purpose-led directions in the current local preview.</p>
        </div>
        <Link className="button button-primary" href="/work">
          View selected work <span aria-hidden="true">↗</span>
        </Link>
      </section>
      <p className="recruiter-note">
        This view does not include unverified employment details, achievements, résumé files or
        contact links.
      </p>
    </main>
  )
}
