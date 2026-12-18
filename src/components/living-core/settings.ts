export const tiers = {
  high: { particles: 22400, strands: 12, steps: 32, dpr: 1.5 },
  medium: { particles: 7800, strands: 6, steps: 24, dpr: 1.25 },
  low: { particles: 3600, strands: 3, steps: 16, dpr: 1 },
} as const

export type Tier = keyof typeof tiers
export const motionPreferenceKey = 'digital-mind.static'
// QA pin: localStorage 'digital-mind.tier' = high|medium|low forces a
// tier and disables the slow-frame downgrade, so device checks and e2e
// runs on software rendering stay deterministic. Visitors never set it.
export const tierOverrideKey = 'digital-mind.tier'
export function tierOverride(value: string | null): Tier | null {
  return value === 'high' || value === 'medium' || value === 'low' ? value : null
}
export type Input = {
  x: number
  y: number
  progress: number
  architect: number
  architectCount: number
  creator: number
  creatorCount: number
}
export const seed = 0x4f53414c
export const focus = [0.43, 0.46, 0.36] as const

export function initialTier(width: number, touch: boolean, cores: number): Tier {
  if (cores > 0 && cores <= 4) return 'low'
  return touch || width < 900 ? 'medium' : 'high'
}

export function slowerTier(tier: Tier): Tier | 'static' {
  return tier === 'high' ? 'medium' : tier === 'medium' ? 'low' : 'static'
}

// Wait through shader warmup, then require two consecutive slow samples.
export function frameMonitor() {
  let warmup = 20
  let frames = 0
  let elapsed = 0
  let slow = 0
  return (ms: number) => {
    if (ms <= 0 || warmup-- > 0) return false
    elapsed += ms
    frames++
    if (elapsed < 1800) return false
    slow = elapsed / frames > 36 ? slow + 1 : 0
    elapsed = frames = 0
    return slow >= 2
  }
}

export function blend(a: number, b: number, progress: number) {
  return a + (b - a) * progress
}
