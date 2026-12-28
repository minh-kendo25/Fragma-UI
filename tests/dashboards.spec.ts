import { test, expect, type Page } from "@playwright/test"
import catalog from "../src/registry.json" with { type: "json" }
import taxonomy from "../src/taxonomy.json" with { type: "json" }
import { searchPieces } from "../src/search.mjs"

const latest = catalog.filter((p) => p.edition === 30 && p.features.includes("dashboard"))
const surface = (page: Page, id: string) =>
  page.locator('[data-piece="' + id + '"] .fg-' + id.toLowerCase())

test("dashboard shortcuts show the ten new demos first, followed by the original set", () => {
  expect(latest).toHaveLength(10)
  for (const text of [
    "dashboards",
    ...Object.values(taxonomy.features.dashboard).filter((label) => label !== "content"),
  ]) {
    const list = searchPieces(catalog, text, taxonomy)
    expect(list.slice(0, 10), text).toEqual(latest)
    expect(list.length).toBe(catalog.filter((p) => p.features.includes("dashboard")).length)
  }
  for (const [q, id] of [
    ["AI dashboard", "AgentCircuit"],
    ["nhà thông minh", "LanternHouse"],
    ["dashboard cửa hàng", "CounterClub"],
    ["dashboard xe", "ApexGarage"],
  ])
    expect(searchPieces(catalog, q, taxonomy)[0].id, q).toBe(id)
})

test("keyboard and pointer control each dashboard's own sample data", async ({ page }) => {
  test.setTimeout(65000)
  await page.goto("/?q=dashboard")
  const demo = async (id: string) => {
    const el = surface(page, id)
    await page.locator('[data-piece="' + id + '"]').scrollIntoViewIfNeeded()
    await expect(el).toBeVisible()
    return el
  }
  const flow = await demo("AgentCircuit")
  await flow.getByRole("button", { name: "Intake" }).click()
  await expect(flow).toContainText("Brief received")
  await flow.getByText("Run flow").press("Enter")
  await expect(flow).toContainText("3 documents matched")
  await flow.getByText("Pause").click()
  await flow.getByText("Send").click()
  await expect(flow).toContainText("Sample reply ready")
  await flow.getByText("Replay").click()
  await flow.getByText("Pro model").click()
  await expect(flow).toContainText("Lite model")
  const home = await demo("LanternHouse")
  await home.getByText("Bedroom", { exact: true }).click()
  await home.getByLabel("Warmer").press("Enter")
  await home.getByText("Bedroom light").click()
  await expect(home).toContainText("21°")
  await expect(home).toContainText("82 W")
  await home.getByText("Lounge", { exact: true }).click()
  await expect(home).toContainText("23°")
  await home.getByLabel("Toggle Bedroom on floor plan").press("Enter")
  await expect(home).toContainText("70 W")
  await expect(home).toContainText("21°")
  const car = await demo("ApexGarage")
  await car.getByText("Open doors").press("Space")
  await expect(car.getByText("Close doors")).toHaveAttribute("aria-pressed", "true")
  await car.getByRole("slider").press("ArrowRight")
  await expect(car.getByRole("slider")).toHaveValue("34")
  const stage = await car.locator(".ag-stage").boundingBox()
  if (!stage) throw new Error("No car")
  await page.mouse.move(stage.x + stage.width * 0.4, stage.y + stage.height * 0.5)
  await page.mouse.down()
  await page.mouse.move(stage.x + stage.width * 0.65, stage.y + stage.height * 0.5, { steps: 4 })
  await page.mouse.up()
  expect(Number(await car.getByRole("slider").inputValue())).toBeGreaterThan(118)
  const shop = await demo("CounterClub")
  await shop.getByText("Pack #738").click()
  await expect(shop).toContainText("40 IN STOCK")
  await expect(shop).toContainText("$36.00")
  await shop.getByText("Pack #739").press("Enter")
  await shop.getByText("Pack #740").click()
  await expect(shop).toContainText("$86.00")
  await shop.getByText("New batch").click()
  await expect(shop).toContainText("42 IN STOCK")
  const team = await demo("TeamWeave")
  await team.getByLabel("Move later").press("Space")
  await expect(team).toContainText("On track")
  await expect(team.getByLabel("Move later")).toBeDisabled()
  const wallet = await demo("CardCurrent")
  await wallet.getByLabel("Next card").press("Enter")
  await expect(wallet).toContainText("Travel balance")
  await expect(wallet).toContainText("Rail")
  const node = await demo("RackSignal")
  await node.getByText("Stop node").click()
  await expect(node).toContainText("4 OF 06 ONLINE")
  await node.getByText("Start node").press("Enter")
  await expect(node).toContainText("83%")
  const van = await demo("HarborDispatch")
  for (const stop of ["River House", "Hill Lane", "East Pier"]) {
    await van.getByText("Next stop").click()
    await expect(van).toContainText(stop)
  }
  await van.getByText("Reset").press("Enter")
  await expect(van).toContainText("Depot")
  const run = await demo("PulseStudio")
  await run.getByRole("slider").press("Home")
  await expect(run).toContainText("Warm-up")
  await run.getByLabel("Jump to minute 18").click()
  await expect(run).toContainText("18:00")
  const audience = await demo("VisitorTides")
  const total = await audience.locator("strong").innerText()
  await audience.getByText("Social").click()
  await expect(audience.locator("strong")).not.toHaveText(total)
  await audience.getByRole("button", { name: /Fri/ }).press("Space")
  await expect(audience.locator(".vt-peak")).toContainText("Fri")
})

test.describe("dashboard devices", () => {
  test.use({ hasTouch: true, reducedMotion: "reduce", viewport: { width: 1440, height: 900 } })
  test("controls fit every preview and touch selection survives device changes", async ({
    page,
  }) => {
    test.setTimeout(100000)
    await page.goto("/?q=dashboard")
    const dialog = page.locator("dialog[open]").last()
    for (const { id } of latest) {
      const tile = page.locator('[data-piece="' + id + '"]')
      await tile.scrollIntoViewIfNeeded()
      await tile.locator(".previewAction").tap()
      const root = dialog.locator(".fg-" + id.toLowerCase())
      await expect(root).toBeVisible()
      for (const name of ["Mobile", "Tablet", "Desktop"]) {
        await dialog.locator(".devices").getByRole("button", { name, exact: true }).tap()
        if (id === "LanternHouse") {
          if (name === "Mobile") await root.getByText("Kitchen", { exact: true }).tap()
          await expect(root).toContainText("Kitchen light")
        }
        const issues = await root.evaluate((el) => {
          const b = el.getBoundingClientRect(),
            stage = el.closest(".stage")!.getBoundingClientRect()
          const problems: string[] = []
          if (Math.abs(b.width - stage.width) > 1 || Math.abs(b.height - stage.height) > 1)
            problems.push("fit")
          for (const c of el.querySelectorAll("button,input")) {
            const r = c.getBoundingClientRect()
            if (
              !r.width ||
              r.left < b.left - 1 ||
              r.right > b.right + 1 ||
              r.top < b.top - 1 ||
              r.bottom > b.bottom + 1
            )
              problems.push(c.getAttribute("aria-label") || c.textContent || "control")
          }
          if (el.getAnimations({ subtree: true }).length) problems.push("motion")
          return problems
        })
        expect(issues, id + " " + name).toEqual([])
      }
      await page.keyboard.press("Escape")
      await expect(dialog).not.toBeVisible()
    }
  })
})
