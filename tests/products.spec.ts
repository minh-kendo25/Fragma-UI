import { test, expect } from "@playwright/test"
import catalog from "../src/registry.json" with { type: "json" }
import taxonomy from "../src/taxonomy.json" with { type: "json" }
import { searchPieces } from "../src/search.mjs"

const products = catalog.filter((p) => p.features.includes("product-cards"))

test("product card queries keep the collection distinct from other products", () => {
  expect(products).toHaveLength(30)
  for (const q of ["product-cards", "product card", "thẻ sản phẩm", "card san pham"])
    expect(searchPieces(catalog, q, taxonomy)).toEqual(products)
})

test("shareable product collection, keyboard and portable image source", async ({ page }) => {
  await page.goto("/?q=product-cards")
  const tile = page.locator('[data-piece="CabinTags"]')
  await expect(page.locator("article[data-piece]")).toHaveCount(products.length)
  await tile.locator(".ct-tags button").last().press("Space")
  await expect(tile.locator(".ct-label")).toHaveCount(3)
  await tile.locator(".source").click()
  const dialog = page.locator("dialog[open]").last()
  await dialog.locator(".tools button").nth(1).click()
  await expect(dialog.locator("pre")).toContainText("https://fragmaui.io.vn/products/Case.webp")
  await expect(dialog.locator("pre")).toContainText("onAdd")
  await page.keyboard.press("Escape")
  await page.locator(".search input").fill("custom query")
  await expect(page).not.toHaveURL(/q=/)
})

test("Pace Shift adapts to the selected preview while preserving the chosen shoe", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/?piece=pace-shift")
  const card = page.locator("dialog[open] .fg-paceshift")
  const device = (name: string) => page.locator(".devices").getByRole("button", { name, exact: true })
  const layout = () =>
    card.evaluate((root) => {
      const art = root.querySelector(".track")!.getBoundingClientRect()
      const controls = root.querySelector(".ps-info")!.getBoundingClientRect()
      const stage = root.closest(".stage")!.getBoundingClientRect()
      const box = root.getBoundingClientRect()
      if (box.width > stage.width + 1 || box.height > stage.height + 1) return "clipped"
      if (controls.top >= art.bottom - 1) return "portrait"
      const buttons = root.querySelectorAll(".size button")
      return buttons[0].getBoundingClientRect().top === buttons[3].getBoundingClientRect().top
        ? "wide"
        : "compact"
    })
  await expect(device("Desktop")).toHaveAttribute("aria-pressed", "true")
  await expect.poll(layout).toBe("wide")
  const size = card.getByRole("button", { name: "EU 42" })
  await size.click()
  await card.locator(".heart").press("Space")
  await device("Tablet").click()
  await expect.poll(layout).toBe("compact")
  await device("Mobile").click()
  await expect.poll(layout).toBe("portrait")
  await expect(size).toHaveAttribute("aria-pressed", "true")
  await expect(card.locator(".heart")).toHaveAttribute("aria-pressed", "true")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await device("Desktop").click()
  await expect.poll(layout).toBe("wide")
  await expect(card.getByRole("button", { name: /EU 39/ })).toBeDisabled()
  await card.locator(".buy").press("Enter")
  await expect(card.locator(".buy")).toContainText("EU 42")
  expect(await card.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
})

test("all product previews fill mixed gallery tiles and keep controls in reach", async ({ page }) => {
  test.setTimeout(75000)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/?q=product-cards")
  const gallery = page.locator(".grid[data-products]")
  await expect(gallery.locator("article")).toHaveCount(products.length)
  // Exercise the same set of cards in the mixed gallery, independent of the daily shuffle.
  await gallery.evaluate((el) => el.removeAttribute("data-products"))
  for (const product of products) {
    const tile = page.locator('[data-piece="' + product.id + '"]')
    await tile.scrollIntoViewIfNeeded()
    const surface = tile.locator(".pc-surface")
    await expect(surface).toBeVisible()
    const errors = await surface.evaluate((el) => {
      const card = el.getBoundingClientRect()
      const frame = el.closest(".frame")!.getBoundingClientRect()
      const issues: string[] = []
      if (Math.abs(card.width - frame.width) > 1 || Math.abs(card.height - frame.height) > 1)
        issues.push("card does not fill frame")
      for (const control of el.querySelectorAll("button,input,select")) {
        const box = control.getBoundingClientRect()
        if (!box.width || !box.height) continue
        if (
          box.left < card.left - 1 || box.right > card.right + 1 ||
          box.top < card.top - 1 || box.bottom > card.bottom + 1
        ) issues.push(control.getAttribute("aria-label") || control.className)
      }
      return issues
    })
    expect(errors, product.id).toEqual([])
  }
})

test("fan and monogram stay interactive in landscape and portrait", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/?piece=pleat-fan")
  const dialog = page.locator("dialog[open]")
  const fan = dialog.locator(".fg-pleatfan")
  await fan.locator(".pf-fan").click()
  await expect(fan.locator("input")).toHaveValue("14")
  await fan.locator("input").press("ArrowRight")
  await dialog.locator('.devices [aria-label="Mobile"]').click()
  await expect(fan.locator("input")).not.toHaveValue("14")
  await page.goto("/?piece=maison-stamp")
  const bag = dialog.locator(".fg-maisonstamp")
  await bag.locator(".monogram").click()
  await bag.locator("input").fill("vb")
  await dialog.locator('.devices [aria-label="Tablet"]').click()
  await bag.locator(".done").click()
  await expect(bag.locator(".initials")).toHaveText("VB")
  await expect(bag.locator(".monogram")).toBeFocused()
})

test("the product permalink follows its column at every breakpoint", async ({ page }) => {
  await page.goto("/components/pleat-fan/")
  const holder = page.locator(".pieceStage")
  const card = holder.locator(".pc-surface")
  await expect(card).toBeVisible()
  for (const [width, ratio] of [[1280, 2.2], [768, 1.6], [390, 0.8]]) {
    await page.setViewportSize({ width, height: 850 })
    await expect.poll(async () => {
      const frame = (await holder.boundingBox())!
      const surface = (await card.boundingBox())!
      return Math.abs(surface.width - frame.width) < 1 && Math.abs(surface.height - frame.height) < 1
        ? surface.width / surface.height
        : 0
    }).toBeCloseTo(ratio, 2)
  }
})

test.describe("mobile product previews", () => {
  test.use({ viewport: { width: 360, height: 780 }, hasTouch: true, reducedMotion: "reduce" })
  test("filter, assemble and resize a puzzle without animated travel", async ({ page }) => {
    await page.goto("/?part=content")
    await page.locator(".featureFilters").getByRole("button", { name: /Product cards/ }).tap()
    await expect(page.locator("article[data-piece]")).toHaveCount(products.length)
    const tile = page.locator('[data-piece="PuzzleCut"]')
    await tile.scrollIntoViewIfNeeded()
    const board = tile.locator(".pc-board")
    await board.tap()
    await expect(board).toHaveAttribute("aria-pressed", "true")
    await tile.locator(".pc-n").last().tap()
    await expect(board).toHaveAttribute("aria-pressed", "false")
    await expect(tile).toContainText("289.000")
    expect(await board.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
    const rect = await tile.locator(".frame").boundingBox()
    expect(rect!.height / rect!.width).toBeCloseTo(1.25, 2)
  })
})
