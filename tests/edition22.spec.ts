import { test, expect } from "@playwright/test"
test("Prism Mixer shows hue above the slider and keeps the controls clickable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto("/?piece=prism-mixer")
  const panel = page.getByRole("dialog").locator(".fg-prismmixer")
  await expect(panel.locator("output")).toHaveCSS("position", "static")
  await expect(panel.locator("output")).toHaveText("262°")
  const value = (await panel.locator("output").boundingBox())!
  const slider = (await panel.locator("input").boundingBox())!
  expect(value.y + value.height).toBeLessThanOrEqual(slider.y + 1)
  await panel.getByRole("button", { name: "Hue 335" }).click()
  await expect(panel.locator("output")).toHaveText("335°")
})
test("landmarks and notifications have dedicated filters and usable controls", async ({ page }) => {
  await page.goto("/?part=background")
  const actions = page.locator(".featureFilters")
  await actions.getByRole("button", { name: "Landmarks", exact: true }).click()
  const cards = page.locator("article[data-piece]")
  await expect(cards).toHaveCount(17)
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded()
    const night = card.getByRole("button", { name: /^Night mode/ })
    await night.click()
    await expect(night).toHaveAttribute("aria-pressed", "true")
  }
  await page.goto("/?part=header")
  await actions.getByRole("button", { name: "Notifications", exact: true }).click()
  await expect(cards).toHaveCount(3)
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded()
    const bell = card.getByRole("button", { name: /^Notifications,/ })
    await bell.click()
    await card.locator("aside > button").first().click()
    await expect(bell).toHaveAccessibleName("Notifications, 1 unread")
    await card.getByRole("button", { name: "Mark all read" }).click()
    await expect(bell).toHaveAccessibleName("Notifications, 0 unread")
    await card.locator("aside > button").first().press("Escape")
    await expect(bell).toBeFocused()
    await expect(bell).toHaveAttribute("aria-expanded", "false")
  }
})
