import { test, expect } from "@playwright/test"
test("Portfolio filter and editable ID export", async ({ page }) => {
  await page.goto("/")
  await page.locator(".partFilters").getByRole("button", { name: "Content", exact: true }).click()
  await page
    .locator(".featureFilters")
    .getByRole("button", { name: /Portfolio/ })
    .click()
  await expect(page.locator("article")).toHaveCount(50)
  await page.goto("/components/lanyard-id/")
  await page.getByRole("button", { name: "Preview", exact: true }).first().click()
  const dialog = page.locator("dialog[open]").last()
  const badge = dialog.locator(".fg-lanyardid button")
  await expect(badge).toBeVisible()
  await dialog.locator("summary").first().click()
  await dialog.getByPlaceholder("Mika Ito").fill("Minh")
  await expect(badge).toContainText("Minh")
  await dialog.locator('input[type="file"]').setInputFiles("public/favicon.png")
  await expect(badge.locator("img")).toHaveAttribute("src", /^data:image/)
  await badge.click()
  await expect(badge).toContainText("hello@example.com")
  await badge.press("Enter")
  await expect(badge).toContainText("Minh")
  await dialog.locator(".tools button").nth(1).click()
  await expect(dialog.locator("pre")).toContainText('name: "Minh"')
  await expect(dialog.locator("pre")).toContainText("data:image/")
  await dialog.locator(".tools button").nth(2).click()
  await expect(dialog.locator("pre")).toContainText("Minh")
  await expect(dialog.locator("pre")).not.toContainText("data:image/")
})
test.describe("mobile portfolio", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" })
  test("project deck responds to touch and respects reduced motion", async ({ page }) => {
    await page.goto("/components/project-deck/")
    await page.getByRole("button", { name: "Preview", exact: true }).first().click()
    const deck = page.locator("dialog[open] .fg-projectdeck")
    await deck.locator("button").tap()
    await expect(deck).toContainText("Tidal")
    expect(await deck.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  })
})
test("badge springs back after pointer release", async ({ page }) => {
  await page.goto("/components/lanyard-id/")
  await page.getByRole("button", { name: "Preview", exact: true }).first().click()
  const badge = page.locator("dialog[open] .fg-lanyardid .pivot")
  const box = await badge.locator("button").boundingBox()
  if (!box) throw Error("Missing ID")
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width, box.y + box.height / 2, { steps: 6 })
  expect(await badge.evaluate((el) => el.style.transform)).toContain("rotate")
  await page.mouse.up()
  await expect(badge).toContainText("Mika")
  await expect.poll(() => badge.evaluate((el) => el.style.transform)).toBe("")
})

test("portfolio materials follow input, including the CV download", async ({ page }) => {
  const preview = async (slug: string) => {
    await page.goto("/components/" + slug + "/")
    await page.getByRole("button", { name: "Preview", exact: true }).first().click()
    return page.locator("dialog[open] .fg-" + slug.replaceAll("-", ""))
  }
  const book = await preview("passport-profile")
  await book.locator("button").press("Enter")
  await expect(book.locator(".ink")).toContainText("TOKYO")
  await expect(book.locator(".leaf")).toBeHidden()
  const vinyl = await preview("vinyl-profile")
  await vinyl.locator(".vinyl").click()
  await expect(vinyl).toContainText("35mm film")
  const wallet = await preview("pocket-bio")
  for (const [label, value] of [
    ["Work", "Available in July"],
    ["Contact", "hello@example.com"],
  ]) {
    await wallet.getByRole("button", { name: label }).click()
    await expect(wallet.locator(".insert")).toContainText(value)
    await expect
      .poll(() =>
        wallet.evaluate(
          (el) =>
            el.querySelector(".insert div")!.getBoundingClientRect().bottom <=
            el.querySelector(".pouch")!.getBoundingClientRect().top,
        ),
      )
      .toBeTruthy()
  }
  const carousel = await preview("floating-gallery")
  await carousel.locator("button").first().press("ArrowLeft")
  await expect(carousel.locator(".caption")).toContainText("Index")
  await carousel.locator("button").first().press("ArrowRight")
  await expect(carousel.locator(".caption")).toContainText("Forma")
  const index = await preview("project-index")
  await index.locator("button").nth(1).hover()
  await expect(index.locator(".label")).toContainText("Digital product")
  expect(
    await index
      .locator(".print")
      .first()
      .evaluate((el) => el.offsetWidth / el.parentElement!.offsetWidth),
  ).toBeCloseTo(3, 1)
  const cv = await preview("resume-fold")
  const result = page.waitForEvent("download")
  await cv.locator(".slip").click()
  expect((await result).suggestedFilename()).toBe("resume.txt")
  await expect(cv.locator(".slip")).toHaveAttribute("data-tear", "false")
})
