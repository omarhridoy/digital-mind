import { BufferAttribute, BufferGeometry, Color, DynamicDrawUsage } from 'three'
import { regionColor, type MindGraph, type Region } from '@/content/mind'

export const subdivisions = 14

const nodeVertex = `
  attribute float diameter;
  attribute float kind;
  attribute vec3 tint;
  uniform float pixelRatio;
  uniform float time;
  varying vec3 vTint;
  varying float vKind;
  void main() {
    vec4 view = modelViewMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * view;
    float pulse = 1. + .09 * sin(time * 1.15 + position.x * 2.7 + position.y * 3.4);
    gl_PointSize = diameter * pulse * pixelRatio * clamp(11. / -view.z, .63, 1.5);
    vTint = tint;
    vKind = kind;
  }
`

const nodeFragment = `
  varying vec3 vTint;
  varying float vKind;
  void main() {
    vec2 p = abs(gl_PointCoord * 2. - 1.);
    float r = length(p);
    float mark = vKind > .5 && vKind < 1.5 ? p.x + p.y : r;
    float aura = exp(-8. * r * r) * .29 * (1. - smoothstep(.74, 1., r));
    float point = 1. - smoothstep(.13, .24, mark);
    if (vKind > 1.5) {
      point = 1. - smoothstep(.075, .22, r);
    }
    gl_FragColor = vec4(vTint, clamp(aura + point, 0., 1.));
  }
`

export const pointShaders = { vertexShader: nodeVertex, fragmentShader: nodeFragment }

export function geometry(coordinates: number[]) {
  return new BufferGeometry().setAttribute(
    'position',
    new BufferAttribute(new Float32Array(coordinates), 3),
  )
}

export function buildBuffers(graph: MindGraph, tier: 'high' | 'medium' | 'low') {
  const index = new Map(graph.nodes.map((node, i) => [node.id, i]))
  const nodes = geometry(graph.nodes.flatMap(({ position }) => [...position]))
  const tint = new BufferAttribute(new Float32Array(graph.nodes.length * 3), 3).setUsage(
    DynamicDrawUsage,
  )
  const diameter = new BufferAttribute(new Float32Array(graph.nodes.length), 1).setUsage(
    DynamicDrawUsage,
  )
  nodes.setAttribute('tint', tint).setAttribute('diameter', diameter)
  nodes.setAttribute(
    'kind',
    new BufferAttribute(
      Float32Array.from(graph.nodes, ({ region }) =>
        region === 'centre' ? 2 : region === 'creations' || region === 'experience' ? 1 : 0,
      ),
      1,
    ),
  )

  const links = graph.edges.map(({ from, to }) => [index.get(from)!, index.get(to)!] as const)
  const points: number[] = []
  for (const [i, [from, to]] of links.entries()) {
    const a = graph.nodes[from].position
    const b = graph.nodes[to].position
    const sweep = i % 2 ? -0.24 : 0.28
    for (let step = 0; step < subdivisions; step++) {
      for (const t of [step / subdivisions, (step + 1) / subdivisions]) {
        const bow = Math.sin(Math.PI * t)
        points.push(
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t + sweep * bow,
          a[2] + (b[2] - a[2]) * t + bow * 0.8,
        )
      }
    }
  }
  const edges = geometry(points)
  const edgeTint = new BufferAttribute(new Float32Array(points.length), 3).setUsage(
    DynamicDrawUsage,
  )
  edges.setAttribute('color', edgeTint)

  let seed = 0x81da4367
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 2 ** 32
  }
  const dust: number[] = []
  const colors: number[] = []
  const strands: number[] = []
  const strandColors: number[] = []
  const count = tier === 'high' ? 1400 : tier === 'medium' ? 900 : 500
  for (let i = 0; i < count; i++) {
    const node = graph.nodes[i % graph.nodes.length]
    const [x, y, z] = node.position
    const angle = random() * Math.PI * 2
    const radius = random() ** 2 * (node.region === 'centre' ? 1.24 : 0.83)
    const drift = (random() - 0.5) * radius * 1.8
    const spread = i % 5 === 0
    const power = 0.07 + random() ** 3 * 0.24
    dust.push(
      spread ? (random() - 0.5) * 18 : x + Math.cos(angle) * radius,
      spread ? (random() - 0.5) * 11 : y + Math.sin(angle) * radius * 0.62,
      spread ? (random() - 0.5) * 6 - 1.5 : z + drift,
    )
    const warm = node.region === 'values' || (node.region === 'centre' && i % 3 === 0)
    colors.push(
      power * (warm ? 1.1 : 0.43),
      power * (warm ? 0.67 : 0.84),
      power * (warm ? 0.3 : 1.09),
    )
  }
  for (let arm = 0; arm < (tier === 'low' ? 12 : 21); arm++) {
    const phase = random() * 6.28
    const tilt = (random() - 0.5) * 1.3
    const extent = 0.36 + random() * 1.25
    for (let i = 0; i < 23; i++) {
      for (const t of [i / 23, (i + 1) / 23]) {
        const angle = phase + 2.4 * t + 0.32 * Math.sin(t * 8 + phase)
        const radius = 0.11 + extent * t
        const light = (1 - t) * 0.24 + 0.016
        strands.push(
          Math.cos(angle) * radius * 1.25,
          Math.sin(angle) * radius * 0.72,
          0.6 + Math.sin(t * 5 + phase) * 0.31 + tilt * t,
        )
        strandColors.push(
          light * (arm % 3 === 0 ? 1 : 0.35),
          light * 0.7,
          light * (arm % 3 === 0 ? 0.32 : 1),
        )
      }
    }
  }
  const field = geometry(dust).setAttribute(
    'color',
    new BufferAttribute(new Float32Array(colors), 3),
  )
  const core = geometry(strands).setAttribute(
    'color',
    new BufferAttribute(new Float32Array(strandColors), 3),
  )
  return {
    nodes,
    edges,
    field,
    core,
    links,
    tint,
    diameter,
    edgeTint,
    colors: graph.nodes.map(({ region }) => new Color(regionColor(region))),
  }
}

export type Buffers = ReturnType<typeof buildBuffers>

export function styleBuffers(
  buffers: Buffers,
  graph: MindGraph,
  focusRegion: Region | 'all' = 'all',
  hover?: string,
  highlight?: ReadonlySet<string>,
  // Continuous scroll emphasis (0..1 per stop kind). When present it
  // replaces the discrete focus dimming so clusters fade in and out as
  // the camera travels between them.
  weights?: Partial<Record<Region | 'all', number>>,
) {
  const litFactor = (region: Region) =>
    weights
      ? Math.max(weights.all ?? 0, weights[region] ?? 0, region === 'centre' ? 1 : 0)
      : focusRegion === 'all' || region === focusRegion || region === 'centre'
        ? 1
        : 0
  const lit = highlight && highlight.size ? highlight : undefined
  const selected = hover
  const related = new Set(
    graph.edges.flatMap(({ from, to }) =>
      from === selected ? [to] : to === selected ? [from] : [],
    ),
  )
  const hoverRelated = new Set(
    graph.edges.flatMap(({ from, to }) => (from === hover ? [to] : to === hover ? [from] : [])),
  )
  // Path-following: second-degree neighbours stay half-lit so a visitor
  // can trace where a connection leads next without losing the focus.
  const secondHop = new Set(
    graph.edges.flatMap(({ from, to }) =>
      related.has(from) && to !== selected
        ? [to]
        : related.has(to) && from !== selected
          ? [from]
          : [],
    ),
  )
  graph.nodes.forEach(({ id, region }, i) => {
    const focus = id === selected || id === hover
    const emphasis = id === hover ? 1 : litFactor(region)
    const power = lit
      ? lit.has(id)
        ? 1.4
        : 0.14
      : focus
        ? 1.35
        : hoverRelated.has(id)
          ? 1.05
          : !selected || related.has(id)
            ? 0.024 + (0.85 - 0.024) * emphasis
            : secondHop.has(id)
              ? 0.42
              : 0.2
    const ink = buffers.colors[i]
    buffers.tint.setXYZ(i, ink.r * power, ink.g * power, ink.b * power)
    buffers.diameter.setX(i, region === 'centre' ? 69 : focus || lit?.has(id) ? 48 : 32)
  })
  buffers.links.forEach(([a, b], i) => {
    const from = graph.nodes[a].id
    const to = graph.nodes[b].id
    const emphasis =
      from === hover || to === hover
        ? 1
        : Math.max(litFactor(graph.nodes[a].region), litFactor(graph.nodes[b].region))
    const focus = from === selected || to === selected
    const hoverFocus = from === hover || to === hover
    const power = lit
      ? lit.has(from) && lit.has(to)
        ? 0.85
        : lit.has(from) || lit.has(to)
          ? 0.4
          : 0.04
      : focus
        ? 0.72
        : hoverFocus
          ? 0.62
          : selected
            ? secondHop.has(from) || secondHop.has(to)
              ? 0.18
              : 0.06
            : 0.018 + (0.27 - 0.018) * emphasis
    const color = buffers.colors[focus && from === selected ? b : a]
    for (let j = 0; j < subdivisions * 2; j++) {
      buffers.edgeTint.setXYZ(
        i * subdivisions * 2 + j,
        color.r * power,
        color.g * power,
        color.b * power,
      )
    }
  })
  buffers.tint.needsUpdate = buffers.diameter.needsUpdate = buffers.edgeTint.needsUpdate = true
}
