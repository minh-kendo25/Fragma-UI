import { expect, test } from "@playwright/test"
import { readFileSync } from "node:fs"
import {
  demoLabels,
  demoLanguages,
  demoSource,
  shuffleDemos,
  type DemoLocale,
} from "../src/demoLanguages"
import { addFontRules, selectFont } from "../src/fonts.mjs"

test("each featured demo exports a standalone set of labels and a matching lang", () => {
  const demos = shuffleDemos()
  const locales = Object.keys(demoLanguages) as DemoLocale[]
  for (const lang of locales) {
    const count = Object.values(demos).filter((current) => current === lang).length
    expect(count).toBe(2)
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
