import { tossLetter } from "../src/letterFlight"
import { test, expect } from "@playwright/test"
import { chooseSiteLanguage } from "./visit"
import { demoLanguages } from "../src/demoLanguages"
import { description } from "../src/descriptions"
import { translator, type Language } from "../src/siteText"
import registry from "../src/registry.json" with { type: "json" }
import taxonomy from "../src/taxonomy.json" with { type: "json" }

const languages = Object.keys(demoLanguages) as Language[]
test("all languages cover filters and component descriptions", () => {
  for (const lang of languages) {
    for (const group of Object.values(taxonomy)) {
      for (const label of Object.values(group)) expect(label[lang]?.trim()).toBeTruthy()
    }
    for (const piece of registry) {
      const text = description(piece, lang)
      expect(text.trim(), piece.id + " " + lang).toBeTruthy()
      if (lang !== "en") expect(text).not.toBe(piece.behavior)
    }
  }
})

test("keyboard navigation, flight and saved site language", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/guide/")
  const trigger = page.locator(".localeTrigger")
  await trigger.click()
  await expect(page.locator("[data-site-lang=en]")).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
  await trigger.press("Enter")
  await expect(page.locator("[data-site-lang=en]")).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page.locator(".localeFlight")).toHaveText("日本語")
  await expect(page.locator(".readingPage h1")).toHaveText("使い方")
  await expect(page.locator(".localeFlight")).toHaveCount(0)
  await page.reload()
  await expect(page.locator("html")).toHaveAttribute("lang", "ja")
  await expect(page.locator(".readingPage h1")).toHaveText("使い方")
})
test("switching the site keeps the search and demo preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto("/")
  const input = page.locator(".search input")
  await input.fill("Mercury Type")
  const card = page.locator('[data-piece="MercuryType"]')
  const picker = card.locator(".demoBadge select")
  await picker.selectOption("ko")
  for (const lang of languages.slice(1).concat("en")) {
    await chooseSiteLanguage(page, lang)
    await expect(input).toHaveValue("Mercury Type")
    await expect(input).toHaveAttribute("placeholder", translator(lang)("Search components…"))
    await expect(picker).toHaveValue("ko")
    await expect(page.locator(".siteFoot")).toContainText(translator(lang)("Getting started"))
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  }
})

test("letters spin on different axes, fall and settle before the zoom", () => {
  for (const count of [2, 3, 4]) {
    for (let i = 0; i < count; i++) {
      const { frames, delay, duration } = tossLetter(i, count, 0, 390, 780)
      expect(delay + duration).toBeLessThan(875)
      const axis = ["X", "Z", "Y"][i % 3]
      expect(frames[0].transform).toMatch(new RegExp("rotate" + axis + "\\(-?360deg\\)"))
      expect(frames.at(-1)?.transform).toBe("none")
      const y = frames
        .slice(0, 33)
        .map((f) => Number(String(f.transform).split(",")[1].replace("px", "")))
      expect(y[0]).toBeGreaterThan(780)
      expect(Math.min(...y)).toBeLessThan(-80)
      expect(y.at(-1)).toBe(0)
      for (let j = 2; j < y.length; j++)
        expect(y[j] - y[j - 1]).toBeGreaterThan(y[j - 1] - y[j - 2])
    }
  }
})
