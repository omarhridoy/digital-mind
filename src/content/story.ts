import type { ProjectContent } from './schema'

export const storyChapters = ['interruption', 'reconnection'] as const
export type StoryChapter = (typeof storyChapters)[number]

type Permission = { state: 'proposed' } | { state: 'approved'; decisionId: string }
type Editorial = { lead: string; paragraphs: string[]; permission: Permission }

export type Memory = {
  id: string
  src: string
  width: number
  height: number
  alt: string
  date?: string
  caption?: string
}

export type MemoryCollection = {
  order: 'chronological' | 'thematic'
  entries: (Memory & { permission: Permission })[]
}

export type Story = {
  chapters: Record<StoryChapter, Editorial>
  bridge?: { projectId: string; note: string; permission: Permission }
  memories?: MemoryCollection
}

export function isStoryChapter(id: string): id is StoryChapter {
  return id === 'interruption' || id === 'reconnection'
}

export function orderMemories({ entries, order }: MemoryCollection): Memory[] {
  const photos = entries.map(({ id, src, width, height, alt, date, caption }) => ({
    id,
    src,
    width,
    height,
    alt,
    date,
    caption,
  }))
  return order === 'thematic'
    ? photos
    : photos.sort((a, b) => (a.date ?? '\uffff').localeCompare(b.date ?? '\uffff'))
}

export function validateStory(story: Story | null, projects: ProjectContent[], preview = false) {
  if (story === null) return
  function checkPermission(item: Permission) {
    if (
      item?.state === 'approved' &&
      typeof item.decisionId === 'string' &&
      /^[a-z][a-z0-9-]+$/.test(item.decisionId)
    )
      return
    if (preview && item?.state === 'proposed') return
    throw Error('Missing story publication approval')
  }

  for (const id of storyChapters) {
    const chapter = story.chapters[id]
    checkPermission(chapter?.permission)
    if (
      !chapter.lead.trim() ||
      !chapter.paragraphs.length ||
      chapter.paragraphs.some((p) => !p.trim())
    )
      throw Error('Incomplete chapter copy')
  }
  if (story.bridge) {
    checkPermission(story.bridge.permission)
    if (!story.bridge.note.trim()) throw Error('Incomplete story project bridge')
    if (!projects.some((project) => project.id === story.bridge?.projectId))
      throw Error('Missing story project')
  }
  if (!story.memories) return
  const { entries, order } = story.memories
  if (order !== 'chronological' && order !== 'thematic') throw Error('Invalid memory order')
  const ids = new Set<string>()
  const paths = new Set<string>()
  for (const photo of entries) {
    checkPermission(photo.permission)
    const { id, src, width, height, alt, date, caption } = photo
    if (
      !/^[a-z][a-z0-9-]*$/.test(id) ||
      ids.has(id) ||
      paths.has(src) ||
      !/^\/images\/memories\/[a-f0-9]{64}\.webp$/.test(src) ||
      !Number.isInteger(width) ||
      width < 1 ||
      !Number.isInteger(height) ||
      height < 1 ||
      !alt.trim() ||
      (caption !== undefined && !caption.trim())
    )
      throw Error('Invalid memory derivative')
    if (date !== undefined) {
      const full = date.length === 7 ? date + '-01' : date
      const iso = new Date(full + 'T00:00:00Z').toJSON()
      if (!/^\d{4}-\d{2}(-\d{2})?$/.test(date) || iso?.slice(0, 10) !== full)
        throw Error('Invalid memory date')
    }
    ids.add(id)
    paths.add(src)
  }
}
