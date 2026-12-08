"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { useScroll } from "framer-motion"
import { FiArrowDownRight } from "react-icons/fi"

import Social from "@/components/Social"
import DownloadCVButton from "@/components/DownloadCVButton"
import { AnimatedName } from "@/components/motion/AnimatedName"
import { Reveal } from "@/components/motion/Reveal"
import { HireMeButton } from "@/components/site/HireMeButton"
import { useIntroDone } from "@/lib/hooks/useIntroDone"
import { hasWebGL } from "@/lib/webgl"
import { experienceLabel, intro, skills } from "@/lib/site-data"

const ChromeScene = dynamic(() => import("@/components/hero/ChromeScene"), {
  ssr: false,
})

const ticker = skills.groups.flatMap((g) => g.items)

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  // Mount the 3D scene after the intro has faded so it never stalls it.
  const introDone = useIntroDone()
  const [scene, setScene] = useState(false)
  useEffect(() => {
    if (!introDone) return
    const t = window.setTimeout(() => setScene(hasWebGL()), 300)
    return () => window.clearTimeout(t)
  }, [introDone])

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div className="container mx-auto grid min-h-[calc(100svh-5rem)] grid-cols-1 items-center gap-6 pb-10 pt-6 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Available for work
              </span>
              <span className="rounded-full border border-border px-3 py-1">
                {experienceLabel()}
              </span>
              <span className="rounded-full border border-border px-3 py-1 text-muted">
                Cavite, Philippines
              </span>
            </div>
          </Reveal>
          <h1 className="font-display">
            <span className="mb-3 block font-primary text-base font-medium tracking-normal text-text sm:text-lg">
              Joren D. Bagadiong
            </span>
            <span className="block text-[64px] leading-[0.9] sm:text-[104px] xl:text-[148px]">
              <AnimatedName text="Frontend" waitForIntro />
            </span>
            <span className="block text-[64px] italic leading-[0.9] text-accent-text sm:text-[104px] xl:text-[148px]">
              <AnimatedName text="developer" waitForIntro />
            </span>
          </h1>
          <Reveal delay={0.2}>
            <div className="mt-8 flex max-w-xl flex-col gap-3 text-base leading-relaxed text-muted sm:text-lg">
              {intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <HireMeButton size="lg" />
              <DownloadCVButton />
              <Social
                containerStyles="flex gap-2 sm:ml-2"
                iconStyles="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text transition-colors hover:border-text"
              />
            </div>
          </Reveal>
        </div>
        <div className="pointer-events-none relative h-[300px] sm:h-[420px] lg:col-span-5 lg:h-[620px]">
          {scene && <ChromeScene progress={scrollYProgress} />}
        </div>
      </div>

      {/* Decorative ticker; the same skills are listed in the Skills section. */}
      <div
        aria-hidden="true"
        className="flex overflow-hidden border-y border-border py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex shrink-0 motion-safe:animate-[marquee_50s_linear_infinite]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {ticker.map((s) => (
                <li
                  key={s}
                  className="flex items-center whitespace-nowrap px-6 font-display text-3xl italic text-muted"
                >
                  {s}
                  <FiArrowDownRight className="ml-6 text-base text-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
