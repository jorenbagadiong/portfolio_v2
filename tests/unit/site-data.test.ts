import { expect, test } from "vitest"
import {
  navLinks,
  projects,
  getProjectBySlug,
  listedProjects,
  mainProjects,
  earlierProjects,
  yearsOfExperience,
  experienceLabel,
} from "@/lib/site-data"

test("nav links are the one-page sections, as anchors", () => {
  expect(navLinks.map((l) => l.id)).toEqual([
    "home",
    "about",
    "work",
    "experience",
    "skills",
    "contact",
  ])
  navLinks.forEach((l) => expect(l.path).toBe(`/#${l.id}`))
})

test.each([
  [new Date(2026, 8, 30), 5],
  [new Date(2026, 9, 1), 6],
  [new Date(2026, 11, 8), 6],
  [new Date(2027, 9, 1), 7],
])("years of experience on %s is %i", (now, years) => {
  expect(yearsOfExperience(now)).toBe(years)
  expect(experienceLabel(now)).toBe(`${years}+ years`)
})
test("project slugs are unique kebab-case", () => {
  const slugs = projects.map((p) => p.slug)
  expect(new Set(slugs).size).toBe(slugs.length)
  slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/))
})
test("getProjectBySlug finds and misses", () => {
  expect(getProjectBySlug("cryptoweb-app")?.title).toBe("CryptoWeb App")
  expect(getProjectBySlug("nope")).toBeUndefined()
})
test("Pickleball Mania, SpendWise, MotionLab, PokeLab lead; practice projects are earlier work", () => {
  expect(mainProjects.map((p) => p.slug)).toEqual([
    "pickleball-mania",
    "spendwise",
    "motionlab",
    "pokelab",
  ])
  expect(earlierProjects.map((p) => p.slug)).toEqual([
    "cryptoweb-app",
    "pet-grooming",
    "cryptolist",
    "portfolio-v1",
  ])
})
test("drafts are never listed", () => {
  expect(listedProjects.some((p) => p.draft)).toBe(false)
})
test("tool names use their official spelling", () => {
  const names = projects.flatMap((p) => p.stack.map((s) => s.name))
  for (const bad of ["Tailwindcss", "React.js", "Emailjs", "MUI"])
    expect(names).not.toContain(bad)
})

test("earlier work has no thumbnails; featured work has alt text", () => {
  earlierProjects.forEach((p) => expect(p.image).toBeUndefined())
  mainProjects.forEach((p) =>
    expect(p.imageAlt?.length ?? 0).toBeGreaterThan(10)
  )
})
