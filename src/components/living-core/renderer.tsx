import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { AdditiveBlending, Vector2, type Group, type ShaderMaterial } from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { blend, frameMonitor, tiers, type Input, type Tier } from './settings'
import { chapters, last } from './chapters'
import { architectCenter, terraces, shoots, crown } from './forms'
import { particle, filament, vertex } from './shaders'
import { buildStructure, knots } from './structure'

type Props = {
  tier: Tier
  input: RefObject<Input>
  active: boolean
  onReady: () => void
  onSlow: () => void
  onFail: () => void
}

const options = { alpha: false, antialias: false, depth: false, stencil: false }
const lens = { position: [0, 0.15, 3.85] as [number, number, number], fov: 52, near: 0.05, far: 30 }

// Pinned cinematic beats: reshape linear scroll progress so the journey
// dwells at each chapter pose, travels decisively between poses, then
// settles again on arrival — instead of drifting at scroll speed.
const dwell = (p: number) => p - (Math.sin(p * Math.PI * 2) / (Math.PI * 2)) * 0.62

// Seven chapter nodes: clicking a glowing knot travels to its section.
// Invisible hit spheres sit on selected knots inside the rotating group,
// so they track the sculpture; a soft ring shows the hovered node.
const chapterNodes: Array<{ knot: number; anchor: string; label: string }> = [
  { knot: 0, anchor: 'curiosity', label: 'Curiosity' },
  { knot: 6, anchor: 'experience', label: 'The Architect' },
  { knot: 3, anchor: 'work', label: 'Creations' },
  { knot: 8, anchor: 'story', label: 'The Interruption' },
  { knot: 2, anchor: 'purpose', label: 'The Reconnection' },
  { knot: 15, anchor: 'contact', label: 'Becoming' },
  { knot: 1, anchor: 'home', label: 'Consciousness' },
]

const hoverState = { knot: -1, strength: 0 }

function NodeHotspots() {
  const [, setHovered] = useState<number | null>(null)
  return (
    <group>
      {chapterNodes.map((node, index) => {
        const at = knots[node.knot]
        return (
          <group key={node.anchor} position={[at.x, at.y, at.z]}>
            <mesh
              onClick={(event) => {
                event.stopPropagation()
                document.getElementById(node.anchor)?.scrollIntoView({ behavior: 'smooth' })
              }}
              onPointerOver={(event) => {
                event.stopPropagation()
                setHovered(index)
                hoverState.knot = node.knot
                document.body.style.cursor = 'pointer'
                document.documentElement.dataset.nodeLabel = node.label
                const label = document.querySelector('.node-label')
                if (label) label.textContent = node.label
              }}
              onPointerMove={(event) => {
                const root = document.documentElement
                root.style.setProperty('--node-x', `${event.clientX}px`)
                root.style.setProperty('--node-y', `${event.clientY}px`)
              }}
              onPointerOut={() => {
                setHovered(null)
                hoverState.knot = -1
                document.body.style.cursor = ''
                delete document.documentElement.dataset.nodeLabel
              }}
            >
              <sphereGeometry args={[0.24, 12, 12]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

// Ambient dust shell: faint distant particles give the environment depth
// to travel through, instead of a sculpture floating in flat black.
function DustField() {
  const ref = useRef<Group>(null)
  const positions = useMemo(() => {
    const count = 1600
    const array = new Float32Array(count * 3)
    let seed = 42
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    for (let i = 0; i < count; i++) {
      const radius = 5 + random() * 8
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      array[i * 3 + 1] = radius * Math.cos(phi) * 0.6
      array[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 3
    }
    return array
  }, [])
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.008
  })
  return (
    <group ref={ref}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#9fd8ff"
          size={0.018}
          transparent
          opacity={0.32}
          depthWrite={false}
          blending={AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  )
}

function Sculpture({ tier, input, onFail, onSlow, onReady, active }: Props) {
  const group = useRef<Group>(null)
  const { points, lines } = useMemo(() => buildStructure(tier), [tier])
  const monitor = useRef(frameMonitor())
  useEffect(() => {
    monitor.current = frameMonitor()
  }, [tier, active])
  const dots = useRef<ShaderMaterial>(null)
  const threads = useRef<ShaderMaterial>(null)
  const lookState = useRef({ x: 0, y: 0, z: 0 })
  const archPickSmooth = useRef(0)
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)
  const camera = useThree((state) => state.camera)
  // Bloom is what separates a glowing diagram from a neural universe:
  // bright knots bleed light into the surrounding darkness. Low tier
  // skips post-processing entirely to protect weak GPUs.
  const composer = useMemo(() => {
    if (tier === 'low') return null
    const fx = new EffectComposer(gl)
    fx.addPass(new RenderPass(scene, camera))
    fx.addPass(new UnrealBloomPass(new Vector2(640, 360), 0.38, 0.55, 0.32))
    return fx
  }, [gl, scene, camera, tier])
  useEffect(() => () => composer?.dispose(), [composer])
  const composerSize = useRef('')
  const ready = useRef(false)
  const uniforms = useMemo(
    () => ({
      clockTime: { value: 0 },
      signal: { value: 0 },
      pixelScale: { value: 1 },
      chapter: { value: 0 },
      motion: { value: 1 },
      glow: { value: 0.92 },
      intro: { value: 0 },
      hover: { value: [0, 0] },
      focus: { value: [0, 0] },
      arch: { value: [-1, 0] },
      archStrength: { value: 0 },
      source: { value: knots },
      terraces: { value: terraces },
      shoots: { value: shoots },
      crown: { value: crown },
    }),
    [],
  )

  // Take over the final draw to catch driver errors and reveal only a rendered frame.
  useFrame(({ gl, camera, size, scene }, delta) => {
    const core = group.current
    if (!core || !active || !dots.current || !threads.current) return
    const { x, y, progress: raw } = input.current
    const index = Math.min(last - 1, Math.floor(raw))
    const from = chapters[index],
      to = chapters[index + 1],
      progress = dwell(Math.min(1, Math.max(0, raw - index)))
    const position = index + progress
    const motion = blend(from.motion, to.motion, progress)
    const dt = Math.min(delta, 0.06)
    const ease = 1 - Math.exp(-dt * 4)
    const t: number = dots.current.uniforms.clockTime.value + dt * motion
    const width = size.width
    const mobile = window.innerWidth <= 760
    const fit = Math.max(0.91, ((mobile ? 2.35 : 3.08) * size.height) / (width * 2.98))
    const scale = gl.getPixelRatio() * Math.min(1.22, Math.max(0.71, size.height / (680 * fit)))
    const signal = blend(from.signal, to.signal, progress)
    const a = dots.current.uniforms,
      b = threads.current.uniforms
    a.clockTime.value = b.clockTime.value = t
    a.chapter.value = b.chapter.value = position
    a.motion.value = b.motion.value = motion
    a.glow.value = b.glow.value = blend(from.glow, to.glow, progress)
    // Assembly runs once on load; any scroll past the hero completes it
    // instantly so the intro is always skippable.
    const introTarget = raw > 0.02 ? 1 : Math.min(1, a.intro.value + dt / 2.8)
    a.intro.value = b.intro.value = introTarget
    hoverState.strength +=
      ((hoverState.knot >= 0 ? 1 : 0) - hoverState.strength) * (1 - Math.exp(-dt * 7))
    if (hoverState.knot >= 0) a.hover.value[0] = b.hover.value[0] = hoverState.knot
    a.hover.value[1] = b.hover.value[1] = hoverState.strength
    // Creations branch focus: three dwell stops (Alongside, Rupo, Territory)
    // as scroll crosses the chapter; strength fades in/out at the edges.
    const focusStops = [0.72, 0, -0.72]
    const focusT = Math.min(1, Math.max(0, (position - 4.55) / 1.15))
    const focusSeg = Math.min(1.999, focusT * 2)
    const focusIdx = Math.floor(focusSeg)
    const focusLocal = dwell(focusSeg - focusIdx)
    const scrollFocusY = blend(focusStops[focusIdx], focusStops[focusIdx + 1], focusLocal)
    // A visitor-selected project pins the branch emphasis to that
    // project's family instead of the scroll sweep (Creator gallery).
    const creatorPick = input.current.creator
    const creatorCount = input.current.creatorCount
    const focusY =
      creatorPick >= 0 && creatorCount > 1
        ? blend(0.72, -0.72, creatorPick / (creatorCount - 1))
        : scrollFocusY
    const focusStrength =
      Math.min(1, Math.max(0, (position - 4.45) / 0.35)) *
      Math.min(1, Math.max(0, (6 - position) / 0.45))
    // Architect: truly separated places, one cluster per career stage.
    // The selected place carries the emphasis and the camera tracks its
    // centre; selection glides (smoothed pick) instead of snapping.
    const archT = Math.min(1, Math.max(0, (position - 1.5) / 1.2))
    const archPick = input.current.architect
    const archCount = input.current.architectCount
    const archStrength =
      archCount > 0
        ? Math.min(1, Math.max(0, (position - 1.45) / 0.35)) *
          Math.min(1, Math.max(0, (3 - position) / 0.45))
        : 0
    if (archPick >= 0) {
      archPickSmooth.current += (archPick - archPickSmooth.current) * (1 - Math.exp(-dt * 2.2))
    } else {
      archPickSmooth.current = archT * Math.max(archCount - 1, 0)
    }
    const archCentre = architectCenter(archPickSmooth.current, Math.max(archCount, 1))
    a.arch.value = b.arch.value = [archPickSmooth.current, archCount]
    a.archStrength.value = b.archStrength.value = archStrength
    a.focus.value = b.focus.value = [focusY, focusStrength * 0.85]
    a.signal.value = b.signal.value = signal
    // Test seam, following the data-chapter/data-creation pattern: the
    // values actually fed to the shader this frame.
    const canvas = gl.domElement
    const chapterText = position.toFixed(3)
    if (canvas.dataset.chapterProgress !== chapterText) canvas.dataset.chapterProgress = chapterText
    const signalText = signal.toFixed(3)
    if (canvas.dataset.signal !== signalText) canvas.dataset.signal = signalText
    canvas.dataset.clockTime = t.toFixed(3)
    a.pixelScale.value = b.pixelScale.value = scale
    core.rotation.x += ((-y * 0.09 + Math.sin(t * 0.29) * 0.05) * motion - core.rotation.x) * ease
    core.rotation.y += ((x * 0.14 + Math.sin(t * 0.24) * 0.12) * motion - core.rotation.y) * ease
    core.rotation.z = blend(from.turn, to.turn, progress) + 0.024 * Math.sin(t * 0.37) * motion

    // Cinematic camera: each chapter is a pose (position + look-at target)
    // and scroll interpolates between poses, so the visitor travels through
    // one continuous world instead of watching an object morph in place.
    // Damping keeps hash jumps and fast scrolls gliding rather than snapping.
    const camEase = 1 - Math.exp(-dt * 2.6)
    const target = [0, 1, 2].map((axis) => blend(from.cam[axis], to.cam[axis], progress) * fit)
    const look = [0, 1, 2].map((axis) => blend(from.look[axis], to.look[axis], progress))
    look[1] += focusY * focusStrength * 0.55
    // Camera tracking per Architect place: look and dolly follow the
    // selected cluster centre while keeping neighbouring places in frame.
    // Bias the look right so the selected place sits left of centre,
    // clear of the detail panel on the right.
    look[0] += (archCentre[0] * 0.82 + 0.45) * archStrength
    look[1] += archCentre[1] * archStrength * 0.82
    look[2] += archCentre[2] * archStrength * 0.5
    target[0] += archCentre[0] * archStrength * 0.42
    target[1] += archCentre[1] * archStrength * 0.3
    target[2] += archStrength * 0.35
    camera.position.x += (target[0] - camera.position.x) * camEase
    camera.position.y += (target[1] - camera.position.y) * camEase
    camera.position.z += (target[2] - camera.position.z) * camEase
    lookState.current.x += (look[0] - lookState.current.x) * camEase
    lookState.current.y += (look[1] - lookState.current.y) * camEase
    lookState.current.z += (look[2] - lookState.current.z) * camEase
    camera.lookAt(lookState.current.x, lookState.current.y, lookState.current.z)
    try {
      if (composer) {
        const key = `${size.width}x${size.height}@${gl.getPixelRatio()}`
        if (composerSize.current !== key) {
          composerSize.current = key
          composer.setPixelRatio(Math.min(gl.getPixelRatio(), 1.25))
          composer.setSize(size.width, size.height)
        }
        composer.render()
      } else {
        gl.render(scene, camera)
      }
    } catch {
      onFail()
      return
    }
    if (!ready.current && gl.info.render.calls > 0 && !gl.getContext().isContextLost()) {
      ready.current = true
      onReady()
    }
    if (monitor.current(delta * 1000)) onSlow()
  }, 1)

  const material = {
    uniforms,
    vertexShader: vertex,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  }
  return (
    <>
      <DustField />
      <group ref={group}>
        <NodeHotspots />
        <lineSegments key={tier + '-lines'} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[lines.positions, 3]} />
            <bufferAttribute attach="attributes-light" args={[lines.light, 3]} />
            <bufferAttribute attach="attributes-route" args={[lines.route, 4]} />
          </bufferGeometry>
          <shaderMaterial ref={threads} {...material} fragmentShader={filament} />
        </lineSegments>
        <points key={tier + '-points'} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[points.positions, 3]} />
            <bufferAttribute attach="attributes-light" args={[points.light, 3]} />
            <bufferAttribute attach="attributes-route" args={[points.route, 4]} />
          </bufferGeometry>
          <shaderMaterial ref={dots} {...material} fragmentShader={particle} />
        </points>
      </group>
    </>
  )
}

export default function Renderer(props: Props) {
  return (
    <Canvas
      camera={lens}
      gl={options}
      dpr={[1, tiers[props.tier].dpr]}
      frameloop={props.active ? 'always' : 'never'}
      onCreated={({ gl }) => {
        gl.debug.onShaderError = props.onFail
      }}
    >
      <Sculpture {...props} />
    </Canvas>
  )
}
