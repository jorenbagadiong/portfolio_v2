import { expect, test } from "./fixtures"

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" })

  test("stats show their final numbers without counting", async ({ page }) => {
    await page.goto("/")
    const stat = page.locator("#about li span.text-accent-text").first()
    await expect(stat).toHaveText(/^\d+\+$/)
    const before = await stat.textContent()
    await stat.scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await expect(stat).toHaveText(before!)
  })
})

test("social links have accessible names, GitHub first", async ({ page }) => {
  await page.goto("/")
  const names = ["GitHub profile", "LinkedIn profile", "Telegram"]
  const links = page
    .locator("#home")
    .getByRole("link", { name: new RegExp(names.join("|")) })
  await expect(links).toHaveCount(3)
  for (const [i, name] of names.entries())
    await expect(links.nth(i)).toHaveAccessibleName(name)
  await expect(
    page.getByRole("link", { name: /facebook|messenger/i })
  ).toHaveCount(0)
})

test("hero buttons are single tab stops", async ({ page }) => {
  await page.goto("/")
  const cv = page.getByRole("link", { name: /download cv/i })
  await expect(cv).toHaveCount(1)
  await expect(page.locator("main a button, main button a")).toHaveCount(0)
})
