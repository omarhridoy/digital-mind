'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, Vector2, Vector3, type Group } from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { CopyShader } from 'three/addons/shaders/CopyShader.js'
import { tiers, type Tier } from '@/components/living-core/settings'
import { regions, regionAnchor, type MindGraph, type Region } from '@/content/mind'
import { buildBuffers, pointShaders, styleBuffers } from './graph-geometry'
import { scrubJourney, type JourneyPose, type JourneyStop } from './scroll'

type Props = {
  graph: MindGraph
  focus: Region | 'all'
  progress: RefObject<number>
  stops: readonly JourneyStop[]
  highlight?: ReadonlySet<string>
  tier: Tier
  stage: RefObject<HTMLDivElement | null>
  active: boolean
  onSelect: (id: string) => void
  onFail: () => void
  onFirstFrame: () => void
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

function Universe(props: Props) {
  const { graph, tier, stage, highlight, active } = props
  const { camera, gl, scene, size, invalidate } = useThree()
  // Same subtle bloom as the homepage Living Core, tuned a step dimmer:
  // only the brightest knots bleed into the near-black. Medium/high
  // tiers only; low skips post-processing to protect weak GPUs. The
  // bloom pass works at half resolution internally.
  const composer = useMemo(() => {
    if (tier === 'low') return null
    // Unlike the homepage canvas this one is transparent over the CSS
    // stage gradients, so clear alpha stays 0 and a copy pass presents
    // the composited buffer (base + bloom) with its alpha intact.
    gl.setClearColor(0x000000, 0)
    const fx = new EffectComposer(gl)
    fx.addPass(new RenderPass(scene, camera, null, null, 0))
    fx.addPass(new UnrealBloomPass(new Vector2(640, 360), 0.3, 0.5, 0.35))
    fx.addPass(new ShaderPass(CopyShader))
    return fx
  }, [gl, scene, camera, tier])
  useEffect(() => () => composer?.dispose(), [composer])
  const composerSize = useRef('')
  useEffect(() => {
    stage.current?.setAttribute('data-bloom', composer ? 'on' : 'off')
  }, [composer, stage])
  const data = useMemo(() => buildBuffers(graph, tier), [graph, tier])
  const projection = useRef({
    vector: new Vector3(),
    target: new Vector3(),
    points: graph.nodes.map(() => ({ x: 0, y: 0, z: 0 })),
  })
  const interaction = useRef(props)
  const hover = useRef<string>(undefined)
  const first = useRef(false)
  // Damped camera state chasing the scroll-scrubbed pose. Starts at the
  // scrubbed pose itself so deep links land composed, not gliding in.
  const orbit = useRef<JourneyPose | null>(null)
  orbit.current ??= scrubJourney(props.stops, props.progress.current).pose
  const styledKey = useRef('')
  const labels = useRef<{ region: HTMLElement[]; focus?: HTMLElement }>({ region: [] })
  const dust = useRef<Group>(null)
  const uniforms = useMemo(
    () => ({ pixelRatio: { value: gl.getPixelRatio() }, time: { value: 0 } }),
    [gl],
  )
  const uniformsRef = useRef(uniforms)
  const clock = useRef(0)
  const tap = useRef<{
    id: number
    x: number
    y: number
    sx: number
    sy: number
    moved: boolean
  } | null>(null)

  useLayoutEffect(() => {
    interaction.current = props
  })
  useLayoutEffect(() => {
    const host = stage.current!
    labels.current = {
      region: Array.from(host.querySelectorAll<HTMLElement>('[data-region]')),
      focus: host.querySelector<HTMLElement>('[data-point=focus]') ?? undefined,
    }
  }, [stage])

  useEffect(
    () => () => {
      data.nodes.dispose()
      data.edges.dispose()
      data.field.dispose()
      data.core.dispose()
    },
    [data],
  )

  useLayoutEffect(() => {
    // Highlight changes restyle in useFrame; just wake the demand loop.
    styledKey.current = ''
    invalidate()
  }, [data, graph, highlight, invalidate])

  useEffect(() => {
    const element = gl.domElement
    function changeHover(id?: string) {
      if (id === hover.current) return
      hover.current = id
      element.style.cursor = id ? 'pointer' : ''
      const { weights } = scrubJourney(
        interaction.current.stops,
        interaction.current.progress.current,
      )
      styleBuffers(
        data,
        graph,
        interaction.current.focus,
        id,
        interaction.current.highlight,
        weights,
      )
      styledKey.current = ''
      invalidate()
    }
    function pick(event: PointerEvent) {
      const start = performance.now()
      const bounds = element.getBoundingClientRect()
      const x = event.clientX - bounds.left
      const y = event.clientY - bounds.top
      let best = (event.pointerType === 'touch' ? 22 : 17) ** 2
      let hit: string | undefined
      for (const [i, point] of projection.current.points.entries()) {
        const node = graph.nodes[i]
        if (point.z < -1 || point.z > 1) continue
        const distance = (point.x - x) ** 2 + (point.y - y) ** 2
        if (distance < best) {
          best = distance
          hit = node.id
        }
      }
      stage.current?.setAttribute('data-pick-ms', String(performance.now() - start))
      return hit
    }
    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return
      tap.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        sx: event.clientX,
        sy: event.clientY,
        moved: false,
      }
    }
    function move(event: PointerEvent) {
      if (event.pointerType === 'mouse' && !tap.current) changeHover(pick(event))
    }
    function up(event: PointerEvent) {
      if (tap.current?.id !== event.pointerId) return
      const moved = Math.hypot(event.clientX - tap.current.sx, event.clientY - tap.current.sy) > 8
      const target = moved ? undefined : pick(event)
      tap.current = null
      if (target) interaction.current.onSelect(target)
    }
    function cancel() {
      tap.current = null
    }
    function leave() {
      if (!tap.current?.moved) cancel()
      changeHover()
    }
    element.addEventListener('pointerdown', down)
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerup', up)
    element.addEventListener('pointercancel', cancel)
    element.addEventListener('lostpointercapture', cancel)
    element.addEventListener('pointerleave', leave)
    return () => {
      element.removeEventListener('pointerdown', down)
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerup', up)
      element.removeEventListener('pointercancel', cancel)
      element.removeEventListener('lostpointercapture', cancel)
      element.removeEventListener('pointerleave', leave)
    }
  }, [data, gl, graph, invalidate, stage])

  useLayoutEffect(() => {
    if (active) invalidate()
  }, [active, invalidate])

  useFrame(({ scene }, delta) => {
    const host = stage.current
    if (!active || !host) return
    const state = orbit.current!
    const { target, vector, points } = projection.current
    clock.current += Math.min(delta, 0.05)
    const t = clock.current
    // Scroll scrubs the target pose continuously (reversible, like the
    // homepage chapters); light damping only smooths hash jumps and
    // fast flicks so they glide instead of snapping.
    const scrubbed = scrubJourney(interaction.current.stops, interaction.current.progress.current)
    const blend = 1 - Math.exp(-2.6 * Math.min(delta, 0.05))
    state.x += (scrubbed.pose.x - state.x) * blend
    state.y += (scrubbed.pose.y - state.y) * blend
    state.z += (scrubbed.pose.z - state.z) * blend
    state.zoom += (scrubbed.pose.zoom - state.zoom) * blend
    state.yaw += (scrubbed.pose.yaw - state.yaw) * blend
    state.pitch += (scrubbed.pose.pitch - state.pitch) * blend
    const key = `${Math.round(interaction.current.progress.current * 400)}:${hover.current ?? ''}`
    if (key !== styledKey.current) {
      styledKey.current = key
      host.setAttribute('data-progress', interaction.current.progress.current.toFixed(3))
      styleBuffers(
        data,
        graph,
        interaction.current.focus,
        hover.current,
        interaction.current.highlight,
        scrubbed.weights,
      )
    }
    if (dust.current) {
      dust.current.rotation.y = Math.sin(t * 0.021) * 0.05
      dust.current.rotation.x = Math.cos(t * 0.017) * 0.02
    }
    uniformsRef.current.time.value = t
    const width = size.width
    const height = size.height
    const distance = Math.min(12, Math.max(9.25, (16.2 * height) / width)) * state.zoom
    // Slow ambient drift: the universe breathes even when untouched.
    const driftYaw = state.yaw + Math.sin(t * 0.045) * 0.035
    const driftPitch = state.pitch + Math.cos(t * 0.037) * 0.018
    camera.position.set(
      state.x + Math.sin(driftYaw) * distance,
      state.y + Math.sin(driftPitch) * distance,
      state.z + Math.cos(driftYaw) * Math.cos(driftPitch) * distance,
    )
    camera.lookAt(target.set(state.x, state.y, state.z))
    camera.updateMatrixWorld()
    for (const [i, node] of graph.nodes.entries()) {
      // The graph can grow after mount (filters, populated content), so the
      // projection cache must grow with it.
      const point = (points[i] ??= { x: 0, y: 0, z: 0 })
      const v = vector.set(...node.position).project(camera)
      point.x = (v.x * 0.5 + 0.5) * width
      point.y = (0.5 - v.y * 0.5) * height
      point.z = v.z
    }
    const focused = graph.nodes.findIndex(({ id }) => id === hover.current)
    const boxes: { x: number; y: number; width: number }[] = []
    function label(el: HTMLElement, x: number, y: number, widthEstimate: number) {
      const hide =
        x < 18 ||
        x > width - 18 ||
        y < 20 ||
        y > height - 17 ||
        boxes.some(
          (box) =>
            Math.abs(y - box.y) < 20 && Math.abs(x - box.x) < (box.width + widthEstimate) / 2,
        )
      el.toggleAttribute('hidden', hide)
      if (!hide) {
        boxes.push({ x, y, width: widthEstimate })
        el.style.setProperty('transform', `translate(${x}px, ${y}px) translate(-50%, -50%)`)
      }
    }
    const marker = labels.current.focus
    if (marker) {
      if (focused < 0) marker.setAttribute('hidden', '')
      else {
        const { x, y } = points[focused]
        const title = graph.nodes[focused].label
        if (marker.textContent !== title) marker.textContent = title
        label(marker, clamp(x, 65, width - 65), y + 23, title.length * 7 + 20)
      }
    }
    for (const el of labels.current.region) {
      const region = regions.find((item) => item === el.dataset.region)!
      // Labels cross-fade with cluster emphasis as the camera travels.
      const emphasis =
        region === 'centre' ? 1 : Math.max(scrubbed.weights.all ?? 0, scrubbed.weights[region] ?? 0)
      if (!graph.nodes.some((node) => node.region === region) || emphasis < 0.3) {
        el.setAttribute('hidden', '')
        continue
      }
      el.style.setProperty('opacity', String(clamp((emphasis - 0.3) / 0.55, 0, 1)))
      const v = vector.set(...regionAnchor(region)).project(camera)
      const x = (v.x * 0.5 + 0.5) * width
      const y = (0.5 - v.y * 0.5) * height
      el.style.setProperty('--node-x', String(x))
      el.style.setProperty('--node-y', String(y))
      label(
        el,
        clamp(x, 49, width - 49),
        y + (region === 'centre' ? 38 : 25),
        (el.textContent?.length ?? 0) * 7 + 12,
      )
    }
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
      interaction.current.onFail()
      return
    }
    host.setAttribute('data-draws', String(gl.info.render.calls))
    host.setAttribute('data-geometries', String(gl.info.memory.geometries))
    host.setAttribute('data-frames', String(Number(host.dataset.frames ?? 0) + 1))
    if (!first.current && gl.info.render.calls > 0 && !gl.getContext().isContextLost()) {
      first.current = true
      interaction.current.onFirstFrame()
    }
    invalidate()
  }, 1)

  return (
    <>
      <group ref={dust}>
        <points geometry={data.field}>
          <pointsMaterial
            vertexColors
            size={0.028}
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </points>
        <lineSegments geometry={data.core}>
          <lineBasicMaterial
            vertexColors
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
            opacity={0.71}
          />
        </lineSegments>
      </group>
      <lineSegments geometry={data.edges}>
        <lineBasicMaterial
          vertexColors
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          opacity={0.73}
        />
      </lineSegments>
      <points geometry={data.nodes}>
        <shaderMaterial
          {...pointShaders}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </>
  )
}

export default function GraphRenderer(props: Props) {
  return (
    <Canvas
      className="mind-three"
      frameloop="demand"
      dpr={[1, tiers[props.tier].dpr]}
      gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      camera={{ fov: 44, near: 0.1, far: 80, position: [0, 0, 11] }}
      onCreated={({ gl }) => {
        gl.debug.onShaderError = props.onFail
      }}
    >
      <Universe {...props} />
    </Canvas>
  )
}
