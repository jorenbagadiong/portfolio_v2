import { Reveal } from "@/components/motion/Reveal"

type Props = {
  id: string
  index: string
  eyebrow: string
  children: React.ReactNode
  lead?: string
}

/** Hairline rule, a small "(01) About" label, then a large serif heading. */
export function SectionHeading({ id, index, eyebrow, children, lead }: Props) {
  return (
    <Reveal>
      <div className="mb-14 border-t border-border pt-6">
        <p className="mb-8 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span>{eyebrow}</span>
          <span aria-hidden="true">({index})</span>
        </p>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id={`${id}-heading`}
            className="text-5xl font-medium leading-[0.95] text-text sm:text-6xl lg:col-span-7 xl:text-7xl"
          >
            {children}
          </h2>
          {lead && (
            <p className="max-w-md text-muted leading-relaxed lg:col-span-5 lg:justify-self-end">
              {lead}
            </p>
          )}
        </div>
      </div>
    </Reveal>
  )
}
