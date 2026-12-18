import { readFile } from 'node:fs/promises'
import { buildMindGraph, type MindManifest } from './mind-data'
import type { SiteContent } from './schema'

export async function getMindGraph(content: SiteContent) {
  if (process.env.NODE_ENV === 'development' && process.env.DIGITAL_MIND_GRAPH_REVIEW_FILE) {
    const input = await readFile(process.env.DIGITAL_MIND_GRAPH_REVIEW_FILE, 'utf8')
    const manifest: MindManifest = JSON.parse(input)
    if (!Array.isArray(manifest.nodes) || !Array.isArray(manifest.edges))
      throw Error('Invalid graph review manifest')
    return buildMindGraph(content, manifest, true)
  }
  return buildMindGraph(content, undefined, process.env.NODE_ENV === 'development')
}
