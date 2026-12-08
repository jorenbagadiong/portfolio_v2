import { expect, test, vi } from "vitest"
import { sectionStore } from "@/lib/section-store"

test("notifies on change only", () => {
  const fn = vi.fn()
  const off = sectionStore.subscribe(fn)
  sectionStore.set("about")
  sectionStore.set("about")
  sectionStore.set("work")
  expect(fn.mock.calls).toEqual([["about"], ["work"]])
  expect(sectionStore.get()).toBe("work")
  off()
  sectionStore.set("home")
  expect(fn).toHaveBeenCalledTimes(2)
})
