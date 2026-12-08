"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useReducedMotion } from "framer-motion"

import { navLinks } from "@/lib/site-data"
import { useActiveSection } from "@/lib/hooks/useActiveSection"
import { isProjectsRoute } from "@/lib/route-label"

/** The section a link should show as current, given the route and scroll. */
export function useCurrentSection(): string | null {
  const pathname = usePathname()
  const active = useActiveSection()
  if (pathname === "/") return active
  if (isProjectsRoute(pathname)) return "work"
  return null
}

const Nav = () => {
  const reduce = useReducedMotion()
  const current = useCurrentSection()
  return (
    <nav aria-label="Sections" className="flex gap-7">
      {navLinks.map((link) => {
        const active = link.id === current
        return (
          <Link
            href={link.path}
            key={link.id}
            aria-current={active ? "location" : undefined}
            className={`${active ? "text-accent-text" : ""} relative text-sm capitalize font-medium hover:text-accent-text transition-colors`}
          >
            {link.name}
            {active && (
              <motion.span
                layoutId="nav-underline"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 400, damping: 32 }
                }
                className="absolute left-0 right-0 -bottom-1 h-0.5 bg-accent"
              />
            )}
          </Link>
        )
      })}
    </nav>
  )
}

export default Nav
