import { chooseSiteLanguage } from "./visit"
import { expect, test } from "@playwright/test"

test("Loading controls work without motion and support switching features", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/?part=loading")
  await expect(page.locator("article")).toHaveCount(24)
  const feature = page.locator(".featureFilters")
  for (const [kind, count] of [
    ["Spinner", 14],
    ["Linear", 5],
  ] as const) {
    await feature.getByRole("button", { name: kind }).click()
    await expect(page.locator("article")).toHaveCount(count)
    for (const card of await page.locator("article").all()) {
      await card.scrollIntoViewIfNeeded()
      const language = card.locator(".demoBadge select")
      if (await language.count()) await language.selectOption("en")
      const control = card.locator(".demo button")
      await expect(control).toHaveAccessibleName(/^Pause /)
      await control.click()
      await expect(card.getByRole("status")).toHaveAttribute("data-still", "true")
      await expect(control).toHaveAccessibleName(/^Resume /)
      await control.click()
      await expect(card.getByRole("status")).toHaveAttribute("data-still", "false")
    }
  }
  await feature.getByRole("button", { name: "Progress" }).click()
  await expect(page.locator("article")).toHaveCount(3)
  for (const [id, first, restart] of [
    ["TidalFill", "60", "Restart"],
    ["PixelTransfer", "68", "Replay"],
  ]) {
    const card = page.locator('[data-piece="' + id + '"] .demo')
    const meter = card.getByRole("progressbar")
    await expect(meter).toHaveAttribute("aria-valuenow", first)
    await card.locator("button").click()
    await card.locator("button").click()
    await expect(meter).toHaveAttribute("aria-valuenow", "100")
    await card.getByRole("button", { name: restart }).click()
    await expect(meter).toHaveAttribute("aria-valuenow", "0")
  }
  await feature.getByRole("button", { name: "Waiting" }).click()
  await expect(page.locator("article")).toHaveCount(2)
  await page.getByLabel("Pause petals").click()
  await page.getByLabel("Resume petals").click()
  const story = page.locator(".fg-storyskeleton")
  await story.getByRole("button", { name: "Reveal" }).click()
  await expect(story).toContainText("Dolomites")
  await story.getByRole("button", { name: "Reload" }).click()
  await expect(story.locator("[aria-busy]")).toHaveAttribute("aria-busy", "true")
  expect(
    await page
      .locator(".demo")
      .evaluateAll((els) => els.flatMap((el) => el.getAnimations({ subtree: true })).length),
  ).toBe(0)
})

test("404 previews keep search and home actions inside the gallery", async ({ page }) => {
  await page.goto("/?part=not-found")
  await expect(page.locator("article")).toHaveCount(24)
  const homes = [
    "LostSignal",
    "WrongTurn",
    "DeadAir",
    "DeepCut",
    "PaperGhost",
    "NorthStamp",
    "CookieCrumb",
    "FirTrail",
    "LastRoar",
    "CaveEcho",
    "StoneGate",
    "IceAge",
    "VoidWake",
    "StarDoor",
    "AstralMap",
    "SnowParcel",
  ]
  for (const id of [
    ...homes,
    "MissingPage",
    "CloudIndex",
    "GateClosed",
    "SunkenLink",
    "FossilFile",
    "LunarGrid",
    "RedPlanet",
    "TangledLights",
  ]) {
    const card = page.locator('[data-piece="' + id + '"] .stage')
    const search = card.getByRole("searchbox")
    await card.scrollIntoViewIfNeeded()
    const language = page.locator('[data-piece="' + id + '"] .demoBadge select')
    if (await language.count()) await language.selectOption("en")
    await expect(card.getByText("Page not found", { exact: false })).toBeVisible()
    if (homes.includes(id)) {
      await card.getByRole("link").click()
      await expect(card.locator("output")).toHaveText(/home · \x2f/i)
    } else {
      await search.fill("   ")
      await search.press("Enter")
      await expect(card.locator("output")).toHaveCount(0)
      await search.fill("  Vinyl  ")
      await search.press("Enter")
      await expect(card.locator("output")).toHaveText("Search · Vinyl")
    }
    await expect(page).toHaveURL(/\?part=not-found$/)
  }
  await chooseSiteLanguage(page, "vi")
  await page.locator(".featureFilters").getByRole("button", { name: "Tìm trang" }).click()
  await expect(page.locator("article")).toHaveCount(8)
  await page.locator(".partFilters").getByText("Đang tải").click()
  await expect(page.locator("article")).toHaveCount(24)
  await page.locator(".partFilters").getByText("Tất cả").click()
  for (const q of ["404", "notfound", "khong tim thay trang", "loading", "preloader"]) {
    await page.locator(".search input").fill(q)
    await expect(page.locator("article"), q).toHaveCount(24)
  }
})

test("Christmas beer fills the preview, pauses, reveals the next screen and replays", async ({
  page,
}) => {
  await page.goto("/?part=loading&theme=christmas")
  await expect(page.locator("article")).toHaveCount(5)
  const beer = page.locator(".fg-festivepour")
  const meter = beer.locator(".ale").getByRole("progressbar")
  await expect(beer.locator(".tide svg")).toHaveCount(3)
  await expect(beer.locator(".sign, .spout")).toHaveCount(0)
  await expect(meter).toHaveAttribute("aria-valuenow", "24")
  await beer.getByRole("button", { name: "Pour beer" }).click()
  await expect(meter).not.toHaveAttribute("aria-valuenow", "24")
  await beer.getByRole("button", { name: "Pause", exact: true }).click()
  const level = await meter.getAttribute("aria-valuenow")
  await page.waitForTimeout(240)
  expect(await meter.getAttribute("aria-valuenow")).toBe(level)
  await beer.getByRole("button", { name: "Continue" }).click()
  await expect(beer.getByRole("status")).toContainText("Cheers!", { timeout: 8000 })
  await beer.getByRole("button", { name: "Replay", exact: true }).click()
  await expect(meter).toBeVisible()
  await expect(beer).toHaveAttribute("data-pouring", "true")
  await expect(page).toHaveURL(/part=loading/)
})

test("Christmas spinner controls freeze the moving parts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/?part=loading&theme=christmas")
  await page.locator(".featureFilters").getByRole("button", { name: "Spinner" }).click()
  const cards = page.locator("article")
  await expect(cards).toHaveCount(4)
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded()
    const visual = card.locator(".demo .visual")
    const state = () =>
      visual.evaluate((node) => node.getAnimations({ subtree: true }).map((a) => a.playState))
    await expect.poll(state).toContain("running")
    await card.getByRole("button", { name: /^Pause / }).click()
    await expect.poll(state).toContain("paused")
    expect(await state()).not.toContain("running")
    await card.getByRole("button", { name: /^Resume / }).click()
    await expect.poll(state).toContain("running")
  }
})

test("gallery pauses offscreen spinners without losing a manual pause", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 })
  await page.emulateMedia({ reducedMotion: "no-preference" })
  await page.goto("/?part=loading&theme=christmas")
  await page.locator(".featureFilters").getByRole("button", { name: "Spinner" }).click()
  const cards = page.locator("article")
  const first = cards.first()
  const stage = first.locator(".stage")
  const state = () =>
    first
      .locator(".demo .visual")
      .evaluate((node) => node.getAnimations({ subtree: true }).map((a) => a.playState))
  await first.scrollIntoViewIfNeeded()
  await expect.poll(state).toContain("running")
  await cards.last().scrollIntoViewIfNeeded()
  await expect(stage).toHaveAttribute("data-resting", "")
  await expect.poll(state).not.toContain("running")
  await first.scrollIntoViewIfNeeded()
  await expect.poll(state).toContain("running")
  await first.getByRole("button", { name: /^Pause / }).click()
  await cards.last().scrollIntoViewIfNeeded()
  await expect(stage).toHaveAttribute("data-resting", "")
  await first.scrollIntoViewIfNeeded()
  await expect(stage).not.toHaveAttribute("data-resting", "")
  await expect(first.getByRole("button", { name: /^Resume / })).toBeVisible()
  await expect.poll(state).not.toContain("running")
})
