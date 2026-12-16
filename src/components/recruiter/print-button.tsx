'use client'
export function PrintButton() {
  return (
    <button
      className="button button-outline print-profile"
      type="button"
      onClick={() => window.print()}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM16 11h2" />
      </svg>
      Print profile
    </button>
  )
}
