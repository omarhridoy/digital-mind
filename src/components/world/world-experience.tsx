'use client'

import Link from 'next/link'
import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  initialTier,
  motionPreferenceKey,
  slowerTier,
  tierOverride,
  tierOverrideKey,
  type Tier,
} from '@/components/living-core/settings'
import {
  guidedStops,
  modeLabels,
  parseWorldParams,
  storedMode,
  worldModeStorageKey,
  worldModes,
  worldSearch,
  type WorldMode,
} from './islands'
import {
  cellPosition,
  claim,
  claimable,
  demoFinished,
  demoMoveLimit,
  demoScore,
  initialDemo,
  type DemoState,
} from './territory-demo'
import {
  alongsideComplete,
  alongsideLit,
  alongsideProgress,
  checkIn,
  initialAlongside,
  type AlongsideState,
} from './alongside-demo'
import { fillLabel, type IslandDemoContent } from './demo-types'
import {
  adjustEstimate,
  canLog,
  estimateRange,
  estimateStep,
  initialRupo,
  logMeal,
  rupoComplete,
  rupoProgress,
  rupoTotal,
  scanMeal,
  selectMeal,
  setPortion,
  type RupoState,
} from './rupo-demo'
import type { OrbitState } from './world-scene'

const WorldScene = lazy(() => import('./world-scene'))

export type WorldIsland = {
  slug: string
  title: string
  theme: string
  summary: string
  concept: string
  preview: boolean
  hasCaseStudy: boolean
  demoKind: 'ring' | 'ribbon' | 'hex'
  demoContent: IslandDemoContent | null
}

export type WorldExperienceProps = {
  name: string
  headline: string
  roleLine?: string
  proof: string | null
  islands: WorldIsland[]
  contacts: Array<{ label: string; href: string }>
  resumeAvailable: boolean
}

type Quality = Tier | 'waiting' | 'static' | 'reduced' | 'unavailable'
type Panel = { kind: 'identity' } | { kind: 'contact' } | { kind: 'island'; index: number } | null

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


function RingDemoPanel({
  content,
  state,
  onChange,
}: {
  content: Extract<IslandDemoContent, { kind: 'ring' }>
  state: AlongsideState
  onChange: (next: AlongsideState) => void
}) {
  const done = state.checkedIds.length
  const complete = alongsideComplete(state, content.members)
  return (
    <section className="world-demo" aria-labelledby="world-demo-title">
      <h3 id="world-demo-title">{content.title}</h3>
      <p>{content.intro}</p>
      <p className="world-demo-score" role="status">
        {fillLabel(content.progressLabel, { done, total: content.members.length })}
        {complete ? ` · ${content.completeLabel}` : ''}
      </p>
      <div
        className="world-demo-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={content.members.length}
        aria-valuenow={done}
        aria-label={content.title}
      >
        <span style={{ width: `${alongsideProgress(state, content.members) * 100}%` }} />
      </div>
      <ul className="world-demo-members">
        {content.members.map((member) => {
          const checked = state.checkedIds.includes(member.id)
          return (
            <li key={member.id}>
              <button
                type="button"
                className={checked ? 'world-demo-member is-done' : 'world-demo-member'}
                disabled={checked}
                aria-label={`${content.checkInLabel}: ${member.role}`}
                onClick={() => onChange(checkIn(state, member.id, content.members))}
              >
                <span className="world-demo-avatar" aria-hidden="true">
                  {member.initial}
                </span>
                <span className="world-demo-member-role">{member.role}</span>
                <small>{checked ? content.checkedLabel : content.checkInLabel}</small>
              </button>
              {checked && <p className="world-demo-response">{member.response}</p>}
            </li>
          )
        })}
      </ul>
      <button type="button" onClick={() => onChange(initialAlongside())}>
        {content.resetLabel}
      </button>
    </section>
  )
}

function RibbonDemoPanel({
  content,
  state,
  onChange,
}: {
  content: Extract<IslandDemoContent, { kind: 'ribbon' }>
  state: RupoState
  onChange: (next: RupoState) => void
}) {
  const meal = content.meals.find((item) => item.id === state.selectedId) ?? null
  const range = meal && state.scanned ? estimateRange(meal, state.portion) : null
  const total = rupoTotal(state)
  const complete = rupoComplete(state, content.goal)
  return (
    <section className="world-demo" aria-labelledby="world-demo-title">
      <h3 id="world-demo-title">{content.title}</h3>
      <p>{content.intro}</p>
      <p className="world-demo-score" role="status">
        {fillLabel(content.progressLabel, { total, goal: content.goal })}
        {complete ? ` · ${content.completeLabel}` : ''}
      </p>
      <div
        className="world-demo-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={content.goal}
        aria-valuenow={Math.min(total, content.goal)}
        aria-label={content.title}
      >
        <span style={{ width: `${rupoProgress(state, content.goal) * 100}%` }} />
      </div>
      <p className="world-demo-label" id="world-demo-choose">
        {content.chooseLabel}
      </p>
      <div className="world-demo-cards" role="group" aria-labelledby="world-demo-choose">
        {content.meals.map((item) => (
          <button
            key={item.id}
            type="button"
            className={state.selectedId === item.id ? 'world-demo-card is-selected' : 'world-demo-card'}
            aria-pressed={state.selectedId === item.id}
            onClick={() => onChange(selectMeal(state, item.id))}
          >
            <strong>{item.label}</strong>
            <small>{item.detail}</small>
          </button>
        ))}
      </div>
      {meal && !state.scanned && (
        <button
          type="button"
          className="world-demo-primary"
          onClick={() => onChange(scanMeal(state, meal))}
        >
          {content.scanLabel}
        </button>
      )}
      {meal && state.scanned && range && state.estimate !== null && (
        <div className="world-demo-scan">
          <p role="status">{fillLabel(content.rangeLabel, range)}</p>
          <p className="world-demo-label" id="world-demo-portion">
            {content.portionLabel}
          </p>
          <div className="world-demo-segmented" role="group" aria-labelledby="world-demo-portion">
            {content.portionLabels.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={state.portion === index}
                onClick={() => onChange(setPortion(state, meal, index))}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="world-demo-stepper">
            <span>{content.estimateLabel}</span>
            <button
              type="button"
              aria-label={content.decreaseLabel}
              disabled={state.estimate <= range.low}
              onClick={() => onChange(adjustEstimate(state, meal, -estimateStep))}
            >
              −
            </button>
            <output aria-live="polite">
              {state.estimate}
              {content.unit}
            </output>
            <button
              type="button"
              aria-label={content.increaseLabel}
              disabled={state.estimate >= range.high}
              onClick={() => onChange(adjustEstimate(state, meal, estimateStep))}
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="world-demo-primary"
            disabled={!canLog(state)}
            onClick={() => onChange(logMeal(state))}
          >
            {content.logLabel}
          </button>
        </div>
      )}
      <h4 className="world-demo-label">{content.loggedLabel}</h4>
      {state.entries.length ? (
        <ul className="world-demo-logged">
          {state.entries.map((entry, index) => (
            <li key={`${entry.mealId}-${index}`}>
              <span>
                {content.meals.find((item) => item.id === entry.mealId)?.label ?? entry.mealId}
              </span>
              <strong>
                {entry.amount}
                {content.unit}
              </strong>
            </li>
          ))}
        </ul>
      ) : (
        <p className="world-panel-muted">{content.emptyLabel}</p>
      )}
      <button type="button" onClick={() => onChange(initialRupo())}>
        {content.resetLabel}
      </button>
    </section>
  )
}

function deviceTier(): Tier {
  try {
    const pinned = tierOverride(localStorage.getItem(tierOverrideKey))
    if (pinned) return pinned
  } catch {
    /* Storage is optional. */
  }
  return initialTier(window.innerWidth, matchMedia('(pointer: coarse)').matches, navigator.hardwareConcurrency)
}

export function WorldExperience(props: WorldExperienceProps) {
  const { islands } = props
  const stops = useMemo(() => guidedStops(islands), [islands])
  const [mode, setMode] = useState<WorldMode | null>(null)
  const [picker, setPicker] = useState(true)
  const [focus, setFocus] = useState(-1)
  const [panel, setPanel] = useState<Panel>(null)
  const [tour, setTour] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [sparks, setSparks] = useState<boolean[]>(() => islands.map(() => false))
  const [pulse, setPulse] = useState<{ index: number; nonce: number } | null>(null)
  const [demo, setDemo] = useState<DemoState>(() => initialDemo())
  const [ringDemo, setRingDemo] = useState<AlongsideState>(() => initialAlongside())
  const [ribbonDemo, setRibbonDemo] = useState<RupoState>(() => initialRupo())
  const [quality, setQuality] = useState<Quality>('waiting')
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const orbit = useRef<OrbitState>({ azimuth: 0, polar: 0, dragDistance: 0 })
  const dragStart = useRef<{ x: number; y: number; azimuth: number; polar: number } | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const islandButtons = useRef<Array<HTMLButtonElement | null>>([])
  const closeButton = useRef<HTMLButtonElement>(null)
  const manualStatic = useRef(false)
  const animated = quality === 'high' || quality === 'medium' || quality === 'low'
  const sparkCount = sparks.filter(Boolean).length
  const score = demoScore(demo)
  const ringContent = islands.find((island) => island.demoContent?.kind === 'ring')
    ?.demoContent
  const ribbonContent = islands.find((island) => island.demoContent?.kind === 'ribbon')
    ?.demoContent
  const ringLit =
    ringContent?.kind === 'ring' ? alongsideLit(ringDemo, ringContent.members) : []
  const ringRatio =
    ringContent?.kind === 'ring' ? alongsideProgress(ringDemo, ringContent.members) : 0
  const ribbonRatio =
    ribbonContent?.kind === 'ribbon' ? rupoProgress(ribbonDemo, ribbonContent.goal) : 0

  const syncUrl = useCallback((nextMode: WorldMode | null, focusSlug: string | null, push = true) => {
    const url = `/world${worldSearch(nextMode, focusSlug)}`
    if (push) window.history.pushState(null, '', url)
    else window.history.replaceState(null, '', url)
  }, [])

  const openIsland = useCallback(
    (index: number, nextMode: WorldMode | null, push = true) => {
      setFocus(index)
      setPanel({ kind: 'island', index })
      orbit.current = { azimuth: 0, polar: 0, dragDistance: 0 }
      setPulse({ index, nonce: Date.now() })
      syncUrl(nextMode, islands[index]?.slug ?? null, push)
    },
    [islands, syncUrl],
  )

  const goToStop = useCallback(
    (stopIndex: number, nextMode: WorldMode) => {
      const stop = stops[stopIndex]
      if (!stop) return
      setTour(stopIndex)
      if (stop.kind === 'identity') {
        setFocus(-2)
        setPanel({ kind: 'identity' })
        syncUrl(nextMode, null, false)
      } else if (stop.kind === 'contact') {
        setFocus(-1)
        setPanel({ kind: 'contact' })
        syncUrl(nextMode, null, false)
      } else {
        const index = islands.findIndex((island) => island.slug === stop.slug)
        if (index >= 0) openIsland(index, nextMode, false)
      }
    },
    [islands, openIsland, stops, syncUrl],
  )

  const chooseMode = useCallback(
    (nextMode: WorldMode, focusSlug: string | null = null, push = true) => {
      setMode(nextMode)
      setPicker(false)
      try {
        localStorage.setItem(worldModeStorageKey, nextMode)
      } catch {
        /* Storage is optional. */
      }
      const focusIndex = focusSlug ? islands.findIndex((island) => island.slug === focusSlug) : -1
      if (focusIndex >= 0) {
        setTour(null)
        openIsland(focusIndex, nextMode, push)
      } else if (nextMode === 'recruiter') {
        goToStop(0, nextMode)
        if (push) syncUrl(nextMode, null, true)
      } else {
        setTour(null)
        setFocus(-1)
        setPanel(null)
        syncUrl(nextMode, null, push)
      }
    },
    [goToStop, islands, openIsland, syncUrl],
  )

  // Entry: direct mode URL wins, then remembered mode, else the picker.
  useEffect(() => {
    const params = parseWorldParams(window.location.search)
    let remembered: WorldMode | null = null
    try {
      remembered = storedMode(localStorage.getItem(worldModeStorageKey))
    } catch {
      /* Storage is optional. */
    }
    const initial = params.mode ?? remembered
    const start = initial
      ? requestAnimationFrame(() => chooseMode(initial, params.focus, false))
      : 0
    const onPop = () => {
      const next = parseWorldParams(window.location.search)
      if (next.mode) chooseMode(next.mode, next.focus, false)
      else {
        setMode(null)
        setPicker(true)
        setTour(null)
        setFocus(-1)
        setPanel(null)
      }
    }
    window.addEventListener('popstate', onPop)
    return () => {
      if (start) cancelAnimationFrame(start)
      window.removeEventListener('popstate', onPop)
    }
    // Run once on mount; chooseMode is stable for the initial content.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Quality, visibility and WebGL failure handling, following the
  // Living Core / mind graph patterns.
  useEffect(() => {
    const host = stage.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    try {
      manualStatic.current = localStorage.getItem(motionPreferenceKey) === 'true'
    } catch {
      /* Storage is optional. */
    }
    function choose() {
      setReady(false)
      setQuality(reduce.matches ? 'reduced' : manualStatic.current ? 'static' : deviceTier())
    }
    let inView = false
    function activity() {
      setActive(inView && !document.hidden)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        activity()
      },
      { rootMargin: '80px' },
    )
    observer.observe(host)
    function lost() {
      setReady(false)
      setQuality('unavailable')
    }
    host.addEventListener('webglcontextlost', lost, true)
    reduce.addEventListener('change', choose)
    document.addEventListener('visibilitychange', activity)
    const start = requestAnimationFrame(choose)
    return () => {
      cancelAnimationFrame(start)
      observer.disconnect()
      host.removeEventListener('webglcontextlost', lost, true)
      reduce.removeEventListener('change', choose)
      document.removeEventListener('visibilitychange', activity)
    }
  }, [])

  const closePanel = useCallback(() => {
    setPanel(null)
    if (tour === null) {
      setFocus(-1)
      syncUrl(mode, null, false)
    }
    trigger.current?.focus()
  }, [mode, syncUrl, tour])

  useEffect(() => {
    if (!panel) return
    closeButton.current?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') closePanel()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closePanel, panel])

  function selectIsland(index: number, element?: HTMLElement | null) {
    if (orbit.current.dragDistance > 8) return
    trigger.current = element ?? islandButtons.current[index] ?? null
    setTour(null)
    openIsland(index, mode)
  }

  function collectSpark(index: number) {
    setSparks((current) => current.map((value, i) => (i === index ? true : value)))
  }

  function toggleMotion() {
    manualStatic.current = animated
    try {
      localStorage.setItem(motionPreferenceKey, String(animated))
    } catch {
      /* Keep the in-page choice. */
    }
    setReady(false)
    setQuality(animated ? 'static' : deviceTier())
  }

  const panelIsland = panel?.kind === 'island' ? islands[panel.index] : null

  return (
    <div
      className={tour !== null ? 'world world-has-tour' : 'world'}
      data-world-mode={mode ?? 'picker'}
      data-focus={focus}
      data-quality={quality}
      data-live={animated && ready}
    >
      <div
        className="world-stage"
        ref={stage}
        onPointerDown={(event) => {
          if (mode !== 'explorer' || !animated) return
          dragStart.current = {
            x: event.clientX,
            y: event.clientY,
            azimuth: orbit.current.azimuth,
            polar: orbit.current.polar,
          }
          orbit.current.dragDistance = 0
        }}
        onPointerMove={(event) => {
          const start = dragStart.current
          if (!start) return
          const dx = event.clientX - start.x
          const dy = event.clientY - start.y
          orbit.current.dragDistance = Math.hypot(dx, dy)
          orbit.current.azimuth = Math.min(0.9, Math.max(-0.9, start.azimuth - dx * 0.004))
          orbit.current.polar = Math.min(0.45, Math.max(-0.35, start.polar - dy * 0.003))
        }}
        onPointerUp={() => {
          dragStart.current = null
          window.setTimeout(() => {
            orbit.current.dragDistance = 0
          }, 50)
        }}
        onPointerLeave={() => {
          dragStart.current = null
        }}
      >
        {animated ? (
          <div className="world-canvas" aria-hidden="true">
            <SceneBoundary onFail={() => setQuality('unavailable')}>
              <Suspense fallback={null}>
                <WorldScene
                  tier={quality}
                  active={active}
                  focus={focus}
                  picker={picker}
                  hovered={hovered}
                  islandCount={islands.length}
                  sparks={sparks}
                  pulse={pulse}
                  demo={demo}
                  ringLit={ringLit}
                  ribbonProgress={ribbonRatio}
                  orbit={orbit}
                  onHover={setHovered}
                  onSelect={(index) => selectIsland(index)}
                  onSpark={collectSpark}
                  onDemoClaim={(cellId) => setDemo((current) => claim(current, cellId))}
                  onReady={() => setReady(true)}
                  onSlow={() => {
                    try {
                      if (!tierOverride(localStorage.getItem(tierOverrideKey))) {
                        setQuality((current) =>
                          current === 'high' || current === 'medium' || current === 'low'
                            ? slowerTier(current)
                            : current,
                        )
                      }
                    } catch {
                      /* Keep current tier. */
                    }
                  }}
                  onFail={() => setQuality('unavailable')}
                />
              </Suspense>
            </SceneBoundary>
          </div>
        ) : (
          <div className="world-static" aria-hidden="true">
            <span className="world-static-core" />
            <span
              className="world-static-island world-static-ring"
              style={{ filter: `brightness(${0.8 + ringRatio * 0.55})` }}
            />
            <span
              className="world-static-island world-static-ribbon"
              style={{ filter: `brightness(${0.8 + ribbonRatio * 0.55})` }}
            />
            <span className="world-static-island world-static-hex" />
          </div>
        )}
      </div>

      {picker ? (
        <section className="world-picker" aria-labelledby="world-title">
          <p className="eyebrow">
            <span className="signal-dot" aria-hidden="true" /> {props.name}
            {props.roleLine ? ` · ${props.roleLine}` : ''}
          </p>
          <h1 id="world-title">{props.headline}</h1>
          <p className="world-picker-copy">
            Three project islands around a living core. Choose how you want to travel — the world
            stays the same, the route changes.
          </p>
          <div className="world-mode-grid" role="group" aria-label="Choose how to explore">
            {worldModes.map((item) => (
              <button
                key={item}
                type="button"
                className="world-mode-card"
                onClick={(event) => {
                  trigger.current = event.currentTarget
                  chooseMode(item)
                }}
              >
                <span className="world-mode-name">{modeLabels[item].label}</span>
                <span className="world-mode-blurb">{modeLabels[item].blurb}</span>
              </button>
            ))}
          </div>
          <p className="world-fast-exit">
            <Link href="/work">Just show me the work</Link>
            <Link href="/recruiter">Recruiter view</Link>
          </p>
        </section>
      ) : (
        <>
          <div className="world-hud">
            <div className="world-identity">
              <strong>{props.name}</strong>
              <span>{mode ? modeLabels[mode].label : ''} route</span>
            </div>
            <nav className="world-mode-switch" aria-label="Switch exploration mode">
              {worldModes.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={mode === item}
                  onClick={() => chooseMode(item)}
                >
                  {modeLabels[item].label}
                </button>
              ))}
            </nav>
            <nav className="world-fast-links" aria-label="Fast paths">
              <Link href="/work">Work</Link>
              <Link href="/recruiter">Recruiter view</Link>
              <button
                type="button"
                onClick={() => {
                  trigger.current = null
                  setPanel({ kind: 'contact' })
                }}
              >
                Contact
              </button>
            </nav>
          </div>

          <nav className="world-islands" aria-label="Project islands">
            {islands.length ? (
              islands.map((island, index) => (
                <button
                  key={island.slug}
                  ref={(element) => {
                    islandButtons.current[index] = element
                  }}
                  type="button"
                  aria-pressed={focus === index}
                  onClick={(event) => selectIsland(index, event.currentTarget)}
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                >
                  <span>{island.title}</span>
                  <small>{island.theme}</small>
                </button>
              ))
            ) : (
              <p className="world-held">Project islands are held for review.</p>
            )}
            <span className="world-sparks" aria-label={`${sparkCount} of ${islands.length} memory sparks found`}>
              Sparks {sparkCount}/{islands.length}
            </span>
          </nav>

          {hovered !== null && islands[hovered] && (
            <p className="world-hover-label" aria-hidden="true">
              {islands[hovered].title} · {islands[hovered].theme}
            </p>
          )}

          {tour !== null && mode === 'recruiter' && (
            <div className="world-tour" aria-label="Guided tour">
              <span>
                {tour + 1} / {stops.length} · {stops[tour].label}
              </span>
              <button
                type="button"
                disabled={tour === 0}
                onClick={() => goToStop(tour - 1, 'recruiter')}
              >
                Back
              </button>
              <button
                type="button"
                disabled={tour >= stops.length - 1}
                onClick={() => goToStop(tour + 1, 'recruiter')}
              >
                Next
              </button>
              <button
                type="button"
                onClick={() => {
                  setTour(null)
                  setPanel(null)
                  setFocus(-1)
                }}
              >
                Skip tour
              </button>
              <button
                type="button"
                onClick={() => {
                  setTour(null)
                  setMode(null)
                  setPicker(true)
                  setPanel(null)
                  setFocus(-1)
                  syncUrl(null, null)
                }}
              >
                Exit
              </button>
            </div>
          )}
        </>
      )}

      {panel && (
        <aside className="world-panel" aria-labelledby="world-panel-title">
          <button
            ref={closeButton}
            type="button"
            className="world-panel-close"
            aria-label="Close panel"
            onClick={closePanel}
          >
            ×
          </button>
          {panel.kind === 'identity' && (
            <>
              <p className="eyebrow">The Living Core</p>
              <h2 id="world-panel-title">{props.name}</h2>
              <p>{props.headline}</p>
              {props.roleLine && <p className="world-panel-muted">{props.roleLine}</p>}
              {props.proof && <p className="world-panel-proof">{props.proof}</p>}
              <p className="world-panel-muted">
                Curiosity in ice blue, purpose in amber. The islands ahead are where that becomes
                work.
              </p>
            </>
          )}
          {panel.kind === 'contact' && (
            <>
              <p className="eyebrow">Becoming</p>
              <h2 id="world-panel-title">Contact</h2>
              <p>Still curious. Still creating. Still becoming.</p>
              <ul className="world-contact-list">
                {props.contacts.map((contact) => (
                  <li key={contact.href}>
                    <a href={contact.href}>{contact.label}</a>
                  </li>
                ))}
                {props.resumeAvailable && (
                  <li>
                    <a href="/recruiter/resume" download>
                      Download résumé
                    </a>
                  </li>
                )}
                <li>
                  <Link href="/recruiter">Open recruiter view</Link>
                </li>
              </ul>
            </>
          )}
          {panel.kind === 'island' && panelIsland && (
            <>
              <p className="eyebrow">
                {panelIsland.theme}
                {panelIsland.preview ? ' · Local preview' : ''}
              </p>
              <h2 id="world-panel-title">{panelIsland.title}</h2>
              <p>{panelIsland.summary}</p>
              {mode === 'builder' && (
                <div className="world-panel-section">
                  <h3>Behind the build</h3>
                  <p>
                    Concept: {panelIsland.concept}.{' '}
                    {panelIsland.hasCaseStudy
                      ? 'Architecture, decisions and evidence live in the case study.'
                      : 'This is a design concept only. Product status, implementation, outcomes and personal contributions have not been verified for publication.'}
                  </p>
                  <Link href={`/work/${panelIsland.slug}`}>Open the case study route</Link>
                </div>
              )}
              {mode === 'recruiter' && (
                <p className="world-panel-muted">
                  {panelIsland.preview
                    ? 'Preview concept — wording and status await approval before publication.'
                    : 'Approved project summary.'}
                </p>
              )}
              <div className="world-panel-actions">
                <button
                  type="button"
                  onClick={() => setPulse({ index: panel.index, nonce: Date.now() })}
                >
                  Send signal pulse
                </button>
                {!sparks[panel.index] ? (
                  <button type="button" onClick={() => collectSpark(panel.index)}>
                    Collect memory spark
                  </button>
                ) : (
                  <span className="world-spark-found">Memory spark found</span>
                )}
                <Link href={`/work/${panelIsland.slug}`}>Project page</Link>
              </div>
              {panelIsland.demoContent?.kind === 'ring' && (
                <RingDemoPanel
                  content={panelIsland.demoContent}
                  state={ringDemo}
                  onChange={setRingDemo}
                />
              )}
              {panelIsland.demoContent?.kind === 'ribbon' && (
                <RibbonDemoPanel
                  content={panelIsland.demoContent}
                  state={ribbonDemo}
                  onChange={setRibbonDemo}
                />
              )}
              {panelIsland.demoKind === 'hex' && (
                <section className="world-demo" aria-labelledby="world-demo-title">
                  <h3 id="world-demo-title">Claim the neighbourhood</h3>
                  <p>
                    Illustrative mini-demo on a fictional map — no real location, no tracking.
                    Claim hexes next to your territory; the rival pushes back after every move.
                  </p>
                  <p className="world-demo-score" role="status">
                    You {score.you} · Rival {score.rival} · Moves {demo.moves}/{demoMoveLimit}
                    {demoFinished(demo)
                      ? score.you > score.rival
                        ? ' · You hold the neighbourhood.'
                        : score.you < score.rival
                          ? ' · The rival holds it this time.'
                          : ' · Dead even.'
                      : ''}
                  </p>
                  <div className="world-hex-grid" role="group" aria-label="Hex claim grid">
                    {demo.cells.map((cell) => {
                      const [x, z] = cellPosition(cell, 1)
                      const canClaim = claimable(demo, cell)
                      return (
                        <button
                          key={cell.id}
                          type="button"
                          className={`world-hex world-hex-${cell.owner}`}
                          style={{
                            left: `calc(50% + ${x * 1.95}rem)`,
                            top: `calc(50% + ${z * 1.95}rem)`,
                          }}
                          disabled={!canClaim}
                          aria-label={
                            cell.owner === 'you'
                              ? `Hex ${cell.id}, yours`
                              : cell.owner === 'rival'
                                ? `Hex ${cell.id}, rival${canClaim ? ', claimable' : ''}`
                                : `Hex ${cell.id}, open${canClaim ? ', claimable' : ''}`
                          }
                          onClick={() => setDemo((current) => claim(current, cell.id))}
                        />
                      )
                    })}
                  </div>
                  <button type="button" onClick={() => setDemo(initialDemo())}>
                    Reset demo
                  </button>
                </section>
              )}
            </>
          )}
        </aside>
      )}

      {(animated || quality === 'static') && (
        <button className="world-motion-switch" type="button" onClick={toggleMotion}>
          {animated ? 'Pause motion' : 'Play motion'}
        </button>
      )}
      {quality === 'unavailable' && (
        <p className="world-fallback-note" role="status">
          The 3D view is unavailable here, so the archipelago is shown as a still. Every island,
          panel and link still works.
        </p>
      )}
    </div>
  )
}
