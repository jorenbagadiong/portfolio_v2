import Photo from "@/components/Photo"
import { CountUp } from "@/components/motion/CountUp"
import { Parallax } from "@/components/motion/Parallax"
import { Reveal } from "@/components/motion/Reveal"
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
      label: "years writing frontend",
    },
    { value: experience.items.length, label: "companies so far" },
    { value: mainProjects.length, label: "side projects live" },
    { value: 24, label: "components in MotionLab" },
  ]

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-24 xl:py-32"
    >
      <div className="container mx-auto">
        <SectionHeading id="about" index="01" eyebrow="About">
          A bit about <span className="text-accent-text">me</span>
        </SectionHeading>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Parallax distance={50}>
              <Photo />
            </Parallax>
          </div>
          <div className="flex flex-col gap-12 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <div className="flex flex-col gap-5 text-xl leading-relaxed text-text sm:text-2xl">
                {about.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <ul className="grid grid-cols-2 border-t border-border sm:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal as="li" key={s.label} delay={i * 0.06}>
                  <div className="border-b border-border py-5 pr-4 sm:border-b-0">
                    <CountUp
                      value={s.value}
                      suffix={s.suffix}
                      className="block font-display text-5xl text-accent-text"
                    />
                    <p className="mt-1 text-sm text-muted">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <div>
              <h3 className="mb-4 text-sm text-muted">
                {about.strengths.title}
              </h3>
              <ul className="border-t border-border">
                {about.strengths.items.map(
                  ({ icon: Icon, title, description }, i) => (
                    <Reveal as="li" key={title} delay={i * 0.06}>
                      <div className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-b border-border py-5 sm:grid-cols-[2rem_16rem_minmax(0,1fr)]">
                        <Icon aria-hidden="true" className="mt-1 text-accent" />
                        <h4 className="font-medium text-text">{title}</h4>
                        <p className="col-start-2 text-muted sm:col-start-3">
                          {description}
                        </p>
                      </div>
                    </Reveal>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
