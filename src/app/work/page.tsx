import Link from 'next/link'
import { getSiteContent } from '@/content'
import { ProjectCard } from '@/components/project-card'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/work', 'Work', 'Selected product and engineering work.')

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
          <h2>Project details are held for review.</h2>
          <Link className="text-link" href="/recruiter">
            Open recruiter view <span aria-hidden="true">↗</span>
          </Link>
        </div>
      )}
    </main>
  )
}
