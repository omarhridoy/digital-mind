import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSiteContent } from '@/content'
import { getMindGraph } from '@/content/mind-server'
import { regionColor, regionLabel, relatedNodes } from '@/content/mind'
import { pageMetadata } from '@/lib/page-metadata'
import '../mind.css'

// Node pages: path-following by reading. Static params come from the
// production graph; résumé draft nodes exist only in development preview
// (getMindGraph), so they render on demand locally and 404 in production.
export async function generateStaticParams() {
  const graph = await getMindGraph(await getSiteContent())
  return graph.nodes.map((node) => ({ slug: node.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const graph = await getMindGraph(await getSiteContent())
  const node = graph.nodes.find((item) => item.id === slug)
  if (!node) return {}
  return pageMetadata(`/mind/${node.id}`, node.label, node.description)
}

export default async function MindNodePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const graph = await getMindGraph(await getSiteContent())
  const node = graph.nodes.find((item) => item.id === slug)
  if (!node) notFound()
  const connections = relatedNodes(graph, node.id)
  const backHref = node.region === 'centre' ? '/mind#mind-opening' : `/mind#mind-${node.region}`

  return (
    <main id="main" className="page-shell mind-node-page">
      <Link className="mind-back" href={backHref}>
        ← Back to {regionLabel(node.region)}
      </Link>
      <header className="mind-node-heading">
        <p className="eyebrow" style={{ color: regionColor(node.region) }}>
          {regionLabel(node.region)}
        </p>
        <h1>{node.label}</h1>
        <p className="mind-node-description">{node.description}</p>
        {node.context && <p className="mind-context">{node.context}</p>}
        {node.link && (
          <a className="text-link" href={node.link.href}>
            {node.link.label} <span aria-hidden="true">↗</span>
          </a>
        )}
      </header>
      {connections.length > 0 && (
        <section className="mind-connections" aria-labelledby="mind-connections-title">
          <h2 id="mind-connections-title">Connections</h2>
          <p>Follow a pathway to keep travelling the network.</p>
          <ul>
            {connections.map(({ edge, node: other }) => (
              <li key={edge.id}>
                <Link className="mind-node-link" href={`/mind/${other.id}`}>
                  <span
                    className="mind-region-mark"
                    style={{ color: regionColor(other.region) }}
                    aria-hidden="true"
                  />
                  {other.label} <span aria-hidden="true">↗</span>
                </Link>
                <p>{edge.explanation}</p>
                {edge.evidence && (
                  <a className="mind-evidence" href={edge.evidence.href}>
                    {edge.evidence.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      <Link className="mind-back" href="/mind#mind-index">
        ← Every node
      </Link>
    </main>
  )
}
