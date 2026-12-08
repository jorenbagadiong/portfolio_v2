"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion"

import { displaceSphere } from "./blob"

type Shared = {
  /** 0 at the top of the hero, 1 once it has scrolled out of view. */
  scroll: number
  pointer: { x: number; y: number }
}

function Environment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

function readAccent(): THREE.Color {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent")
    .trim()
  const [r, g, b] = raw.split(/\s+/).map(Number)
  if ([r, g, b].some((v) => Number.isNaN(v))) return new THREE.Color("#ff4d1c")
  return new THREE.Color().setRGB(
    r / 255,
    g / 255,
    b / 255,
    THREE.SRGBColorSpace
  )
}

function Shapes({
  shared,
  reduced,
  detail,
}: {
  shared: React.RefObject<Shared>
  reduced: boolean
  detail: number
}) {
  const blob = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const geometry = useMemo(
    () => new THREE.IcosahedronGeometry(1, detail),
    [detail]
  )
  const base = useMemo(
    () => (geometry.attributes.position.array as Float32Array).slice(),
    [geometry]
  )
  const accent = useMemo(() => readAccent(), [])
  const tilt = useRef({ x: 0, y: 0 })

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame(({ clock }, dt) => {
    const { scroll, pointer } = shared.current
    const t = reduced ? 0.6 : clock.elapsedTime * 0.6
    const pos = geometry.attributes.position
    displaceSphere(base, pos.array as Float32Array, t, 0.16)
    pos.needsUpdate = true
    geometry.computeVertexNormals()

    // Ease toward the pointer for a soft tilt.
    const k = Math.min(1, dt * 3)
    tilt.current.x += (pointer.y * 0.4 - tilt.current.x) * k
    tilt.current.y += (pointer.x * 0.6 - tilt.current.y) * k

    // Parallax: the ring sits nearer the viewer, so it travels further on
    // scroll and pointer than the blob does.
    const b = blob.current
    if (b) {
      b.rotation.set(tilt.current.x, t * 0.35 + tilt.current.y, 0)
      b.position.set(pointer.x * -0.15, scroll * 1.6, 0)
      b.scale.setScalar(1.55 * (1 - scroll * 0.25))
    }
    const r = ring.current
    if (r) {
      r.rotation.set(t * 0.9 + 0.6, t * 0.6, 0)
      r.position.set(-0.65 + pointer.x * -0.4, -1.4 + scroll * 4, 1.6)
    }
  })

  return (
    <>
      <mesh ref={blob} geometry={geometry}>
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={1}
          roughness={0.08}
          iridescence={1}
          iridescenceIOR={1.6}
          iridescenceThicknessRange={[200, 900]}
        />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[0.42, 0.16, 32, 64]} />
        <meshPhysicalMaterial color={accent} roughness={0.25} clearcoat={1} />
      </mesh>
    </>
  )
}

/**
 * Decorative hero scene: a liquid chrome shape and a small accent ring, with
 * pointer and scroll parallax. `progress` is the hero's scroll progress.
 */
export default function ChromeScene({
  progress,
}: {
  progress: {
    get(): number
    on(e: "change", cb: (v: number) => void): () => void
  }
}) {
  const reduced = usePrefersReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const shared = useRef<Shared>({ scroll: 0, pointer: { x: 0, y: 0 } })
  const [visible, setVisible] = useState(true)
  const [detail] = useState(() =>
    window.matchMedia("(max-width: 768px)").matches ? 20 : 36
  )

  useEffect(() => {
    shared.current.scroll = progress.get()
    return progress.on("change", (v) => {
      shared.current.scroll = v
    })
  }, [progress])

  useEffect(() => {
    if (reduced) return
    const move = (e: PointerEvent) => {
      shared.current.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      shared.current.pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [reduced])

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
      data-hero-scene=""
      className="absolute inset-0"
    >
      <Canvas
        frameloop={visible ? (reduced ? "demand" : "always") : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8], fov: 35 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        <Environment />
        <Shapes shared={shared} reduced={reduced} detail={detail} />
      </Canvas>
    </div>
  )
}
