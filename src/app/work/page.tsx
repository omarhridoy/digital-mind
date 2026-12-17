import type { Metadata } from 'next'
import Link from 'next/link'
import { getSiteContent } from '@/content'
import { ProjectCard } from '@/components/project-card'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected product and engineering work.',
}

export default async function WorkPage() {
  const { projects } = await getSiteContent()
  const hasStudies = projects.some((project) => project.caseStudy)

  return (
    <main id="main" className="page-shell inner-page">
      <header className="page-intro">
        <h1>{hasStudies ? 'Selected work' : 'Ideas with a human point of view.'}</h1>
        {hasStudies && (
          <p className="intro-copy">
            Three projects in care, wellness and outdoor activity. Explore the products and the
            engineering decisions behind them.
          </p>
        )}
        <Link className="text-link" href="/recruiter">
          Recruiter view <span aria-hidden="true">↗</span>
        </Link>
      </header>
      {projects.length > 0 ? (
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} heading="h2" />
          ))}
        </div>
      ) : (
        <div className="empty-panel">
          <p className="eyebrow">Publication review</p>
          <h2>Project details are held for review.</h2>
          <p>There are no project claims or case studies in this production build.</p>
          <Link className="text-link" href="/recruiter">
            Open recruiter view <span aria-hidden="true">↗</span>
          </Link>
        </div>
      )}
    </main>
  )
}
