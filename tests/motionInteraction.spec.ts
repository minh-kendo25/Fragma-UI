import { test, expect, type Page } from "@playwright/test"

async function piece(page: Page, slug: string, name: string) {
  await page.goto("/?piece=" + slug)
  const root = page.getByRole("dialog").locator(".fg-" + name)
  await expect(root).toBeVisible()
  return root
}

test("inline search consumes Escape once and returns focus", async ({ page }) => {
  const root = await piece(page, "archive-search", "searchheader")
  const button = root.getByRole("button")
  await button.click()
  const input = root.getByRole("textbox")
  await expect(input).toBeFocused()
  const field = (await input.boundingBox())!
  const close = (await button.boundingBox())!
  expect(Math.abs(field.y + field.height / 2 - close.y - close.height / 2)).toBeLessThan(1)
  await input.press("Escape")
  await expect(button).toBeFocused()
  await expect(input).toHaveCount(0)
  await button.press("Enter")
  await expect(input).toBeFocused()
})

test.use({ hasTouch: true })
for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test("folds keep hidden content out of tab order " + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    for (const [slug, name, selector] of [
      ["folder-tree", "foldertree", ".fold"],
      ["index-footer", "indexfooter", ".fold"],
      ["nova-header", "novaheader", "nav"],
      ["boarding-pass", "passcard", ".stub"],
    ]) {
      const root = await piece(page, slug, name)
      const button = root.getByRole("button").last()
      const fold = root.locator(selector).last()
      await expect(fold).toHaveCSS("height", "0px")
      await button.tap()
      await expect(button).toHaveAttribute("aria-expanded", "true")
      await expect(fold).not.toHaveAttribute("inert", "")
      await expect.poll(() => fold.evaluate((el) => el.clientHeight)).toBeGreaterThan(10)
      if (reducedMotion === "reduce")
        expect(await root.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
      await button.press("Space")
      await expect(fold).toHaveCSS("height", "0px")
      await expect(fold).toHaveAttribute("inert", "")
      await expect(button).toBeFocused()
    }
  })
  test(
    "elastic indicators settle on the last selected option " + reducedMotion,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion })
      for (const [slug, name, selector] of [
        ["sliding-tabs", "segmenttabs", "label"],
        ["lagoon-dock", "lagoondock", "button"],
      ]) {
        const root = await piece(page, slug, name)
        const items = root.locator(selector)
        await items.last().click()
        await items.first().click()
        if (selector === "label") await root.getByRole("radio").first().press("ArrowRight")
        else await items.nth(1).press("Enter")
        if (reducedMotion === "reduce")
          expect(await root.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
        await expect
          .poll(async () => {
            const a = (await root.locator("i").boundingBox())!
            const b = (await items.nth(1).boundingBox())!
            return Math.abs(a.x - b.x) + Math.abs(a.width - b.width)
          })
          .toBeLessThan(1)
      }
    },
  )
}
test("reduced motion also disables the billing thumb", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  const root = await piece(page, "plan-switch", "planswitch")
  const billing = root.locator(".annual")
  await billing.click()
  await expect(billing).toHaveAttribute("aria-pressed", "false")
  expect(await root.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
})
