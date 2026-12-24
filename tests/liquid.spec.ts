import { test, expect } from "@playwright/test"
import catalog from "../src/registry.json" with { type: "json" }
import { visitPreviews } from "./visit"

test("Liquid edition mounts all 30 glass previews with reduced motion", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (err) => errors.push(err.message))
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await page.locator(".search input").fill("rc23")
  const edition = catalog.filter((p) => p.edition === 23)
  expect(edition).toHaveLength(30)
  expect(edition.every((p) => p.themes[0] === "glass")).toBeTruthy()
  await expect(page.locator("article")).toHaveCount(30)
  await visitPreviews(page, "PearlHeart", "BeachReply")
  for (const p of edition) {
    const root = page.locator('[data-piece="' + p.id + '"] .demo .fg-' + p.id.toLowerCase())
    await expect(root.locator(".pane").first()).toBeVisible()
    await expect(root.locator("button:not(:disabled)").first()).toBeEnabled()
  }
  const heart = page.locator(".fg-pearlheart button")
  await heart.click()
  await expect(heart).toHaveText("249")
  expect(await heart.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  expect(errors).toEqual([])
})
test("Touch changes the sliding lens and a keyboard can dismiss the fan", async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 810 } })
  try {
    await page.goto("/?piece=lagoon-dock")
    const dock = page.locator("dialog .fg-lagoondock")
    await expect(dock.locator("feDisplacementMap").first()).toHaveAttribute("scale", "32")
    await dock.getByLabel("Saved").tap()
    await expect(dock.locator("strong")).toHaveText("Saved")
    await expect(dock.locator("nav i")).toHaveAttribute("style", /200%/)
    await page.goto("/?piece=petal-fan")
    const fan = page.locator("dialog .fg-petalfan")
    await fan.getByLabel("Music").press("Escape")
    await expect(fan.getByLabel("Tools")).toBeFocused()
    await expect(fan.getByLabel("Tools")).toHaveAttribute("aria-expanded", "false")
  } finally {
    await page.close()
  }
})
test("Liquid meter remembers volume and restores it after mute", async ({ page }) => {
  await page.goto("/?piece=tide-volume")
  const root = page.locator("dialog .fg-tidevolume")
  const slider = root.getByRole("slider")
  await slider.press("ArrowUp")
  await expect(slider).toHaveValue("65")
  await root.getByLabel("Toggle mute").click()
  await expect(slider).toHaveValue("0")
  await root.getByLabel("Toggle mute").click()
  await expect(slider).toHaveValue("65")
})
test("Rapid presses replay the optical ripple and the demo reply stays local", async ({ page }) => {
  await page.goto("/?piece=pearl-heart")
  const heart = page.locator("dialog .fg-pearlheart button")
  await heart.click()
  await heart.press("Space")
  await expect(heart).toHaveAttribute("aria-pressed", "false")
  expect(
    await heart.evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .some((a) => a.effect instanceof KeyframeEffect && a.effect.target?.tagName === "SPAN"),
    ),
  ).toBeTruthy()
  await page.goto("/?piece=beach-reply")
  const chat = page.locator("dialog .fg-beachreply")
  await chat.getByRole("textbox").fill("Hẹn gặp lúc sáu giờ")
  await chat.getByRole("textbox").press("Enter")
  await expect(chat.getByRole("status")).toHaveText("Hẹn gặp lúc sáu giờ")
})
