import { CountUp } from "@/components/motion/CountUp"
import { Reveal } from "@/components/motion/Reveal"
import { Tilt } from "@/components/motion/Tilt"
import { SectionHeading } from "@/components/site/SectionHeading"
import {
  about,
  experience,
  mainProjects,
  yearsOfExperience,
} from "@/lib/site-data"

export function About() {
  const stats = [
    {
      value: yearsOfExperience(),
      suffix: "+",
      label: "Years building for the web",
    },
    {
      value: experience.items.length,
      label: "Companies I've shipped for",
    },
    { value: mainProjects.length, label: "Live products of my own" },
    { value: 24, label: "Accessible components in MotionLab" },
  ]

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-24 xl:py-32"
    >
      <div className="container mx-auto">
        <SectionHeading id="about" index="01" eyebrow="About">
          I turn business requirements into{" "}
          <span className="text-accent-text">interfaces people trust.</span>
        </SectionHeading>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex max-w-2xl flex-col gap-4 text-muted leading-relaxed">
                {about.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
            <ul className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <Reveal as="li" key={s.label} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-border bg-surface p-5 backdrop-blur-md">
                    <CountUp
                      value={s.value}
                      suffix={s.suffix}
                      className="block text-4xl font-bold text-accent-text xl:text-5xl"
                    />
                    <p className="mt-2 text-sm text-muted">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <Reveal>
              <h3 className="text-2xl font-bold">{about.strengths.title}</h3>
            </Reveal>
            <ul className="flex flex-col gap-4">
              {about.strengths.items.map(
                ({ icon: Icon, title, description }, i) => (
                  <Reveal as="li" key={title} delay={i * 0.1}>
                    <Tilt max={5}>
                      <div className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 backdrop-blur-md transition-colors hover:border-accent">
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent text-lg text-accent-text transition-colors group-hover:bg-accent group-hover:text-on-accent"
                        >
                          <Icon />
                        </span>
                        <div className="flex flex-col gap-1">
                          <h4 className="font-medium text-text">{title}</h4>
                          <p className="text-sm text-muted">{description}</p>
                        </div>
                      </div>
                    </Tilt>
                  </Reveal>
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
