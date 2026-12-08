"use client"

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DialogTitle } from "@radix-ui/react-dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { CiMenuFries } from "react-icons/ci"

import { navLinks } from "@/lib/site-data"
import ThemeToggle from "@/components/ThemeToggle"
import Logo from "@/components/Logo"
import { useCurrentSection } from "@/components/Nav"
import { HireMeButton } from "@/components/site/HireMeButton"

const MobileNav = () => {
  const pathname = usePathname()
  const current = useCurrentSection()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    setOpen(false)
  }, [pathname])
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="flex justify-center items-center"
      >
        <CiMenuFries className="text-[32px] text-accent-text" />
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <DialogTitle>
          <VisuallyHidden>Menu</VisuallyHidden>
        </DialogTitle>
        <div className="my-20 text-center text-2xl">
          <Logo />
        </div>
        <nav
          aria-label="Sections"
          className="flex flex-col justify-center items-center gap-4"
        >
          {navLinks.map((link) => {
            const active = link.id === current
            return (
              <Link
                href={link.path}
                key={link.id}
                onClick={() => setOpen(false)}
                aria-current={active ? "location" : undefined}
                className={`${active ? "text-accent-text border-b-2 border-accent" : ""} text-lg capitalize hover:text-accent-text transition-all`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>
        <div className="mt-8 flex flex-col justify-center items-center gap-6">
          {current !== "contact" && (
            <HireMeButton onClick={() => setOpen(false)} />
          )}
          <ThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileNav
