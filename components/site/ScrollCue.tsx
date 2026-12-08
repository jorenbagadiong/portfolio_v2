import Link from "next/link"

/** "Scroll" hint at the bottom of the hero, with a line that runs down. */
export function ScrollCue() {
  return (
    <Link
      href="/#about"
      aria-label="Scroll to About"
      className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted transition-colors hover:text-accent-text md:flex"
    >
      <span aria-hidden="true">Scroll</span>
      <span
        aria-hidden="true"
        className="relative h-10 w-px overflow-hidden bg-border"
      >
        <span className="absolute inset-x-0 top-0 h-1/2 bg-accent motion-safe:animate-[scroll-cue_1.8s_ease-in-out_infinite]" />
      </span>
    </Link>
  )
}
