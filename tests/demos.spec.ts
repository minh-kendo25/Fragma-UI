import { expect, test } from "@playwright/test"
import { readFileSync } from "node:fs"
import {
  demoLabels,
  demoLanguages,
  demoSource,
  headlineDemos,
  shuffleDemos,
  type DemoLocale,
} from "../src/demoLanguages"
import { addFontRules, selectFont } from "../src/fonts.mjs"

test("each featured demo exports a standalone set of labels and a matching lang", () => {
  const demos = shuffleDemos()
  const locales = Object.keys(demoLanguages) as DemoLocale[]
  const selected = Array.from(headlineDemos, (id) => demos[id])
  expect(new Set(selected).size).toBe(headlineDemos.size)
  for (const lang of locales) {
    const count = Object.values(demos).filter((current) => current === lang).length
    const average = Object.keys(demos).length / locales.length
    expect(count).toBeGreaterThanOrEqual(Math.floor(average))
    expect(count).toBeLessThanOrEqual(Math.ceil(average))
  }
  for (const id of Object.keys(demos)) {
    const raw = readFileSync("src/pieces/" + id + ".tsx", "utf8")
    const source = addFontRules(raw, id)
    const keys = [
      ...new Set(Array.from(raw.matchAll(/labels\.(\w+)/g), (match) => match[1])),
    ].sort()
    expect(keys.length).toBeGreaterThan(0)
    for (const lang of locales) {
      const translated = demoSource(source, id, lang)
      const code = selectFont(translated, id, "auto", lang)
      expect(code).toContain('lang="' + lang + '"')
      expect(code).not.toContain("@fontsource-variable/")
      if (lang === "en") {
        expect(translated).toBe(source)
      } else {
        const labels = demoLabels(id, lang)!
        expect(Object.keys(labels).sort(), id).toEqual(keys)
        expect(code).toContain(JSON.stringify(labels, null, 2))
        expect(selectFont(translated, id, lang, lang).match(/ lang="/g)).toHaveLength(1)
      }
    }
  }
})

test("card, preview and React export keep one language until the visitor changes it", async ({
  page,
}) => {
  await page.goto("/?part=loading")
  const card = page.locator('[data-piece="JellyBeads"]')
  const picker = card.locator(".demoBadge select")
  await card.scrollIntoViewIfNeeded()
  const initial = await picker.inputValue()
  await expect(card.locator(".demo")).toHaveAttribute("lang", initial)
  await card.locator(".title").click()
  const dialog = page.locator("dialog[open]")
  const language = dialog.getByLabel("Demo language", { exact: true })
  await expect(language).toHaveValue(initial)
  await language.selectOption("ja")
  await expect(dialog.getByRole("status")).toHaveText("色を混ぜています")
  await dialog.locator(".tools button").nth(1).click()
  const source = dialog.locator("pre")
  await expect(source).toContainText("色を混ぜています")
  await expect(source).toContainText('lang="ja"')
  await expect(source).not.toContainText("Mixing colors")
  await dialog.getByLabel("Export font").selectOption("vi")
  await expect(language).toHaveValue("vi")
  await expect(source).toContainText("Đang pha màu")
  await expect(source).toContainText("@fontsource-variable/inter")
  await dialog.getByLabel("Close", { exact: true }).click()
  await expect(picker).toHaveValue("vi")
  await expect(card.getByRole("status")).toHaveText("Đang pha màu")
  await picker.selectOption("en")
  await expect(card.getByRole("status")).toHaveText("Mixing colors")
})

test("bigtype opens the three lettering demos and keeps the translated artwork in sync", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto("/?q=bigtype")
  const cards = page.locator("article[data-piece]")
  await expect(cards).toHaveCount(3)
  const card = (id: string) => page.locator('[data-piece="' + id + '"]')
  const pick = async (id: string, locale: string) => {
    await card(id).scrollIntoViewIfNeeded()
    await card(id).locator(".demoBadge select").selectOption(locale)
  }
  await pick("MercuryType", "ko")
  await expect(card("MercuryType").locator(".fallback")).toHaveText("흐름")
  await expect(card("MercuryType").locator(".fg-surface")).toHaveAccessibleName(
    "잉크 색 반전 · 흐름",
  )
  await pick("ArchiveLens", "vi")
  const proof = card("ArchiveLens").locator(".sheet strong")
  await expect(proof).toHaveText(["Mộng", "Mộng"])
  await card("ArchiveLens").getByLabel("Đổi kiểu chữ").click()
  await expect(proof).toHaveText(["Mộng", "Mộng"])
  await pick("IndexHeader", "ja")
  const header = card("IndexHeader")
  await expect(header.locator(".demo strong")).toHaveText("物語")
  await header.getByLabel("目次").click()
  await header.getByText("空間", { exact: true }).click()
  await expect(header.locator(".demo strong")).toHaveText("空間")
  await pick("IndexHeader", "vi")
  await expect(header.locator(".demo strong")).toHaveText("Không gian")
  await expect
    .poll(() =>
      header
        .locator(".demo strong")
        .evaluate(
          (el) =>
            el.getBoundingClientRect().right <= el.parentElement!.getBoundingClientRect().right + 1,
        ),
    )
    .toBe(true)
  await page.getByRole("button", { name: "Clear", exact: true }).click()
  await expect(page.locator(".search input")).toHaveValue("")
  expect(new URL(page.url()).searchParams.has("q")).toBe(false)
})
