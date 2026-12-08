"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber"
import { useTheme } from "next-themes"
import * as THREE from "three"

import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion"

import {
  hop,
  IDLE_SPIN,
  makeToys,
  nextColor,
  PALETTE,
  settleSpin,
  type Toy,
  type ToyKind,
} from "./toys"

/** Ring radius in world units: just outside the portrait. */
const RING = 2.55
const HOP_S = 0.7

function readColor(name: string): THREE.Color {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
  const [r, g, b] = raw.split(/\s+/).map(Number)
  if ([r, g, b].some((v) => Number.isNaN(v))) return new THREE.Color("#ff5c39")
  return new THREE.Color().setRGB(
    r / 255,
    g / 255,
    b / 255,
    THREE.SRGBColorSpace
  )
}

/** Three-step ramp so the toys shade like cartoons. */
function useToonRamp() {
  return useMemo(() => {
    const data = new Uint8Array([
      90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255,
    ])
    const t = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat)
    t.minFilter = THREE.NearestFilter
    t.magFilter = THREE.NearestFilter
    t.needsUpdate = true
    return t
  }, [])
}

function Geometry({ kind }: { kind: ToyKind }) {
  switch (kind) {
    case "torus":
      return <torusGeometry args={[0.62, 0.28, 20, 40]} />
    case "icosahedron":
      return <icosahedronGeometry args={[0.85, 0]} />
    case "box":
      return <boxGeometry args={[1.1, 1.1, 1.1]} />
    case "sphere":
      return <sphereGeometry args={[0.75, 28, 20]} />
    case "cone":
      return <coneGeometry args={[0.7, 1.3, 24]} />
    case "capsule":
      return <capsuleGeometry args={[0.42, 0.7, 8, 20]} />
    case "octahedron":
      return <octahedronGeometry args={[0.85, 0]} />
    case "knot":
      return <torusKnotGeometry args={[0.48, 0.17, 80, 12]} />
  }
}

type ToyProps = {
  toy: Toy
  index: number
  colors: THREE.Color[]
  ramp: THREE.Texture
  reduced: boolean
  spin: React.RefObject<{ angle: number }>
  onBoop: () => void
}

function ToyMesh({
  toy,
  index,
  colors,
  ramp,
  reduced,
  spin,
  onBoop,
}: ToyProps) {
  const ref = useRef<THREE.Mesh>(null)
  const mat = useRef<THREE.MeshToonMaterial>(null)
  const [color, setColor] = useState(toy.color)
  const [hovered, setHovered] = useState(false)
  const boopAt = useRef(-Infinity)
  const scale = useRef(1)

  useEffect(() => {
    mat.current?.color.copy(colors[color])
  }, [colors, color])

  useFrame(({ clock }, dt) => {
    const m = ref.current
    if (!m) return
    const t = clock.elapsedTime
    const a = toy.angle + spin.current.angle
    const since = t - boopAt.current
    const p = since / HOP_S
    const bob = reduced ? 0 : Math.sin(t * 1.4 + toy.phase) * 0.08
    m.position.set(
      Math.cos(a) * RING,
      Math.sin(a) * RING + bob + (reduced ? 0 : hop(p)),
      0
    )
    if (!reduced) {
      const extra = p > 0 && p < 1 ? Math.sin(p * Math.PI) * 9 * dt : 0
      m.rotation.x += dt * 0.5 + extra
      m.rotation.y += dt * 0.7 + extra
    }
    const target = hovered ? 1.2 : 1
    scale.current += (target - scale.current) * Math.min(1, dt * 12)
    const squash =
      !reduced && p > 0 && p < 0.25
        ? 1 - Math.sin((p / 0.25) * Math.PI) * 0.25
        : 1
    const s = toy.size * scale.current
    m.scale.set(s / squash ** 0.5, s * squash, s / squash ** 0.5)
  })

  const boop = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    // Stamped in frame-clock time, which useFrame compares against.
    boopAt.current = clockRef.time
    setColor((c) => nextColor(c))
    onBoop()
  }

  return (
    <mesh
      ref={ref}
      name={`toy-${index}`}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        document.body.style.cursor = "pointer"
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = ""
      }}
      onPointerDown={boop}
    >
      <Geometry kind={toy.kind} />
      <meshToonMaterial ref={mat} gradientMap={ramp} />
    </mesh>
  )
}

/** Shared clock reading, so pointer handlers can stamp boops in frame time. */
const clockRef = { time: 0 }

function ClockSync() {
  useFrame(({ clock }) => {
    clockRef.time = clock.elapsedTime
  })
  return null
}

function Ring({ reduced, onBoop }: { reduced: boolean; onBoop: () => void }) {
  const toys = useMemo(() => makeToys(), [])
  const ramp = useToonRamp()
  const { resolvedTheme } = useTheme()
  const [colors, setColors] = useState(() => PALETTE.map(readColor))
  const spin = useRef({ angle: 0, velocity: IDLE_SPIN })
  const drag = useRef<{ x: number; t: number } | null>(null)
  const group = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })

  // Re-read the palette when the theme flips.
  useEffect(() => {
    const id = requestAnimationFrame(() => setColors(PALETTE.map(readColor)))
    return () => cancelAnimationFrame(id)
  }, [resolvedTheme])

  // Drag anywhere to fling the ring; it eases back to a slow drift.
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
      const d = drag.current
      if (!d) return
      const now = performance.now()
      const dx = e.clientX - d.x
      const dt = Math.max(1, now - d.t) / 1000
      spin.current.angle -= dx * 0.01
      spin.current.velocity = (-dx * 0.01) / dt
      drag.current = { x: e.clientX, t: now }
    }
    const up = () => {
      drag.current = null
    }
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerup", up)
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
    }
  }, [])

  useFrame((_, dt) => {
    const s = spin.current
    if (reduced) return
    if (!drag.current) {
      s.velocity = settleSpin(s.velocity, dt)
      s.angle += s.velocity * dt
    }
    // The whole ring leans a little toward the pointer.
    const g = group.current
    if (g) {
      g.rotation.y +=
        (pointer.current.x * 0.35 - g.rotation.y) * Math.min(1, dt * 4)
      g.rotation.x +=
        (pointer.current.y * 0.25 - g.rotation.x) * Math.min(1, dt * 4)
    }
  })

  return (
    <group ref={group}>
      {/* Invisible disc that catches drags across the whole ring. */}
      <mesh
        onPointerDown={(e) => {
          drag.current = { x: e.nativeEvent.clientX, t: performance.now() }
        }}
      >
        <ringGeometry args={[RING - 0.9, RING + 0.9, 48]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {toys.map((toy, i) => (
        <ToyMesh
          key={i}
          toy={toy}
          index={i}
          colors={colors}
          ramp={ramp}
          reduced={reduced}
          spin={spin}
          onBoop={onBoop}
        />
      ))}
    </group>
  )
}

/**
 * A ring of chunky cartoon toys orbiting the portrait. Drag to spin it, tap a
 * toy to make it hop and change colour. Sits over the photo; the canvas is
 * decorative, so it is hidden from assistive tech.
 */
export default function HeroToys({ onBoop }: { onBoop: () => void }) {
  const reduced = usePrefersReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  // Stop rendering while the hero is scrolled away.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="absolute -inset-[18%] touch-pan-y"
      data-hero-toys=""
    >
      <Canvas
        frameloop={visible ? (reduced ? "demand" : "always") : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 10], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ClockSync />
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 8]} intensity={2.2} />
        <Ring reduced={reduced} onBoop={onBoop} />
      </Canvas>
    </div>
  )
}
