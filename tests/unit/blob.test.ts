import { expect, test } from "vitest"
import { displaceSphere, wobble } from "@/components/hero/blob"

test("wobble stays within [-1, 1]", () => {
  for (let i = 0; i < 500; i++) {
    const v = wobble(Math.sin(i), Math.cos(i * 1.3), Math.sin(i * 0.7), i * 0.1)
    expect(Math.abs(v)).toBeLessThanOrEqual(1)
  }
})

test("displacement moves points along their direction only", () => {
  const base = new Float32Array([1, 0, 0, 0, 0.6, 0.8])
  const out = new Float32Array(6)
  displaceSphere(base, out, 1.2, 0.16)
  for (let i = 0; i < 6; i += 3) {
    const len = Math.hypot(out[i], out[i + 1], out[i + 2])
    expect(len).toBeGreaterThanOrEqual(0.84 - 1e-6)
    expect(len).toBeLessThanOrEqual(1.16 + 1e-6)
    // Same direction as the base point.
    expect(out[i] * base[i + 1]).toBeCloseTo(out[i + 1] * base[i], 5)
  }
  displaceSphere(base, out, 1.2, 0)
  expect(Array.from(out)).toEqual(Array.from(base))
})
