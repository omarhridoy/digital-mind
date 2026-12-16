import type { Metadata } from 'next'
import Link from 'next/link'
import { getSiteContent } from '@/content'

export const metadata: Metadata = {
  title: 'Mind',
  description: 'A static, accessible chapter map for the Neural Universe direction.',
}

export default async function MindPage() {
  const { mind } = await getSiteContent()

  return (
    <main id="main" className="page-shell inner-page mind-page">
      <header className="page-intro mind-intro">
        <p className="eyebrow">Neural Universe · static chapter map</p>
        <h1>Follow the connections.</h1>
        <p className="intro-copy">
          A clear chapter list keeps this view usable with a keyboard, on a small screen, and
          without a 3D scene.
        </p>
      </header>
      <nav className="chapter-nav" aria-label="Neural Universe chapters">
        {mind.nodes.map((node, index) => (
          <a href={`#${node.id}`} key={node.id}>
            <span className="chapter-index">0{index + 1}</span>
            <span>{node.label}</span>
            <span className="chapter-arrow" aria-hidden="true">
              ↘
            </span>
          </a>
        ))}
      </nav>
      <div className="cluster-grid">
        {mind.clusters.map((cluster, index) => {
          const nodes = mind.nodes.filter((node) => node.clusterId === cluster.id)
          return (
            <section
              className={`cluster-card cluster-${index + 1}`}
              aria-labelledby={`cluster-${cluster.id}`}
              key={cluster.id}
            >
              <p className="eyebrow">Cluster 0{index + 1}</p>
              <h2 id={`cluster-${cluster.id}`}>{cluster.label}</h2>
              <div className="cluster-path" aria-hidden="true" />
              <ol className="chapter-list">
                {nodes.map((node) => (
                  <li id={node.id} key={node.id}>
                    <span className="node-marker" aria-hidden="true" />
                    <div>
                      <h3>{node.label}</h3>
                      <p>{node.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )
        })}
      </div>
      <p className="mind-note">
        This Phase 02 view is HTML and CSS only. The interactive mind graph remains a later phase.
      </p>
      <Link className="text-link" href="/work">
        Continue to selected work <span aria-hidden="true">↗</span>
      </Link>
    </main>
  )
}
