'use client'

import Link from 'next/link'
import { useState } from 'react'

export type CreatorProject = {
  id: string
  slug: string
  title: string
  theme: string
  summary: string
  concept: string
  variant: 'care' | 'timeline' | 'map'
  // Architecture nodes come only from existing content: case-study steps
  // when a study exists, otherwise the approved concept structure
  // (theme / concept / summary). Nothing is invented for the visual.
  nodes: { label: string; boundary?: string; detail: string }[]
  architectureTitle: string
}

// Procedural concept art for the phone screen. These are abstract
// illustrations of each project's existing concept label (care circle,
// personal timeline, neighbourhood map) — never screenshots, never data.
function ConceptArt({ variant, layer }: { variant: CreatorProject['variant']; layer: number }) {
  const dim = (index: number) => (layer === index ? 1 : 0.52)
  if (variant === 'timeline') {
    return (
      <svg viewBox="0 0 200 240" aria-hidden="true">
        <g opacity={dim(0)}>
          <path
            d="M100 12 C 60 70, 140 110, 100 168 C 78 200, 92 218, 100 230"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity=".55"
          />
          <path
            d="M100 12 C 60 70, 140 110, 100 168"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            opacity=".12"
            strokeLinecap="round"
          />
        </g>
        <g opacity={dim(1)} stroke="currentColor" strokeWidth="1">
          {[34, 78, 122, 166, 206].map((y, i) => (
            <line key={y} x1={i % 2 ? 108 : 52} y1={y} x2={i % 2 ? 152 : 92} y2={y} opacity=".5" />
          ))}
        </g>
        <g opacity={dim(2)}>
          {[
            [88, 34],
            [112, 78],
            [96, 122],
            [108, 166],
            [100, 206],
          ].map(([cx, cy], i) => (
            <g key={cy}>
              <circle
                cx={cx}
                cy={cy}
                r={i === 2 ? 7 : 5}
                fill="#0a101c"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx={cx} cy={cy} r="1.8" fill="currentColor" />
            </g>
          ))}
        </g>
      </svg>
    )
  }
  if (variant === 'map') {
    const hex = (cx: number, cy: number, r: number) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i + Math.PI / 6
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
      }).join(' ')
    const cells: [number, number][] = []
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 4; col++)
        cells.push([34 + col * 44 + (row % 2 ? 22 : 0), 34 + row * 44])
    return (
      <svg viewBox="0 0 200 240" aria-hidden="true">
        <g opacity={dim(0)} fill="none" stroke="currentColor" strokeWidth="1">
          {cells.map(([cx, cy]) => (
            <polygon key={`${cx}-${cy}`} points={hex(cx, cy, 24)} opacity=".28" />
          ))}
          <polygon points={hex(100, 122, 24)} fill="currentColor" opacity=".16" />
          <polygon points={hex(56, 166, 24)} fill="currentColor" opacity=".1" />
          <polygon points={hex(144, 78, 24)} fill="currentColor" opacity=".1" />
        </g>
        <g opacity={dim(1)}>
          <path
            d="M30 206 C 66 168, 58 132, 100 122 C 138 113, 132 84, 168 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 7"
          />
        </g>
        <g opacity={dim(2)}>
          <circle cx="30" cy="206" r="5" fill="#0a101c" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="100" cy="122" r="4" fill="currentColor" />
          <circle cx="168" cy="44" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="168" cy="44" r="2" fill="currentColor" />
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true">
      <g opacity={dim(0)} fill="none" stroke="currentColor">
        <circle cx="100" cy="120" r="34" opacity=".5" />
        <circle cx="100" cy="120" r="62" opacity=".3" />
        <circle cx="100" cy="120" r="88" opacity=".16" />
      </g>
      <g opacity={dim(1)} stroke="currentColor" strokeWidth="1">
        {[
          [100, 58],
          [162, 120],
          [100, 182],
          [38, 120],
          [144, 76],
          [56, 164],
        ].map(([x, y]) => (
          <line key={`${x}-${y}`} x1="100" y1="120" x2={x} y2={y} opacity=".45" />
        ))}
      </g>
      <g opacity={dim(2)}>
        {[
          [100, 58, 6],
          [162, 120, 5],
          [100, 182, 6],
          [38, 120, 5],
          [144, 76, 4],
          [56, 164, 4],
        ].map(([cx, cy, r]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={r} fill="#0a101c" stroke="currentColor" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="1.7" fill="currentColor" />
          </g>
        ))}
        <circle cx="100" cy="120" r="11" fill="currentColor" opacity=".22" />
        <circle cx="100" cy="120" r="5.5" fill="currentColor" />
      </g>
    </svg>
  )
}

// Vision Ch.03 Creator: an interactive project gallery with a floating
// phone and explorable architecture. Selecting a project re-skins the
// device, swaps the architecture nodes and pins the Living Core branch
// emphasis via a window event (same pattern as Architect clusters).
// The phone is decorative duplication of the real HTML beside it, so it
// is aria-hidden; selection and architecture stay keyboard accessible.
export function CreatorGallery({ projects }: { projects: CreatorProject[] }) {
  const [selected, setSelected] = useState(0)
  const [node, setNode] = useState(0)
  if (!projects.length) return null
  const project = projects[Math.min(selected, projects.length - 1)]
  const activeNode = project.nodes[Math.min(node, project.nodes.length - 1)]

  function choose(index: number) {
    setSelected(index)
    setNode(0)
    window.dispatchEvent(
      new CustomEvent('creator-focus', { detail: { index, count: projects.length } }),
    )
  }

  return (
    <div className="creator-stage" data-project={project.id} data-index={selected}>
      <ul className="creator-gallery" aria-label="Featured projects">
        {projects.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              className="creator-select"
              aria-pressed={index === selected}
              onClick={() => choose(index)}
            >
              <span className="creator-theme">{item.theme}</span>
              <strong>{item.title}</strong>
              <span className="creator-summary">{item.summary}</span>
            </button>
            <Link className="creator-open" href={'/work/' + item.slug} prefetch={false}>
              {item.concept}
              <span aria-hidden="true"> ↗</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="creator-device-area">
        <div className="creator-device" aria-hidden="true">
          <div className="creator-phone">
            <span className="creator-phone-button creator-phone-button-a" />
            <span className="creator-phone-button creator-phone-button-b" />
            <div className="creator-screen">
              <div className="creator-screen-top">
                <span className="creator-island" />
                <span className="creator-signal">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="creator-screen-theme">{project.theme}</div>
              <div className="creator-screen-title">{project.title}</div>
              <div className="creator-screen-art">
                <ConceptArt variant={project.variant} layer={node % 3} />
              </div>
              <div className="creator-screen-concept">{project.concept}</div>
              <span className="creator-home-bar" />
            </div>
          </div>
          <span className="creator-device-shadow" />
        </div>

        <div className="creator-architecture">
          <div className="creator-architecture-title">{project.architectureTitle}</div>
          <ol>
            {project.nodes.map((item, index) => (
              <li key={item.label}>
                <button type="button" aria-pressed={index === node} onClick={() => setNode(index)}>
                  <span className="creator-node-dot" aria-hidden="true" />
                  <span>
                    <strong>{item.label}</strong>
                    {item.boundary ? <small>{item.boundary}</small> : null}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="creator-node-detail" aria-live="polite">
            {activeNode.detail}
          </div>
          <div className="creator-device-caption">
            Illustrative concept device — not a screenshot.
          </div>
        </div>
      </div>
    </div>
  )
}
