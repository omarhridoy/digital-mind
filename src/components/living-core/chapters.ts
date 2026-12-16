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
  },
  {
    id: 'interruption',
    anchor: 'story',
    label: 'Interruption',
    depth: 4.75,
    turn: 0.06,
    signal: 0.02,
    x: 0,
    y: 0,
    motion: 0.08,
  },
  {
    id: 'reconnection',
    anchor: 'purpose',
    label: 'Reconnection',
    depth: 3.82,
    turn: 0.16,
    signal: 0.72,
    x: 0.08,
    y: 0.02,
    motion: 0.63,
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
