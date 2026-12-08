"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { BsArrowUpRight } from "react-icons/bs"

import Social from "@/components/Social"
import DownloadCVButton from "@/components/DownloadCVButton"
import { RotatingWords, Typewriter } from "@/components/motion/Typewriter"
import { Reveal } from "@/components/motion/Reveal"
import { HireMeButton } from "@/components/site/HireMeButton"
import { FOCUS_POINTS, INTRO_END } from "@/components/hero/flight"
import { useIntroDone } from "@/lib/hooks/useIntroDone"
import { hasWebGL } from "@/lib/webgl"
import {
  experienceLabel,
  intro,
  mainProjects,
  type Project,
} from "@/lib/site-data"

const FlightScene = dynamic(() => import("@/components/hero/FlightScene"), {
  ssr: false,
})

const TECH_WORDS = ["React", "Next.js", "TypeScript", "Three.js"]

const images = mainProjects.flatMap((p) => (p.image ? [p.image] : []))

/** One project caption, visible while its frame is in focus. */
function Caption({
  project,
  at,
  progress,
  side,
}: {
  project: Project
  at: number
  progress: MotionValue<number>
  side: "left" | "right"
}) {
  const opacity = useTransform(
    progress,
    [at - 0.1, at - 0.05, at + 0.05, at + 0.1],
    [0, 1, 1, 0]
  )
  const y = useTransform(progress, [at - 0.1, at + 0.1], [24, -24])
  const pointerEvents = useTransform(opacity, (o) =>
    o > 0.5 ? "inherit" : "none"
  )
  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className={`absolute bottom-16 max-w-sm sm:bottom-20 ${
        side === "left"
          ? "left-[15px] right-[15px] sm:right-auto"
          : "left-[15px] right-[15px] sm:left-auto"
      }`}
    >
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
        {project.num} / 0{mainProjects.length}
      </p>
      <p className="font-display text-4xl font-medium text-text sm:text-5xl">
        {project.title}
      </p>
      <p className="mt-3 text-muted">{project.pitch}</p>
      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        className="mt-4 inline-flex items-center gap-2 text-sm text-text underline decoration-accent underline-offset-4"
      >
        View project <BsArrowUpRight aria-hidden />
      </Link>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })
  const introOpacity = useTransform(
    scrollYProgress,
    [0, INTRO_END * 0.6, INTRO_END],
    [1, 1, 0]
  )
  const introY = useTransform(scrollYProgress, [0, INTRO_END], [0, -60])
  // "inherit", not "auto": the intro lock disables clicks on <main>, and an
  // inline "auto" here would punch through it.
  const introPointer = useTransform(introOpacity, (o) =>
    o > 0.5 ? "inherit" : "none"
  )
  const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  // Mount the 3D scene after the intro has faded so it never stalls it.
  const introDone = useIntroDone()
  const [scene, setScene] = useState(false)
  useEffect(() => {
    if (!introDone) return
    const t = window.setTimeout(() => setScene(hasWebGL()), 250)
    return () => window.clearTimeout(t)
  }, [introDone])

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative h-[360svh]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {scene && <FlightScene progress={scrollYProgress} images={images} />}
        {/* Keeps the copy readable: a strong wash behind the intro that fades
            as the flight starts, and a soft one under the captions. */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: introOpacity }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/40 lg:bg-gradient-to-r lg:from-bg lg:via-bg/70 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg via-bg/60 to-transparent"
        />

        <div className="container relative mx-auto h-full">
          <motion.div
            style={{
              opacity: introOpacity,
              y: introY,
              pointerEvents: introPointer,
            }}
            className="flex h-full flex-col justify-center pb-14 pt-20"
          >
            <Reveal>
              <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  Open to opportunities
                </span>
                <span aria-hidden="true">·</span>
                <span>{experienceLabel()}</span>
                <span aria-hidden="true">·</span>
                <span>Cavite, PH</span>
              </p>
            </Reveal>
            <h1 className="font-medium">
              <span className="block whitespace-nowrap text-[clamp(1.85rem,7.4vw,6.5rem)] leading-[1]">
                <Typewriter text="Joren D. Bagadiong" />
              </span>
              <span className="mt-4 block text-xl font-normal text-muted sm:text-2xl">
                Frontend Web Developer ·{" "}
                <span className="sr-only">React, Next.js &amp; TypeScript</span>
                <RotatingWords
                  words={TECH_WORDS}
                  className="text-accent-text"
                />
              </span>
            </h1>
            <Reveal delay={0.2}>
              <div className="mt-6 flex max-w-xl flex-col gap-3 leading-relaxed text-muted sm:text-lg">
                {intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <HireMeButton size="lg" />
                <DownloadCVButton />
                <Social
                  containerStyles="flex gap-2"
                  iconStyles="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text transition-colors hover:border-accent hover:text-accent-text"
                />
              </div>
            </Reveal>
          </motion.div>

          {mainProjects.map((p, i) => (
            <Caption
              key={p.slug}
              project={p}
              at={FOCUS_POINTS[i] ?? 1}
              progress={scrollYProgress}
              side={i % 2 === 0 ? "left" : "right"}
            />
          ))}

          <motion.p
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute bottom-6 left-[15px] font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
            Scroll to fly through my work ↓
          </motion.p>
          <div
            aria-hidden="true"
            className="absolute bottom-6 right-[15px] hidden h-px w-40 bg-border sm:block"
          >
            <motion.div
              style={{ scaleX: bar }}
              className="h-full origin-left bg-accent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
