'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { AdditiveBlending, Vector3, type Group } from 'three'
import { tiers, type Tier } from '@/components/living-core/settings'
import { regions, regionAnchor, type MindGraph, type Position, type Region } from '@/content/mind'
import { buildBuffers, pointShaders, styleBuffers } from './graph-geometry'

type Props = {
  graph: MindGraph
  focus: Region | 'all'
  highlight?: ReadonlySet<string>
  tier: Tier
  stage: RefObject<HTMLDivElement | null>
  active: boolean
  onSelect: (id: string) => void
  onFail: () => void
  onFirstFrame: () => void
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))
const origin: Position = [0, 0.09, 0]

function Universe(props: Props) {
  const { graph, tier, stage, focus, highlight, active } = props
  const { camera, gl, size, invalidate } = useThree()
  const data = useMemo(() => buildBuffers(graph, tier), [graph, tier])
  const projection = useRef({
    vector: new Vector3(),
    target: new Vector3(),
    points: graph.nodes.map(() => ({ x: 0, y: 0, z: 0 })),
  })
  const interaction = useRef(props)
  const hover = useRef<string>(undefined)
  const first = useRef(false)
  const orbit = useRef({
    yaw: 0,
    pitch: 0.025,
    zoom: 1,
    x: 0,
    y: 0.09,
    z: 0,
    goal: origin,
    zoomGoal: 1,
    until: 0,
  })
  const previous = useRef<{ focus: Region | 'all' }>({ focus: 'all' })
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
    styleBuffers(data, graph, focus, hover.current, highlight)
    invalidate()
  }, [data, graph, focus, highlight, invalidate])

  useLayoutEffect(() => {
    // Scroll journey: camera travels to the focused cluster, or back to the
    // whole mind for opening/index. Eased in useFrame; no orbit controls.
    const state = orbit.current
    if (previous.current.focus !== focus) {
      if (focus === 'all') {
        state.goal = origin
        state.zoomGoal = 1
        state.yaw = 0
        state.pitch = 0.025
      } else {
        const anchor = regionAnchor(focus)
        state.goal = [anchor[0] * 0.62, anchor[1] * 0.58, anchor[2] * 0.4]
        state.zoomGoal = 0.66
        state.yaw = anchor[0] > 0.5 ? -0.16 : anchor[0] < -0.5 ? 0.16 : 0
        state.pitch = anchor[1] > 0.5 ? -0.06 : 0.08
      }
      state.until = performance.now() + 1600
      previous.current = { focus }
    }
    invalidate()
  }, [focus, invalidate])

  useEffect(() => {
    const element = gl.domElement
    function changeHover(id?: string) {
      if (id === hover.current) return
      hover.current = id
      element.style.cursor = id ? 'pointer' : ''
      styleBuffers(data, graph, interaction.current.focus, id, interaction.current.highlight)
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
    const state = orbit.current
    const { target, vector, points } = projection.current
    clock.current += Math.min(delta, 0.05)
    const t = clock.current
    const blend = 1 - Math.exp(-2.6 * Math.min(delta, 0.05))
    state.x += (state.goal[0] - state.x) * blend
    state.y += (state.goal[1] - state.y) * blend
    state.z += (state.goal[2] - state.z) * blend
    state.zoom += (state.zoomGoal - state.zoom) * blend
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
      if (
        !graph.nodes.some((node) => node.region === region) ||
        (focus !== 'all' && region !== focus && region !== 'centre')
      ) {
        el.setAttribute('hidden', '')
        continue
      }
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
      gl.render(scene, camera)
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
