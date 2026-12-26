import { expect, test } from "@playwright/test"
import catalog from "../src/registry.json" with { type: "json" }
import taxonomy from "../src/taxonomy.json" with { type: "json" }
import { searchPieces } from "../src/search.mjs"

const ids = (query: string) => searchPieces(catalog, query, taxonomy).map((p) => p.id)

test("rank intent from natural descriptions, shorthand and typos", () => {
  for (const [query, id] of [
    ["tôi muốn tìm cái nút thả tim", "PulseLike"],
    ["cái thẻ đeo kéo được", "LanyardID"],
    ["bấm tải CV", "ResumeFold"],
    ["cái tàu chạy trong tuyết", "MidnightExpress"],
    ["mua code", "CodeMonsoon"],
    ["bieu do doanh thu", "RevenueLine"],
    ["tìm thanh điều hướng kính mờ kéo thả", "LiquidDock"],
    ["Lanyrad ID", "LanyardID"],
    ["upload file", "DropManifest"],
  ])
    expect(ids(query)[0], query).toBe(id)
  expect(ids("logni")).toEqual(ids("đăng nhập"))
  expect(ids("backgroud")).toEqual(ids("bg"))
  expect(ids("animated background for developers")).toEqual(ids("nền cho dân IT"))
  expect(ids("nền cho dân văn phòng")).toHaveLength(10)
  expect(ids("ma otp")).toHaveLength(5)
  expect(ids("zzzzzzzzzz")).toEqual([])
})

test("exact names and IDs stay at the top of search", () => {
  for (const p of catalog) {
    expect(ids(p.name)[0], p.name).toBe(p.id)
    expect(ids(p.id)[0], p.id).toBe(p.id)
  }
})

test("search keeps the active gallery part and clears cleanly", async ({ page }) => {
  await page.goto("/?part=background")
  const search = page.locator(".search input")
  const cards = page.locator("article[data-piece]")
  await search.fill("pofolio")
  await expect(cards).toHaveCount(30)
  await search.fill("nền động cho kỹ sư")
  await expect(cards).toHaveCount(10)
  await search.fill("mưa code")
  await expect(cards.first()).toHaveAttribute("data-piece", "CodeMonsoon")
  await search.fill("Pocket Bio")
  await expect(cards).toHaveCount(0)
  await search.clear()
  await expect(cards).toHaveCount(catalog.filter((p) => p.part === "background").length)
})
