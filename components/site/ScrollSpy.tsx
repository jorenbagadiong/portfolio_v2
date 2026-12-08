"use client"

import { useEffect } from "react"

import { navLinks } from "@/lib/site-data"
import { sectionStore } from "@/lib/section-store"

/**
 * Tracks which home section crosses the middle of the viewport and writes it
 * to the section store, which drives the nav highlight.
 */
export function ScrollSpy() {
  useEffect(() => {
    const els = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)
    if (!els.length) return

    const visible = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting)
        // The last section in page order that is crossing the middle band.
        const active = [...els].reverse().find((el) => visible.get(el.id))
        if (active) sectionStore.set(active.id)
      },
      { rootMargin: "-45% 0px -45% 0px" }
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      sectionStore.set("home")
    }
  }, [])
  return null
}
