import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Career } from '../content/career'

// Outside public/. Serve only the fixed file whose exact bytes were approved.
export async function resumeBytes(
  career: Career,
  load = () => readFile(join(process.cwd(), 'release', 'resume.pdf')),
) {
  const version = career.resume
  if (
    !version ||
    !career.evidence.some((e) => e.id === version.evidenceId && e.status === 'approved')
  )
    return null
  try {
    const data = await load()
    if (
      !data.subarray(0, 5).equals(Buffer.from('%PDF-')) ||
      !data.subarray(-1024).includes('%%EOF')
    )
      return null
    return createHash('sha256').update(data).digest('hex') === version.sha256 ? data : null
  } catch {
    return null
  }
}

export function downloadResponse(bytes: Buffer | null) {
  const headers = {
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex',
  }
  return bytes
    ? new Response(new Uint8Array(bytes), {
        headers: {
          ...headers,
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="Omar-Salauddin-Resume.pdf"',
        },
      })
    : new Response(
        'The résumé is unavailable. Return to the recruiter profile for current information.',
        { status: 404, headers },
      )
}
