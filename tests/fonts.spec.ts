import { test, expect } from "@playwright/test"
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import registry from "../src/registry.json" with { type: "json" }
import { addFontRules, selectFont, type FontLocale } from "../src/fonts.mjs"

const profiles: [FontLocale, string][] = [
  ["vi", "inter"],
  ["ja", "noto-sans-jp"],
  ["ko", "noto-sans-kr"],
  ["zh-Hans", "noto-sans-sc"],
  ["zh-Hant", "noto-sans-tc"],
]

test("all standalone React exports support inherited and explicit languages", () => {
  for (const { id } of registry) {
    const source = addFontRules(readFileSync("src/pieces/" + id + ".tsx", "utf8"), id)
    const root = "fg-" + id.toLowerCase()
    expect(selectFont(source, id, "auto")).not.toContain("@fontsource-variable/")
    expect(source).toContain("." + root + ":lang(zh-TW)")
    for (const [lang, pack] of profiles) {
      const code = selectFont(source, id, lang)
      expect(code).toContain('className="' + root + '" lang="' + lang + '"')
      expect(code).toContain('import "@fontsource-variable/' + pack + '/index.css"')
    }
  }
})

test("CLI prints only the selected font install and rejects unsupported languages", ({}, info) => {
  const dir = info.outputPath("localized")
  const add = (lang: string) =>
    spawnSync(process.execPath, ["cli.mjs", "add", "bare-arc", "--dir", dir, "--font", lang], {
      encoding: "utf8",
    })
  expect(add("unknown").status).toBe(1)
  const result = add("zh-Hant")
  expect(result.status).toBe(0)
  expect(result.stdout).toContain("npm i @fontsource-variable/noto-sans-tc")
  const code = readFileSync(join(dir, "BareArc.tsx"), "utf8")
  expect(code).toContain('lang="zh-Hant"')
  expect(code).not.toContain("noto-sans-sc")
})

test("React font choice updates the preview and resets to a dependency-free export", async ({
  page,
}) => {
  await page.goto("/?part=loading")
  await page.locator('[data-piece="BareArc"] .source').click()
  const dialog = page.locator("dialog[open]")
  const font = dialog.getByLabel("Export font")
  const code = dialog.locator("pre")
  await expect(font).toHaveValue("auto")
  await font.selectOption("ja")
  await expect(code).toContainText('lang="ja"')
  await expect(code).toContainText("@fontsource-variable/noto-sans-jp/index.css")
  await dialog.getByRole("button", { name: "Copy font install command" }).click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("npm i @fontsource-variable/noto-sans-jp")
  await dialog.locator(".tools button").first().click()
  await expect(dialog.locator(".fg-barearc .art")).toHaveCSS("font-family", /Noto Sans JP/)
  await dialog.locator(".tools button").nth(1).click()
  await font.selectOption("auto")
  await expect(code).not.toContainText("@fontsource-variable/")
  await expect(code).not.toContainText('lang="ja"')
})
