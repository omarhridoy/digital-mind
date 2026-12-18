'use client'

import type { ReactNode } from 'react'

export function NavigationMenu({
  className,
  label,
  children,
}: {
  className: string
  label: ReactNode
  children: ReactNode
}) {
  return (
    <details
      name="site-menu"
      className={className}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return
        event.currentTarget.open = false
        event.currentTarget.querySelector('summary')?.focus({ preventScroll: true })
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
          // Keep focus in the disclosure if a link points at the current page.
          event.currentTarget.querySelector('summary')?.focus({ preventScroll: true })
          event.currentTarget.open = false
        }
      }}
    >
      <summary>{label}</summary>
      {children}
    </details>
  )
}
