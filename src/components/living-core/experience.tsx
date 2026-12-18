'use client'

import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  initialTier,
  motionPreferenceKey,
  slowerTier,
  tierOverride,
  tierOverrideKey,
  type Tier,
} from './settings'
import { chapters, chapterAt } from './chapters'

const Renderer = lazy(() => import('./renderer'))
type Mode = Tier | 'static' | 'reduced' | 'waiting' | 'unavailable'

class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function pinnedTier(): Tier | null {
  try {
    return tierOverride(localStorage.getItem(tierOverrideKey))
  } catch {
    return null
  }
}

function deviceTier() {
  return (
    pinnedTier() ??
    initialTier(
      window.innerWidth,
      matchMedia('(pointer: coarse)').matches,
      navigator.hardwareConcurrency,
    )
  )
}

export function Experience() {
  const rail = useRef<HTMLDivElement>(null)
  const input = useRef({
    progress: 0,
    x: 0,
    y: 0,
    architect: -1,
    architectCount: 0,
    creator: -1,
    creatorCount: 0,
  })
  const [mode, setMode] = useState<Mode>('waiting')
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(false)
  const manual = useRef(false)
  const animated = mode === 'high' || mode === 'medium' || mode === 'low'

  useEffect(() => {
    const host = rail.current!
    const sections = chapters.map(({ anchor }) => document.getElementById(anchor)!)
    const links = document.querySelectorAll('.chapter-menu a')
    const offsets: number[] = []
    let current = -1
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const fine = matchMedia('(pointer: fine)')
    try {
      manual.current = localStorage.getItem(motionPreferenceKey) === 'true'
    } catch {
      /* Storage is optional. */
    }
    function choose() {
      setReady(false)
      setMode(reduce.matches ? 'reduced' : manual.current ? 'static' : deviceTier())
    }
    let cancelled = false
    let paint = 0
    let idle = 0
    const poster = document.querySelector<HTMLImageElement>('#home img.hero-art')
    // Decode the first-view still and give it a paint before importing Three.
    // A failed image must leave the live renderer and all navigation available.
    void (poster?.decode() ?? Promise.resolve())
      .catch(() => {})
      .then(() => {
        if (cancelled) return
        paint = requestAnimationFrame(() => {
          paint = requestAnimationFrame(() => {
            if (typeof requestIdleCallback === 'function') {
              idle = requestIdleCallback(choose, { timeout: 1000 })
            } else {
              choose()
            }
          })
        })
      })
    let visible = false
    const visibility = () => setActive(visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visibility()
    })
    observer.observe(host)
    function scroll() {
      const position = chapterAt(window.scrollY, offsets)
      const focusT = Math.min(1, Math.max(0, (position - 4.55) / 1.15))
      host.dataset.creation = String(Math.min(2, Math.floor(focusT * 3)))
      input.current.progress = position
      // Copy choreography: each chapter's copy settles as its pose arrives.
      sections.forEach((section, i) => {
        const local = Math.max(0, 1 - Math.abs(position - i))
        section.style.setProperty('--local', local.toFixed(3))
      })
      const active = Math.round(position)
      if (active !== current) {
        links[current]?.removeAttribute('aria-current')
        links[active]?.setAttribute('aria-current', 'location')
        host.dataset.chapter = chapters[active].id
        current = active
      }
      if (window.innerWidth <= 760 && !reduce.matches) {
        // Let the form dip into the gap below departing copy on narrow screens.
        const t = position % 1
        const approach = position <= 1 ? position : 1 - 0.8 * 4 * t * (1 - t)
        host.style.setProperty('--approach', String(approach))
        host.toggleAttribute('data-departed', position > 0.05)
      }
    }
    function measure() {
      const top =
        Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      sections.forEach((section, i) => {
        offsets[i] = section.getBoundingClientRect().top + window.scrollY - top
      })
      scroll()
      if (window.innerWidth <= 760) input.current.x = input.current.y = 0
      setMode((current) => (current === 'high' ? deviceTier() : current))
    }
    const resize = new ResizeObserver(measure)
    sections.forEach((section) => resize.observe(section))
    function pointer(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || !fine.matches || window.innerWidth <= 760) return
      input.current.x = (e.clientX / window.innerWidth) * 2 - 1
      input.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    function reset() {
      input.current.x = input.current.y = 0
    }
    function architectFocus(event: Event) {
      const detail = (event as CustomEvent<{ index: number; count: number }>).detail
      input.current.architect = detail.index
      input.current.architectCount = detail.count
      host.dataset.architect = String(detail.index)
    }
    window.addEventListener('architect-focus', architectFocus)
    function creatorFocus(event: Event) {
      const detail = (event as CustomEvent<{ index: number; count: number }>).detail
      input.current.creator = detail.index
      input.current.creatorCount = detail.count
      host.dataset.creator = String(detail.index)
    }
    window.addEventListener('creator-focus', creatorFocus)
    function lost() {
      setMode('unavailable')
    }
    host.addEventListener('webglcontextlost', lost, true)
    reduce.addEventListener('change', choose)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('pageshow', measure)
    window.addEventListener('pointermove', pointer, { passive: true })
    document.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', visibility)
    measure()
    return () => {
      cancelled = true
      cancelAnimationFrame(paint)
      if (idle) cancelIdleCallback(idle)
      observer.disconnect()
      resize.disconnect()
      host.removeEventListener('webglcontextlost', lost, true)
      reduce.removeEventListener('change', choose)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('architect-focus', architectFocus)
      window.removeEventListener('creator-focus', creatorFocus)
      window.removeEventListener('pageshow', measure)
      links[current]?.removeAttribute('aria-current')
      window.removeEventListener('pointermove', pointer)
      document.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  function toggle() {
    manual.current = animated
    try {
      localStorage.setItem(motionPreferenceKey, String(animated))
    } catch {
      /* Keep the in-page choice. */
    }
    setReady(false)
    setMode(animated ? 'static' : deviceTier())
  }

  const fail = () => setMode('unavailable')
  return (
    <div
      className="scene-rail"
      ref={rail}
      data-mode={mode}
      data-live={animated && ready}
      data-active={animated && active}
    >
      <div className="scene-stage">
        <div className="hero-art-wrap">
          {animated && (active || ready) && (
            <div className="live-core" aria-hidden="true">
              <SceneBoundary onFail={fail}>
                <Suspense fallback={null}>
                  <Renderer
                    tier={mode}
                    input={input}
                    active={active}
                    onReady={() => setReady(true)}
                    onSlow={() => {
                      if (!pinnedTier()) setMode(slowerTier(mode))
                    }}
                    onFail={fail}
                  />
                </Suspense>
              </SceneBoundary>
            </div>
          )}
        </div>
        <div className="node-label" aria-hidden="true" />
        {(animated || mode === 'static') && (
          <button className="motion-switch" type="button" onClick={toggle}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d={animated ? 'M3 2h2.6v10H3zM8.4 2H11v10H8.4z' : 'M3 1L12 7L3 13z'} />
            </svg>
            {animated ? 'Pause motion' : 'Play motion'}
          </button>
        )}
      </div>
    </div>
  )
}
