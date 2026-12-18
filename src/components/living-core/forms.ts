// The same sixteen junctions move onto staggered terraces. Axon paths
// between them take a stepped route before opening back into organic arcs.
export const terraces = new Float32Array([
  0.24, 0.92, 0.04, -1.17, 0.02, 0, 0.17, -0.84, 0.14, 1.08, 0.2, -0.14, -0.65, 0.46, -0.18, -0.33,
  -0.18, 0.32, 0.72, 0.68, -0.32, -0.33, -0.62, -0.04, -1.2, -0.38, 0.15, -0.23, 0.7, -0.35, 0.74,
  -0.42, 0.23, -0.2, 0.3, -0.33, 0.24, -0.43, -0.41, -0.73, -0.18, 0.24, 0.16, 0.01, 0.48, 1.08,
  0.6, -0.18,
])

// Three families fold around a shared origin. Their identities follow the
// order of the three concept studies and never depend on published copy.
export const shoots = new Float32Array([
  0.69, 0.68, 0.15, -0.74, -0.12, 0.12, 0.66, -0.76, 0.11, 1.11, 0.02, -0.23, -0.5, 0.32, -0.14,
  -0.26, -0.16, 0.24, 1.08, 0.94, -0.03, -0.18, -0.46, 0.05, -1.09, -0.61, -0.16, 0.16, 0.8, -0.23,
  0.79, -0.12, 0.28, -0.08, 0.44, -0.3, 0.29, -0.68, -0.32, -0.58, 0.03, 0.07, 0.24, 0.06, 0.35,
  1.1, -0.93, -0.15,
])

// Two folded lobes weave through one another in the closing silhouette.
export const crown = new Float32Array([
  0.17, 0.08, 0.39, -1.03, 0.2, 0.1, 0.73, -0.67, 0.29, 1.17, 0.16, -0.03, -0.8, 0.69, -0.36, -0.35,
  -0.38, 0.24, 0.61, 0.93, -0.15, -0.49, -0.84, -0.15, -1.2, -0.26, -0.27, -0.12, 1.02, -0.35, 0.99,
  -0.31, 0.16, -0.31, 0.66, -0.22, 0.24, -0.96, -0.4, -0.6, 0.04, 0.25, 0.1, -0.2, 0.39, 1.02, 0.54,
  -0.23,
])

// Architect places: each career stage is a distinct spatial cluster.
// Centres climb a shallow arc (earliest stage lower-left, latest
// upper-right) with real negative space between them; the vertex
// shader mirrors this formula to gather knots around each centre,
// and the camera tracks the selected centre. A single approved stage
// sits at the origin as one place.
export function architectCenter(index: number, count: number): [number, number, number] {
  if (count <= 1) return [0, 0, 0]
  const t = Math.min(1, Math.max(0, index / (count - 1)))
  return [-1.85 + 3.7 * t, -0.8 + 1.6 * t, -0.35 * Math.sin(t * Math.PI)]
}
