import { chooseSiteLanguage } from "./visit"
import { headlineDemos } from "../src/demoLanguages"
import catalog from "../src/registry.json" with { type: "json" }
import { test, expect } from "@playwright/test"
import { readFileSync } from "node:fs"

test("All mixes themes on reload and restores the same order after filtering", async ({ page }) => {
  const cards = page.locator("article[data-piece]")
  const order = () => cards.evaluateAll((items) => items.map((item) => item.dataset.piece))
  await page.goto("/")
  await expect(cards).toHaveCount(catalog.length)
  const initial = await order()
  expect(headlineDemos.has(initial[0] ?? "")).toBe(true)
  await expect(cards.first().locator(".demo")).toHaveAttribute(
    "lang",
    /^(vi|ja|ko|zh-Hans|zh-Hant)$/,
  )
  const themes = page.locator(".themeFilters")
  await themes.getByText("Christmas", { exact: true }).click()
  await expect(cards).toHaveCount(25)
  const christmas = await order()
  await page.reload()
  await expect(cards).toHaveCount(25)
  expect(await order()).toEqual(christmas)
  await themes.getByText("All", { exact: true }).click()
  await expect(cards).toHaveCount(catalog.length)
  const mixed = await order()
  expect(mixed).not.toEqual(initial)
  expect(new Set(mixed).size).toBe(catalog.length)
  const first = catalog.filter((item) => mixed.slice(0, 3).includes(item.id))
  expect(new Set(first.map((item) => item.part)).size).toBe(3)
  expect(new Set(first.map((item) => item.themes[0])).size).toBe(3)
  expect(mixed.slice(0, 3).some((id) => christmas.includes(id))).toBe(false)
  await themes.getByText("Christmas", { exact: true }).click()
  await themes.getByText("All", { exact: true }).click()
  await chooseSiteLanguage(page, "vi")
  expect(await order()).toEqual(mixed)
})

test("previews defer offscreen modules and fetch source on inspection", async ({ page }) => {
  const files: string[] = []
  const tools = new Set<string>()
  page.on("request", (r) => {
    const path = new URL(r.url()).pathname
    if (path === "/src/Detail.tsx" || path === "/src/pieceSource.ts") tools.add(path)
    if (r.url().includes("/src/pieces/")) files.push(r.url())
  })
  await page.goto("/")
  const cards = page.locator("article[data-piece]")
  await expect(cards.first().locator(".demo > div")).toBeVisible()
  const id = await cards.last().getAttribute("data-piece")
  expect(tools.size).toBe(0)
  expect(files.length).toBeLessThan(25)
  expect(files.some((f) => f.includes("?raw") || f.includes("/" + id + ".tsx"))).toBe(false)
  await cards.last().locator(".title").click()
  await expect(page.locator("dialog .demo > div")).toBeVisible()
  await expect.poll(() => files.some((f) => f.includes(id + ".tsx?raw"))).toBe(true)
  expect(tools.size).toBe(2)
})

test("technology choices combine with platform, search and category filters", async ({ page }) => {
  await page.goto("/")
  const tech = page.getByLabel("Technology", { exact: true })
  const cards = page.locator("article")
  await tech.selectOption("webgl")
  await expect(cards).toHaveCount(6)
  await page.locator(".search input").fill("silk")
  await expect(cards).toHaveCount(1)
  await page.locator(".search input").clear()
  await tech.selectOption("css")
  await expect(cards).toHaveCount(catalog.filter((p) => "cssOnly" in p && p.cssOnly).length)
  await page.getByRole("button", { name: "Glass", exact: true }).click()
  await expect(cards).toHaveCount(0)
  await page.getByText("Browse all").click()
  await expect(tech).toHaveValue("")
  await page.getByLabel("Platform", { exact: true }).selectOption("Mobile")
  await tech.selectOption("rust")
  await expect(cards).toHaveCount(1)
  const day = page.getByRole("radio", { name: "Day" })
  await day.focus()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("radio", { name: "Week" })).toBeChecked()
  await page.keyboard.press("ArrowLeft")
  await expect(day).toBeChecked()
  await page.locator(".source").click()
  await page.locator("dialog .tools").getByText("Rust").click()
  await expect(page.getByRole("dialog").locator("pre")).toContainText('r#type: "radio"')
})

test("links open directly, support history and avoid leaking query strings", async ({ page }) => {
  await page.goto("/?lang=vi&piece=morph-rail#demo")
  const modal = page.getByRole("dialog")
  await expect(modal.locator(".fg-morphrail")).toBeVisible()
  // Keep this clipboard local to the page while the full catalog copy test runs.
  await page.evaluate(() => {
    let saved = ""
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          saved = text
        },
        readText: async () => saved,
      },
    })
  })
  await modal.getByLabel("Copy link").click()
  await expect(modal.getByLabel("Copied")).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    new URL("/components/morph-rail/", page.url()).href,
  )
  await page.keyboard.press("Escape")
  await expect(page).toHaveURL(/\?lang=vi#demo$/)
  await page.locator('[data-piece="LightConsole"] .source').click()
  await expect(page.getByRole("dialog").locator("pre")).toContainText("function LightConsole")
  await page.goBack()
  await expect(modal).toHaveCount(0)
  await page.goForward()
  await expect(page.getByRole("dialog").locator("pre")).toContainText("function LightConsole")
  await page.goto("/?piece=missing")
  await expect(page.locator("article")).toHaveCount(catalog.length)
  await expect(modal).toHaveCount(0)
})

test("React reference matches tuned download and leaves Short spec JSON alone", async ({
  page,
}) => {
  await page.goto("/?piece=liquid-dock")
  const d = page.locator("dialog")
  const code = d.locator("pre")
  await d.getByLabel("Playground").click()
  await d.getByLabel("Glass blur").press("End")
  await d.getByLabel("Speed").press("Home")
  await d.locator(".tools").getByText("React").click()
  const tsx = (await code.innerText()).replaceAll("\r\n", "\n")
  expect(tsx).toContain("MIT License")
  expect(tsx).toContain("var(--fg-frost,40px)")
  expect(tsx).toContain("var(--fg-rate,0.25)")
  const saving = page.waitForEvent("download")
  await d.getByLabel("Download").click()
  const download = await saving
  expect(
    readFileSync(await download.path(), "utf8")
      .replaceAll("\r\n", "\n")
      .trim(),
  ).toEqual(tsx.trim())
  await d.getByText("AI prompt", { exact: true }).click()
  await d.getByLabel("Framework").selectOption("Flutter")
  await d.getByLabel("Prompt language").selectOption("vi")
  await expect(code).toContainText("Auto")
  await expect(code).toContainText("https://fragmaui.io.vn/components/liquid-dock/")
  await expect(code).toContainText("main/src/pieces/LiquidDock.tsx")
  await expect(code).not.toContainText("export default")
  await d.getByLabel("Include React reference").check()
  await expect(code).toContainText("bằng Flutter")
  expect((await code.innerText()).replaceAll("\r\n", "\n").includes(tsx.trim())).toBe(true)
  await d.getByText("Short spec").click()
  expect(JSON.parse(await code.innerText())).toMatchObject({ glassBlur: "40px", speed: 0.25 })
})

test("Index Header prompt preserves typography, chapter palette, input states and animation timing", async ({
  page,
}) => {
  await page.goto("/?piece=index-header")
  const dialog = page.locator("dialog")
  await dialog.getByText("AI prompt", { exact: true }).click()
  await dialog.getByLabel("Prompt language").selectOption("vi")
  const code = dialog.locator("pre")
  for (const detail of [
    "Auto",
    "01 → #fc5934",
    "onNavigate",
    "padding: 1.4em 2em",
    "letter-spacing: -0.1em",
    ":focus-visible",
    "button:hover",
    "@keyframes chapterOpen",
    "0.045",
    "blur(4px)",
    "3.35cqw",
  ])
    await expect(code).toContainText(detail)
  await dialog.getByLabel("Motion", { exact: true }).uncheck()
  await expect(code).not.toContainText("@keyframes chapterOpen")
  await expect(code).toContainText("letter-spacing: -0.1em")
})
