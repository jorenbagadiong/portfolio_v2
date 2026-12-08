import { expect, test } from "./fixtures"

test.describe("toggle", () => {
  test.use({ colorScheme: "dark" })

  test("toggle switches and persists", async ({ page, isMobile }) => {
    await page.goto("/")
    const html = page.locator("html")
    await expect(html).toHaveClass(/dark/)
    if (isMobile) {
      await page.getByRole("button", { name: /open menu/i }).click()
    }
    await page.getByRole("button", { name: /switch to light theme/i }).click()
    await expect(html).not.toHaveClass(/dark/)
    await page.reload()
    await expect(html).not.toHaveClass(/dark/)
  })
})

test.describe("default theme", () => {
  test.use({ colorScheme: "light" })
  test("starts dark even when the system is light", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("html")).toHaveClass(/dark/)
  })
})

const readColors = (page: import("@playwright/test").Page) =>
  page.evaluate(() => ({
    bg: getComputedStyle(document.body).backgroundColor,
    accent: getComputedStyle(document.documentElement)
      .getPropertyValue("--accent-text")
      .trim(),
  }))

test.describe("computed colors", () => {
  test("tokens resolve to real colors in each theme", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/")
    const dark = await readColors(page)
    expect(dark.bg).toBe("rgb(11, 11, 16)")
    expect(dark.accent).toBe("167 155 255")

    if (isMobile) await page.getByRole("button", { name: /open menu/i }).click()
    await page.getByRole("button", { name: /switch to light theme/i }).click()
    await expect(page.locator("html")).not.toHaveClass(/dark/)
    const light = await readColors(page)
    expect(light.bg).toBe("rgb(246, 246, 249)")
    expect(light.accent).toBe("84 66 204")
  })
})
