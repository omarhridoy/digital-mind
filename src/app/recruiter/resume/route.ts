import { approvedContent } from '@/content/approved'
import { validateSiteContent } from '@/content/schema'
import { resumeBytes, downloadResponse } from '@/lib/resume'

export async function GET() {
  validateSiteContent(approvedContent)
  return downloadResponse(await resumeBytes(approvedContent.career))
}
