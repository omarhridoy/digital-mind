import { getSiteContent } from '@/content'
import { getMindGraph } from '@/content/mind-server'
import { MindExplorer } from './explorer'
import { pageMetadata } from '@/lib/page-metadata'
import './mind.css'

export const metadata = pageMetadata(
  '/mind',
  'Explore My Mind',
  'Explore the connections across The Digital Mind.',
)

export default async function MindPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  // Resolve the query on the server so the list and any selected details render without JS.
  await searchParams
  const graph = await getMindGraph(await getSiteContent())

  return (
    <main id="main" className="page-shell mind-page">
      <header className="mind-heading">
        <p className="eyebrow">The Neural Universe</p>
        <h1>Explore My Mind.</h1>
        <p>Follow the ideas and connections behind the way I build.</p>
      </header>
      <noscript>
        <style>
          {'.mind-visual, .mind-modes [href]:not([href*="view=list"]) { display: none; }'}
        </style>
      </noscript>
      <MindExplorer graph={graph} />
    </main>
  )
}
