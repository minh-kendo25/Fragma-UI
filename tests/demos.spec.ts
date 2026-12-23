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
  expect(new Set(selected).size).toBe(locales.length)
  expect(headlineDemos.size).toBe(38)
  expect(Object.keys(demos)).toHaveLength(60)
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
  await expect(picker).toHaveValue("auto")
  await card.locator(".title").click()
  const dialog = page.locator("dialog[open]")
  const language = dialog.getByLabel("Demo language", { exact: true })
  const initial = await language.inputValue()
  await expect(card.locator(".demo")).toHaveAttribute("lang", initial)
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

test("bigtype opens the lettering collection and keeps the translated artwork in sync", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto("/?q=bigtype")
  const cards = page.locator("article[data-piece]")
  await expect(cards).toHaveCount(headlineDemos.size)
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

test("headline interactions keep the chosen locale and custom neon text", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto("/?q=bigtype")
  const pick = async (id: string, lang: DemoLocale) => {
    const card = page.locator('[data-piece="' + id + '"]')
    await card.scrollIntoViewIfNeeded()
    await card.locator(".demoBadge select").selectOption(lang)
    return card.locator(".demo")
  }
  const poster = await pick("EchoHero", "vi")
  await expect(poster.locator(".headline")).toHaveText("Âm Vang")
  await poster.getByLabel("Áp phích tiếp").click()
  await expect(poster.locator(".headline")).toHaveText("Phòng Lam")

  const mosaic = await pick("MosaicField", "zh-Hant")
  await expect(mosaic.locator("strong")).toHaveText("山巔")
  await mosaic.getByLabel("下一幅拼圖").click()
  await expect(mosaic.locator("strong")).toHaveText("沙丘")

  const water = await pick("RippleType", "ja")
  await expect(water.locator(".swap")).toHaveText("水面")
  await water.getByLabel("水のポスターを切り替え").click()
  await expect(water.locator(".swap")).toHaveText("静寂")

  const sign = await pick("NeonTrace", "ko")
  await expect(sign.locator("input")).toHaveValue("사이공")
  await sign.locator("input").fill("Huế".normalize("NFD"))
  await pick("NeonTrace", "zh-Hans")
  await expect(sign.locator("i")).toHaveCount(3)
  await expect(sign.locator("[data-lit]")).toHaveText("Huế")
})

test("all automatic cards change together every three seconds, except pinned and edited cards", async ({
  page,
}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "deviceMemory", { value: 4 }))
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") })
  await page.clock.pauseAt(new Date("2026-01-01T00:00:01Z"))
  await page.goto("/?q=bigtype")
  const cards = page.locator("article[data-piece] .demo")
  await expect(cards).toHaveCount(headlineDemos.size)
  const snapshot = () =>
    cards.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("lang")))
  const first = await snapshot()
  await page.clock.fastForward(2999)
  expect(await snapshot()).toEqual(first)
  await page.clock.fastForward(1)
  const second = await snapshot()
  for (const [index, lang] of second.entries()) {
    expect(lang).not.toBe(first[index])
    expect(Object.keys(demoLanguages)).toContain(lang)
  }

  const poster = page.locator('[data-piece="EchoHero"]')
  const badge = poster.locator(".demoBadge select")
  await badge.selectOption("vi")
  const neon = page.locator('[data-piece="NeonTrace"] .demo')
  await neon.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }))
  await page.clock.runFor(100)
  const sign = neon.locator("input")
  const beforeFocus = await sign.inputValue()
  await sign.focus()
  await expect(sign).toHaveValue(beforeFocus)
  await sign.fill("Huế")
  await expect(sign).toHaveValue("Huế")
  const editing = await neon.getAttribute("lang")
  await page.clock.fastForward(3000)
  await expect(neon).toHaveAttribute("lang", editing!)
  await expect(poster.locator(".demo")).toHaveAttribute("lang", "vi")
  await neon.locator("input").blur()
  await badge.selectOption("auto")
  await page.clock.fastForward(3000)
  await expect(poster.locator(".demo")).not.toHaveAttribute("lang", "vi")
  await expect(neon).not.toHaveAttribute("lang", editing!)
  await expect(neon.locator("input")).toHaveValue("Huế")
})

test("automatic language changes lift the lettering gently and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/?q=bigtype")
  const card = page.locator('article[data-piece="EchoHero"]')
  await card.scrollIntoViewIfNeeded()
  const title = card.locator(".headline")
  await expect(title).toBeVisible()
  const duration = () =>
    title.evaluate(
      (element) =>
        element
          .getAnimations()
          .find((a) => a.id === "demo-language-lift")
          ?.effect?.getTiming().duration,
    )
  await expect.poll(duration, { intervals: [80], timeout: 12000 }).toBe(480)
  await card.locator(".demoBadge select").selectOption("vi")
  await expect.poll(duration).toBeUndefined()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await card.locator(".demoBadge select").selectOption("auto")
  await expect(card.locator(".demo")).not.toHaveAttribute("lang", "vi")
  expect(await duration()).toBeUndefined()
})

test("translated buttons, reading progress and a custom greeting survive language changes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  const select = async (id: string, value: DemoLocale) => {
    const card = page.locator('[data-piece="' + id + '"]')
    await card.scrollIntoViewIfNeeded()
    await card.locator(".demoBadge select").selectOption(value)
    return card.locator(".demo")
  }

  const rocket = await select("AirSpring", "vi")
  await expect(rocket.locator(".face12 b")).toHaveText("Cất cánh")
  await rocket.getByRole("button", { name: "Cất cánh" }).click()
  await select("AirSpring", "ja")
  await expect(rocket.locator("strong")).toHaveText("飛行中")
  await expect(rocket.locator(".tap12")).toHaveAccessibleName("戻る")

  const book = await select("PageTurn", "vi")
  await book.getByLabel("Chương tiếp").click()
  await select("PageTurn", "ko")
  await expect(book.locator(".title9")).toHaveText("바닷바람")
  await expect(book.locator(".story")).toContainText("지도")

  const post = await select("PolarPost", "zh-Hans")
  await post.locator("input").fill("Nhớ Huế!")
  await select("PolarPost", "zh-Hant")
  await expect(post.locator("input")).toHaveValue("Nhớ Huế!")
  await expect(post.locator("button")).toHaveText("模擬寄送")
})
