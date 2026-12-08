/** Pure helpers for the hero toy ring, kept out of the component for tests. */

export type ToyKind =
  | "torus"
  | "icosahedron"
  | "box"
  | "sphere"
  | "cone"
  | "capsule"
  | "octahedron"
  | "knot"

export const TOY_KINDS: ToyKind[] = [
  "torus",
  "icosahedron",
  "box",
  "capsule",
  "sphere",
  "knot",
  "cone",
  "octahedron",
]

/** Palette slots, resolved from CSS variables at runtime. */
export const PALETTE = ["--accent", "--cobalt", "--butter"] as const

export type Toy = {
  kind: ToyKind
  /** Angle on the ring, radians. */
  angle: number
  /** Index into PALETTE. */
  color: number
  size: number
  /** Bob phase, so toys don't move in lockstep. */
  phase: number
}

/** Toys spaced evenly around the ring, colours cycling through the palette. */
export function makeToys(count = TOY_KINDS.length): Toy[] {
  return Array.from({ length: count }, (_, i) => ({
    kind: TOY_KINDS[i % TOY_KINDS.length],
    angle: (i / count) * Math.PI * 2 + 0.35,
    color: i % PALETTE.length,
    size: 0.36 + ((i * 7) % 5) * 0.035,
    phase: i * 1.3,
  }))
}

export const nextColor = (c: number) => (c + 1) % PALETTE.length

/**
 * Ring spin: drag adds velocity, friction bleeds it back to a gentle idle
 * drift. Returns the new velocity for a frame of `dt` seconds.
 */
export const IDLE_SPIN = 0.12
export function settleSpin(velocity: number, dt: number): number {
  const k = Math.exp(-dt * 2.2)
  return IDLE_SPIN + (velocity - IDLE_SPIN) * k
}

/** Height of a boop hop (0..1 progress) in ring units: up and back down. */
export function hop(t: number): number {
  if (t <= 0 || t >= 1) return 0
  return Math.sin(t * Math.PI) * 0.6
}
