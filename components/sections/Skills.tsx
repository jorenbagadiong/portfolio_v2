import { Reveal } from "@/components/motion/Reveal"
import { SectionHeading } from "@/components/site/SectionHeading"
import { skills } from "@/lib/site-data"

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
        <ul className="border-t border-border">
          {skills.groups.map((group, i) => (
            <Reveal as="li" key={group.category} delay={i * 0.05}>
              <div className="grid grid-cols-1 gap-3 border-b border-border py-6 sm:grid-cols-12 sm:items-baseline">
                <h3 className="text-sm text-muted sm:col-span-3">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:col-span-9">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-display text-2xl text-text sm:text-3xl"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
