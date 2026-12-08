"use client"

import { useId, useState } from "react"
import { Reveal } from "@/components/motion/Reveal"
import { ScrollLine } from "@/components/motion/ScrollLine"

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
          <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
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
      <div className="relative pl-8 md:pl-10">
        <span
          aria-hidden="true"
          className="absolute left-0 top-7 h-3 w-3 -translate-x-1/2 rounded-full bg-accent"
        />
        <div className="bg-surface backdrop-blur-md border border-border rounded-xl p-5 xl:p-6 flex flex-col gap-2">
          <span className="text-accent-text text-sm">{item.date}</span>
          <Heading className="text-xl font-bold text-text">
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
                className="self-start text-sm text-accent-text underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-text rounded"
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
    <div className="flex flex-col gap-14">
      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-6">
          <Heading className="text-2xl xl:text-3xl font-bold">
            {group.title}
          </Heading>
          <div className="relative ml-1.5">
            <ScrollLine className="absolute inset-y-0 left-0 text-accent" />
            <ul className="flex flex-col gap-6">
              {group.items.map((item) => (
                <Entry
                  key={`${item.subtitle}-${item.date}`}
                  item={item}
                  Heading={ItemHeading}
                />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  )
}
