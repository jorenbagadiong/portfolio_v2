"use client"

import { Fragment, useEffect, useRef } from "react"
import { animate, stagger } from "animejs"
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion"
import { useIntroDone } from "@/lib/hooks/useIntroDone"

type AnimatedNameProps = {
  text: string
  className?: string
  /** Hold the animation until the loading intro has ended (hero use). */
  waitForIntro?: boolean
  /** Purely visual copy (inside an aria-hidden container): skip the screen-reader text. */
  decorative?: boolean
}

export function AnimatedName({
  text,
  className,
  waitForIntro = false,
  decorative = false,
}: AnimatedNameProps) {
  const reduced = usePrefersReducedMotion()
  const introDone = useIntroDone()
  const ready = !waitForIntro || introDone
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (reduced || !ready || !ref.current) return
    const letters = ref.current.querySelectorAll("[data-letter]")
    const anim = animate(letters, {
      opacity: [0, 1],
      translateY: ["0.6em", 0],
      delay: stagger(40),
      duration: 600,
      ease: "outExpo",
    })
    return () => {
      anim.revert()
    }
  }, [reduced, ready, text])

  return (
    <span className={className}>
      {!decorative && <span className="sr-only">{text}</span>}
      <span ref={ref} aria-hidden="true" className="motion-hidden-letters">
        {/* Letters are grouped per word so a name never breaks mid-word. */}
        {text.split(" ").map((word, w) => (
          <Fragment key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((ch, i) => (
                <span key={i} data-letter="" className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  )
}
