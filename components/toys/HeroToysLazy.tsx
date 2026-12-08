"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

import { hasWebGL } from "@/lib/webgl"
import { useIntroDone } from "@/lib/hooks/useIntroDone"

const HeroToys = dynamic(() => import("./HeroToys"), { ssr: false })

/**
 * Wraps the portrait with the toy ring and a small boop counter. Without
 * WebGL the portrait simply shows on its own.
 */
export function PlayfulPortrait({ children }: { children: React.ReactNode }) {
  const [webgl, setWebgl] = useState(false)
  const [boops, setBoops] = useState(0)
  // Mount once the intro has faded, so building the scene never stalls it.
  const introDone = useIntroDone()
  useEffect(() => {
    if (!introDone) return
    const t = window.setTimeout(() => setWebgl(hasWebGL()), 400)
    return () => window.clearTimeout(t)
  }, [introDone])
  return (
    <div className="relative">
      {children}
      {webgl && <HeroToys onBoop={() => setBoops((b) => b + 1)} />}
      {webgl && (
        <p className="pointer-events-none absolute -bottom-16 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-mono text-xs text-muted sm:block">
          {boops === 0
            ? "psst, poke the shapes (or drag them)"
            : `${boops} boop${boops === 1 ? "" : "s"} and counting`}
        </p>
      )}
    </div>
  )
}
