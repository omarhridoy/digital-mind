export const chapters = [
  {
    id: 'home',
    anchor: 'home',
    label: 'Consciousness',
    depth: 4.35,
    turn: 0,
    signal: 0.18,
    x: 0,
    y: 0,
    motion: 1,
    cam: [0, 0.15, 3.85],
    look: [0, 0, 0],
    glow: 0.92,
  },
  {
    id: 'curiosity',
    anchor: 'curiosity',
    label: 'Curiosity',
    depth: 2.04,
    turn: -0.23,
    signal: 1,
    x: 0.43,
    y: 0.36,
    motion: 1,
    cam: [1.15, 0.85, 1.55],
    look: [0.43, 0.46, 0.36],
    glow: 0.95,
  },
  {
    id: 'architect',
    anchor: 'experience',
    label: 'Architect',
    depth: 4.28,
    turn: 0.02,
    signal: 0.5,
    x: 0,
    y: 0,
    motion: 0.42,
    cam: [-2.8, 1.35, 3.5],
    look: [0, 0, 0],
    glow: 0.88,
  },
  {
    id: 'interruption',
    anchor: 'story',
    label: 'Interruption',
    depth: 4.98,
    turn: 0.06,
    signal: 0.04,
    x: 0,
    y: 0,
    motion: 0.065,
    cam: [0, 0.4, 6.8],
    look: [0, 0, 0],
    glow: 0.45,
  },
  {
    id: 'reconnection',
    anchor: 'purpose',
    label: 'Reconnection',
    depth: 3.98,
    turn: 0.16,
    signal: 0.6,
    x: 0.08,
    y: 0.02,
    motion: 0.48,
    cam: [2.15, -0.5, 3.65],
    look: [0.1, 0.1, 0],
    glow: 0.85,
  },
  {
    id: 'creations',
    anchor: 'work',
    label: 'Creations',
    depth: 4.52,
    turn: -0.035,
    signal: 0.62,
    x: 0.06,
    y: 0,
    motion: 0.6,
    cam: [0, 1.85, 4.35],
    look: [0, -0.1, 0],
    glow: 0.9,
  },
  {
    id: 'becoming',
    anchor: 'contact',
    label: 'Becoming',
    depth: 4.93,
    turn: 0.1,
    signal: 0.32,
    x: 0.06,
    y: 0,
    motion: 0.74,
    cam: [0, 0.3, 6.1],
    look: [0, 0, 0],
    glow: 0.95,
  },
] as const
export type ChapterId = (typeof chapters)[number]['id']
export const last = chapters.length - 1

export function progressAt(distance: number, travel: number) {
  if (travel <= 0) return 0
  const t = Math.min(1, Math.max(0, distance / travel))
  return t * t * (3 - 2 * t)
}

// Anchor distances may differ at large text sizes. Interpolate the current pair
// only, so history jumps and reverse scroll always produce the same pose.
export function chapterAt(scroll: number, offsets: readonly number[]) {
  for (let i = 0; i < offsets.length - 1; i++) {
    if (scroll < offsets[i + 1])
      return i + progressAt(scroll - offsets[i], offsets[i + 1] - offsets[i])
  }
  return offsets.length - 1
}
