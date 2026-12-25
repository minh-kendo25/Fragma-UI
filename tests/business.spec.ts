import { expect, test } from "@playwright/test"
import catalog from "../src/registry.json" with { type: "json" }
import taxonomy from "../src/taxonomy.json" with { type: "json" }
import { searchPieces } from "../src/search.mjs"

test("business discovery across the shared search index", () => {
  for (const [q, id] of [
    ["hrm", "LeaveDesk"],
    ["CRM", "DealRiver"],
    ["ERP", "InvoiceDraft"],
    ["todolist", "PocketTasks"],
    ["workflow", "NodeLoom"],
  ]) {
    expect(searchPieces(catalog, q, taxonomy).some((x) => x.id === id)).toBeTruthy()
  }
})

test("work tools support keyboard, touch and reduced motion", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  })
  try {
    await page.goto("/?part=content")
    const search = page.locator(".search input")
    await search.fill("rc26")
    await expect(page.locator("article")).toHaveCount(77)
    const demo = async (name: string, id: string) => {
      await search.fill(name)
      const card = page.locator('article[data-piece="' + id + '"]')
      await card.scrollIntoViewIfNeeded()
      return card.locator(".demo")
    }
    const board = await demo("Sprint Relay", "SprintRelay")
    await board.getByText("Icons", { exact: true }).press("Enter")
    await expect(board.locator(".lanes>div").nth(1)).toContainText("Icons")
    await board.getByRole("button", { name: "Undo" }).tap()
    await expect(board.locator(".lanes>div").first()).toContainText("Icons")
    const flow = await demo("Node Loom", "NodeLoom")
    await flow.getByText("Queue", { exact: true }).tap()
    await expect(flow.locator("output")).toContainText("3/3")
    await flow.getByText("Queue", { exact: true }).press("Space")
    await expect(flow.locator("output")).toContainText("2/3")
    const leave = await demo("Leave Desk", "LeaveDesk")
    await leave.getByText("Approve", { exact: true }).tap()
    await expect(leave.locator(".ticket")).toContainText("Approve")
    const table = await demo("Stock Grid", "StockGrid")
    await table.getByText("Qty", { exact: false }).tap()
    await expect(table.locator("tbody tr").first()).toContainText("Ink")
    const invoice = await demo("Invoice Draft", "InvoiceDraft")
    await invoice.locator("input").first().fill("100")
    await expect(invoice.locator("output")).toContainText("268 USD")
  } finally {
    await page.close()
  }
})

test("move a task by dragging and inspect a local file", async ({ page }) => {
  await page.goto("/?part=content")
  const search = page.locator(".search input")
  await search.fill("Sprint Relay")
  const board = page.locator('[data-piece="SprintRelay"] .demo')
  const done = board.locator(".lanes > div").last()
  await board.getByText("Wireframe", { exact: true }).dragTo(done)
  await expect(done).toContainText("Wireframe")
  await board.getByRole("button", { name: "Undo" }).click()
  await expect(board.locator(".lanes > div").first()).toContainText("Wireframe")
  await search.fill("Drop Manifest")
  const files = page.locator('[data-piece="DropManifest"] .demo')
  await files.locator('input[type="file"]').setInputFiles({
    name: "report.txt",
    mimeType: "text/plain",
    buffer: Buffer.alloc(1025),
  })
  await expect(files).toContainText("report.txt")
  await expect(files.locator("output")).toContainText("2 KB")
  await files.getByRole("button", { name: "Clear" }).click()
  await expect(files).not.toContainText("report.txt")
})

test("motion stays inside task cards and leaves page scrolling available", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/?part=content")
  const search = page.locator(".search input")
  for (const [name, id] of [
    ["Pocket Tasks", "PocketTasks"],
    ["Swimlane Lens", "SwimlaneLens"],
  ]) {
    await search.fill(name)
    const panel = page.locator('article[data-piece="' + id + '"] .demo section')
    await expect(panel).toBeVisible()
    const height = await panel.evaluate((e) => e.clientHeight)
    if (id === "PocketTasks") {
      const finish = panel.getByRole("button", { name: /^Finish / })
      await finish.first().click()
      await finish.first().click()
      await expect(panel.getByText("All done ✓")).toBeVisible()
      await expect(panel.locator("input")).not.toBeFocused()
    } else {
      for (const label of ["Owen", "Linh", "Owen"])
        await panel.getByRole("button", { name: label }).click()
      await expect(panel.getByRole("status")).toContainText("Interviews")
    }
    expect(await panel.evaluate((e) => e.clientHeight)).toBe(height)
    expect(
      await panel.evaluate((e) =>
        [e, e.parentElement!].every((node) => {
          const style = getComputedStyle(node)
          return [style.overflowX, style.overflowY].every((v) => v !== "auto" && v !== "scroll")
        }),
      ),
    ).toBeTruthy()
    await page.evaluate(() => {
      document.body.style.paddingBottom = "150vh"
    })
    await panel.hover()
    const y = await page.evaluate(() => window.scrollY)
    await page.mouse.wheel(0, 180)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(y)
    await page.evaluate(() => {
      document.body.style.paddingBottom = ""
      window.scrollTo(0, 0)
    })
  }
})
