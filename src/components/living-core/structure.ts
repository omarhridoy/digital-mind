import { CubicBezierCurve3, Vector3 } from 'three'
import { focus, seed, tiers, type Tier } from './settings'

const v = (x: number, y: number, z: number) => new Vector3(x, y, z)

// A folded, open volume. Each knot is shared by several bundles. The last
// four entries in a path describe its two control handles in the image plane.
export const knots = [
  v(...focus),
  v(-0.92, -0.27, 0.14),
  v(0.46, -0.59, 0.24),
  v(1.04, 0.07, -0.12),
  v(-0.54, 0.35, -0.26),
  v(-0.2, -0.08, 0.42),
  v(0.84, 0.8, -0.31),
  v(-0.51, -0.81, -0.09),
  v(-1.32, -0.59, -0.31),
  v(0.13, 0.88, -0.42),
  v(0.79, -0.24, 0.22),
  v(-0.15, 0.55, -0.38),
  v(0.09, -0.52, -0.48),
  v(-0.68, 0.03, 0.3),
  v(-0.01, 0.22, 0.54),
  v(1.19, 0.63, -0.45),
]
const paths = [
  [1, 0, -0.73, 0.37, 0.15, 0.03],
  [0, 3, 0.87, 0.8, 1.31, 0.57],
  [3, 2, 0.85, -0.13, 0.96, -0.42],
  [2, 7, 0.21, -1.08, -0.36, -1.11],
  [7, 1, -0.86, -0.6, -0.72, -0.41],
  [8, 1, -1.34, -0.26, -1.06, -0.54],
  [1, 4, -1.01, 0.05, -0.79, 0.13],
  [4, 0, -0.22, 0.96, 0.08, 0.32],
  [0, 6, 0.53, 0.59, 1.15, 1.32],
  [6, 11, 0.41, 1.09, 0.63, 0.61],
  [11, 9, 0.05, 0.6, 0.02, 0.86],
  [9, 4, -0.25, 0.79, -0.15, 0.28],
  [0, 5, 0.19, 0.32, 0.05, -0.06],
  [5, 2, -0.01, -0.27, 0.42, -0.08],
  [2, 10, 0.56, -0.46, 0.81, -0.49],
  [10, 0, 0.85, 0.12, 0.45, -0.11],
  [5, 1, -0.61, -0.37, -0.77, -0.06],
  [2, 1, 0.26, -0.81, -0.89, -0.36],
  [7, 8, -0.62, -0.66, -1.37, -0.95],
  [4, 13, -0.71, 0.35, -0.53, 0.04],
  [13, 0, -0.52, 0.25, 0.13, 0.12],
  [6, 15, 1.04, 0.59, 1.21, 0.88],
  [15, 3, 1.33, 0.36, 1.11, 0.36],
  [2, 12, 0.15, -0.83, 0.41, -0.57],
  [12, 1, -0.34, -0.19, -0.43, -0.7],
  [0, 9, 0.24, 0.64, 0.61, 0.92],
  [11, 14, -0.1, 0.47, 0.13, 0.32],
  [14, 10, 0.51, 0.21, 0.51, -0.24],
  [3, 12, 1.08, -0.5, 0.51, -0.39],
  [8, 13, -1.06, -0.17, -1.12, -0.31],
  [4, 8, -1.49, 0.22, -0.85, -0.5],
  [0, 15, 0.86, 0.77, 0.96, 0.37],
  [7, 5, -0.11, -0.71, -0.67, -0.31],
]
const amber = new Set([2, 14, 17, 20, 21, 29])

// Reuse the pulse phase as the cable coordinate. Replacing one float
// with four bytes keeps the Phase 03 footprint of 28 bytes per vertex.
function buffer(length: number) {
  const positions = new Float32Array(length * 3)
  const light = new Float32Array(length * 3)
  // Four bytes keep every vertex attached to its original knots while morphing.
  const route = new Uint8Array(length * 4)
  let a = 0,
    b = 0,
    path = 0
  let count = 0
  function put(p: Vector3, warm: number, size: number, power: number, phase: number) {
    p.toArray(positions, count * 3)
    const i = count++ * 4
    route[i] = a
    route[i + 1] = b
    // Preserve 1 at cable ends. Isolated motes and tips only need a cyclic phase.
    const origin = path > 0 && path < 255 ? path - 1 : Math.floor(phase)
    route[i + 2] = Math.round((phase - origin) * 255)
    route[i + 3] = path
    const j = (count - 1) * 3
    light[j] = warm
    light[j + 1] = size
    light[j + 2] = power
  }
  return {
    positions,
    light,
    route,
    connect(from: number, to: number, index: number) {
      a = from
      b = to
      path = index
    },
    put,
    get count() {
      return count
    },
  }
}

export function buildStructure(tier: Tier) {
  const { particles, strands, steps } = tiers[tier]
  let state = seed
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  const span = () => random() * 2 - 1
  const jitter = (r: number) => v(span() * r, span() * r, span() * r)
  const points = buffer(particles)
  const lines = buffer(2 * (paths.length * strands * steps + particles))
  const p = v(0, 0, 0)
  const previous = v(0, 0, 0)
  const curves: CubicBezierCurve3[] = []

  // Vary the depth of each strand and pinch it at the connecting nodes.
  paths.forEach(([a, b, x, y, u, w], i) => {
    lines.connect(a, b, i + 1)
    const start = knots[a],
      end = knots[b]
    const c = v(x, y, start.z + span() * 0.44),
      d = v(u, w, end.z + span() * 0.44)
    const mid = new CubicBezierCurve3(start, c, d, end)
    curves.push(mid)
    const warm = +amber.has(i)
    for (let k = 0; k < strands; k++) {
      const r = k === 0 ? 0 : k % 4 === 0 ? 0.43 : 0.17
      const curve =
        k === 0
          ? mid
          : new CubicBezierCurve3(start, c.clone().add(jitter(r)), d.clone().add(jitter(r)), end)
      const power = (k === 0 ? 0.42 : 0.038 + random() * 0.085) * (warm && k > 0 ? 0.48 : 1)
      previous.copy(start)
      for (let j = 1; j <= steps; j++) {
        curve.getPoint(j / steps, p)
        lines.put(previous, warm, 0, power, i + (j - 1) / steps)
        lines.put(p, warm, 0, power, i + j / steps)
        previous.copy(p)
      }
    }
  })

  // Fine trees break up the outline and form little synapses at each fork.
  function branch(start: Vector3, dir: Vector3, depth: number, warm: number) {
    const end = start.clone().add(dir)
    const intensity = 0.08 + random() * 0.19
    lines.put(start, warm, 0, intensity, depth * 0.27)
    lines.put(end, warm, 0, intensity, (depth - 1) * 0.27)
    points.put(end, warm, random() * 4 + 1.8, random() * 0.63 + 0.28, depth * 0.27)
    if (depth === 0) return
    for (let k = 0; k < 2; k++) {
      branch(
        end,
        dir
          .clone()
          .multiplyScalar(0.68)
          .add(jitter(dir.length() * 0.5)),
        depth - 1,
        warm,
      )
    }
  }
  knots.forEach((k, i) => {
    points.connect(i, i, 0)
    lines.connect(i, i, 0)
    const warm = +(i === 10 || i === 14 || i === 8)
    const size = i === 0 ? 1.5 : i < 4 ? 0.87 : 0.27 + random() * 0.34
    points.put(k, warm, 24 * size, 2, 0)
    points.put(k, warm, 82 * size, 0.59, 0)
    points.put(k, warm, 212 * size, 0.19, 0)
    for (let n = 0; n < (i === 0 ? 38 : 10); n++) {
      const end = k.clone().add(jitter((0.08 + random() * 0.35) * size))
      lines.put(k, warm, 0, 0.46, 0)
      lines.put(end, warm, 0, 0.01, 0.52)
    }
    for (let n = 0; n < (tier === 'high' ? 4 : 2); n++) {
      branch(k, jitter(0.12), tier === 'high' ? 3 : 2, warm)
    }
  })

  // Filament dust, sparse peripheral field and cross-linked plexus.
  const nearby = new Map<string, Vector3>()
  while (points.count < particles) {
    const i = Math.floor(random() * curves.length)
    const t = random()
    const motes = random() < 0.14
    const warm = +(amber.has(i) && random() < 0.52)
    if (motes) p.set(span() * 3, span() * 1.85, span() * 1.4)
    else curves[i].getPoint(t, p).add(jitter(0.009 + 0.24 * random() ** 3))
    const size = 1.45 + random() ** 4 * 4.1
    const power = (0.18 + random() ** 2 * 0.78) * (motes ? 0.48 : 1)
    points.connect(paths[i][0], paths[i][1], motes ? 255 : i + 1)
    points.put(p, warm, size, power, i + t)
    if (!motes && random() < 0.24) {
      const key = [p.x, p.y, p.z].map((f) => Math.floor(f * 4)).join()
      const neighbor = nearby.get(key)
      if (neighbor && neighbor.distanceToSquared(p) < 0.039) {
        lines.connect(paths[i][0], paths[i][1], i + 1)
        lines.put(neighbor, 0, 0, 0.087, i + t)
        lines.put(p, 0, 0, 0.047, i + t)
      }
      nearby.set(key, p.clone())
    }
  }
  // Only upload populated vertices, and release the scratch arrays and writers.
  return {
    points: {
      positions: points.positions,
      light: points.light,
      route: points.route,
      count: points.count,
    },
    lines: {
      positions: lines.positions.slice(0, lines.count * 3),
      light: lines.light.slice(0, lines.count * 3),
      route: lines.route.slice(0, lines.count * 4),
      count: lines.count,
    },
  }
}
