import { expect, test } from "./fixtures"
import type { Page } from "@playwright/test"

const wipe = (page: Page) => page.locator("[data-stair-transition]")

const openCaseStudy = (page: Page) =>
  page.getByRole("link", { name: "Case study: SpendWise" }).click()

test("no wipe on first load", async ({ page }) => {
  await page.goto("/")
  await page.waitForTimeout(300)
  await expect(wipe(page)).toHaveCount(0)
  await page.goto("/projects/spendwise")
  await page.waitForTimeout(300)
  await expect(wipe(page)).toHaveCount(0)
})

test("wipe plays opening a case study", async ({ page }) => {
  await page.goto("/")
  await openCaseStudy(page)
  await expect(wipe(page)).toBeAttached()
  await expect(wipe(page)).toContainText("Work")
  await expect(page).toHaveURL(/\/projects\/spendwise$/)
  await expect(wipe(page)).toHaveCount(0, { timeout: 1500 })
})

test("section links on the home page do not wipe", async ({
  page,
  isMobile,
}) => {
  await page.goto("/")
  if (isMobile) await page.getByRole("button", { name: /open menu/i }).click()
  await page
    .getByRole("link", { name: /^skills$/i })
    .first()
    .click()
  await expect(page).toHaveURL(/\/#skills$/)
  await page.waitForTimeout(300)
  await expect(wipe(page)).toHaveCount(0)
})

test("reduced motion: no wipe", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await openCaseStudy(page)
  await expect(page).toHaveURL(/\/projects\/spendwise$/)
  await page.waitForTimeout(300)
  await expect(wipe(page)).toHaveCount(0)
})
