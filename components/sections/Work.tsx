import Image from "next/image"
import Link from "next/link"
import { BsArrowUpRight, BsGithub } from "react-icons/bs"

import { Parallax } from "@/components/motion/Parallax"
import { Reveal } from "@/components/motion/Reveal"
import { Tilt } from "@/components/motion/Tilt"
import { SectionHeading } from "@/components/site/SectionHeading"
import { earlierProjects, mainProjects, type Project } from "@/lib/site-data"

const linkClass =
  "inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Live demo
          <span className="sr-only"> of {project.title}</span>
          <BsArrowUpRight aria-hidden />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <BsGithub aria-hidden /> GitHub
          <span className="sr-only"> repository for {project.title}</span>
        </a>
      )}
    </>
  )
}

function Showcase({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div>
          <Tilt max={4}>
            <Link
              href={`/projects/${project.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="group block overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_30px_80px_-40px_rgb(var(--accent)/0.45)] transition-colors hover:border-accent"
            >
              <Parallax
                distance={40}
                className="relative aspect-[16/10] overflow-hidden"
              >
                <div className="relative h-[115%] w-full -translate-y-[6%]">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 960px) 58vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
              </Parallax>
            </Link>
          </Tilt>
        </div>
      </Reveal>
      <Reveal
        delay={0.1}
        className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}
      >
        <div className="flex flex-col gap-4">
          <span className="font-mono text-6xl font-bold leading-none text-transparent text-outline opacity-60">
            {project.num}
          </span>
          <h3 className="text-3xl font-bold leading-tight text-text xl:text-4xl">
            {project.title}
          </h3>
          <p className="text-muted leading-relaxed">{project.pitch}</p>
          <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li
                key={s.name}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted"
              >
                {s.name}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Case study: ${project.title}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
            >
              Case study
            </Link>
            <ProjectLinks project={project} />
          </div>
        </div>
      </Reveal>
    </article>
  )
}

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-24 py-24 xl:py-32"
    >
      <div className="container mx-auto">
        <SectionHeading
          id="work"
          index="02"
          eyebrow="Work"
          lead="Side projects I designed, built and shipped myself. All three are live, so go click around."
        >
          Stuff I&apos;ve <span className="text-accent-text">built</span>
        </SectionHeading>

        <div
          role="region"
          aria-label="Featured projects"
          className="flex flex-col gap-24 xl:gap-32"
        >
          {mainProjects.map((project, i) => (
            <Showcase key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>

        <section aria-labelledby="earlier-work" className="mt-28">
          <Reveal>
            <h3 id="earlier-work" className="mb-2 text-2xl font-bold">
              Earlier work
            </h3>
            <p className="mb-8 text-sm text-muted">
              Practice projects from when I was learning React and Next.js.
              Still online, still a little rough.
            </p>
          </Reveal>
          <ul className="border-t border-border">
            {earlierProjects.map((project, i) => (
              <Reveal as="li" key={project.slug} delay={i * 0.05}>
                <div className="group grid grid-cols-1 gap-3 border-b border-border py-6 transition-colors sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-center">
                  <span className="font-mono text-sm text-accent-text">
                    {project.num}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-lg font-bold text-text transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-text">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h4>
                    <p className="text-sm text-muted">{project.pitch}</p>
                    <p className="text-xs text-muted">
                      {project.stack.map((s) => s.name).join(" · ")}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}
