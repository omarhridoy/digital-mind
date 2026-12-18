import { NavigationMenu } from '@/components/navigation-menu'
import { chapters } from './chapters'

export function ChapterMenu() {
  return (
    <NavigationMenu
      className="chapter-menu"
      label={
        <>
          Chapters <span aria-hidden="true">⌄</span>
        </>
      }
    >
      <nav aria-label="Journey chapters">
        {chapters.map(({ id, anchor, label }, i) => (
          <a key={id} href={'#' + anchor}>
            <span aria-hidden="true">0{i + 1}</span>
            {label}
          </a>
        ))}
      </nav>
    </NavigationMenu>
  )
}
