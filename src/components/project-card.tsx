import Link from 'next/link'
import type { ProjectContent } from '@/content/schema'
import { projectStages } from '@/content/projects'
import { ProjectPreview } from './case-study'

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

export function ProjectCard({
  project,
  heading: Heading = 'h3',
}: {
  project: ProjectContent
  heading?: 'h2' | 'h3'
}) {
  const study = project.caseStudy
  return (
    <article className={`project-card project-${project.slug}${study ? ' case-card' : ''}`}>
      {study?.preview ? (
        <ProjectPreview compact preview={study.preview} />
      ) : (
        !study && <ProjectArtwork slug={project.slug} />
      )}
      <div className="project-card-body">
        <p className="eyebrow case-category">
          {study?.category ?? project.theme + ' · Concept preview'}
        </p>
        <Heading>{project.title}</Heading>
        <p>{study?.shortSummary ?? project.summary}</p>
        {study && (
          <>
            <p className="card-stage">{projectStages[study.status]}</p>
            <ul className="case-technologies" aria-label="Technologies present in source">
              {study.technologies.map((tech) => (
                <li key={tech.id}>{tech.label}</li>
              ))}
            </ul>
            {study.contribution && <p>{study.contribution.text}</p>}
            {study.demo && (
              <a className="text-link" href={study.demo.href}>
                {study.demo.label}
              </a>
            )}
          </>
        )}
        <Link className="text-link" href={`/work/${project.slug}`} prefetch={false}>
          {study ? (
            <>
              <span>Read case study</span>
              <span className="visually-hidden"> for {project.title}</span>
            </>
          ) : (
            `Explore the ${project.title} concept`
          )}{' '}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}
