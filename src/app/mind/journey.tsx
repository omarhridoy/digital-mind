'use client'

import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  domains,
  regionColor,
  regionLabel,
  type Domain,
  type GraphNode,
  type MindGraph,
  type Region,
} from '@/content/mind'
import { GraphView } from './graph-view'
// Lazy: the prototype panel is preview-gated, so its code should not
// ship in the production /mind initial bundle at all.
const AskPanel = lazy(() => import('./ask-panel').then((module) => ({ default: module.AskPanel })))
import { stopAt, type JourneyStop } from './scroll'

// Scroll journey through the six clusters (Omar's chosen design, 2026-12-18):
// one persistent universe, camera travels cluster to cluster as sections
// pass, nodes open their own pages. No dock, search, filters or panels.
const order: Domain[] = ['knowledge', 'experience', 'creations', 'memories', 'values', 'future']

// Section copy reuses approved chapter descriptions from the graph itself;
// the framing lines describe the cluster, never new claims about Omar.
const framing: Record<Domain, string> = {
  knowledge: 'The toolkit: languages, frameworks and systems, grouped as they are used.',
  experience: 'Roles and study, in the order they shaped the practice.',
  creations: 'Work branching outward from the network.',
  memories: 'Milestones the network still carries.',
  values: 'What the pathways are for.',
  future: 'Where the network is growing next.',
}

type Stop = { id: string; label: string; region: Region | 'all' }

export function MindJourney({
  graph,
  askEnabled = false,
}: {
  graph: MindGraph
  askEnabled?: boolean
}) {
  const router = useRouter()
  const [focus, setFocus] = useState<Region | 'all'>('all')
  const [activeStop, setActiveStop] = useState('mind-opening')
  const [highlight, setHighlight] = useState<ReadonlySet<string>>(new Set())
  const root = useRef<HTMLDivElement>(null)
  // Fractional stop index scrubbed by scroll, read per frame by the
  // renderer; discrete state below only tracks the nearest stop for the
  // progress nav and highlight clearing.
  const progress = useRef(0)
  const stops: Stop[] = useMemo(
    () => [
      { id: 'mind-opening', label: 'The whole mind', region: 'all' },
      ...order.map((domain) => ({
        id: `mind-${domain}`,
        label: domains[domain].label,
        region: domain as Region,
      })),
      ...(askEnabled ? [{ id: 'mind-ask', label: 'Ask My Mind', region: 'all' as const }] : []),
      { id: 'mind-index', label: 'Every node', region: 'all' },
    ],
    [askEnabled],
  )
  const stopRegions = useMemo<JourneyStop[]>(() => stops.map((stop) => stop.region), [stops])

  useEffect(() => {
    const sections = Array.from(
      root.current?.querySelectorAll<HTMLElement>('section[data-region]') ?? [],
    )
    if (!sections.length) return
    const offsets: number[] = []
    let current = -1
    function scroll() {
      progress.current = stopAt(window.scrollY, offsets)
      const nearest = Math.min(stops.length - 1, Math.max(0, Math.round(progress.current)))
      if (nearest !== current) {
        current = nearest
        setFocus(stops[nearest].region)
        setActiveStop(stops[nearest].id)
        if (stops[nearest].id !== 'mind-ask') setHighlight(new Set())
      }
    }
    function measure() {
      const top =
        Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      sections.forEach((section, i) => {
        offsets[i] = section.getBoundingClientRect().top + window.scrollY - top
      })
      scroll()
    }
    const resize = new ResizeObserver(measure)
    sections.forEach((section) => resize.observe(section))
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('pageshow', measure)
    measure()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('pageshow', measure)
    }
  }, [stops])

  const nodeLink = (node: GraphNode) => (
    <Link key={node.id} className="mind-node-link" href={`/mind/${node.id}`}>
      <span
        className="mind-region-mark"
        style={{ color: regionColor(node.region) }}
        aria-hidden="true"
      />
      {node.label} <span aria-hidden="true">↗</span>
    </Link>
  )

  return (
    <div className="mind-journey" ref={root}>
      <div className="mind-rail" aria-hidden="true">
        <div className="mind-stage-wrap">
          <GraphView
            graph={graph}
            focus={focus}
            progress={progress}
            stops={stopRegions}
            highlight={highlight}
            onSelect={(id) => router.push(`/mind/${id}`)}
          />
        </div>
      </div>
      <nav className="mind-progress" aria-label="Mind journey">
        {stops.map((stop) => (
          <a
            key={stop.id}
            href={`#${stop.id}`}
            aria-label={stop.label}
            aria-current={stop.id === activeStop ? 'true' : undefined}
          >
            <span className="mind-progress-dot" aria-hidden="true" />
            <span className="mind-progress-label" aria-hidden="true">
              {stop.label}
            </span>
          </a>
        ))}
      </nav>
      <section className="mind-stop mind-opening" id="mind-opening" data-region="all">
        <div className="mind-copy">
          <p className="eyebrow">The Neural Universe</p>
          <h1>Explore My Mind.</h1>
          <p>
            Follow the ideas and connections behind the way I build. Scroll to travel through the
            clusters; select any point of light to open its page.
          </p>
          <p className="mind-scroll-cue" aria-hidden="true">
            ↓ Scroll
          </p>
        </div>
      </section>
      {order.map((domain) => {
        const nodes = graph.nodes.filter((node) => node.region === domain)
        const featured = nodes.slice(0, 5)
        return (
          <section
            className="mind-stop"
            id={`mind-${domain}`}
            data-region={domain}
            key={domain}
            aria-labelledby={`mind-${domain}-title`}
          >
            <div className="mind-copy">
              <p className="eyebrow" style={{ color: regionColor(domain) }}>
                {regionLabel(domain)}
              </p>
              <h2 id={`mind-${domain}-title`}>{domains[domain].label}</h2>
              <p>{framing[domain]}</p>
              {featured[0] && <p className="mind-stop-note">{featured[0].description}</p>}
              <ul className="mind-featured">
                {featured.map((node) => (
                  <li key={node.id}>{nodeLink(node)}</li>
                ))}
              </ul>
              {nodes.length > featured.length && (
                <p className="mind-stop-note">
                  And {nodes.length - featured.length} more in the index below.
                </p>
              )}
            </div>
          </section>
        )
      })}
      {askEnabled && (
        <section
          className="mind-stop"
          id="mind-ask"
          data-region="all"
          aria-labelledby="mind-ask-title"
        >
          <div className="mind-copy">
            <p className="eyebrow">Ask My Mind</p>
            <h2 id="mind-ask-title">Ask the network.</h2>
            <Suspense fallback={null}>
              <AskPanel onIlluminate={(ids) => setHighlight(new Set(ids))} />
            </Suspense>
          </div>
        </section>
      )}
      <section
        className="mind-stop mind-index"
        id="mind-index"
        data-region="all"
        aria-labelledby="mind-index-title"
      >
        <div className="mind-copy mind-index-copy">
          <p className="eyebrow">The Whole Network</p>
          <h2 id="mind-index-title">Every node</h2>
          <p>
            Blue and amber pathways settle into a shared form. Open any node to follow its
            connections.
          </p>
          {(['centre', ...order] as Region[]).map((region) => {
            const nodes = graph.nodes.filter((node) => node.region === region)
            if (!nodes.length) return null
            return (
              <div className="mind-index-group" key={region}>
                <h3 style={{ color: regionColor(region) }}>{regionLabel(region)}</h3>
                <ul className="mind-featured">
                  {nodes.map((node) => (
                    <li key={node.id}>{nodeLink(node)}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
