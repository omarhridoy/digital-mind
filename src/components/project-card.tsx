import Link from 'next/link'
import type { ProjectContent } from '@/content/schema'

function ProjectArtwork({ slug }: { slug: string }) {
  if (slug === 'alongside') {
    return (
      <div className="project-art alongside-art" aria-hidden="true">
        <div className="care-orbit orbit-outer" />
        <div className="care-orbit orbit-inner" />
        <span className="care-person">You</span>
        <span className="care-node care-node-one">Today</span>
        <span className="care-node care-node-two">Circle</span>
        <span className="care-node care-node-three">Care</span>
      </div>
    )
  }

  if (slug === 'rupo') {
    return (
      <div className="project-art rupo-art" aria-hidden="true">
        <div className="record-ring">
          <span />
        </div>
        <div className="record-line">
          <i />
          <b />
          <i />
        </div>
        <div className="record-line record-line-short">
          <i />
          <b />
          <i />
        </div>
        <div className="record-line">
          <i />
          <b />
          <i />
        </div>
      </div>
    )
  }

  return (
    <div className="project-art territory-art" aria-hidden="true">
      <div className="territory-grid">
        {Array.from({ length: 25 }, (_, index) => (
          <i
            className={index % 7 === 0 || index === 16 ? 'cell cell-active' : 'cell'}
            key={index}
          />
        ))}
      </div>
      <span className="territory-path" />
      <span className="territory-pin pin-one" />
      <span className="territory-pin pin-two" />
    </div>
  )
}

export function ProjectCard({ project }: { project: ProjectContent }) {
  return (
    <article className={`project-card project-${project.slug}`}>
      <ProjectArtwork slug={project.slug} />
      <div className="project-card-body">
        <p className="eyebrow">{project.theme} · Concept preview</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <Link className="text-link" href={`/work/${project.slug}`}>
          Explore the {project.title} concept <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}
