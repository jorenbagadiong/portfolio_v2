import { expect, test } from "./fixtures"

test.describe("old page URLs land on their section", () => {
  for (const [from, hash] of [
    ["/about", "#about"],
    ["/profile", "#about"],
    ["/projects", "#work"],
    ["/work", "#work"],
    ["/contact", "#contact"],
  ]) {
    test(`${from} -> /${hash}`, async ({ page }) => {
      await page.goto(from)
      await expect(page).toHaveURL(new RegExp(`/${hash}$`))
      await expect(page.locator(hash)).toBeInViewport()
    })
  }
})

test("every section is on the home page", async ({ page }) => {
  const res = await page.goto("/")
  expect(res?.status()).toBe(200)
  for (const id of ["home", "about", "work", "experience", "skills", "contact"])
    await expect(page.locator(`section#${id}`)).toHaveCount(1)
})

test("nav link scrolls to its section and marks it current", async ({
  page,
  isMobile,
}) => {
  await page.goto("/")
  if (isMobile) await page.getByRole("button", { name: /open menu/i }).click()
  await page
    .getByRole("link", { name: /^experience$/i })
    .first()
    .click()
  await expect(page).toHaveURL(/\/#experience$/)
  await expect(page.locator("#experience-heading")).toBeInViewport()
  if (!isMobile)
    await expect(
      page.locator("header nav a[aria-current='location']")
    ).toHaveText(/experience/i)
})

test("mobile menu closes after tapping a link", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only")
  await page.goto("/")
  await page.getByRole("button", { name: /open menu/i }).click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await dialog.getByRole("link", { name: /^about$/i }).click()
  await expect(page).toHaveURL(/\/#about$/)
  await expect(dialog).toBeHidden()
})

test("Hire me jumps to contact and hides there", async ({ page }) => {
  await page.goto("/")
  const hire = page.locator("header").getByRole("link", { name: /hire me/i })
  await expect(hire.first()).toBeVisible()
  await hire.first().click()
  await expect(page).toHaveURL(/\/#contact$/)
  await expect(page.locator("#contact-heading")).toBeInViewport()
  await expect(hire).toHaveCount(0)
})

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml")
  expect(sitemap.status()).toBe(200)
  const xml = await sitemap.text()
  expect(xml).toContain("https://www.jorenbagadiong.dev/")
  expect(xml).toContain("/projects/spendwise")
  const robots = await request.get("/robots.txt")
  expect(robots.status()).toBe(200)
  expect(await robots.text()).toContain(
    "Sitemap: https://www.jorenbagadiong.dev/sitemap.xml"
  )
})
