import { Reveal } from "@/components/motion/Reveal"
import { Tilt } from "@/components/motion/Tilt"
import { SectionHeading } from "@/components/site/SectionHeading"
import { skills } from "@/lib/site-data"

const all = skills.groups.flatMap((g) => g.items)

function MarqueeRow() {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {all.map((s) => (
        <li
          key={s}
          className="flex items-center gap-10 whitespace-nowrap text-3xl font-bold text-transparent text-outline sm:text-5xl"
        >
          {s}
          <span className="h-2 w-2 rounded-full bg-accent" />
        </li>
      ))}
    </ul>
  )
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-24 xl:py-32"
    >
      <div className="container mx-auto">
        <SectionHeading id="skills" index="04" eyebrow="Skills">
          What I <span className="text-accent-text">work with</span>
        </SectionHeading>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, i) => (
            <Reveal as="li" key={group.category} delay={i * 0.08}>
              <Tilt max={6} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-5 backdrop-blur-md transition-colors hover:border-accent">
                  <h3 className="text-sm uppercase tracking-[0.2em] text-accent-text">
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border px-3 py-1 text-sm text-text"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
      {/* Decorative ticker; the same skills are listed above for screen readers. */}
      <div
        aria-hidden="true"
        className="mt-20 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="flex motion-safe:animate-[marquee_40s_linear_infinite]">
          <MarqueeRow />
          <MarqueeRow />
        </div>
      </div>
    </section>
  )
}
