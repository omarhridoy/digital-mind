'use client'

import { useEffect, useState } from 'react'

export type ArchitectStage = {
  id: string
  title: string
  period: string
  statements: string[]
}

// Vision: Architect clusters are distinct places, one per career stage.
// The HTML map mirrors the 3D arc (earliest lower-left, latest
// upper-right) so the places stay legible and clickable without WebGL;
// selection also steers the Living Core cluster emphasis and camera
// tracking via a window event. Content comes only from career data
// passed in by the server page (approved stages in production, draft
// stages only through the existing local-preview review mechanism).
export function ArchitectClusters({ stages }: { stages: ArchitectStage[] }) {
  const [selected, setSelected] = useState(0)
  const count = stages.length

  useEffect(() => {
    if (!count) return
    window.dispatchEvent(
      new CustomEvent('architect-focus', { detail: { index: 0, count } }),
    )
  }, [count])

  if (!count) return null
  const stage = stages[Math.min(selected, count - 1)]

  function choose(index: number) {
    setSelected(index)
    window.dispatchEvent(
      new CustomEvent('architect-focus', { detail: { index, count } }),
    )
  }

  // Place positions along the same climbing arc the scene uses.
  const place = (index: number) => {
    const t = count > 1 ? index / (count - 1) : 0.5
    return { x: 17 + 66 * t, y: 82 - 64 * t }
  }
  const path = stages
    .map((_, index) => {
      const { x, y } = place(index)
      return `${x},${y}`
    })
    .join(' ')

  return (
    <div className="architect-clusters" data-count={count}>
      <div className="architect-places">
        <svg
          className="architect-path"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline points={path} fill="none" strokeWidth="0.35" strokeDasharray="1.6 2.2" />
        </svg>
        <ul aria-label="Career stages">
          {stages.map((item, index) => {
            const { x, y } = place(index)
            return (
              <li key={item.id} style={{ left: `${x}%`, top: `${y}%` }}>
                <button
                  type="button"
                  aria-pressed={index === selected}
                  onClick={() => choose(index)}
                >
                  <span className="architect-place-dot" aria-hidden="true" />
                  <strong>{item.title}</strong>
                  <small>{item.period}</small>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="architect-stage" aria-live="polite">
        <div className="architect-stage-period">{stage.period}</div>
        <div className="architect-stage-title">{stage.title}</div>
        {stage.statements.map((text) => (
          <div className="architect-stage-statement" key={text}>
            {text}
          </div>
        ))}
      </div>
    </div>
  )
}
