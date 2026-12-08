"use client"

import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber"
import { useTheme } from "next-themes"
import * as THREE from "three"

import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion"

import { cameraZ, placeFrames, revealAt, type FramePlacement } from "./flight"

/** Shared per-frame state, written by the camera rig. */
const view = { reveal: 0 }

type Progress = {
  get(): number
  on(e: "change", cb: (v: number) => void): () => void
}

const FRAME_W = 4.1
const FRAME_H = FRAME_W / 1.6

function cssColor(name: string, fallback: string): THREE.Color {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
  const [r, g, b] = raw.split(/\s+/).map(Number)
  if ([r, g, b].some((v) => Number.isNaN(v))) return new THREE.Color(fallback)
  return new THREE.Color().setRGB(
    r / 255,
    g / 255,
    b / 255,
    THREE.SRGBColorSpace
  )
}

/** Fog and accent follow the theme so far frames melt into the page. */
function useThemeColors() {
  const { resolvedTheme } = useTheme()
  const [colors, setColors] = useState(() => ({
    bg: cssColor("--bg", "#081116"),
    accent: cssColor("--accent", "#2dd4bf"),
  }))
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setColors({
        bg: cssColor("--bg", "#081116"),
        accent: cssColor("--accent", "#2dd4bf"),
      })
    )
    return () => cancelAnimationFrame(id)
  }, [resolvedTheme])
  return colors
}

function Frame({
  src,
  place,
  accent,
  index,
}: {
  src: string
  place: FramePlacement
  accent: THREE.Color
  index: number
}) {
  const texture = useLoader(THREE.TextureLoader, src)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  const group = useRef<THREE.Group>(null)
  const image = useRef<THREE.MeshBasicMaterial>(null)
  const outline = useRef<THREE.LineBasicMaterial>(null)
  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.PlaneGeometry(FRAME_W, FRAME_H)),
    []
  )

  useFrame(({ clock }) => {
    const g = group.current
    if (g) {
      g.position.y = place.y + Math.sin(clock.elapsedTime * 0.5 + index) * 0.05
      g.visible = view.reveal > 0.001
    }
    if (image.current) image.current.opacity = view.reveal
    if (outline.current) outline.current.opacity = 0.6 * view.reveal
  })

  return (
    <group
      ref={group}
      position={[place.x, place.y, place.z]}
      rotation={[0, place.rotY, 0]}
    >
      <mesh>
        <planeGeometry args={[FRAME_W, FRAME_H]} />
        <meshBasicMaterial
          ref={image}
          map={texture}
          toneMapped={false}
          transparent
          opacity={0}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial
          ref={outline}
          color={accent}
          transparent
          opacity={0}
        />
      </lineSegments>
    </group>
  )
}

/** Thin outline rectangles along the path: depth markers for the parallax. */
function Gates({ accent }: { accent: THREE.Color }) {
  const geo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.PlaneGeometry(11, 6.5)),
    []
  )
  const zs = [-2, -10, -18, -26, -34]
  const material = useMemo(
    () => new THREE.LineBasicMaterial({ transparent: true, opacity: 0 }),
    []
  )
  useEffect(() => {
    material.color.copy(accent)
  }, [material, accent])
  useFrame(() => {
    material.opacity = 0.12 * view.reveal
  })
  return (
    <>
      {zs.map((z) => (
        <lineSegments
          key={z}
          geometry={geo}
          material={material}
          position={[0, 0, z]}
        />
      ))}
    </>
  )
}

function Rig({ progress, reduced }: { progress: Progress; reduced: boolean }) {
  const { camera, invalidate } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const target = useRef(progress.get())

  useEffect(
    () =>
      progress.on("change", (v) => {
        target.current = v
        invalidate()
      }),
    [progress, invalidate]
  )
  useEffect(() => {
    if (reduced) return
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [reduced])

  useFrame((_, dt) => {
    view.reveal = revealAt(target.current)
    const z = cameraZ(target.current)
    const k = reduced ? 1 : Math.min(1, dt * 5)
    camera.position.z += (z - camera.position.z) * k
    camera.position.x += (pointer.current.x * 0.6 - camera.position.x) * k
    camera.position.y += (-pointer.current.y * 0.35 - camera.position.y) * k
    camera.lookAt(camera.position.x * 0.3, 0, camera.position.z - 10)
  })
  return null
}

/**
 * Decorative fly-through: project screenshots hang along the flight path and
 * the camera moves past them as the hero scrolls.
 */
export default function FlightScene({
  progress,
  images,
}: {
  progress: Progress
  images: string[]
}) {
  const reduced = usePrefersReducedMotion()
  const { bg, accent } = useThemeColors()
  const [narrow] = useState(
    () => window.matchMedia("(max-width: 768px)").matches
  )
  const places = useMemo(() => placeFrames(narrow), [narrow])

  return (
    <div aria-hidden="true" data-hero-scene="" className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        frameloop={reduced ? "demand" : "always"}
        camera={{ position: [0, 0, cameraZ(0)], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <fog key={bg.getHexString()} attach="fog" args={[bg, 6, 20]} />
        <Rig progress={progress} reduced={reduced} />
        <Gates accent={accent} />
        <Suspense fallback={null}>
          {images.slice(0, places.length).map((src, i) => (
            <Frame
              key={src}
              src={src}
              place={places[i]}
              accent={accent}
              index={i}
            />
          ))}
        </Suspense>
      </Canvas>
    </div>
  )
}
