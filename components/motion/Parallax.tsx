"use client"

import { useRef, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion"

type Props = {
  /** Pixels the content drifts over the element's trip through the viewport. */
  distance?: number
  className?: string
  children: ReactNode
}

/** Moves its children against the scroll for a sense of depth. */
export function Parallax({ distance = 60, className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2])
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reduced ? 0 : y }} className="h-full">
        {children}
      </motion.div>
    </div>
  )
}
