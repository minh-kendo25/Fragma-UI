import { test, expect, type Page } from "@playwright/test"
import newPicks from "../src/newPicks.json" with { type: "json" }
import catalog from "../src/registry.json" with { type: "json" }

const position = (page: Page) =>
  page
    .locator(".reelTrack")
    .evaluateAll((rows) => rows.map((row) => new DOMMatrix(getComputedStyle(row).transform).m41))
const part = (page: Page, name: string) =>
  page.locator(".partFilters").getByRole("button", { name, exact: true })
const control = (page: Page, name: string) =>
  page.locator(".reelControls").getByRole("button", { name, exact: true })

test("All is home and New shows only curated picks in their intended lanes", async ({ page }) => {
  await page.goto("/")
  await expect(part(page, "All")).toHaveAttribute("aria-pressed", "true")
  const items = page.locator("article[data-piece]")
  await expect(items).toHaveCount(catalog.length)
  await part(page, "New").click()
  await expect(page.locator(".reelTrack")).toHaveCount(2)
  const picks = newPicks.flat()
  expect(new Set(picks).size).toBe(picks.length)
  expect(picks).toEqual(
    expect.arrayContaining(["LanyardID", "ApexGarage", "GravityDisc", "PleatFan"]),
  )
  expect(picks).not.toContain("VisitorTides")
  await expect(items).toHaveCount(picks.length)
  await expect(page.locator(".filterSummary [role=status]")).toHaveText(picks.length + " picks")
  for (const lane of [0, 1]) {
    const ids = await page
      .locator(".reelTrack")
      .nth(lane)
      .locator("article")
      .evaluateAll((els) => els.map((el) => el.dataset.piece))
    expect(ids).toEqual(newPicks.map((pair) => pair[lane]))
  }

  await expect
    .poll(async () => {
      const [a, b] = await position(page)
      return a < 0 && b > 0
    })
    .toBeTruthy()
  await control(page, "Pause reel").click()
  const lane = page.locator(".reelLane").first()
  const rect = await lane.boundingBox()
  expect(rect?.x).toBe(0)
  expect(rect?.width).toBe(await page.evaluate(() => document.documentElement.clientWidth))
  const partial = lane.locator("article[data-clipped] .meta").first()
  await expect(partial).toHaveCSS("opacity", "0")
  await expect(partial).toHaveCSS("pointer-events", "none")
  await page.locator(".reelFilter").click()
  await expect(page.locator(".themeFilters")).toBeVisible()
  await page.locator(".reelFilter").click()
  await expect(page.locator(".themeFilters")).toBeHidden()
  const paused = await position(page)
  await page.waitForTimeout(140)
  expect(await position(page)).toEqual(paused)
  await control(page, "Speed 1×").click()
  await expect(control(page, "Speed 1.5×")).toBeVisible()
  await control(page, "Grid view").click()
  await expect(page.locator(".reelTrack")).toHaveCount(0)
  expect(await items.evaluateAll((els) => els.map((el) => el.dataset.piece))).toEqual(picks)
  await control(page, "Rolling view").click()
  await expect(control(page, "Play reel")).toBeVisible()
  for (const name of ["Themes", "Icons", "Motion"]) {
    await page.locator(".bar nav").getByText(name, { exact: true }).click()
    await expect(page.locator(".newPart,.newReel,.dashboardPart")).toHaveCount(0)
  }
  await page.goto("/")
  await expect(part(page, "All")).toHaveAttribute("aria-pressed", "true")
})
test("Dashboard is a dedicated grid and broad dashboard search still includes older pieces", async ({
  page,
}) => {
  await page.goto("/?part=dashboard")
  await expect(part(page, "Dashboard")).toHaveAttribute("aria-pressed", "true")
  const items = page.locator(".grid article[data-piece]")
  await expect(items).toHaveCount(10)
  expect(await items.evaluateAll((all) => all.map((el) => el.getAttribute("data-piece")))).toEqual(
    catalog
      .filter((p) => p.edition === 30 && p.features.includes("dashboard"))
      .map((item) => item.id),
  )
  await expect(page.locator(".reelTrack")).toHaveCount(0)
  await part(page, "New").click()
  const search = page.locator(".intro .search input")
  await search.fill("Visitor Tides")
  await expect(items).toHaveCount(0)
  await search.fill("Pace Shift")
  await expect(items).toHaveCount(1)
  await expect(page.locator(".reelTrack")).toHaveCount(0)
  await page.getByRole("button", { name: "Reset filters" }).click()
  await expect(items).toHaveCount(catalog.length)
  await page.goto("/?q=dashboard")
  await expect(items).toHaveCount(catalog.filter((p) => p.features.includes("dashboard")).length)
})
test("Reduced motion, keyboard wrap, pointer drag and preview", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.setViewportSize({ width: 390, height: 810 })
  await page.goto("/?part=new")
  const row = page.locator(".reelTrack").first()
  const first = row.locator("article").first()
  const last = row.locator("article").last()
  await expect(control(page, "Play reel")).toBeVisible()
  await expect(first).toBeInViewport()
  expect(await position(page)).toEqual([0, 0])
  await control(page, "Previous cards").press("Enter")
  await expect(last).toBeInViewport({ ratio: 0.9 })
  await control(page, "Next cards").press("Space")
  await expect(first).toBeInViewport({ ratio: 0.9 })
  const open = first.locator(".reelOpen")
  const frame = await open.boundingBox()
  if (!frame) throw Error("Missing preview")
  const x = frame.x + frame.width * 0.8,
    y = frame.y + frame.height * 0.5
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x - 110, y, { steps: 8 })
  await page.mouse.up()
  expect((await position(page))[0]).toBeCloseTo(-110, 0)
  await expect(page.locator("dialog[open]")).toHaveCount(0)
  const caption = row.locator(".meta[data-centered]")
  await expect(caption).toContainText("Lanyard ID")
  expect((await caption.boundingBox())!.x).toBeCloseTo(frame.x, 0)
  await control(page, "Previous cards").click()
  await open.click()
  await expect(page.locator("dialog[open]").last()).toContainText("Lanyard ID")
  await page.keyboard.press("Escape")
  await expect(page.locator("dialog[open]")).toHaveCount(0)
  await control(page, "Grid view").focus()
  await page.keyboard.press("Tab")
  await page.keyboard.press("Tab")
  await expect(first.locator(".title")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("dialog[open]").last()).toContainText("Lanyard ID")
  await page.keyboard.press("Escape")
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBeTruthy()
})

test("low-memory devices move the belts but rest the nested demos", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "deviceMemory", { value: 4 }))
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/?part=new")
  const stages = page.locator(".reelTrack .stage")
  await expect(stages.first()).toBeVisible()
  await expect(page.locator(".reelTrack .stage:not([data-resting])")).toHaveCount(0)
  await expect.poll(async () => {
    const [left, right] = await position(page)
    return left < 0 && right > 0
  }).toBeTruthy()
  await control(page, "Pause reel").click()
  await page.locator(".reelOpen").first().click()
  await expect(page.locator("dialog[open]").last()).toContainText("Lanyard ID")
  await page.keyboard.press("Escape")
  await control(page, "Grid view").click()
  await expect(page.locator(".grid .stage:not([data-resting])").first()).toBeVisible()
})
