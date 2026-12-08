"use client"

import { Fragment, useEffect, useState } from "react"

import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion"
import { useIntroDone } from "@/lib/hooks/useIntroDone"

type Props = {
  text: string
  className?: string
  /** Milliseconds per character. */
  speed?: number
  /** Delay before typing starts, after the intro. */
  delay?: number
}

/** A thin blinking caret that takes no width, so text never shifts. */
export function Caret({ blink = true }: { blink?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[0.85em] w-0 align-[-0.08em]"
    >
      <span
        className={`absolute inset-y-0 left-[0.04em] w-[0.06em] min-w-[2px] bg-accent ${
          blink ? "motion-safe:animate-blink" : ""
        }`}
      />
    </span>
  )
}

/**
 * Types `text` out one letter at a time with a caret, once the intro is over.
 * Letters keep their space while hidden, so the line never reflows. Screen
 * readers, no-JS and reduced-motion visitors get the full text at once.
 */
export function Typewriter({
  text,
  className,
  speed = 55,
  delay = 150,
}: Props) {
  const reduced = usePrefersReducedMotion()
  const introDone = useIntroDone()
  const chars = Array.from(text)
  // null = not started (server render and before the intro ends).
  const [shown, setShown] = useState<number | null>(null)

  useEffect(() => {
    if (!introDone) return
    if (reduced) {
      setShown(chars.length)
      return
    }
    let i = 0
    let timer = window.setTimeout(function tick() {
      i += 1
      setShown(i)
      if (i < chars.length) timer = window.setTimeout(tick, speed)
    }, delay)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [introDone, reduced, text, speed, delay])

  const done = shown !== null && shown >= chars.length

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="motion-hidden-letters">
        {chars.map((ch, i) => (
          <Fragment key={i}>
            <span
              data-letter=""
              style={
                shown === null ? undefined : { opacity: i < shown ? 1 : 0 }
              }
            >
              {ch === " " ? " " : ch}
            </span>
            {shown !== null && i === Math.max(0, shown - 1) && (
              <Caret blink={done} />
            )}
          </Fragment>
        ))}
      </span>
    </span>
  )
}

/**
 * Cycles through `words`: types one, pauses, deletes it, types the next.
 * Purely decorative; pair it with a screen-reader version of the full list.
 */
export function RotatingWords({
  words,
  className,
}: {
  words: string[]
  className?: string
}) {
  const reduced = usePrefersReducedMotion()
  const introDone = useIntroDone()
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(words[0].length)
  const [deleting, setDeleting] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!introDone || reduced) return
    const t = window.setTimeout(() => setStarted(true), 1600)
    return () => window.clearTimeout(t)
  }, [introDone, reduced])

  useEffect(() => {
    if (!started) return
    const word = words[index]
    let wait = deleting ? 45 : 90
    if (!deleting && count === word.length) wait = 1800
    if (deleting && count === 0) wait = 250
    const t = window.setTimeout(() => {
      if (!deleting && count === word.length) setDeleting(true)
      else if (deleting && count === 0) {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else setCount((c) => c + (deleting ? -1 : 1))
    }, wait)
    return () => window.clearTimeout(t)
  }, [started, words, index, count, deleting])

  return (
    <span aria-hidden="true" className={className}>
      {words[index].slice(0, count)}
      {!reduced && (
        <Caret
          blink={!started || (!deleting && count === words[index].length)}
        />
      )}
    </span>
  )
}
