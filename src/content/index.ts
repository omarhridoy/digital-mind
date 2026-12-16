import { approvedContent } from './approved'
import type { SiteContent } from './schema'
import { validateSiteContent } from './schema'

export async function getSiteContent(): Promise<SiteContent> {
  if (process.env.NODE_ENV === 'development') {
    const preview = await import('./local-preview')
    const content: SiteContent = {
      ...approvedContent,
      profile: { ...approvedContent.profile, roleLine: preview.localPreviewRole },
      projects: preview.localPreviewProjects,
    }
    validateSiteContent(content)
    return content
  }

  validateSiteContent(approvedContent)
  return approvedContent
}
