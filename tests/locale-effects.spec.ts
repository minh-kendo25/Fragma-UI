import { test, expect } from "@playwright/test"
import { visitPreviews } from "./visit"

test("Language transitions stay inside the demo and respect reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/")
  await page.locator(".search input").fill("rc25")
  await expect(page.locator("article[data-piece]")).toHaveCount(3)
  await visitPreviews(page, "LocaleRush", "RippleLocale")
  const roots = page.locator(".demo .keys")
  await expect(roots).toHaveCount(3)
  for (const root of await roots.all()) {
    await root.getByRole("button", { name: "Tiếng Việt" }).click()
    await root.getByRole("button", { name: "日本語" }).press("Enter")
  }
  await expect(page.locator(".demo .greeting").filter({ hasText: "Xin chào" })).toHaveCount(3)
  await expect(page.locator(".demo .effect")).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const root of await roots.all()) {
    for (const code of ["ja", "ko", "zh-Hans", "zh-Hant", "en"]) {
      await root.locator('button[lang="' + code + '"]').press("Space")
      await expect(root.locator("[aria-pressed=true]")).toHaveAttribute("lang", code)
      await expect(page.locator(".demo .effect")).toHaveCount(0)
    }
  }
})
