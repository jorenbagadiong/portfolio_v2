import { Timeline, type TimelineGroup } from "@/components/profile/Timeline"
import { SectionHeading } from "@/components/site/SectionHeading"
import {
  certifications,
  education,
  experience,
  experienceLabel,
} from "@/lib/site-data"

const career: TimelineGroup[] = [
  {
    title: experience.title,
    items: experience.items.map((e, i) => ({
      date: e.duration,
      title: e.position,
      subtitle: `${e.company} · ${e.location}`,
      details: e.responsibilities,
      // Recent roles are open for quick scanning; older ones stay compact.
      expanded: i < 2,
    })),
  },
]

const learning: TimelineGroup[] = [
  {
    title: education.title,
    items: education.items.map((e) => ({
      date: e.duration,
      title: e.degree,
      subtitle: e.college,
    })),
  },
  {
    title: certifications.title,
    items: certifications.items.map((e) => ({
      date: e.duration,
      title: e.degree,
      subtitle: e.college,
    })),
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 py-24 xl:py-32"
    >
      <div className="container mx-auto">
        <SectionHeading
          id="experience"
          index="03"
          eyebrow="Experience"
          lead={`${experienceLabel()} of professional frontend work. Before that, seven years at HRD Pte Ltd in CAD quality checking and full-stack development.`}
        >
          Where I&apos;ve <span className="text-accent-text">worked</span>
        </SectionHeading>
        <Timeline groups={career} headingLevel={3} />
        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
          {learning.map((group) => (
            <Timeline key={group.title} groups={[group]} headingLevel={3} />
          ))}
        </div>
      </div>
    </section>
  )
}
