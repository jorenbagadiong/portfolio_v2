import Link from "next/link"

import Social from "@/components/Social"

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} Joren D. Bagadiong. Designed and built by
          me with Next.js, Motion and a bit of Three.js.
        </p>
        <div className="flex items-center gap-6">
          <Social
            containerStyles="flex gap-4"
            iconStyles="text-lg text-muted transition-colors hover:text-accent-text"
          />
          <Link
            href="/#home"
            className="transition-colors hover:text-accent-text"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  )
}
