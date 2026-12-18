'use client'

import Link from 'next/link'

export default function RouteError({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="page-shell inner-page not-found-page">
      <h1>This page couldn’t load.</h1>
      <div className="hero-actions">
        <button className="button button-primary" type="button" onClick={reset}>
          Try again
        </button>
        <Link className="button button-outline" href="/">
          Return home
        </Link>
      </div>
    </main>
  )
}
