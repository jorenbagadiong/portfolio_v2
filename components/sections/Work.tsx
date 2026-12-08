import Image from "next/image"
import Link from "next/link"
import { BsArrowUpRight, BsGithub } from "react-icons/bs"

import { Parallax } from "@/components/motion/Parallax"
import { Reveal } from "@/components/motion/Reveal"
import { SectionHeading } from "@/components/site/SectionHeading"
import { earlierProjects, mainProjects, type Project } from "@/lib/site-data"

const linkClass =
  "inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-text transition-colors hover:border-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"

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

function Showcase({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-4">
        <div className="flex h-full flex-col gap-4 lg:sticky lg:top-28">
          <span className="text-sm text-muted">{project.num}</span>
          <h3 className="font-display text-4xl font-medium leading-none text-text xl:text-5xl">
            {project.title}
          </h3>
          <p className="leading-relaxed text-muted">{project.pitch}</p>
          <p className="text-sm text-muted">
            {project.stack.map((s) => s.name).join(" · ")}
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Case study: ${project.title}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
            >
              Case study
            </Link>
            <ProjectLinks project={project} />
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-8">
        <Link
          href={`/projects/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="group block overflow-hidden rounded-2xl border border-border bg-black/5 transition-colors hover:border-accent"
        >
          <Parallax
            distance={60}
            className="relative aspect-[16/10] overflow-hidden"
          >
            <div className="relative h-[115%] w-full -translate-y-[6%]">
              {project.image && (
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 960px) 66vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              )}
            </div>
          </Parallax>
        </Link>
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
          eyebrow="Selected work"
          lead="Side projects I designed and built myself, from a multiplayer 3D game to a finance tracker. Most are live, so go click around."
        >
          Things I&apos;ve <span className="text-accent-text">built</span>
        </SectionHeading>

        <div
          role="region"
          aria-label="Featured projects"
          className="flex flex-col gap-20 xl:gap-28"
        >
          {mainProjects.map((project) => (
            <Showcase key={project.slug} project={project} />
          ))}
        </div>

        <section aria-labelledby="earlier-work" className="mt-28">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <h3
                id="earlier-work"
                className="font-display text-3xl font-medium"
              >
                Earlier work
              </h3>
              <p className="text-sm text-muted">
                Practice projects from when I was learning React and Next.js.
              </p>
            </div>
          </Reveal>
          <ul className="border-t border-border">
            {earlierProjects.map((project, i) => (
              <Reveal as="li" key={project.slug} delay={i * 0.05}>
                <div className="group grid grid-cols-1 gap-3 border-b border-border py-6 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-center">
                  <span className="text-sm text-muted">{project.num}</span>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-lg font-medium text-text transition-colors group-hover:text-accent-text">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h4>
                    <p className="text-sm text-muted">{project.pitch}</p>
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
