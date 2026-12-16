// A static projection of the Architect motif. No scene, timers or canvas.
const paths = [
  'M-220 -35 H-95 V-15 H-40 V44 H86 V-45 H155 V20 H230',
  'M-210 64 H-72 V22 H-10 V-67 H63 V-30 H180',
  'M-190 -73 H-58 V-39 H-21 V66 H55 V20 H113 V-18 H225',
  'M-226 6 H-145 V-40 H-72 V-8 H35 V30 H150 V74 H210',
  'M-160 82 H-115 V-15 H-65 V-67 H35 V-8 H113 V40 H209',
]
const joints = [
  [-95, -35],
  [-40, 44],
  [86, -45],
  [155, 20],
  [-72, 22],
  [63, -30],
  [55, 20],
  [113, -18],
  [-115, -15],
  [35, -8],
]
export function Blueprint() {
  return (
    <svg viewBox="0 0 480 274" className="blueprint" aria-hidden="true" fill="none">
      <defs>
        <pattern id="drafting" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".75" fill="#76dbff" opacity=".44" />
        </pattern>
        <radialGradient id="falloff">
          <stop offset=".28" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="plate">
          <rect width="480" height="274" fill="url(#falloff)" />
        </mask>
        <radialGradient id="spark">
          <stop stopColor="currentColor" />
          <stop offset=".15" stopColor="currentColor" stopOpacity=".45" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g mask="url(#plate)">
        <rect width="480" height="274" fill="url(#drafting)" />
        <g transform="translate(247 129)">
          {[-37, 10, 57].map((height, i) => (
            <g
              key={height}
              transform={'translate(0 ' + height + ') matrix(.88 -.38 .84 .43 0 0)'}
              opacity={i === 1 ? 1 : 0.37}
            >
              {paths.map((path, j) => (
                <path
                  key={path}
                  d={path}
                  stroke={i === 1 && j === 1 ? '#e8b76b' : '#76dbff'}
                  strokeWidth={j === 1 ? 1.6 : 1}
                  opacity={j < 2 ? 1 : 0.52}
                />
              ))}
              {joints.map(([x, y], j) => (
                <g
                  key={x}
                  transform={'translate(' + x + ' ' + y + ')'}
                  color={i === 1 && [4, 5].includes(j) ? '#ffbe65' : '#76dbff'}
                >
                  <path
                    d="M0 0 l60 63"
                    stroke="currentColor"
                    opacity={i === 2 ? 0 : 0.45}
                    strokeDasharray="4 4"
                  />
                  <circle r={j === 4 ? 28 : 17} fill="url(#spark)" />
                  <circle r="3.5" stroke="currentColor" fill="#e2f7ff" />
                </g>
              ))}
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
}
