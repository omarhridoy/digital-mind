import { getSiteContent } from '@/content'
import { getMindGraph } from '@/content/mind-server'
import { MindJourney } from './journey'
import { pageMetadata } from '@/lib/page-metadata'
import { askEnabled } from '@/lib/ask/provider'
import './mind.css'

export const metadata = pageMetadata(
  '/mind',
  'Explore My Mind',
  'Explore the connections across The Digital Mind.',
)

export default async function MindPage() {
  const graph = await getMindGraph(await getSiteContent())
  return (
    <main id="main" className="mind-page">
      <MindJourney graph={graph} askEnabled={askEnabled()} />
    </main>
  )
}
