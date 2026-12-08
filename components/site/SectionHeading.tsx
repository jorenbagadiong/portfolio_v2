import { Reveal } from "@/components/motion/Reveal"

type Props = {
  id: string
  index: string
  eyebrow: string
  children: React.ReactNode
  lead?: string
}

/** "01 / About" label, a large heading and an optional lead paragraph. */
export function SectionHeading({ id, index, eyebrow, children, lead }: Props) {
  return (
    <Reveal>
      <div className="mb-12 flex max-w-3xl flex-col gap-4">
        <p className="flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-accent-text">
          <span aria-hidden="true">{index}</span>
          <span aria-hidden="true" className="h-px w-10 bg-accent" />
          {eyebrow}
        </p>
        <h2
          id={`${id}-heading`}
          className="text-4xl font-bold leading-[1.1] text-text sm:text-5xl xl:text-6xl"
        >
          {children}
        </h2>
        {lead && <p className="max-w-2xl text-muted leading-relaxed">{lead}</p>}
      </div>
    </Reveal>
  )
}
