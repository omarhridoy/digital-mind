# ADR 0009 — Release candidate boundaries

18 December 2026 · Phase 09

The Living Core poster is a first-view asset. The server supplies responsive static WebP variants
and requests the matching resource at high priority. Three.js loads once the poster decodes or fails,
the browser has a paint opportunity, and the scene is eligible to animate. System motion settings,
saved preferences and renderer failure retain the static path. Existing phase-specific renderers
own their camera and lifecycle.

An optional `DIGITAL_MIND_SITE_ORIGIN` is validated as an HTTPS origin. Public page metadata
derives absolute canonical and sharing URLs from it. A production build without it omits absolute
URLs and exposes the artwork for local review. The robots meta directive, HTTP header and
`robots.txt` enforce the current release hold. The sitemap remains withheld until actual publication
permissions and the live route set are confirmed.

Production applies same-origin resource and form policy with embedding and object restrictions.
Next's prerendered App Router bootstrap needs inline scripts, and the current pages use inline
styles for data-driven surfaces. The CSP therefore allows inline script and style at this stage,
while preventing remote script origins and the use of eval. Nonce-based CSP changes the rendering
model and belongs with a measured deployment decision. HSTS belongs on the confirmed HTTPS host.
[Next.js CSP guide](https://nextjs.org/docs/app/guides/content-security-policy) ·
[OWASP HTTP response headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
