/**
 * Smooth, cheap 3D wobble used to displace the chrome shape: three sine waves
 * on different axes. Returns a value in roughly [-1, 1].
 */
export function wobble(x: number, y: number, z: number, t: number): number {
  return (
    Math.sin(x * 1.7 + t) *
    Math.cos(y * 1.9 + t * 0.8) *
    Math.sin(z * 1.5 + t * 1.1)
  )
}

/** Displaces unit-sphere vertices along their normal into `out`. */
export function displaceSphere(
  base: Float32Array,
  out: Float32Array,
  t: number,
  amount: number
): void {
  for (let i = 0; i < base.length; i += 3) {
    const x = base[i]
    const y = base[i + 1]
    const z = base[i + 2]
    const k = 1 + wobble(x, y, z, t) * amount
    out[i] = x * k
    out[i + 1] = y * k
    out[i + 2] = z * k
  }
}
