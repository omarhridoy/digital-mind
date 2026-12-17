'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import type { Memory } from '@/content/story'

function Photo({ item, expanded }: { item: Memory; expanded?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span
      className="memory-failure"
      role="status"
      style={expanded ? undefined : { aspectRatio: `${item.width} / ${item.height}` }}
    >
      Image unavailable. {item.alt}
    </span>
  ) : (
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      sizes={expanded ? '(max-width: 760px) 95vw, 66rem' : '18rem'}
      loading={expanded ? 'eager' : 'lazy'}
      ref={(img) => {
        if (img?.complete && !img.naturalWidth) setFailed(true)
      }}
      onError={() => setFailed(true)}
    />
  )
}

function Caption({ item }: { item: Memory }) {
  if (!item.date && !item.caption) return null
  const date =
    item.date &&
    new Intl.DateTimeFormat('en-AU', {
      year: 'numeric',
      month: 'long',
      ...(item.date.length === 10 ? { day: 'numeric' } : {}),
      timeZone: 'UTC',
    }).format(new Date(item.date))
  return (
    <figcaption>
      {date && <time dateTime={item.date}>{date}</time>}
      {item.caption && <span>{item.caption}</span>}
    </figcaption>
  )
}

export function MemoryGallery({ photos }: { photos: Memory[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLAnchorElement>(null)
  const [active, setActive] = useState<number | null>(null)
  if (!photos.length) return null
  const item = active === null ? null : photos[active]

  function move(delta: number) {
    setActive((index) =>
      index === null ? null : Math.min(photos.length - 1, Math.max(0, index + delta)),
    )
  }

  return (
    <section className="memory-gallery" aria-labelledby="memories-title">
      <h3 id="memories-title">Memories</h3>
      <div className="memory-frames">
        {photos.map((photo, index) => (
          <figure
            key={photo.id}
            className={photo.width >= photo.height ? 'memory-landscape' : 'memory-portrait'}
          >
            <a
              href={photo.src}
              aria-label={'Expand photograph: ' + photo.alt}
              aria-haspopup="dialog"
              onClick={(event) => {
                const modal = dialog.current
                if (
                  !modal ||
                  typeof modal.showModal !== 'function' ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.altKey ||
                  event.shiftKey
                )
                  return
                event.preventDefault()
                trigger.current = event.currentTarget
                setActive(index)
                modal.showModal()
              }}
            >
              <Photo item={photo} />
            </a>
            <Caption item={photo} />
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="memory-viewer-title"
        className="memory-viewer"
        onClose={() => {
          setActive(null)
          trigger.current?.focus()
          trigger.current = null
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }}
      >
        <div className="memory-viewer-header">
          <h3 id="memory-viewer-title">Photograph</h3>
          <button
            className="button button-outline"
            type="button"
            onClick={() => dialog.current?.close()}
          >
            Close
          </button>
        </div>
        <span className="memory-announcement" aria-live="polite" aria-atomic="true">
          {item && `${(active ?? 0) + 1} of ${photos.length}. ${item.alt}`}
        </span>
        {item && (
          <figure>
            <Photo item={item} key={item.id} expanded />
            <Caption item={item} />
          </figure>
        )}
        {photos.length > 1 && (
          <div className="memory-viewer-nav">
            <button
              type="button"
              className="button button-quiet"
              aria-disabled={active === 0}
              onClick={() => move(-1)}
            >
              Previous photograph
            </button>
            <button
              type="button"
              className="button button-quiet"
              aria-disabled={active === photos.length - 1}
              onClick={() => move(1)}
            >
              Next photograph
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
