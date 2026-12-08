import { expect, test } from "vitest"
import {
  activeFrame,
  cameraZ,
  CAMERA_START,
  CAMERA_TRAVEL,
  FOCUS_DISTANCE,
  FOCUS_POINTS,
  INTRO_END,
  placeFrames,
  revealAt,
} from "@/components/hero/flight"

test("camera flies forward and clamps", () => {
  expect(cameraZ(0)).toBe(CAMERA_START)
  expect(cameraZ(1)).toBe(CAMERA_START - CAMERA_TRAVEL)
  expect(cameraZ(-1)).toBe(CAMERA_START)
  expect(cameraZ(2)).toBe(CAMERA_START - CAMERA_TRAVEL)
})

test("each frame sits in focus at its scroll point", () => {
  for (const narrow of [false, true]) {
    const frames = placeFrames(narrow)
    expect(frames).toHaveLength(FOCUS_POINTS.length)
    frames.forEach((f, i) =>
      expect(cameraZ(FOCUS_POINTS[i]) - f.z).toBeCloseTo(FOCUS_DISTANCE)
    )
  }
  const wide = placeFrames(false)
  expect(Math.sign(wide[0].x)).not.toBe(Math.sign(wide[1].x))
})

test("captions follow the frame in focus", () => {
  expect(activeFrame(0)).toBe(-1)
  expect(activeFrame(INTRO_END - 0.01)).toBe(-1)
  FOCUS_POINTS.forEach((p, i) => expect(activeFrame(p)).toBe(i))
  expect(activeFrame((FOCUS_POINTS[0] + FOCUS_POINTS[1]) / 2, 0.05)).toBe(-1)
})

test("frames stay hidden on the opening view and fade in on scroll", () => {
  expect(revealAt(0)).toBe(0)
  expect(revealAt(INTRO_END * 0.3)).toBe(0)
  expect(revealAt(INTRO_END * 1.2)).toBe(1)
  expect(revealAt(FOCUS_POINTS[0])).toBe(1)
})
