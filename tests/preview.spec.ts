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
      ? r.fulfill({ contentType: "application/octet-stream", body: "<h1>Draft</h1>" })
      : r.fulfill({ status: 403 }),
  )
  await input.fill("000000")
  await expect(gate.locator(".gateDigits [data-lit=true]")).toHaveCount(6)
  await input.press("Enter")
  await expect(page.locator(".previewGate [role=alert]")).not.toBeEmpty()
  await expect(page.locator(".previewGate iframe")).toHaveCount(0)
  await input.fill("123456")
  await input.press("Enter")
  await expect(page.frameLocator(".previewGate iframe").locator("h1")).toHaveText("Draft")
  await page.locator(".previewHead button").click()
  await expect(avatar).toBeFocused()
  await page.emulateMedia({ reducedMotion: "reduce" })
  await avatar.click({ clickCount: 10 })
  await expect(input).toBeVisible()
  expect(await gate.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0)
  await page.keyboard.press("Escape")
  await open.click()
  await expect(avatar).toBeVisible()
  await expect(input).toHaveCount(0)
})
