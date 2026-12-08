"use client"

import { useId, useState } from "react"
import { Reveal } from "@/components/motion/Reveal"

export type TimelineItem = {
  date: string
  title: string
  subtitle: string
  details?: string[]
  /** Show details openly instead of behind a toggle. */
  expanded?: boolean
}

function Details({ details }: { details: string[] }) {
  return (
    <ul className="flex flex-col gap-2 mt-1">
      {details.map((d) => (
        <li key={d} className="flex items-start gap-3">
          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
          <p className="text-muted">{d}</p>
        </li>
      ))}
    </ul>
  )
}

export type TimelineGroup = { title: string; items: TimelineItem[] }

function Entry({
  item,
  Heading,
}: {
  item: TimelineItem
  Heading: "h3" | "h4"
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const hasDetails = !!item.details?.length

  return (
    <Reveal as="li">
      <div className="grid grid-cols-1 gap-2 border-b border-border py-6 sm:grid-cols-12 sm:gap-6">
        <span className="text-sm text-accent-text sm:col-span-3">
          {item.date}
        </span>
        <div className="flex flex-col gap-1 sm:col-span-9">
          <Heading className="text-xl font-medium text-text">
            {item.title}
          </Heading>
          <p className="text-muted">{item.subtitle}</p>
          {hasDetails && item.expanded && <Details details={item.details!} />}
          {hasDetails && !item.expanded && (
            <>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((o) => !o)}
                className="mt-2 self-start rounded text-sm text-text underline underline-offset-4 decoration-border hover:decoration-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-text"
              >
                {open ? "Hide responsibilities" : "Show responsibilities"}
                <span className="sr-only">
                  {" "}
                  for {item.title} at {item.subtitle}
                </span>
              </button>
              <div id={panelId} className={open ? undefined : "hidden"}>
                <Details details={item.details!} />
              </div>
            </>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export function Timeline({
  groups,
  headingLevel = 2,
}: {
  groups: TimelineGroup[]
  headingLevel?: 2 | 3
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3"
  const ItemHeading = headingLevel === 2 ? "h3" : "h4"
  return (
    <div className="flex flex-col gap-16">
      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-4">
          <Heading className="text-sm text-muted">{group.title}</Heading>
          <ul className="border-t border-border">
            {group.items.map((item) => (
              <Entry
                key={`${item.subtitle}-${item.date}`}
                item={item}
                Heading={ItemHeading}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
