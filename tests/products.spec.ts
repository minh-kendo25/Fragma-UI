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
