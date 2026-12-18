import { regionAnchor, type Region } from '../../content/mind'

// Continuous scroll scrub for the /mind journey, mirroring the homepage
// chapters: scroll position maps to a fractional stop index, and the
// camera pose plus cluster emphasis interpolate between neighbouring
// stops. The mapping is a pure function of scroll position, so reverse
// scrolling retraces exactly the same poses.
export type JourneyStop = Region | 'all'

export type JourneyPose = {
  x: number
  y: number
  z: number
  zoom: number
  yaw: number
  pitch: number
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

// Dwell shaping from the homepage renderer: linger at each stop pose,
// travel decisively between stops, settle again on arrival.
const dwell = (p: number) => p - (Math.sin(p * Math.PI * 2) / (Math.PI * 2)) * 0.62

export function poseFor(stop: JourneyStop): JourneyPose {
  if (stop === 'all') return { x: 0, y: 0.09, z: 0, zoom: 1, yaw: 0, pitch: 0.025 }
  const anchor = regionAnchor(stop)
  return {
    x: anchor[0] * 0.62,
    y: anchor[1] * 0.58,
    z: anchor[2] * 0.4,
    zoom: 0.66,
    yaw: anchor[0] > 0.5 ? -0.16 : anchor[0] < -0.5 ? 0.16 : 0,
    pitch: anchor[1] > 0.5 ? -0.06 : 0.08,
  }
}

export type ScrubbedJourney = {
  pose: JourneyPose
  /** Emphasis per stop kind, 0..1; neighbouring stops share the travel. */
  weights: Partial<Record<JourneyStop, number>>
}

export function scrubJourney(stops: readonly JourneyStop[], progress: number): ScrubbedJourney {
  const last = Math.max(0, stops.length - 1)
  const clamped = Math.min(last, Math.max(0, progress))
  const index = Math.min(Math.max(0, last - 1), Math.floor(clamped))
  const from = stops[index] ?? 'all'
  const to = stops[index + 1] ?? from
  const t = dwell(clamp01(clamped - index))
  const a = poseFor(from)
  const b = poseFor(to)
  const mix = (key: keyof JourneyPose) => a[key] + (b[key] - a[key]) * t
  if (t <= 0) return { pose: a, weights: { [from]: 1 } }
  if (t >= 1) return { pose: b, weights: { [to]: 1 } }
  const weights: Partial<Record<JourneyStop, number>> = {}
  weights[from] = (weights[from] ?? 0) + (1 - t)
  weights[to] = (weights[to] ?? 0) + t
  return {
    pose: {
      x: mix('x'),
      y: mix('y'),
      z: mix('z'),
      zoom: mix('zoom'),
      yaw: mix('yaw'),
      pitch: mix('pitch'),
    },
    weights,
  }
}

// Fractional stop index for a scroll position, using the same smoothstep
// travel as the homepage chapter controller. Offsets are the document
// positions where each stop section reaches the top of the stage.
export function stopAt(scroll: number, offsets: readonly number[]): number {
  for (let i = 0; i < offsets.length - 1; i++) {
    if (scroll < offsets[i + 1]) {
      const travel = offsets[i + 1] - offsets[i]
      if (travel <= 0) return i
      const t = clamp01((scroll - offsets[i]) / travel)
      return i + t * t * (3 - 2 * t)
    }
  }
  return Math.max(0, offsets.length - 1)
}
