import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="main" className="page-shell inner-page not-found-page">
      <p className="eyebrow">404 · Page not found</p>
      <h1>That path is not in the map.</h1>
      <Link className="button button-primary" href="/">
        Return home
      </Link>
    </main>
  )
}
