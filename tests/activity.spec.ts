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
