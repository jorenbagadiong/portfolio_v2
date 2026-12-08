"use client"

import { useEffect, useState } from "react"

import Logo from "@/components/Logo"
import Nav, { useCurrentSection } from "@/components/Nav"
import ThemeToggle from "@/components/ThemeToggle"
import MobileNav from "@/components/MobileNav"
import { HireMeButton } from "@/components/site/HireMeButton"

/** Sticky header that gains a frosted background once the page scrolls. */
const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const current = useCurrentSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-30 text-text transition-[background-color,box-shadow,padding] duration-300 ${
        scrolled
          ? "bg-bg/75 py-4 shadow-[0_1px_0_var(--border)] backdrop-blur-lg"
          : "py-6 xl:py-8"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <Logo />
        <div className="hidden xl:flex gap-6 items-center">
          <Nav />
          <ThemeToggle />
          {current !== "contact" && <HireMeButton />}
        </div>
        <div className="xl:hidden flex items-center gap-3">
          {current !== "contact" && <HireMeButton />}
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header
