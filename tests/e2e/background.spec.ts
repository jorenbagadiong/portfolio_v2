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

test("hero toys mount beside the portrait, hidden from a11y", async ({
  page,
}) => {
  await page.goto("/")
  const toys = page.locator("#home [data-hero-toys]")
  await expect(toys.locator("canvas")).toBeAttached()
  await expect(toys).toHaveAttribute("aria-hidden", "true")
  await expect(page.locator("canvas")).toHaveCount(1)
})

test("without WebGL the portrait shows on its own", async ({ page }) => {
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...rest: unknown[]
    ) {
      if (type === "webgl" || type === "webgl2") return null
      return (orig as (...a: unknown[]) => unknown).call(this, type, ...rest)
    } as typeof orig
  })
  await page.goto("/")
  await expect(
    page.getByRole("img", { name: "Portrait of Joren Bagadiong" })
  ).toBeVisible()
  await page.waitForTimeout(500)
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
