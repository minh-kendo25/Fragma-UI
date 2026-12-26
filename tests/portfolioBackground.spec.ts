import { test, expect } from "@playwright/test"
import catalog from "../src/registry.json" with { type: "json" }

test("Portfolio scenes have three independent background filters", async ({ page }) => {
  await page.goto("/?part=background")
  const filter = page.locator(".featureFilters")
  for (const [name, group] of [
    ["Portfolio", "portfolio-scenes"],
    ["Technology", "technology"],
    ["Office", "office"],
    ["Engineering", "engineering"],
  ]) {
    await filter.getByRole("button", { name, exact: true }).click()
    const actual = page.locator("article[data-piece]")
    const expected = catalog.filter((x) => x.features.includes(group))
    await expect(actual).toHaveCount(group === "portfolio-scenes" ? 30 : 10)
    expect(
      await actual.evaluateAll((nodes) => nodes.map((n) => n.getAttribute("data-piece")).sort()),
    ).toEqual(expected.map((x) => x.id).sort())
  }
})
test("Backgrounds respond to the keyboard and retain focus", async ({ page }) => {
  for (const id of ["ion-helix", "olive-window", "axis-tower"]) {
    await page.goto("/?piece=" + id)
    const scene = page.locator("dialog[open] .fg-" + id.replaceAll("-", ""))
    const button = scene.locator("button")
    await expect(button).toHaveAttribute("aria-pressed", "false")
    await button.press("Enter")
    await expect(button).toHaveAttribute("aria-pressed", "true")
    await expect(button).toBeFocused()
    await button.click()
    await expect(scene).toHaveAttribute("data-alt", "false")
  }
})
test.describe("Mobile scene", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce" })
  test("tap changes the tower without motion", async ({ page }) => {
    await page.goto("/?piece=axis-tower")
    const scene = page.locator("dialog[open] .fg-axistower")
    await scene.locator("button").tap()
    await expect(scene).toHaveAttribute("data-alt", "true")
    expect(await scene.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  })
})
