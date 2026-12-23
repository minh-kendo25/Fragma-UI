import { test, expect } from "@playwright/test"
import { existsSync } from "node:fs"

// Measure the actual production chunks. Frame times vary with the CI host, so
// only enforce structural limits (lazy mounting and suspension), not an FPS score.
test("production gallery keeps the mobile working set small", async ({ page }) => {
  test.skip(!existsSync("dist/index.html"), "Build the gallery before measuring it")
  const { preview } = await import("vite")
  const server = await preview({
    configFile: false,
    logLevel: "error",
    preview: { host: "127.0.0.1", port: 0 },
  })
  try {
    const address = server.httpServer.address()
    if (!address || typeof address === "string") throw Error("Missing preview port")
    await page.setViewportSize({ width: 390, height: 800 })
    const client = await page.context().newCDPSession(page)
    await client.send("Emulation.setCPUThrottlingRate", { rate: 4 })
    await page.goto("http://127.0.0.1:" + address.port + "/")
    const first = page.locator(".grid article .stage").first()
    await first.scrollIntoViewIfNeeded()
    await expect(first.locator(".demo > div")).toBeVisible()
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    const mounted = page.locator(".grid .demo > div")
    const initial = await mounted.count()
    expect(initial).toBeLessThan(10)
    const stats = await page.evaluate(async () => {
      const bytes = performance
        .getEntriesByType("resource")
        .filter((r) => r.name.endsWith(".js"))
        .reduce((n, r) => n + (r as PerformanceResourceTiming).decodedBodySize, 0)
      const deltas: number[] = []
      const frame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve))
      let last = await frame()
      const start = last
      const top = scrollY
      while (last - start < 2400) {
        scrollTo({ top: top + (last - start) * 1.5, behavior: "instant" })
        const next = await frame()
        deltas.push(next - last)
        last = next
      }
      deltas.sort((a, b) => a - b)
      return {
        initialJSKiB: Math.round(bytes / 1024),
        p50ms: Math.round(deltas[Math.floor(deltas.length * 0.5)]),
        p95ms: Math.round(deltas[Math.floor(deltas.length * 0.95)]),
        over50ms: deltas.filter((n) => n > 50).length,
        frames: deltas.length,
      }
    })
    await expect(first).toHaveAttribute("data-resting", "")
    const live = page.locator(".grid .stage:not([data-resting]) .demo > div")
    await expect(live.first()).toBeVisible()
    const active = await live.count()
    console.log(
      "::notice title=Mobile scroll (4x CPU slowdown)::" +
        JSON.stringify({ initial, active, ...stats }),
    )
    expect(active).toBeLessThan(10)
  } finally {
    await server.close()
  }
})

test("long mobile scroll releases untouched previews and preserves night mode", async ({
  page,
}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "deviceMemory", { value: 4 }))
  await page.setViewportSize({ width: 390, height: 680 })
  await page.goto("/?part=background")
  await page
    .locator(".featureFilters")
    .getByRole("button", { name: "Landmarks", exact: true })
    .click()
  const cards = page.locator("article[data-piece]")
  await expect(cards).toHaveCount(17)
  const first = cards.first()
  const toggle = first.getByRole("button", { name: /^Night mode/ })
  await first.scrollIntoViewIfNeeded()
  await toggle.click()
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded()
    await expect(card.locator(".demo > div")).toBeVisible()
  }
  await expect(cards.nth(1).locator(".demo > div")).toHaveCount(0)
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  await cards.nth(1).scrollIntoViewIfNeeded()
  await expect(cards.nth(1).locator(".demo > div")).toBeVisible()
  await expect(cards.nth(1).locator(".stage")).not.toHaveAttribute("data-resting", "")
  await first.scrollIntoViewIfNeeded()
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
})

test("a low-memory device gives priority to the canvas under the pointer", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "deviceMemory", { value: 4 }))
  await page.setViewportSize({ width: 1200, height: 1000 })
  await page.goto("/")
  await page.getByLabel("Technology", { exact: true }).selectOption("webgl")
  const cards = page.locator(".grid .stage")
  await cards
    .first()
    .evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }))
  const live = page.locator(".grid .stage:not([data-resting]) canvas")
  await expect(live).toHaveCount(2)
  const target = page.locator(".grid .stage[data-resting]:has(canvas)").first()
  const id = await target.evaluate((el) => el.closest("article")!.dataset.piece)
  const stage = page.locator(`article[data-piece="${id}"] .stage`)
  await stage.hover()
  await expect(stage).not.toHaveAttribute("data-resting", "")
  await expect(live).toHaveCount(2)
})

test("wheel steps never pause or restart an onscreen preview on a low-memory device", async ({
  page,
}) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "deviceMemory", { value: 4 }))
  await page.setViewportSize({ width: 1200, height: 820 })
  await page.goto("/?part=loading&theme=christmas")
  await page.locator(".featureFilters").getByRole("button", { name: "Spinner" }).click()
  const stage = page.locator("article .stage").first()
  await stage.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }))
  await expect(stage.locator(".visual")).toBeVisible()
  await expect(stage).not.toHaveAttribute("data-resting", "")
  const initial = await stage.evaluate((node) => {
    new MutationObserver(() => node.setAttribute("data-interrupted", "")).observe(node, {
      attributeFilter: ["data-resting"],
    })
    return window.scrollY
  })
  for (let i = 1; i <= 3; i++) {
    await page.mouse.wheel(0, 36)
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(initial + 36 * (i - 1))
  }
  await expect(stage).toBeInViewport({ ratio: 0.9 })
  await expect(stage).not.toHaveAttribute("data-interrupted", "")
})
