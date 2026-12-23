// Deterministic fictional circle check-in mini-demo rules, independent of
// rendering. Member data and all copy arrive from the server (local preview
// only); this module holds generic state so production bundles carry no
// unapproved project detail. Illustrative only: a fictional circle, no
// messaging, no monitoring, no personal data.

export type DemoMember = {
  id: string
  initial: string
  role: string
  response: string
}

export type AlongsideState = {
  checkedIds: string[]
  lastId: string | null
}

export function initialAlongside(): AlongsideState {
  return { checkedIds: [], lastId: null }
}

/** Check in with one member. Unknown or repeat check-ins are no-ops. */
export function checkIn(
  state: AlongsideState,
  memberId: string,
  members: readonly DemoMember[],
): AlongsideState {
  if (!members.some((member) => member.id === memberId)) return state
  if (state.checkedIds.includes(memberId)) return state
  return { checkedIds: [...state.checkedIds, memberId], lastId: memberId }
}

export function alongsideProgress(state: AlongsideState, members: readonly DemoMember[]): number {
  if (!members.length) return 0
  return state.checkedIds.length / members.length
}

export function alongsideComplete(state: AlongsideState, members: readonly DemoMember[]): boolean {
  return members.length > 0 && state.checkedIds.length >= members.length
}

/** Lit flags in member order, for syncing the 3D ring nodes. */
export function alongsideLit(state: AlongsideState, members: readonly DemoMember[]): boolean[] {
  return members.map((member) => state.checkedIds.includes(member.id))
}
