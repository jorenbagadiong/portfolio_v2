/**
 * Pure layout and timing for the hero fly-through, kept separate from the
 * scene so it can be unit tested.
 */

/** Camera z at the start and end of the hero scroll. */
export const CAMERA_START = 8
export const CAMERA_TRAVEL = 36

/** Distance in front of the camera at which a frame reads as "current". */
export const FOCUS_DISTANCE = 5

/** Scroll progress (0..1) at which each project frame is in focus. */
export const FOCUS_POINTS = [0.3, 0.5, 0.7, 0.9]

/** Progress before which the intro copy owns the screen. */
export const INTRO_END = 0.16

/**
 * How visible the 3D frames are (0..1). The opening view stays clean: frames
 * only fade in once the visitor starts scrolling, as the intro copy leaves.
 */
export const revealAt = (progress: number) =>
  clamp01((progress - INTRO_END * 0.35) / (INTRO_END * 0.75))

export const cameraZ = (progress: number) =>
  CAMERA_START - clamp01(progress) * CAMERA_TRAVEL

/** World z of a frame that is in focus at scroll `progress`. */
export const frameZ = (progress: number) => cameraZ(progress) - FOCUS_DISTANCE

export type FramePlacement = { x: number; y: number; z: number; rotY: number }

/**
 * Frames alternate right and left of the flight path, angled toward it.
 * `narrow` pulls them in for phone screens.
 */
export function placeFrames(narrow: boolean): FramePlacement[] {
  const spread = narrow ? 0.55 : 1.9
  return FOCUS_POINTS.map((p, i) => {
    const side = i % 2 === 0 ? 1 : -1
    return {
      x: side * spread,
      y: narrow ? 0.5 : i % 2 === 1 ? 0.15 : -0.1,
      z: frameZ(p),
      rotY: narrow ? 0 : -side * 0.28,
    }
  })
}

/**
 * Which project caption to show: the index whose focus point is nearest, or
 * -1 while the intro is up or the camera is between frames.
 */
export function activeFrame(progress: number, window = 0.1): number {
  if (progress < INTRO_END) return -1
  let best = -1
  let bestD = Infinity
  FOCUS_POINTS.forEach((p, i) => {
    const d = Math.abs(progress - p)
    if (d < bestD) {
      bestD = d
      best = i
    }
  })
  return bestD <= window ? best : -1
}

export function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v))
}
