"use client"

import { useEffect, useRef } from "react"
import { animate, useInView } from "framer-motion"

import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion"

type Props = { value: number; suffix?: string; className?: string }

/**
 * Counts from 0 to `value` once in view. The final number is server-rendered,
 * so no-JS and reduced-motion visitors (and screen readers) get it directly.
 */
export function CountUp({ value, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = usePrefersReducedMotion()
  const format = (n: number) =>
    `${Math.round(n).toLocaleString("en-US")}${suffix}`

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || reduced) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v)
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value, suffix])

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  )
}
