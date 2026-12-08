"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { FiArrowRight } from "react-icons/fi"

import { cn } from "@/lib/utils"

type Props = { className?: string; onClick?: () => void; size?: "sm" | "lg" }

/** Jumps to the contact section from anywhere on the site. */
export function HireMeButton({ className, onClick, size = "sm" }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className="inline-flex"
      whileHover={reduce ? undefined : { scale: 1.04 }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
    >
      <Link
        href="/#contact"
        onClick={onClick}
        className={cn(
          "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text",
          size === "sm"
            ? "h-10 px-5 text-sm"
            : "h-12 px-5 sm:h-[56px] sm:px-8 text-sm uppercase tracking-[2px]",
          className
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <span className="relative">Hire me</span>
        <FiArrowRight
          aria-hidden="true"
          className="relative transition-transform group-hover:translate-x-0.5"
        />
      </Link>
    </motion.span>
  )
}
