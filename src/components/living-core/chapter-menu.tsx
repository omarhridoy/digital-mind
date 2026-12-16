'use client'

import { useRef } from 'react'
import { chapters } from './chapters'

export function ChapterMenu() {
  const menu = useRef<HTMLDetailsElement>(null)
  function close() {
    if (menu.current) menu.current.open = false
  }
  return (
    <details
      ref={menu}
      name="site-menu"
      className="chapter-menu"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          close()
          menu.current?.querySelector('summary')?.focus({ preventScroll: true })
        }
      }}
    >
      <summary>
        Chapters <span aria-hidden="true">⌄</span>
      </summary>
      <nav aria-label="Journey chapters">
        {chapters.map(({ id, anchor, label }, i) => (
          <a key={id} href={'#' + anchor} onClick={close}>
            <span aria-hidden="true">0{i + 1}</span>
            {label}
          </a>
        ))}
      </nav>
    </details>
  )
}
