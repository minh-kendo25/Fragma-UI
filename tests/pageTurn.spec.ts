import { test, expect, type Page } from "@playwright/test"

async function openReader(page: Page) {
  await page.goto("/?piece=page-turn")
  const dialog = page.getByRole("dialog")
  await dialog.getByLabel("Demo language", { exact: true }).selectOption("en")
  const reader = dialog.locator(".fg-pageturn")
  await expect(reader.locator(".title9")).toHaveText("The reef")
  return reader
}

test("Page Turn keeps two printed faces while the corner follows the pointer", async ({ page }) => {
  const reader = await openReader(page)
  const surface = reader.locator(".surface")
  const rect = (await surface.boundingBox())!
  const x = rect.x + rect.width - 5,
    y = rect.y + rect.height - 5
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x - rect.width * 0.15, y - 5)
  const back = reader.locator(".verso")
  await expect(back).toBeVisible()
  await expect(reader.locator(".front")).toContainText("The reef")
  await expect(reader.locator(".title9")).toHaveText("Salt wind")
  const first = await back.evaluate((n) => getComputedStyle(n).transform)
  await page.mouse.move(x - rect.width * 0.72, y - 10)
  const geometry = await back.evaluate((n) => {
    const css = getComputedStyle(n)
    const m = new DOMMatrix(css.transform)
    return { clip: css.clipPath, transform: css.transform, determinant: m.a * m.d - m.b * m.c }
  })
  expect(geometry.clip).toContain("polygon")
  expect(geometry.transform).not.toBe(first)
  expect(geometry.determinant).toBeCloseTo(-1)
  await page.mouse.move(x - rect.width * 0.12, y)
  await page.mouse.up()
  await expect(back).toHaveCount(0)
  await expect(reader.locator(".title9")).toHaveText("The reef")

  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x - rect.width * 0.6, y - 15)
  await page.mouse.up()
  await expect(back).toHaveCount(0)
  await expect(reader.locator(".title9")).toHaveText("Salt wind")
  await reader.getByLabel("Night reading").click()
  await reader.getByLabel("Previous chapter").press("Enter")
  await expect(back).toBeVisible()
  await expect(back).toHaveCount(0)
  await expect(reader.locator(".title9")).toHaveText("The reef")
  await expect(reader.getByLabel("Previous chapter")).toBeFocused()
  await reader.getByRole("button", { name: /Tide pools/ }).click()
  await expect(reader.locator(".front")).toContainText("The reef")
  await expect(back).toHaveCount(0)
  await expect(reader.locator(".title9")).toHaveText("Tide pools")
})

test.describe("Page Turn on touch screens", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })
  test("cancel, swipe and reduced motion keep the right chapter", async ({ page }) => {
    const reader = await openReader(page)
    const surface = reader.locator(".surface")
    await surface.scrollIntoViewIfNeeded()
    const rect = (await surface.boundingBox())!
    const input = await page.context().newCDPSession(page)
    const swipe = async () => {
      const y = rect.y + rect.height * 0.23
      await input.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: rect.x + rect.width * 0.9, y }],
      })
      await input.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: rect.x + rect.width * 0.3, y }],
      })
    }
    await swipe()
    await expect(reader.locator(".verso")).toBeVisible()
    await input.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] })
    await expect(reader.locator(".turn")).toHaveCount(0)
    await expect(reader.locator(".title9")).toHaveText("The reef")
    await swipe()
    await input.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
    await expect(reader.locator(".turn")).toHaveCount(0)
    await expect(reader.locator(".title9")).toHaveText("Salt wind")
    await page.emulateMedia({ reducedMotion: "reduce" })
    await reader.getByLabel("Next chapter").tap()
    await expect(reader.locator(".title9")).toHaveText("Tide pools")
    await expect(reader.locator(".turn")).toHaveCount(0)
    await reader.getByLabel("Next chapter").press("ArrowRight")
    await expect(reader.locator(".title9")).toHaveText("The reef")
    await page.keyboard.press("ArrowLeft")
    await expect(reader.locator(".title9")).toHaveText("Tide pools")
    await expect(reader.locator(".turn")).toHaveCount(0)
  })
})
