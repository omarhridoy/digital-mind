'use client'

import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { initialTier, motionPreferenceKey, type Tier } from '@/components/living-core/settings'
import { regions, regionColor, regionLabel, type MindGraph } from '@/content/mind'

const Renderer = lazy(() => import('./graph-renderer'))
type Mode = Tier | 'waiting' | 'unavailable' | 'static' | 'reduced'
export type CameraAction = { key: number; action: 'closer' | 'farther' | 'reset' }

class GraphBoundary extends Component<{ children: ReactNode; onFail: () => void }> {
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

export function GraphView({
  graph,
  selected,
  visible,
  reset,
  onReady,
  onSelect,
}: {
  graph: MindGraph
  selected?: string
  visible: string[]
  reset: number
  onReady: (ready: boolean) => void
  onSelect: (id: string) => void
}) {
  const stage = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<Mode>('waiting')
  const [active, setActive] = useState(false)
  const [command, setCommand] = useState<CameraAction>({ key: 0, action: 'reset' })
  const [ready, setReady] = useState(false)
  const animated = mode === 'high' || mode === 'medium' || mode === 'low'
  const live = ready && animated

  useEffect(() => {
    const host = stage.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const touch = matchMedia('(pointer: coarse)')
    let inView = false
    function activity() {
      setActive(inView && !document.hidden)
    }
    function choose() {
      let paused = false
      try {
        paused = localStorage.getItem(motionPreferenceKey) === 'true'
      } catch {
        /* Optional. */
      }
      setMode(
        reduce.matches
          ? 'reduced'
          : paused
            ? 'static'
            : initialTier(innerWidth, touch.matches, navigator.hardwareConcurrency),
      )
    }
    function lost() {
      setReady(false)
      setMode('unavailable')
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        activity()
      },
      { rootMargin: '100px' },
    )
    observer.observe(host)
    const start = requestAnimationFrame(choose)
    reduce.addEventListener('change', choose)
    document.addEventListener('visibilitychange', activity)
    host.addEventListener('webglcontextlost', lost, true)
    return () => {
      cancelAnimationFrame(start)
      observer.disconnect()
      reduce.removeEventListener('change', choose)
      document.removeEventListener('visibilitychange', activity)
      host.removeEventListener('webglcontextlost', lost, true)
    }
  }, [])

  useEffect(() => {
    onReady(live)
    return () => onReady(false)
  }, [live, onReady])

  function move(action: CameraAction['action']) {
    setCommand(({ key }) => ({ key: key + 1, action }))
  }

  function fail() {
    setReady(false)
    setMode('unavailable')
  }

  return (
    <div className="mind-visual" data-mode={mode} data-live={live}>
      <div className="mind-stage" ref={stage} aria-hidden="true">
        {animated && (active || ready) && (
          <GraphBoundary onFail={fail}>
            <Suspense fallback={null}>
              <Renderer
                graph={graph}
                selected={selected}
                visible={visible}
                tier={mode}
                stage={stage}
                active={active}
                command={command}
                reset={reset}
                onSelect={onSelect}
                onFail={fail}
                onFirstFrame={() => setReady(true)}
              />
            </Suspense>
          </GraphBoundary>
        )}
        {regions
          .filter((region) => graph.nodes.some((node) => node.region === region))
          .map((region) => (
            <span
              className="mind-space-label"
              data-region={region}
              key={region}
              hidden
              style={{ color: regionColor(region) }}
            >
              {region === 'centre'
                ? graph.nodes.find((node) => node.region === 'centre')?.label
                : regionLabel(region)}
            </span>
          ))}
        <span className="mind-space-label mind-space-focus" data-point="focus" hidden />
      </div>
      {live ? (
        <div className="mind-camera-bar">
          <p>Drag to orbit. Select a point to follow its connections.</p>
          <div role="group" aria-label="Graph camera">
            <button type="button" aria-label="Zoom in" onClick={() => move('closer')}>
              +
            </button>
            <button type="button" aria-label="Zoom out" onClick={() => move('farther')}>
              −
            </button>
            <button type="button" onClick={() => move('reset')}>
              Reset view
            </button>
          </div>
        </div>
      ) : (
        (mode === 'unavailable' || mode === 'static' || mode === 'reduced') && (
          <p className="mind-graph-status" role="status">
            {mode === 'unavailable'
              ? 'The 3D view is unavailable. Browse the network in List View.'
              : 'Motion is paused. Browse the network in List View.'}
          </p>
        )
      )}
    </div>
  )
}
