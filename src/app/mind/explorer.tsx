'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import {
  domains,
  matchingNodes,
  mindHref,
  readExploration,
  regions,
  regionColor,
  regionLabel,
  relatedNodes,
  type Exploration,
  type GraphNode,
  type MindGraph,
  type Region,
} from '@/content/mind'
import { GraphView, type CameraAction } from './graph-view'

type Follow = (event: MouseEvent<HTMLAnchorElement>, focus?: boolean) => void

function NodeLink({
  node,
  state,
  follow,
}: {
  node: GraphNode
  state: Exploration
  follow: Follow
}) {
  const visible = matchingNodes({ nodes: [node], edges: [] }, state).length > 0
  return (
    <a
      className="mind-node-link"
      href={mindHref({ ...(visible ? state : { view: state.view }), node: node.id })}
      aria-current={node.id === state.node ? 'true' : undefined}
      onClick={(event) => follow(event, true)}
    >
      {node.label} <span aria-hidden="true">↗</span>
    </a>
  )
}

function RegionMark({ region }: { region: Region }) {
  return (
    <span className="mind-region-mark" style={{ color: regionColor(region) }} aria-hidden="true" />
  )
}

export function MindExplorer({ graph }: { graph: MindGraph }) {
  const params = useSearchParams()
  const state = readExploration(params, graph)
  const matches = matchingNodes(graph, state)
  const selected = graph.nodes.find((node) => node.id === state.node)
  const links = relatedNodes(graph, selected?.id)
  const panel = useRef<HTMLHeadingElement>(null)
  const list = useRef<HTMLHeadingElement>(null)
  const query = useRef<HTMLInputElement>(null)
  const pendingFocus = useRef<'node' | 'list' | null>(null)
  const [rendering, setRendering] = useState(false)
  const [reset, setReset] = useState(0)
  const [command, setCommand] = useState<CameraAction>({ key: 0, action: 'reset' })
  const moveCamera = (action: CameraAction['action']) =>
    setCommand(({ key }) => ({ key: key + 1, action }))
  const [canReturn, setCanReturn] = useState(false)
  const available = Object.keys(domains).filter((domain) =>
    graph.nodes.some((node) => node.region === domain),
  ) as (keyof typeof domains)[]

  useEffect(() => {
    if (query.current) query.current.value = state.q ?? ''
  }, [state.q])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setCanReturn(Boolean(window.history.state?.mindPrevious))
      if (pendingFocus.current === 'node') panel.current?.focus()
      if (pendingFocus.current === 'list') list.current?.focus()
      pendingFocus.current = null
    })
    return () => cancelAnimationFrame(frame)
  }, [params])

  function navigate(href: string, focus?: 'node' | 'list') {
    const current = window.location.pathname + window.location.search
    if (current === href) {
      if (focus === 'node') panel.current?.focus()
      if (focus === 'list') list.current?.focus()
      return
    }
    pendingFocus.current = focus ?? null
    window.history.pushState({ mindPrevious: true }, '', href)
  }

  const follow: Follow = (event, focus) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(event.currentTarget.pathname + event.currentTarget.search, focus ? 'node' : undefined)
  }

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const q = String(new FormData(event.currentTarget).get('q') ?? '').trim()
    navigate(mindHref({ ...state, q, node: undefined }))
  }

  const listHidden = Boolean(!state.view && rendering && !state.q)

  return (
    <section className="mind-explorer" aria-label="Explore the network">
      <div className="mind-dock">
      <nav className="mind-filters" aria-label="Filter by domain">
        <a
          href={mindHref({ ...state, domain: undefined })}
          aria-current={!state.domain ? 'true' : undefined}
          onClick={(e) => follow(e)}
        >
          All domains
        </a>
        {available.map((domain) => (
          <a
            key={domain}
            href={mindHref({
              ...state,
              domain,
              node: selected?.region === domain ? state.node : undefined,
            })}
            aria-current={state.domain === domain ? 'true' : undefined}
            onClick={(e) => follow(e)}
          >
            <RegionMark region={domain} />
            {domains[domain].label}
          </a>
        ))}
      </nav>
        <form action="/mind" role="search" className="mind-search" onSubmit={search}>
          <label htmlFor="mind-query">Search the network</label>
          <div>
            <input
              ref={query}
              id="mind-query"
              name="q"
              type="search"
              placeholder="Search…"
              defaultValue={state.q}
              maxLength={100}
            />
            {state.domain && <input type="hidden" name="domain" value={state.domain} />}
            {state.view && <input type="hidden" name="view" value={state.view} />}
            <button type="submit">Search</button>
            {state.q && (
              <a
                href={mindHref({ ...state, q: undefined })}
                onClick={(event) => {
                  follow(event)
                  if (event.defaultPrevented) query.current?.focus()
                }}
              >
                Clear
              </a>
            )}
          </div>
        </form>
        <nav className="mind-modes" aria-label="Exploration view">
          <a
            aria-current={!state.view ? 'true' : undefined}
            href={mindHref({ ...state, view: undefined })}
            onClick={(e) => follow(e)}
          >
            Graph View
          </a>
          <a
            aria-current={state.view ? 'true' : undefined}
            href={mindHref({ ...state, view: 'list' })}
            onClick={(e) => {
              if (!(e.button || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey)) {
                e.preventDefault()
                navigate(mindHref({ ...state, view: 'list' }), 'list')
              }
            }}
          >
            List View
          </a>
        </nav>
        {!state.view && rendering && (
          <div className="mind-camera" role="group" aria-label="Graph camera">
            <button type="button" aria-label="Zoom in" onClick={() => moveCamera('closer')}>
              +
            </button>
            <button type="button" aria-label="Zoom out" onClick={() => moveCamera('farther')}>
              −
            </button>
            <button type="button" onClick={() => moveCamera('reset')}>
              Reset view
            </button>
          </div>
        )}
      <div className="mind-status">
        <p role="status">
          {state.unavailable ? 'That node is unavailable. ' : ''}
          {matches.length === 0
            ? 'No matching nodes.'
            : `${matches.length} ${matches.length === 1 ? 'node' : 'nodes'}${state.q || state.domain ? ' found' : ''}`}
        </p>
        <a
          href={mindHref({ view: state.view })}
          onClick={(e) => {
            if (!(e.button || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey))
              setReset((value) => value + 1)
            follow(e)
          }}
        >
          Reset exploration
        </a>
      </div>
        {!state.view && rendering && (
          <p className="mind-dock-hint">Drag to orbit. Select a point to follow its connections.</p>
        )}
      </div>
      <div className="mind-workspace" data-view={listHidden ? 'graph' : 'list'}>
        {!state.view && (
          <GraphView
            graph={graph}
            visible={matches.map(({ id }) => id)}
            selected={selected?.id}
            reset={reset}
            command={command}
            onReady={setRendering}
            onSelect={(node) => navigate(mindHref({ ...state, node }), 'node')}
          />
        )}
        <section className="mind-list" aria-labelledby="mind-list-title" hidden={listHidden}>
          <h2 id="mind-list-title" ref={list} tabIndex={-1}>
            {state.q ? 'Search results' : 'Browse the network'}
          </h2>
          {matches.length === 0 && <p>Try another term or choose All domains.</p>}
          {regions.map((region) => {
            const nodes = matches.filter((node) => node.region === region)
            return (
              nodes.length > 0 && (
                <section
                  className="mind-list-region"
                  key={region}
                  aria-labelledby={`mind-region-${region}`}
                >
                  <h3 id={`mind-region-${region}`}>
                    <RegionMark region={region} />
                    {regionLabel(region)}
                  </h3>
                  <ul>
                    {nodes.map((node) => (
                      <li key={node.id}>
                        <NodeLink node={node} state={state} follow={follow} />
                        <p>{node.description}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            )
          })}
        </section>
        {selected && (
        <aside className="mind-detail" aria-labelledby="mind-detail-title">
              <a
                className="mind-detail-close"
                href={mindHref({ ...state, node: undefined })}
                onClick={(e) => follow(e)}
                aria-label="Close details"
              >
                ×
              </a>
              <p className="eyebrow">
                <RegionMark region={selected.region} />
                {regionLabel(selected.region)}
              </p>
              <h2 id="mind-detail-title" ref={panel} tabIndex={-1}>
                {selected.label}
              </h2>
              <p>{selected.description}</p>
              {selected.context && <p className="mind-context">{selected.context}</p>}
              {selected.link && (
                <a className="text-link" href={selected.link.href}>
                  {selected.link.label} <span aria-hidden="true">↗</span>
                </a>
              )}
              {links.length > 0 && (
                <>
                  <h3>Connections</h3>
                  <ul>
                    {links.map(({ edge, node }) => (
                      <li key={edge.id}>
                        <NodeLink node={node} state={state} follow={follow} />
                        <p>{edge.explanation}</p>
                        {edge.evidence && (
                          <a className="mind-evidence" href={edge.evidence.href}>
                            {edge.evidence.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mind-detail-navigation">
                {canReturn && (
                  <button
                    type="button"
                    onClick={() => {
                      pendingFocus.current = 'node'
                      window.history.back()
                    }}
                  >
                    ← Previous view
                  </button>
                )}
                <a href={mindHref({ ...state, node: undefined })} onClick={(e) => follow(e, true)}>
                  Clear selection
                </a>
              </div>
        </aside>
        )}
      </div>
    </section>
  )
}
