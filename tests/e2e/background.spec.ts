import { expect, test } from "./fixtures"

const routes = ["/", "/projects/spendwise"]

function collectErrors(page: import("@playwright/test").Page) {
  const errors: string[] = []
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text())
  })
  page.on("pageerror", (err) => errors.push(err.message))
  return errors
}

test("no console errors on any route", async ({ page }) => {
  const errors = collectErrors(page)
  for (const route of routes) {
    await page.goto(route)
    await page.waitForTimeout(500)
  }
  expect(errors).toEqual([])
})

test("no 3D canvas on the page", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading").first()).toBeVisible()
  await expect(page.locator("canvas")).toHaveCount(0)
})

test("reduced motion renders without errors", async ({ page }) => {
  const errors = collectErrors(page)
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const route of routes) {
    await page.goto(route)
    await page.waitForTimeout(500)
  }
  expect(errors).toEqual([])
})

test("hero is visible with JavaScript disabled", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto("/")
  await expect(
    page.getByRole("heading", { name: "Joren D. Bagadiong" })
  ).toBeVisible()
  const opacity = await page
    .getByRole("heading", { name: "Joren D. Bagadiong" })
    .evaluate((el) => {
      let product = 1
      for (let node: Element | null = el; node; node = node.parentElement) {
        product *= parseFloat(getComputedStyle(node).opacity)
      }
      return product
    })
  expect(opacity).toBe(1)
  await context.close()
})
