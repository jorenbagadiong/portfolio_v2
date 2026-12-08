import { expect, test } from "./fixtures"

function yearsSinceOct2020(now = new Date()) {
  let y = now.getFullYear() - 2020
  if (now.getMonth() < 9) y--
  return y
}

test("CV download is above the fold", async ({ page }) => {
  await page.goto("/")
  const cv = page.getByRole("link", { name: /download cv/i })
  await expect(cv).toBeVisible()
  const box = await cv.boundingBox()
  const viewport = page.viewportSize()
  expect(box).not.toBeNull()
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height)
  await expect(cv).toHaveAttribute("href", /JorenBagadiongResumeMail\.pdf$/)
})

test("heading names Joren", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Joren D. Bagadiong"
  )
})

test("featured work lists Pickleball Mania, SpendWise, MotionLab, PokeLab", async ({
  page,
}) => {
  await page.goto("/")
  const section = page.getByRole("region", { name: "Featured projects" })
  await section.scrollIntoViewIfNeeded()
  await expect(section.getByRole("heading", { level: 3 })).toHaveText([
    "Pickleball Mania",
    "SpendWise",
    "MotionLab",
    "PokeLab",
  ])
  await expect(
    section.getByRole("link", { name: "Case study: MotionLab" })
  ).toHaveAttribute("href", "/projects/motionlab")
  for (const img of await section.getByRole("img").all())
    expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(10)
})

test("earlier work is a list with no thumbnails", async ({ page }) => {
  await page.goto("/")
  const earlier = page.getByRole("region", { name: "Earlier work" })
  for (const name of [
    "CryptoWeb App",
    "Pet Grooming",
    "CryptoList",
    "Portfolio v1",
  ])
    await expect(
      earlier.getByRole("heading", { level: 4, name, exact: true })
    ).toBeAttached()
  await expect(earlier.getByRole("img")).toHaveCount(0)
})

test("portrait has alt text", async ({ page }) => {
  await page.goto("/")
  await expect(
    page.getByRole("img", { name: "Portrait of Joren Bagadiong" })
  ).toHaveCount(1)
})

test("experience badge is computed from October 2020", async ({ page }) => {
  await page.goto("/")
  const label = `${yearsSinceOct2020()}+ years`
  await expect(
    page.locator("#home").getByText(label, { exact: true })
  ).toBeVisible()
  await expect(page.getByText("5+ years", { exact: true })).toHaveCount(0)
})
