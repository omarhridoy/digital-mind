import { describe, expect, it } from 'vitest'
import {
  blend,
  focus,
  frameMonitor,
  initialTier,
  slowerTier,
  tierOverride,
  tiers,
} from './settings'
import { buildStructure, knots } from './structure'
import { chapters, chapterAt, progressAt } from './chapters'
import { architectCenter, terraces, shoots, crown } from './forms'
import { approvedContent } from '../../content/approved'

describe('Living Core presets', () => {
  it.each(['high', 'medium', 'low'] as const)(
    'produces a repeatable, bounded %s sculpture',
    (tier) => {
      const { points, lines } = buildStructure(tier)
      const again = buildStructure(tier)
      expect(points.count).toBe(tiers[tier].particles)
      expect(lines.count % 2).toBe(0)
      expect(lines.count).toBe(lines.positions.length / 3)
      expect(lines.count).toBeGreaterThan(1000)
      expect(Array.from(lines.positions.slice(0, 3))).toEqual([-0.92, -0.27, 0.14].map(Math.fround))
      expect(Array.from(points.positions.slice(0, 3))).toEqual(focus.map(Math.fround))
      for (const [a, b] of [
        [points, again.points],
        [lines, again.lines],
      ]) {
        expect(a.route.length).toBe(a.count * 4)
        expect(a.light.length).toBe(a.count * 3)
        expect(a.positions.byteLength + a.route.byteLength + a.light.byteLength).toBe(a.count * 28)
        expect(a.route.every((value, i) => i % 4 > 1 || value < knots.length)).toBe(true)
        for (const attr of ['positions', 'light', 'route'] as const) {
          expect(a[attr].every((value, i) => Number.isFinite(value) && value === b[attr][i])).toBe(
            true,
          )
        }
      }
    },
  )
  it('matches all six approved nodes and maps every knot onto each target', () => {
    expect(chapters.slice(1).map(({ id, label }) => ({ id, label }))).toEqual(
      approvedContent.mind.nodes.map(({ id, label }) => ({ id, label })),
    )
    expect(new Set(chapters.map(({ anchor }) => anchor)).size).toBe(7)
    expect(knots.length).toBe(16)
    for (const form of [terraces, shoots, crown]) {
      expect(form.length).toBe(knots.length * 3)
      expect(form.every((v) => Number.isFinite(v) && Math.abs(v) < 1.5)).toBe(true)
    }
    expect(Math.min(...chapters.map((c) => c.motion))).toBe(chapters[3].motion)
  })
  it('resolves uneven chapters, boundary jumps and reverse travel without drift', () => {
    const offsets = [0, 805, 1570, 2370, 3240, 4050, 4920]
    for (const y of [...offsets, ...offsets.toReversed()]) {
      const i = offsets.indexOf(y)
      expect(chapterAt(y, offsets)).toBe(i)
      if (i > 0) expect(chapterAt((y + offsets[i - 1]) / 2, offsets)).toBe(i - 0.5)
    }
    expect(chapterAt(-100, offsets)).toBe(0)
    expect(chapterAt(6000, offsets)).toBe(6)
  })
  it('bounds mobile budgets, and chooses the smaller preset on constrained CPUs', () => {
    expect(initialTier(1440, false, 12)).toBe('high')
    expect(initialTier(1440, true, 12)).toBe('medium')
    expect(initialTier(390, false, 8)).toBe('medium')
    expect(initialTier(1440, false, 4)).toBe('low')
    expect(tierOverride('low')).toBe('low')
    expect(tierOverride('static')).toBeNull()
    expect(tierOverride(null)).toBeNull()
    expect(tiers.high.dpr).toBeLessThanOrEqual(1.5)
    expect(tiers.medium.particles).toBeLessThanOrEqual(8000)
    expect(tiers.low.dpr).toBe(1)
    expect([slowerTier('high'), slowerTier('medium'), slowerTier('low')]).toEqual([
      'medium',
      'low',
      'static',
    ])
  })
  it('ignores warm-up and a single dip, degrades on consecutive slow windows', () => {
    const monitor = frameMonitor()
    const sample = (n: number, ms: number) =>
      Array.from({ length: n }, () => monitor(ms)).some(Boolean)
    expect(sample(20, 100)).toBe(false)
    expect(sample(36, 50)).toBe(false)
    expect(sample(120, 15)).toBe(false)
    expect(sample(36, 50)).toBe(false)
    expect(sample(36, 50)).toBe(true)
  })
  it('interpolates a reversible camera approach at the actual section offsets', () => {
    const [home, curiosity] = chapters
    expect([-10, 0, 400, 800, 1200, 400, 0].map((y) => progressAt(y, 800))).toEqual([
      0, 0, 0.5, 1, 1, 0.5, 0,
    ])
    expect(progressAt(50, 0)).toBe(0)
    expect(progressAt(100, 400)).toBeLessThan(0.25)
    expect(blend(home.depth, curiosity.depth, 1)).toBeCloseTo(curiosity.depth)
    expect(blend(home.depth, curiosity.depth, 0.5)).toBeLessThan(home.depth)
    expect(blend(home.depth, curiosity.depth, 0)).toBe(home.depth)
  })
})

describe('Architect places', () => {
  it('keeps a single approved stage at the origin', () => {
    expect(architectCenter(0, 1)).toEqual([0, 0, 0])
  })
  it('separates stage centres along the arc with negative space', () => {
    const centres = [0, 1, 2, 3].map((i) => architectCenter(i, 4))
    for (let i = 1; i < centres.length; i++) {
      const [ax, ay] = centres[i - 1]
      const [bx, by] = centres[i]
      expect(Math.hypot(bx - ax, by - ay)).toBeGreaterThan(1)
      expect(bx).toBeGreaterThan(ax)
      expect(by).toBeGreaterThan(ay)
    }
  })
})
