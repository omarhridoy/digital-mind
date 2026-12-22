// Hybrid World configuration. Deliberately generic: island slots carry
// geometry and choreography only. Project names, copy and status arrive from
// the typed content system via the server page, so production bundles never
// embed local-preview project material in this module.

export const worldModes = ['recruiter', 'builder', 'explorer'] as const
export type WorldMode = (typeof worldModes)[number]

export const modeLabels: Record<WorldMode, { label: string; blurb: string }> = {
  recruiter: {
    label: 'Recruiter',
    blurb: 'A guided route to the strongest proof, then contact.',
  },
  builder: {
    label: 'Builder',
    blurb: 'The same world, with architecture and decisions up front.',
  },
  explorer: {
    label: 'Explorer',
    blurb: 'Free travel, memory sparks and the playable island.',
  },
}

export type IslandVariant = 'ring' | 'ribbon' | 'hex'

export type IslandSlot = {
  variant: IslandVariant
  /** World-space centre of the island. Spacing leaves room for a future
      avatar phase to traverse paths between islands. */
  position: readonly [number, number, number]
  /** Camera pose when this island is focused. */
  camera: readonly [number, number, number]
  look: readonly [number, number, number]
  accent: string
  /** Memory spark hiding place, relative to the island centre. */
  spark: readonly [number, number, number]
}

// Foreground arc: the Core floats elevated at the back centre and the three
// islands sit in front of it — ring and hex flanking, ribbon centre-front —
// so no island hides behind the Core in overview or picker states.
export const islandSlots: readonly IslandSlot[] = [
  {
    variant: 'ring',
    position: [-4.85, -0.35, 0.75],
    camera: [-6.3, 3.0, 6.9],
    look: [-4.85, 0.05, 0.75],
    accent: '#e8b76b',
    spark: [1.15, 0.85, 0.7],
  },
  {
    variant: 'ribbon',
    position: [0, -0.8, 3.0],
    camera: [0.2, 2.9, 10.8],
    look: [0, -0.2, 3.0],
    accent: '#76dbff',
    spark: [-1.3, 1.15, 0.5],
  },
  {
    variant: 'hex',
    position: [4.85, -0.35, 0.75],
    camera: [6.3, 3.2, 6.7],
    look: [4.85, -0.05, 0.75],
    accent: '#9fe8c1',
    spark: [-1.2, 0.8, 0.85],
  },
]

export const overviewPose = {
  camera: [0, 5.0, 12.4] as const,
  look: [0, 0.35, -0.7] as const,
}

/** Picker pose: a touch further back and looking higher, so the archipelago
    sits in the clear band between the headline and the mode cards. */
export const pickerPose = {
  camera: [-1.3, 5.3, 13.6] as const,
  look: [-1.3, 0.4, -0.7] as const,
}

export const corePose = {
  camera: [0, 3.6, 4.8] as const,
  look: [0, 2.5, -2.2] as const,
}

export function slotFor(index: number): IslandSlot {
  return islandSlots[Math.min(Math.max(index, 0), islandSlots.length - 1)]
}

export type WorldParams = {
  mode: WorldMode | null
  focus: string | null
}

export function parseWorldParams(search: string): WorldParams {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  const rawMode = params.get('mode')
  const mode = (worldModes as readonly string[]).includes(rawMode ?? '')
    ? (rawMode as WorldMode)
    : null
  const rawFocus = params.get('focus')
  const focus = rawFocus && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(rawFocus) ? rawFocus : null
  return { mode, focus }
}

export function worldSearch(mode: WorldMode | null, focus: string | null): string {
  const params = new URLSearchParams()
  if (mode) params.set('mode', mode)
  if (focus) params.set('focus', focus)
  const query = params.toString()
  return query ? `?${query}` : ''
}

export type TourStop =
  | { kind: 'identity'; label: string }
  | { kind: 'island'; label: string; slug: string }
  | { kind: 'contact'; label: string }

/** Recruiter guided order: identity, each island in content order, contact. */
export function guidedStops(islands: readonly { slug: string; title: string }[]): TourStop[] {
  return [
    { kind: 'identity', label: 'Start' },
    ...islands.map((island) => ({
      kind: 'island' as const,
      label: island.title,
      slug: island.slug,
    })),
    { kind: 'contact', label: 'Contact' },
  ]
}

export const worldModeStorageKey = 'digital-mind.world-mode'

export function storedMode(value: string | null): WorldMode | null {
  return (worldModes as readonly string[]).includes(value ?? '') ? (value as WorldMode) : null
}
