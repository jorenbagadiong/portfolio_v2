import Link from "next/link"

const Logo = () => (
  <Link href="/" aria-label="Home" className="group inline-flex items-baseline">
    <span
      aria-hidden="true"
      className="font-display text-2xl font-bold leading-none tracking-tight"
    >
      joren
      <span className="text-accent transition-transform group-hover:translate-x-0.5">
        .
      </span>
    </span>
  </Link>
)

export default Logo
