import { expect, test } from "./fixtures"

test("about: intro, stats and core strengths", async ({ page }) => {
  await page.goto("/")
  const about = page.locator("#about")
  await expect(about.getByRole("heading", { level: 2 })).toHaveCount(1)
  await expect(
    about.getByRole("heading", { name: "Core Strengths", level: 3 })
  ).toBeAttached()
  for (const s of [
    "Reusable Components",
    "Business Application Development",
    "Collaboration & Problem Solving",
  ])
    await expect(
      about.getByRole("heading", { name: s, exact: true })
    ).toHaveCount(1)
  await expect(about.getByText("years writing frontend")).toBeAttached()
})

test("timeline shows all experience entries", async ({ page }) => {
  await page.goto("/")
  const exp = page.locator("#experience")
  await exp.scrollIntoViewIfNeeded()
  await expect(exp.getByText("TDH International Inc")).toBeVisible()
  await exp.getByText("MadTech Geek").scrollIntoViewIfNeeded()
  await expect(exp.getByText("MadTech Geek")).toBeVisible()
})

test("recent roles show responsibilities without a toggle", async ({
  page,
}) => {
  await page.goto("/")
  await expect(
    page.getByText("Develop and maintain frontend features across six")
  ).toBeAttached()
  await expect(
    page.getByText("Developed client-facing web applications and enhanced")
  ).toBeAttached()
  await expect(page.locator("main button[aria-controls]")).toHaveCount(2)
  await expect(
    page.getByRole("button", {
      name: "Show responsibilities for Frontend Web Developer at OLE Elite Software Philippines Inc. · Rosario, Cavite",
    })
  ).toHaveCount(1)
})

test("responsibilities toggle", async ({ page }) => {
  await page.goto("/")
  const toggle = page.locator("main button[aria-controls]").first()
  await toggle.scrollIntoViewIfNeeded()
  await expect(toggle).toHaveAttribute("aria-expanded", "false")
  await toggle.click()
  await expect(toggle).toHaveAttribute("aria-expanded", "true")
  const text = page.getByText(
    "Built and maintained client-facing web applications"
  )
  await expect(text).toBeVisible()
  await toggle.focus()
  await page.keyboard.press("Enter")
  await expect(text).toBeHidden()
})

test("skills are a grouped list, no percentages", async ({ page }) => {
  await page.goto("/")
  const skills = page.locator("#skills")
  for (const group of [
    "Frontend",
    "State & API",
    "UI & Components",
    "Testing",
    "Engineering & Tools",
    "AI-Assisted Development",
  ])
    await expect(
      skills.getByRole("heading", { name: group, exact: true })
    ).toHaveCount(1)
  await expect(
    skills.getByRole("listitem").filter({ hasText: /^Tailwind CSS$/ })
  ).toHaveCount(1)
  await expect(page.getByText(/\d+%/)).toHaveCount(0)
})

test("case study page renders and links back to work", async ({ page }) => {
  await page.goto("/projects/cryptolist")
  await expect(page.getByRole("heading", { name: "CryptoList" })).toBeVisible()
  await expect(
    page.locator("main").getByRole("link", { name: /github/i })
  ).toHaveAttribute("href", /github\.com\/jorenbagadiong\/CryptoList/)
  await page.getByRole("link", { name: /all work/i }).click()
  await expect(page).toHaveURL(/\/#work$/)
})

test("unknown slug 404s", async ({ page }) => {
  const res = await page.goto("/projects/nope")
  expect(res?.status()).toBe(404)
})
