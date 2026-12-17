import { readFile } from 'node:fs/promises'
import type { SiteContent } from './schema'
import { validateStory, type Story } from './story'

// The only caller is the server-rendered homepage. Private files are never imported.
export async function getHomeStory({ story, projects }: Pick<SiteContent, 'story' | 'projects'>) {
  if (process.env.NODE_ENV === 'development' && process.env.DIGITAL_MIND_STORY_REVIEW_FILE) {
    const draft: Story = JSON.parse(
      await readFile(process.env.DIGITAL_MIND_STORY_REVIEW_FILE, 'utf8'),
    )
    validateStory(draft, projects, true)
    return { story: draft, review: true }
  }
  return { story, review: false }
}
