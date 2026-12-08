// Renders docs/resume/resume.html to the downloadable CV with Playwright's Chromium.
import { chromium } from "@playwright/test"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.resolve(
  here,
  "../../public/assets/files/JorenBagadiongResumeMail.pdf"
)
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(pathToFileURL(path.join(here, "resume.html")).href)
await page.pdf({
  path: out,
  format: "A4",
  preferCSSPageSize: true,
  printBackground: true,
})
await browser.close()
console.log("Wrote", out)
