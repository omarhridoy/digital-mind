import { readFile } from 'node:fs/promises'
import { approvedContent } from './approved'
import type { SiteContent } from './schema'
import { validateSiteContent } from './schema'

export async function getSiteContent(): Promise<SiteContent> {
  validateSiteContent(approvedContent)
  if (process.env.NODE_ENV === 'development') {
    const preview = await import('./local-preview')
    const reviewFile = process.env.DIGITAL_MIND_REVIEW_FILE
    const content: SiteContent = {
      ...approvedContent,
      profile: {
        ...approvedContent.profile,
        roleLine: approvedContent.profile.roleLine ?? preview.localPreviewRole,
      },
      projects: approvedContent.projects.length
        ? approvedContent.projects
        : preview.localPreviewProjects,
      career: reviewFile ? JSON.parse(await readFile(reviewFile, 'utf8')) : approvedContent.career,
    }
    validateSiteContent(content, true)
    return content
  }

  return approvedContent
}
