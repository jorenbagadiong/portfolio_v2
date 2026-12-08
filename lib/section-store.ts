/**
 * The section currently in view on the one-page home. The scroll spy writes
 * it; the nav reads it.
 */
type Listener = (id: string) => void

const listeners = new Set<Listener>()
let current = "home"

export const sectionStore = {
  get(): string {
    return current
  },
  set(id: string): void {
    if (id === current) return
    current = id
    for (const l of [...listeners]) l(id)
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
