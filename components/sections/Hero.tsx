import Social from "@/components/Social"
import Photo from "@/components/Photo"
import DownloadCVButton from "@/components/DownloadCVButton"
import { AnimatedName } from "@/components/motion/AnimatedName"
import { Reveal } from "@/components/motion/Reveal"
import { HireMeButton } from "@/components/site/HireMeButton"
import { Parallax } from "@/components/motion/Parallax"
import { ScrollCue } from "@/components/site/ScrollCue"
import { PlayfulPortrait } from "@/components/toys/HeroToysLazy"
import { experienceLabel, headline, intro } from "@/lib/site-data"

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-6rem)] scroll-mt-24 items-center pb-16 pt-2"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-4 xl:gap-10">
          <div className="text-center xl:text-left order-2 xl:order-none max-xl:rounded-xl max-xl:bg-bg/60 max-xl:p-3">
            <Reveal>
              <div className="mb-2 sm:mb-4 flex flex-wrap items-center justify-center xl:justify-start gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-text backdrop-blur-md">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  Available for work
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center xl:justify-start gap-3">
                <span className="text-base sm:text-xl text-muted">
                  {headline}
                </span>
                <span className="inline-flex items-center rounded-full border border-accent px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent-text">
                  {experienceLabel()}
                </span>
              </div>
            </Reveal>
            <h1 className="mt-2 text-[32px] min-[400px]:text-[36px] sm:text-[56px] xl:text-[72px] leading-[1.05] font-semibold mb-4 sm:mb-6 tracking-tight">
              Hello, I&apos;m <br />
              <AnimatedName
                text="Joren D. Bagadiong"
                waitForIntro
                className="text-accent-text"
              />
            </h1>
            <div className="max-w-[560px] mx-auto xl:mx-0 mb-6 sm:mb-10 flex flex-col gap-2 sm:gap-4 text-sm leading-relaxed sm:text-base sm:leading-loose text-muted">
              {intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Reveal delay={0.3}>
              <div className="flex flex-col xl:flex-row items-center gap-5 xl:gap-6">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <HireMeButton size="lg" />
                  <DownloadCVButton />
                </div>
                <Social
                  containerStyles="flex gap-5"
                  iconStyles="w-10 h-10 border border-accent rounded-full flex justify-center items-center text-accent-text text-base hover:bg-accent hover:text-on-accent hover:-translate-y-0.5 transition-all duration-300"
                />
              </div>
            </Reveal>
          </div>
          <div className="order-1 xl:order-none">
            <Parallax distance={80}>
              <PlayfulPortrait>
                <Photo />
              </PlayfulPortrait>
            </Parallax>
          </div>
        </div>
      </div>
      <ScrollCue />
    </section>
  )
}
