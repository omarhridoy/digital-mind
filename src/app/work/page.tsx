import type { Metadata } from 'next'
import Link from 'next/link'
import { getSiteContent } from '@/content'
import { ProjectCard } from '@/components/project-card'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Purpose-led project concepts and case study foundations.',
}

export default async function WorkPage() {
  const { projects } = await getSiteContent()

  return (
    <main id="main" className="page-shell inner-page">
      <header className="page-intro">
        <p className="eyebrow">Selected work</p>
        <h1>Ideas with a human point of view.</h1>
        <p className="intro-copy">
          Purpose-led project directions, presented as concepts until their public details are
          verified.
        </p>
      </header>
      {projects.length > 0 ? (
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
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
