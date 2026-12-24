import { test, expect } from "@playwright/test"
import { chooseSiteLanguage } from "./visit"
import catalog from "../src/registry.json" with { type: "json" }

test("Japanese names preserve the English subtitle, links and search", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await chooseSiteLanguage(page, "ja")
  const titles = page.locator(".cardName .pieceTitleJa")
  await expect(titles.locator('[lang="en"]')).toHaveCount(catalog.length)
  await page.evaluate(() => document.fonts.ready)
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 740 })
    expect(
      await titles.evaluateAll((nodes) =>
        nodes
          .filter(
            (n) =>
              n.scrollWidth > n.clientWidth + 1 || n.getBoundingClientRect().right > innerWidth,
          )
          .map((n) => n.textContent),
      ),
    ).toEqual([])
  }
  const search = page.locator(".search input")
  for (const q of ["snow globe", "すのーどーむ", "ｽﾉｰﾄﾞｰﾑ", "スノードーム"]) {
    await search.fill(q)
    await expect(titles).toHaveCount(1)
    await expect(titles).toContainText("スノードーム")
    await expect(titles.locator('[lang="en"]')).toHaveText("Snow Globe")
  }
  await page.setViewportSize({ width: 1080, height: 800 })
  const card = page.locator('[data-piece="SnowGlobe"]')
  await card.scrollIntoViewIfNeeded()
  await expect(card.locator(".demo button").first()).toBeVisible()
  await card.locator(".title").click()
  await expect(page.locator("dialog .identity .pieceTitleJa")).toContainText("スノードーム")
  await page.keyboard.press("Escape")
  await chooseSiteLanguage(page, "en")
  await expect(card.locator(".title")).toHaveText("Snow Globe")
  await expect(titles).toHaveCount(0)
  await chooseSiteLanguage(page, "ja")
  await page.goto("/components/snow-globe/")
  await expect(page.locator(".pieceLead h1")).toContainText("スノードーム")
  await expect(page.locator('.pieceLead h1 [lang="en"]')).toHaveText("Snow Globe")
  await expect(page.locator(".morePieces .pieceTitleJa")).toHaveCount(3)
})
