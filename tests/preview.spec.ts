import { expect, test } from "@playwright/test"
test("About opens a temporary preview only after ten taps and a valid response", async ({
  page,
}) => {
  await page.route("https://avatars.githubusercontent.com/**", (r) => r.abort())
  await page.goto("/")
  const open = page.locator(".aboutLink")
  const avatar = page.locator(".authorBox .avatar")
  const input = page.locator("#preview-pin")
  await open.click()
  await avatar.click({ clickCount: 9 })
  await expect(input).toHaveCount(0)
  await avatar.press("Enter")
  await expect(input).toBeFocused()
  const gate = page.locator(".previewGate")
  expect(await gate.locator(".gateCore svg").evaluate((svg) => svg.clientWidth)).toBeGreaterThan(36)
  expect(await gate.locator(".gateField svg").evaluate((svg) => svg.clientWidth)).toBeGreaterThan(
    280,
  )
  await page.route("**/api/preview", (r) =>
    r.request().postDataJSON().pin === "123456"
      ? r.fulfill({
          contentType: "application/octet-stream",
          body: "<main><header><h2>Group</h2></header><article><h2>Draft</h2><div style='height:1200px'></div></article></main>",
        })
      : r.fulfill({ status: 403 }),
  )
  await input.fill("000000")
  await expect(gate.locator(".gateDigits [data-lit=true]")).toHaveCount(6)
  await input.press("Enter")
  await expect(page.locator(".previewGate [role=alert]")).not.toBeEmpty()
  await expect(page.locator(".previewGate iframe")).toHaveCount(0)
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const word = document.querySelector(".localeWord")
      if (word?.querySelector("img")) {
        document.body.dataset.flight = word.textContent || ""
        observer.disconnect()
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })
  })
  await input.fill("123456")
  await input.press("Enter")
  await expect(page.locator("body")).toHaveAttribute("data-flight", "Developer")
  await expect(gate).toHaveCount(0)
  const frame = page.locator(".privateGrid")
  await expect(frame).toHaveAttribute("sandbox", "allow-scripts")
  await expect(page.locator(".intro h1")).toContainText("Developer Mode")
  const tab = page.locator(".devNew")
  await expect(tab).toHaveAttribute("aria-pressed", "true")
  await expect(page.frameLocator(".privateGrid").locator("article")).toBeVisible()
  await expect.poll(() => frame.evaluate((el) => el.clientHeight)).toBeGreaterThan(1200)
  const search = page.locator(".intro input")
  await search.fill("absent")
  await expect(page.locator(".empty")).toBeVisible()
  await search.fill("draft")
  await expect(page.locator(".empty")).toHaveCount(0)
  await page.locator(".devNew + button").click()
  await expect(frame).toHaveCount(0)
  await tab.click()
  await expect(frame).toBeVisible()
  await page.locator(".devLock").click()
  await expect(tab).toHaveCount(0)
  await expect(open).toBeFocused()
  await open.click()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await avatar.click({ clickCount: 10 })
  await expect(input).toBeVisible()
  expect(await gate.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  await page.keyboard.press("Escape")
  await open.click()
  await expect(avatar).toBeVisible()
  await expect(input).toHaveCount(0)
  await page.setViewportSize({ width: 375, height: 800 })
  await avatar.click({ clickCount: 10 })
  await input.fill("123456")
  await input.press("Enter")
  await expect(frame).toBeVisible()
  await expect(page.locator(".localeFlight")).toHaveCount(0)
  expect(
    await page.locator(".intro h1").evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0)
  await page.locator(".devNew + button").click()
  await tab.click()
  await page.reload()
  await expect(tab).toHaveCount(0)
})
