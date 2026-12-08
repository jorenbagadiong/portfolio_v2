import { expect, test } from "vitest"
import {
  hop,
  IDLE_SPIN,
  makeToys,
  nextColor,
  PALETTE,
  settleSpin,
  TOY_KINDS,
} from "@/components/toys/toys"

test("toys are spread evenly with every shape once", () => {
  const toys = makeToys()
  expect(toys.map((t) => t.kind).sort()).toEqual([...TOY_KINDS].sort())
  const gap = toys[1].angle - toys[0].angle
  toys.forEach((t, i) => expect(t.angle).toBeCloseTo(toys[0].angle + gap * i))
  toys.forEach((t) => expect(t.color).toBeLessThan(PALETTE.length))
})

test("colour cycles through the palette", () => {
  expect(nextColor(0)).toBe(1)
  expect(nextColor(PALETTE.length - 1)).toBe(0)
})

test("spin settles back to the idle drift", () => {
  let v = 8
  for (let i = 0; i < 300; i++) v = settleSpin(v, 1 / 60)
  expect(v).toBeCloseTo(IDLE_SPIN, 2)
  expect(settleSpin(IDLE_SPIN, 1)).toBe(IDLE_SPIN)
})

test("hop goes up and lands", () => {
  expect(hop(0)).toBe(0)
  expect(hop(1)).toBe(0)
  expect(hop(0.5)).toBeGreaterThan(hop(0.2))
})
