import { test, expect } from "@playwright/test"

test("Record drag, cancellation and key repeat preserve the trigger", async ({ page }) => {
  await page.goto("/?piece=vinyl-crate")
  const sleeve = page.getByRole("dialog").locator(".fg-vinylcrate section > button")
  await sleeve.focus()
  for (const key of ["ArrowRight", "ArrowRight", "ArrowLeft"]) {
    await page.keyboard.press(key)
    await expect(sleeve).toBeFocused()
  }
  await expect(page.getByRole("dialog").locator(".fg-vinylcrate nav small")).toContainText(
    "02 / 03",
  )
  const { x, y, width, height } = (await sleeve.boundingBox())!
  for (const dir of [1, -1]) {
    await page.mouse.move(x + width / 2, y + height / 2)
    await page.mouse.down()
    await page.mouse.move(x + width / 2 + dir * 60, y + height / 2, { steps: 6 })
    await page.mouse.up()
    await expect(sleeve).toHaveAttribute("aria-expanded", String(dir > 0))
  }
  await page.mouse.down()
  await page.mouse.move(x + width / 2, y + height / 2, { steps: 4 })
  await sleeve.dispatchEvent("pointercancel", { pointerId: 1 })
  expect(await sleeve.evaluate((e) => e.style.getPropertyValue("--pull"))).toBe("")
  await page.mouse.up()
})

test("Copy confirmation resets without animation and handles clipboard denial", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          if (sessionStorage.getItem("deny")) throw Error("denied")
        },
      },
    }),
  )
  await page.goto("/?piece=copy-link")
  const button = page.getByRole("dialog").locator(".fg-copylink button")
  await button.click()
  await expect(button).toHaveText("Copied!")
  await expect(button).toHaveText("Copy link")
  await page.evaluate(() => sessionStorage.setItem("deny", "1"))
  const prompt = page.waitForEvent("dialog")
  const click = button.click()
  const dialog = await prompt
  expect(dialog.defaultValue()).toBe(page.url())
  await dialog.dismiss()
  await click
  await expect(button).toHaveText("Copy link")
})

test("Mist highlights one note at a time and clears on pause", async ({ page }) => {
  await page.goto("/?piece=mist-player")
  const player = page.getByRole("dialog").locator(".fg-mistplayer")
  const beat = player.locator("[data-sounding]")
  await player.getByLabel("Play loop").click()
  await expect(beat).toHaveCount(1)
  const position = () =>
    beat.evaluateAll((nodes) =>
      nodes[0] ? Array.from(nodes[0].parentElement!.children).indexOf(nodes[0]) : -1,
    )
  const first = await position()
  await expect.poll(position).not.toBe(first)
  await player.getByLabel("Pause loop").click()
  await expect(beat).toHaveCount(0)
})

test("Cipher OTP accepts formatted full-width digits after a failed attempt", async ({ page }) => {
  await page.goto("/?piece=cipher-otp")
  const root = page.getByRole("dialog").locator(".fg-cipherotp")
  const field = root.locator("input")
  await field.fill("111111")
  await field.press("Enter")
  await expect(field).toHaveAttribute("aria-invalid", "true")
  await field.evaluate((el) => {
    const data = new DataTransfer()
    data.setData("text/plain", "４８２-６１５")
    el.dispatchEvent(
      new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }),
    )
  })
  await expect(field).toHaveValue("482615")
  await field.press("Enter")
  await root.getByRole("button", { name: "Restart" }).click()
  await expect(field).toBeFocused()
  await expect(field).toHaveValue("")
})
test("Petal navigation wraps focus separately from selection", async ({ page }) => {
  await page.goto("/?piece=petal-bar")
  const items = page.getByRole("dialog").locator(".fg-petalbar nav button")
  await items.first().press("ArrowLeft")
  await expect(items.last()).toBeFocused()
  await expect(items.first()).toHaveAttribute("aria-pressed", "true")
  await items.last().press("Enter")
  await expect(items.last()).toHaveAttribute("aria-pressed", "true")
  await items.last().press("Home")
  await expect(items.first()).toBeFocused()
})
test("Key reset reports mismatches and accepts a correction by keyboard", async ({ page }) => {
  await page.goto("/?piece=key-reset")
  const root = page.getByRole("dialog").locator(".fg-keyreset")
  const repeat = root.getByLabel("Repeat demo text")
  await repeat.fill("other")
  await repeat.press("Enter")
  await expect(repeat).toHaveAttribute("aria-invalid", "true")
  await repeat.fill("demo123")
  await repeat.press("Enter")
  await expect(root.getByRole("status")).toHaveText("Match confirmed")
})

for (const slug of ["carbon-copy", "clip-ticket"]) {
  test(slug + " offers a selectable link if clipboard access fails", async ({ page }) => {
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async () => {
            throw Error("denied")
          },
        },
      }),
    )
    await page.goto("/?piece=" + slug)
    const root = page.getByRole("dialog").locator(".fg-" + slug.replace("-", ""))
    await root.locator("button").click()
    const fallback = root.locator("input")
    await expect(fallback).toHaveValue(page.url())
    await fallback.focus()
    expect(
      await fallback.evaluate((el: HTMLInputElement) => el.selectionEnd! - el.selectionStart!),
    ).toBe(page.url().length)
  })
}

test("Halo mixer keeps its glass surface and shows the active slider value", async ({ page }) => {
  await page.goto("/?piece=halo-mixer")
  const label = page.getByRole("dialog").locator(".fg-halomixer label").first()
  const slider = label.getByRole("slider")
  await slider.press("Home")
  await expect(label.locator(".level")).toHaveText("0%")
  await expect(label.locator(".level")).toHaveCSS("opacity", "1")
  await slider.press("End")
  await expect(slider).toHaveAttribute("aria-valuetext", "100%")
  await slider.press("Tab")
  await label.evaluate((el) => el.querySelector("input")?.blur())
  await expect(label.locator(".level")).toHaveCSS("opacity", "0")
})
test("Column Desk moves keyboard focus with the task", async ({ page }) => {
  await page.goto("/?piece=column-desk")
  const root = page.getByRole("dialog").locator(".fg-columndesk")
  for (const i of [1, 2, 0]) {
    await root.locator('[data-task="0"]').press("Enter")
    await expect(root.locator(".lane").nth(i).locator('[data-task="0"]')).toBeFocused()
  }
})

test("Branch path returns focus after cancel and selection", async ({ page }) => {
  await page.goto("/?piece=branch-path")
  const root = page.getByRole("dialog").locator(".fg-branchpath")
  const choice = root.locator(".drop button").last()
  await choice.press("Escape")
  const trigger = root.locator("nav button[aria-expanded]").nth(1)
  await expect(trigger).toBeFocused()
  await trigger.press("Enter")
  await choice.press("Enter")
  await expect(trigger).toBeFocused()
  await expect(trigger).toContainText("Final")
})
test("Hold accepts cancellation by pointer departure and by keyboard", async ({ page }) => {
  await page.goto("/?piece=magma-lock")
  const button = page.getByRole("dialog").locator(".fg-magmalock button")
  await button.focus()
  await page.keyboard.down("Space")
  await expect(button).toHaveAttribute("data-mode", "hold")
  await page.keyboard.press("Escape")
  await page.keyboard.up("Space")
  await expect(button).toHaveAttribute("data-mode", "ready")
  const { x, y, width, height } = (await button.boundingBox())!
  await page.mouse.move(x + width / 2, y + height / 2)
  await page.mouse.down()
  await expect(button).toHaveAttribute("data-mode", "hold")
  await page.mouse.move(x - 10, y)
  await expect(button).toHaveAttribute("data-mode", "ready")
  await page.mouse.up()
})
