'use client'

import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import {
  AdditiveBlending,
  CatmullRomCurve3,
  QuadraticBezierCurve3,
  TubeGeometry,
  Vector2,
  Vector3,
  type Group,
  type Mesh,
} from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { frameMonitor, tiers, type Tier } from '@/components/living-core/settings'
import { corePose, islandSlots, overviewPose, pickerPose, type IslandSlot } from './islands'
import { cellPosition, type DemoState } from './territory-demo'

export type OrbitState = { azimuth: number; polar: number; dragDistance: number }

type SceneProps = {
  tier: Tier
  active: boolean
  /** Index of the focused island, -1 for overview, -2 for the Core. */
  focus: number
  /** Picker overlay is up: use the picker camera pose. */
  picker: boolean
  hovered: number | null
  islandCount: number
  sparks: readonly boolean[]
  pulse: { index: number; nonce: number } | null
  demo: DemoState
  /** Lit flags for the ring island nodes, in member order. */
  ringLit: readonly boolean[]
  /** Ribbon island day-ring progress, 0 to 1. */
  ribbonProgress: number
  orbit: RefObject<OrbitState>
  onHover: (index: number | null) => void
  onSelect: (index: number) => void
  onSpark: (index: number) => void
  onDemoClaim: (cellId: string) => void
  onReady: () => void
  onSlow: () => void
  onFail: () => void
}

const CORE: [number, number, number] = [0, 2.6, -2.3]

function seededRandom(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return value / 2147483647
  }
}

function Dust({ tier }: { tier: Tier }) {
  const ref = useRef<Group>(null)
  const positions = useMemo(() => {
    const count = tier === 'high' ? 1400 : tier === 'medium' ? 800 : 350
    const array = new Float32Array(count * 3)
    const random = seededRandom(1234)
    for (let i = 0; i < count; i++) {
      const radius = 6 + random() * 9
      const theta = random() * Math.PI * 2
      array[i * 3] = radius * Math.cos(theta)
      array[i * 3 + 1] = random() * 5 - 1.6
      array[i * 3 + 2] = radius * Math.sin(theta) - 3
    }
    return array
  }, [tier])
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.006
  })
  return (
    <group ref={ref}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#9fd8ff"
          size={0.035}
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  )
}

function LivingCore({ tier, focused }: { tier: Tier; focused: boolean }) {
  const group = useRef<Group>(null)
  const { points, lines, knots } = useMemo(() => {
    const random = seededRandom(0x4f53414c)
    const count = tier === 'high' ? 2400 : tier === 'medium' ? 1300 : 600
    const positions = new Float32Array(count * 3)
    const knotList: Vector3[] = []
    for (let i = 0; i < 26; i++) {
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      const radius = 0.55 + random() * 0.55
      knotList.push(
        new Vector3(
          radius * Math.sin(phi) * Math.cos(theta) * 1.25,
          radius * Math.cos(phi) * 0.82,
          radius * Math.sin(phi) * Math.sin(theta),
        ),
      )
    }
    for (let i = 0; i < count; i++) {
      const knot = knotList[Math.floor(random() * knotList.length)]
      const spread = 0.34 * Math.pow(random(), 1.6)
      positions[i * 3] = knot.x + (random() - 0.5) * spread * 2
      positions[i * 3 + 1] = knot.y + (random() - 0.5) * spread * 1.6
      positions[i * 3 + 2] = knot.z + (random() - 0.5) * spread * 2
    }
    const linePositions: number[] = []
    for (let i = 0; i < knotList.length; i++) {
      for (let j = i + 1; j < knotList.length; j++) {
        if (knotList[i].distanceTo(knotList[j]) < 0.85) {
          linePositions.push(...knotList[i].toArray(), ...knotList[j].toArray())
        }
      }
    }
    return { points: positions, lines: new Float32Array(linePositions), knots: knotList }
  }, [tier])

  useFrame(({ clock }, delta) => {
    const core = group.current
    if (!core) return
    const t = clock.elapsedTime
    core.rotation.y += delta * 0.07
    core.rotation.x = Math.sin(t * 0.22) * 0.06
    const breathe = (focused ? 1.34 : 1.22) * (1 + Math.sin(t * 0.9) * 0.018)
    core.scale.setScalar(core.scale.x + (breathe - core.scale.x) * Math.min(1, delta * 3))
  })

  return (
    <group ref={group} position={CORE}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#a8e2ff"
          size={0.045}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={AdditiveBlending}
          sizeAttenuation
        />
      </points>
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4d9fc4" transparent opacity={0.4} depthWrite={false} />
      </lineSegments>
      {knots.map((knot, index) => (
        <mesh key={index} position={knot}>
          <sphereGeometry args={[index % 5 === 0 ? 0.075 : 0.045, 12, 12]} />
          <meshBasicMaterial color={index % 5 === 0 ? '#e8b76b' : '#c9efff'} toneMapped={false} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.34, 24, 24]} />
        <meshBasicMaterial color="#76dbff" transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </group>
  )
}

function pathwayCurve(slot: IslandSlot) {
  const from = new Vector3(...CORE)
  const to = new Vector3(slot.position[0], slot.position[1] + 0.25, slot.position[2])
  const mid = from.clone().lerp(to, 0.5)
  mid.y += 0.85
  // The centre-front island would project as a straight vertical line;
  // bow its pathway sideways so it reads as a bridge, not a plumb line.
  if (slot.variant === 'ribbon') mid.x += 1.0
  return new QuadraticBezierCurve3(from, mid, to)
}

function Pathway({ slot, lit }: { slot: IslandSlot; lit: boolean }) {
  const curve = useMemo(() => pathwayCurve(slot), [slot])
  const geometry = useMemo(() => new TubeGeometry(curve, 40, 0.016, 6), [curve])
  useEffect(() => () => geometry.dispose(), [geometry])
  const beads = useMemo(() => [0.22, 0.45, 0.68, 0.88].map((t) => curve.getPoint(t)), [curve])
  return (
    <group>
      <mesh geometry={geometry}>
        <meshBasicMaterial
          color={lit ? slot.accent : '#3d6a86'}
          transparent
          opacity={lit ? 0.95 : 0.72}
          toneMapped={false}
        />
      </mesh>
      {beads.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshBasicMaterial color={slot.accent} transparent opacity={lit ? 1 : 0.55} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

function Pulse({ pulse }: { pulse: SceneProps['pulse'] }) {
  const ref = useRef<Mesh>(null)
  const started = useRef(0)
  const seenNonce = useRef(0)
  useFrame(({ clock }) => {
    const mesh = ref.current
    if (!mesh) return
    if (!pulse) {
      mesh.visible = false
      return
    }
    if (seenNonce.current !== pulse.nonce) {
      seenNonce.current = pulse.nonce
      started.current = clock.elapsedTime
    }
    const t = (clock.elapsedTime - started.current) / 1.15
    if (t > 1) {
      mesh.visible = false
      return
    }
    mesh.visible = true
    const curve = pathwayCurve(islandSlots[pulse.index])
    mesh.position.copy(curve.getPoint(t))
    const scale = 1 + Math.sin(t * Math.PI) * 0.9
    mesh.scale.setScalar(scale)
  })
  return (
    <mesh ref={ref} visible={false}>
      <sphereGeometry args={[0.09, 16, 16]} />
      <meshBasicMaterial color="#ffe3ae" toneMapped={false} />
    </mesh>
  )
}

function IslandBase({ slot, dim }: { slot: IslandSlot; dim: boolean }) {
  return (
    <group>
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <cylinderGeometry args={[1.62, 1.38, 0.26, 40]} />
        <meshStandardMaterial color={dim ? '#141f2e' : '#21344a'} roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0, -0.72, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[1.34, 0.95, 40]} />
        <meshStandardMaterial color="#16263a" roughness={0.95} flatShading />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.58, 0.022, 8, 64]} />
        <meshBasicMaterial color={slot.accent} transparent opacity={dim ? 0.25 : 0.8} toneMapped={false} />
      </mesh>
      {/* Avatar-ready path across the island. */}
      <mesh position={[0, 0.025, 0.55]} rotation={[-Math.PI / 2, 0, 0.5]}>
        <planeGeometry args={[2.5, 0.34]} />
        <meshStandardMaterial color="#2a405a" roughness={1} />
      </mesh>
      {[-0.95, -0.32, 0.32, 0.95].map((x, index) => (
        <group key={index} position={[x, 0, 0.55 - x * 0.55]}>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.016, 0.016, 0.32, 6]} />
            <meshStandardMaterial color="#33465c" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.36, 0]}>
            <sphereGeometry args={[0.05, 10, 10]} />
            <meshBasicMaterial color={slot.accent} transparent opacity={dim ? 0.3 : 0.95} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function RingIsland({ slot, lit }: { slot: IslandSlot; lit: readonly boolean[] }) {
  const orbit = useRef<Group>(null)
  useFrame((_, delta) => {
    if (orbit.current) orbit.current.rotation.y += delta * 0.25
  })
  return (
    <group position={[0, 0.05, -0.25]}>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color="#f3d9ae" emissive="#8a5a1e" emissiveIntensity={0.55} roughness={0.35} />
      </mesh>
      {[0.62, 0.95].map((radius, ring) => (
        <mesh key={radius} position={[0, 0.42, 0]} rotation={[Math.PI / 2.25 + ring * 0.35, 0, ring * 0.7]}>
          <torusGeometry args={[radius, 0.018, 8, 72]} />
          <meshBasicMaterial color={ring ? '#76dbff' : slot.accent} transparent opacity={0.75} toneMapped={false} />
        </mesh>
      ))}
      <group ref={orbit} position={[0, 0.42, 0]}>
        {[0, 1, 2, 3, 4].map((index) => {
          const angle = (index / 5) * Math.PI * 2
          const isLit = lit[index] ?? false
          return (
            <mesh
              key={index}
              position={[Math.cos(angle) * 0.95, Math.sin(angle * 2) * 0.14, Math.sin(angle) * 0.95]}
              scale={isLit ? 1.45 : 0.8}
            >
              <sphereGeometry args={[0.09, 14, 14]} />
              <meshStandardMaterial
                color={isLit ? '#fff0d0' : '#7d6242'}
                emissive={isLit ? '#e8b76b' : '#4a3418'}
                emissiveIntensity={isLit ? 1.5 : 0.35}
                roughness={0.4}
              />
            </mesh>
          )
        })}
      </group>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 0.22, 0.55]}>
          <boxGeometry args={[0.16, 0.44, 0.16]} />
          <meshStandardMaterial color="#24344a" roughness={0.8} flatShading />
        </mesh>
      ))}
    </group>
  )
}

function RibbonIsland({ slot, progress }: { slot: IslandSlot; progress: number }) {
  const ribbon = useMemo(() => {
    const points = Array.from({ length: 9 }, (_, i) => {
      const t = i / 8
      return new Vector3(-1.15 + t * 2.3, 0.28 + t * 0.95, Math.sin(t * Math.PI * 1.6) * 0.42 - 0.2)
    })
    return new TubeGeometry(new CatmullRomCurve3(points), 48, 0.045, 8)
  }, [])
  useEffect(() => () => ribbon.dispose(), [ribbon])
  return (
    <group>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[-1.05 + i * 0.42, 0.08 + i * 0.13, Math.sin((i / 5) * Math.PI * 1.6) * 0.42 - 0.2]}>
          <boxGeometry args={[0.38, 0.12 + i * 0.05, 0.72]} />
          <meshStandardMaterial color={i % 2 ? '#1b2c40' : '#22364e'} roughness={0.75} flatShading />
        </mesh>
      ))}
      <mesh geometry={ribbon}>
        <meshBasicMaterial color={slot.accent} transparent opacity={0.9} toneMapped={false} />
      </mesh>
      {Array.from({ length: 7 }, (_, i) => {
        const t = i / 6
        const isLit = progress > 0 && i < Math.round(progress * 7)
        return (
          <mesh
            key={i}
            position={[-1.15 + t * 2.3, 0.42 + t * 0.95, Math.sin(t * Math.PI * 1.6) * 0.42 - 0.2]}
            scale={isLit ? 1.5 : 0.85}
          >
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial
              color={isLit ? '#e8b76b' : i === 6 ? '#9a7a4a' : '#5f7d94'}
              toneMapped={false}
            />
          </mesh>
        )
      })}
      {progress > 0 && (
        <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
          <torusGeometry args={[1.74, 0.04, 8, 72, progress * Math.PI * 2]} />
          <meshBasicMaterial color="#e8b76b" transparent opacity={0.95} toneMapped={false} />
        </mesh>
      )}
    </group>
  )
}

function HexIsland({
  slot,
  demo,
  interactive,
  onClaim,
}: {
  slot: IslandSlot
  demo: DemoState
  interactive: boolean
  onClaim: (cellId: string) => void
}) {
  return (
    <group position={[0, 0.06, -0.15]}>
      {demo.cells.map((cell) => {
        const [x, z] = cellPosition(cell, 0.36)
        const color =
          cell.owner === 'you' ? '#35936c' : cell.owner === 'rival' ? '#a55a42' : '#2a4258'
        const glow = cell.owner === 'you' ? slot.accent : cell.owner === 'rival' ? '#e8a07b' : '#33506e'
        return (
          <mesh
            key={cell.id}
            position={[x, cell.home ? 0.1 : 0.05, z]}
            rotation={[0, Math.PI / 6, 0]}
            onClick={
              interactive
                ? (event: ThreeEvent<MouseEvent>) => {
                    event.stopPropagation()
                    onClaim(cell.id)
                  }
                : undefined
            }
          >
            <cylinderGeometry args={[0.32, 0.32, cell.home ? 0.2 : 0.1, 6]} />
            <meshStandardMaterial color={color} emissive={glow} emissiveIntensity={cell.owner === 'none' ? 0.12 : 0.38} roughness={0.7} flatShading />
          </mesh>
        )
      })}
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color={slot.accent} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Island({
  slot,
  index,
  present,
  focused,
  hovered,
  sparkCollected,
  demo,
  ringLit,
  ribbonProgress,
  onHover,
  onSelect,
  onSpark,
  onDemoClaim,
}: {
  slot: IslandSlot
  index: number
  present: boolean
  focused: boolean
  hovered: boolean
  sparkCollected: boolean
  demo: DemoState
  ringLit: SceneProps['ringLit']
  ribbonProgress: SceneProps['ribbonProgress']
  onHover: SceneProps['onHover']
  onSelect: SceneProps['onSelect']
  onSpark: SceneProps['onSpark']
  onDemoClaim: SceneProps['onDemoClaim']
}) {
  const group = useRef<Group>(null)
  const sparkRef = useRef<Mesh>(null)
  useFrame(({ clock }, delta) => {
    const island = group.current
    if (!island) return
    const t = clock.elapsedTime
    island.position.y = slot.position[1] + Math.sin(t * 0.55 + index * 1.7) * 0.055
    const target = focused ? 1.07 : hovered ? 1.04 : 1
    const next = island.scale.x + (target - island.scale.x) * Math.min(1, delta * 5)
    island.scale.setScalar(next)
    if (sparkRef.current) {
      sparkRef.current.rotation.y += delta * 1.6
      sparkRef.current.position.y = slot.spark[1] + Math.sin(t * 1.8 + index) * 0.07
    }
  })
  return (
    <group ref={group} position={[...slot.position]}>
      <IslandBase slot={slot} dim={!present} />
      {slot.variant === 'ring' && <RingIsland slot={slot} lit={ringLit} />}
      {slot.variant === 'ribbon' && <RibbonIsland slot={slot} progress={ribbonProgress} />}
      {slot.variant === 'hex' && (
        <HexIsland slot={slot} demo={demo} interactive={present && focused} onClaim={onDemoClaim} />
      )}
      {(focused || hovered) && (
        <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.78, 0.03, 8, 72]} />
          <meshBasicMaterial color={slot.accent} transparent opacity={0.9} toneMapped={false} />
        </mesh>
      )}
      {present && !sparkCollected && (
        <mesh
          ref={sparkRef}
          position={[...slot.spark]}
          onClick={(event) => {
            event.stopPropagation()
            onSpark(index)
          }}
          onPointerOver={(event) => {
            event.stopPropagation()
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = ''
          }}
        >
          <octahedronGeometry args={[0.13]} />
          <meshBasicMaterial color="#ffd98a" toneMapped={false} />
        </mesh>
      )}
      {present && (
        <mesh
          position={[0, 0.45, 0]}
          onClick={(event) => {
            event.stopPropagation()
            onSelect(index)
          }}
          onPointerOver={(event) => {
            event.stopPropagation()
            onHover(index)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            onHover(null)
            document.body.style.cursor = ''
          }}
        >
          <cylinderGeometry args={[1.75, 1.75, 1.5, 24]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  )
}

function Rig(props: SceneProps) {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)
  const camera = useThree((state) => state.camera)
  const monitor = useRef(frameMonitor())
  const ready = useRef(false)
  const lookState = useRef(new Vector3(...overviewPose.look))
  const composer = useMemo(() => {
    if (props.tier === 'low') return null
    const fx = new EffectComposer(gl)
    fx.addPass(new RenderPass(scene, camera))
    fx.addPass(new UnrealBloomPass(new Vector2(640, 360), 0.34, 0.55, 0.34))
    return fx
  }, [gl, scene, camera, props.tier])
  useEffect(() => () => composer?.dispose(), [composer])
  useEffect(() => {
    monitor.current = frameMonitor()
  }, [props.tier, props.active])
  const composerSize = useRef('')

  useFrame(({ size }, delta) => {
    if (!props.active) return
    const pose =
      props.focus >= 0
        ? islandSlots[props.focus]
        : props.focus === -2
          ? { camera: corePose.camera, look: corePose.look }
          : props.picker
            ? pickerPose
            : overviewPose
    const look = new Vector3(...pose.look)
    // Keep the focused island clear of the panel: left of it on desktop,
    // above the bottom sheet on mobile.
    if (props.focus >= 0) {
      if (size.width < 640) look.y -= 1.05
      else look.x += 0.85
    }
    if (props.picker && size.width < 640) look.y -= 0.85
    if (props.focus === -2) {
      if (size.width < 640) look.y -= 0.85
      else look.x += 0.75
    }
    const offset = new Vector3(...pose.camera).sub(new Vector3(...pose.look))
    // Narrow viewports pull back by aspect so the whole arc stays in frame
    // instead of the flanking islands falling off the edges.
    const aspect = size.width / Math.max(size.height, 1)
    const mobileFit =
      props.focus >= 0 || props.focus === -2
        ? size.width < 640
          ? 1.35
          : 1
        : Math.min(2.35, Math.max(1, 1.55 / aspect))
    offset.multiplyScalar(mobileFit)
    const orbit = props.orbit.current
    if (orbit) {
      const spherical = offset.clone()
      const radius = spherical.length()
      const theta = Math.atan2(spherical.x, spherical.z) + orbit.azimuth
      const phi = Math.min(
        1.35,
        Math.max(0.35, Math.acos(spherical.y / radius) + orbit.polar),
      )
      offset.set(
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta),
      )
    }
    const target = look.clone().add(offset)
    const ease = 1 - Math.exp(-Math.min(delta, 0.06) * 2.7)
    camera.position.lerp(target, ease)
    lookState.current.lerp(look, ease)
    camera.lookAt(lookState.current)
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
      props.onFail()
      return
    }
    if (!ready.current && gl.info.render.calls > 0 && !gl.getContext().isContextLost()) {
      ready.current = true
      props.onReady()
    }
    if (monitor.current(delta * 1000)) props.onSlow()
  }, 1)
  return null
}

export default function WorldScene(props: SceneProps) {
  return (
    <Canvas
      camera={{ position: [...overviewPose.camera], fov: 46, near: 0.1, far: 60 }}
      gl={{ alpha: false, antialias: true, depth: true, stencil: false }}
      dpr={[1, tiers[props.tier].dpr]}
      frameloop={props.active ? 'always' : 'never'}
      onCreated={({ gl }) => {
        gl.setClearColor('#080b12')
        gl.debug.onShaderError = props.onFail
      }}
    >
      <fog attach="fog" args={['#080b12', 24, 50]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 9, 7]} intensity={2.1} />
      <pointLight position={CORE} intensity={18} color="#76dbff" distance={14} />
      <pointLight position={[-5, 3, 4]} intensity={8} color="#e8b76b" distance={12} />
      <Dust tier={props.tier} />
      <LivingCore tier={props.tier} focused={props.focus === -2} />
      {islandSlots.map((slot, index) => (
        <Pathway key={slot.variant} slot={slot} lit={props.focus === index || props.hovered === index} />
      ))}
      <Pulse pulse={props.pulse} />
      {islandSlots.map((slot, index) => (
        <Island
          key={slot.variant}
          slot={slot}
          index={index}
          present={index < props.islandCount}
          focused={props.focus === index}
          hovered={props.hovered === index}
          sparkCollected={props.sparks[index] ?? false}
          demo={props.demo}
          ringLit={props.ringLit}
          ribbonProgress={props.ribbonProgress}
          onHover={props.onHover}
          onSelect={props.onSelect}
          onSpark={props.onSpark}
          onDemoClaim={props.onDemoClaim}
        />
      ))}
      {/* Quiet memory points: light story layer, never compulsory. */}
      {[
        [-2.7, 1.2, -1.6],
        [2.8, 1.5, -1.9],
        [0, 3.9, -4.6],
      ].map((point, index) => (
        <mesh key={index} position={point as [number, number, number]}>
          <octahedronGeometry args={[0.055]} />
          <meshBasicMaterial color={index === 1 ? '#e8b76b' : '#76dbff'} transparent opacity={0.65} toneMapped={false} />
        </mesh>
      ))}
      <Rig {...props} />
    </Canvas>
  )
}
