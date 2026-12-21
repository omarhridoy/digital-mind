// Deterministic hex-claim mini-demo rules, independent of rendering.
// Illustrative only: a fictional neighbourhood grid, no real location,
// no tracking. The same state drives the 3D island and the HTML button grid.

export type CellOwner = 'none' | 'you' | 'rival'

export type HexCell = {
  id: string
  q: number
  r: number
  owner: CellOwner
  home: boolean
}

export type DemoState = {
  cells: HexCell[]
  moves: number
  lastClaim: string | null
  lastRival: string | null
}

const RADIUS = 2
export const demoMoveLimit = 8

function key(q: number, r: number) {
  return `${q},${r}`
}

export function neighbours(cell: { q: number; r: number }): Array<{ q: number; r: number }> {
  const directions = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ] as const
  return directions.map(([dq, dr]) => ({ q: cell.q + dq, r: cell.r + dr }))
}

export function initialDemo(): DemoState {
  const cells: HexCell[] = []
  for (let q = -RADIUS; q <= RADIUS; q++) {
    for (let r = Math.max(-RADIUS, -q - RADIUS); r <= Math.min(RADIUS, -q + RADIUS); r++) {
      const home = (q === -2 && r === 1) || (q === 2 && r === -1)
      cells.push({
        id: key(q, r),
        q,
        r,
        owner: q === -2 && r === 1 ? 'you' : q === 2 && r === -1 ? 'rival' : 'none',
        home,
      })
    }
  }
  return { cells, moves: 0, lastClaim: null, lastRival: null }
}

function adjacentOwners(cells: HexCell[], cell: HexCell, owner: CellOwner): number {
  const byId = new Map(cells.map((item) => [item.id, item]))
  return neighbours(cell).filter((n) => byId.get(key(n.q, n.r))?.owner === owner).length
}

export function claimable(state: DemoState, cell: HexCell): boolean {
  if (state.moves >= demoMoveLimit) return false
  if (cell.home) return false
  if (cell.owner === 'you') return false
  // Claim neutral ground next to yours, or flip a rival cell your territory
  // has surrounded on at least three sides.
  if (cell.owner === 'none') return adjacentOwners(state.cells, cell, 'you') > 0
  return adjacentOwners(state.cells, cell, 'you') >= 3
}

function rivalMove(cells: HexCell[]): string | null {
  const candidates = cells.filter(
    (cell) =>
      !cell.home &&
      cell.owner !== 'rival' &&
      (cell.owner === 'none'
        ? adjacentOwners(cells, cell, 'rival') > 0
        : adjacentOwners(cells, cell, 'rival') >= 3),
  )
  if (!candidates.length) return null
  // Deterministic pushback: prefer flipping, then the cell closest to the
  // player's home, then stable coordinate order.
  const scored = candidates
    .map((cell) => ({
      cell,
      flip: cell.owner === 'you' ? 0 : 1,
      distance: Math.abs(cell.q + 2) + Math.abs(cell.r - 1),
      pressure: -adjacentOwners(cells, cell, 'rival'),
    }))
    .sort(
      (a, b) =>
        a.flip - b.flip ||
        a.distance - b.distance ||
        a.pressure - b.pressure ||
        a.cell.q - b.cell.q ||
        a.cell.r - b.cell.r,
    )
  const target = scored[0].cell
  target.owner = 'rival'
  return target.id
}

/** Apply a player claim plus the rival response. Invalid claims are no-ops. */
export function claim(state: DemoState, cellId: string): DemoState {
  const target = state.cells.find((cell) => cell.id === cellId)
  if (!target || !claimable(state, target)) return state
  const cells = state.cells.map((cell) => ({ ...cell }))
  cells.find((cell) => cell.id === cellId)!.owner = 'you'
  const lastRival = rivalMove(cells)
  return { cells, moves: state.moves + 1, lastClaim: cellId, lastRival }
}

export function demoScore(state: DemoState): { you: number; rival: number; open: number } {
  return {
    you: state.cells.filter((cell) => cell.owner === 'you').length,
    rival: state.cells.filter((cell) => cell.owner === 'rival').length,
    open: state.cells.filter((cell) => cell.owner === 'none').length,
  }
}

export function demoFinished(state: DemoState): boolean {
  return state.moves >= demoMoveLimit || !state.cells.some((cell) => claimable(state, cell))
}

/** Flat-top axial layout for rendering and the HTML grid. */
export function cellPosition(cell: { q: number; r: number }, size = 0.34): [number, number] {
  return [size * 1.5 * cell.q, size * Math.sqrt(3) * (cell.r + cell.q / 2)]
}
