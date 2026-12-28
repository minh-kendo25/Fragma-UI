import { expect, test, type Page } from "@playwright/test"
import { readFileSync } from "node:fs"
import catalog from "../src/registry.json" with { type: "json" }
import japanese from "../src/pieceNames.ja.json" with { type: "json" }
import { defaults, prompt } from "../src/design"
import { demoLanguages, demoSource, type DemoLocale } from "../src/demoLanguages"
import { description } from "../src/descriptions"
import type { LoadedPiece } from "../src/catalog"

test("Each language describes the selected piece in the exported prompt", () => {
  test.setTimeout(90000)
  const scripts = {
    en: /[a-z]/i,
    vi: /[a-z]/i,
    ja: /[ぁ-ヿ]/,
    ko: /[가-힣]/,
    "zh-Hans": /\p{Script=Han}/u,
    "zh-Hant": /\p{Script=Han}/u,
  }
  expect(Object.keys(demoLanguages).sort()).toEqual(Object.keys(scripts).sort())
  const seen = new Map<string, string>()
  function unique(scope: string, text: string, id: string) {
    const key = scope + " " + text.normalize("NFKC").trim().toLowerCase()
    const previous = seen.get(key)
    if (previous) throw new Error(scope + " repeated for " + previous + " and " + id + " — " + text)
    seen.set(key, id)
  }
  for (const piece of catalog) {
    const raw = readFileSync("src/pieces/" + piece.id + ".tsx", "utf8")
    const slug = piece.name.toLowerCase().replaceAll(" ", "-")
    const title = japanese[piece.id as keyof typeof japanese]
    expect(title, piece.id).toBeTruthy()
    unique("ja title", title, piece.id)
    for (const lang of Object.keys(demoLanguages) as DemoLocale[]) {
      const source = demoSource(raw, piece.id, lang)
      const hint = description(piece, lang)
      const spec = { ...piece, slug, source } as LoadedPiece
      const label = piece.id + " " + lang
      const text = prompt(spec, defaults, lang, "React", [true, true, true, true])
      unique(lang + " description", hint, piece.id)
      if (lang !== "en") expect(hint, label).not.toBe(piece.behavior)
      expect(hint, label).toMatch(scripts[lang])
      expect(hint, label).not.toMatch(/�|\bundefined\b|\[object Object\]/)
      expect(text, label).toContain(piece.name)
      expect(text, label).toContain(hint)
      expect(text, label).toContain("/components/" + slug + "/")
      expect(text, label).toContain("/src/pieces/" + piece.id + ".tsx")
    }
  }
})

async function view(page: Page, slug: string) {
  await page.goto("/?piece=" + slug)
  const root = page.getByRole("dialog").locator(".fg-" + slug.replaceAll("-", ""))
  await expect(root).toBeVisible()
  return root
}

test("Cards turn between two persistent faces and honor reduced motion", async ({ page }) => {
  for (const slug of ["business-flip", "polaroid-bio", "ripple-pass", "lanyard-id"]) {
    await page.emulateMedia({ reducedMotion: "no-preference" })
    const root = await view(page, slug)
    const button = root.getByRole("button").first()
    const rotor = button.locator(".rotor")
    const faces = rotor.locator(":scope > [aria-hidden]")
    await expect(faces).toHaveCount(2)
    await expect(faces.first()).toHaveAttribute("aria-hidden", "false")
    await expect(faces.last()).toHaveAttribute("aria-hidden", "true")
    await expect(faces.first()).toHaveCSS("backface-visibility", "hidden")
    const original = await rotor.elementHandle()
    await button.click()
    await expect(button).toHaveAttribute("aria-pressed", "true")
    await expect(faces.first()).toHaveAttribute("aria-hidden", "true")
    await expect(faces.last()).toHaveAttribute("aria-hidden", "false")
    expect(await original!.evaluate((e) => e.isConnected)).toBe(true)
    await expect
      .poll(() => rotor.evaluate((n) => new DOMMatrix(getComputedStyle(n).transform).m33))
      .toBeCloseTo(-1, 3)
    await page.emulateMedia({ reducedMotion: "reduce" })
    await button.press("Enter")
    await expect(button).toHaveAttribute("aria-pressed", "false")
    await expect(faces.first()).toHaveAttribute("aria-hidden", "false")
    await expect(rotor).toHaveCSS("transition-duration", "0s")
    await expect(button).toBeFocused()
  }
})

test("The ticket stub detaches, the dock indicator travels and the plane folds before launch", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  const ticket = await view(page, "studio-ticket")
  await ticket.getByRole("button").click()
  await expect(ticket.locator(".stub")).toHaveCSS("animation-name", "StudioTicketRip")
  await expect(ticket.locator(".address")).toContainText("@")
  await ticket.getByRole("button").press("Enter")
  await expect(ticket.locator(".address")).toContainText("GUEST")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await ticket.getByRole("button").press("Space")
  await expect(ticket.locator(".address")).toContainText("@")
  await expect(ticket.locator(".stub")).toHaveCSS("animation-name", "none")
  await page.emulateMedia({ reducedMotion: "no-preference" })
  const dock = await view(page, "orbit-dock")
  await dock.getByLabel("Profile").click()
  await expect
    .poll(() =>
      dock
        .locator("nav")
        .evaluate((n) => new DOMMatrix(getComputedStyle(n, "::before").transform).m41),
    )
    .toBeCloseTo(176, 1)
  await expect(dock.getByLabel("Profile")).toHaveAttribute("aria-pressed", "true")
  const lap = () =>
    dock.getByLabel("Profile").evaluate((n) => getComputedStyle(n, "::after").animationName)
  expect(await lap()).toBe("OrbitDockLap")
  await page.emulateMedia({ reducedMotion: "reduce" })
  expect(await lap()).toBe("none")
  await dock.getByLabel("Profile").press("ArrowRight")
  await expect(dock.getByLabel("Home")).toBeFocused()
  await dock.getByLabel("Home").press("Enter")
  await expect(dock.getByLabel("Home")).toHaveAttribute("aria-pressed", "true")
  await page.emulateMedia({ reducedMotion: "no-preference" })
  const mail = await view(page, "airfold-mail")
  await mail.getByText("Send preview").click()
  await expect(mail.locator(".upper b")).toHaveCSS("animation-name", "fgAirFold")
  await expect(mail.locator(".lower b")).toHaveCSS("animation-name", "fgAirFoldBottom")
  await mail.getByText("Undo").click()
  await expect(mail.locator(".plane")).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await mail.getByText("Send preview").press("Enter")
  await expect(mail.locator(".plane")).toBeHidden()
  await expect(mail.getByRole("status")).toContainText("Postcard delivered")
})
