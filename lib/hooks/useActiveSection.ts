"use client"

import { useSyncExternalStore } from "react"

import { sectionStore } from "@/lib/section-store"

const subscribe = (onChange: () => void) => sectionStore.subscribe(onChange)

/** The id of the home section in view ("home" on the server and elsewhere). */
export function useActiveSection(): string {
  return useSyncExternalStore(subscribe, sectionStore.get, () => "home")
}
