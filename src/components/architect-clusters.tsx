'use client'

import { useState } from 'react'

export type ArchitectStage = {
  id: string
  title: string
  period: string
  statements: string[]
}

// Vision: Architect clusters are clickable career stages. Selection is a
// plain HTML list (keyboard accessible, works without WebGL); the chosen
// stage also steers the Living Core emphasis band via a window event the
// scene controller listens for. Content comes only from approved career
// data passed in by the server page.
export function ArchitectClusters({ stages }: { stages: ArchitectStage[] }) {
  const [selected, setSelected] = useState(0)
  if (!stages.length) return null
  const stage = stages[Math.min(selected, stages.length - 1)]
  function choose(index: number) {
    setSelected(index)
    window.dispatchEvent(
      new CustomEvent('architect-focus', {
        detail: { index, count: stages.length },
      }),
    )
  }
  return (
    <div className="architect-clusters">
      <ul aria-label="Career stages">
        {stages.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={index === selected}
              onClick={() => choose(index)}
            >
              <strong>{item.title}</strong>
              <small>{item.period}</small>
            </button>
          </li>
        ))}
      </ul>
      <div className="architect-stage" aria-live="polite">
        <p className="architect-stage-period">{stage.period}</p>
        {stage.statements.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </div>
  )
}
