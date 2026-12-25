import { test, expect, type Page } from "@playwright/test"

async function gallery(page: Page) {
  await page.clock.install()
  await page.goto("/?part=header")
  await page.locator(".grid article").first().waitFor()
  await page.evaluate(() => window.scrollTo(0, innerHeight + 2))
  await page.waitForFunction(() => scrollY >= innerHeight)
  return page.locator(".starInvite")
}
for (const [selector, days] of [
  [".starClose", 3],
  [".starActions button", 7],
] as const) {
  test("GitHub invite waits and snoozes for " + days + " days", async ({ page }) => {
    const card = await gallery(page)
    await expect(card).toHaveCount(0)
    await page.clock.fastForward(31000)
    await expect(card).toBeVisible()
    await page.locator(".aboutLink").click()
    await expect(card).toBeHidden()
    await page.locator(".closeAbout").click()
    await card.locator(selector).click()
    await expect(card).toHaveCount(0)
    const remaining = await page.evaluate(
      () => Number(localStorage.getItem("fragma.starInvite")) - Date.now(),
    )
    expect(remaining).toBeGreaterThan(days * 86400000 - 10000)
    expect(remaining).toBeLessThanOrEqual(days * 86400000)
    await page.reload()
    await page.evaluate(() => window.scrollTo(0, innerHeight + 20))
    await page.clock.fastForward(32000)
    await expect(card).toHaveCount(0)
  })
}
test("star flight preserves scroll and provides a link when tabs are blocked", async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => null
  })
  const card = await gallery(page)
  await page.clock.fastForward(31000)
  await expect(card).toBeVisible()
  const top = await page.evaluate(() => scrollY)
  await card.locator("a").click()
  await expect(page.locator(".starTrail svg")).toBeVisible()
  await expect(card.locator("a")).toHaveText("Open GitHub")
  await expect(card.locator("a")).toHaveAttribute(
    "href",
    "https://github.com/minh-kendo25/Fragma-UI",
  )
  expect(await page.evaluate(() => scrollY)).toEqual(top)
  expect(await page.evaluate(() => localStorage.getItem("fragma.starInvite"))).toBe("opened")
})
test("mobile invite supports reduced motion and direct navigation", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.emulateMedia({ reducedMotion: "reduce" })
  await context.route("https://github.com/**", (route) => route.fulfill({ body: "repo" }))
  await page.addInitScript(() => localStorage.setItem("fragma.lang", '"vi"'))
  const card = await gallery(page)
  await page.clock.fastForward(31000)
  await expect(card).toBeVisible()
  expect(
    await card.evaluate(
      (el) => el.scrollWidth <= el.clientWidth && el.getAnimations({ subtree: true }).length === 0,
    ),
  ).toBe(true)
  const popup = page.waitForEvent("popup")
  await card.getByRole("link", { name: /Tặng sao/ }).press("Enter")
  await expect(await popup).toHaveURL("https://github.com/minh-kendo25/Fragma-UI")
  await expect(card).toHaveCount(0)
})
