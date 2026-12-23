import { expect, type Page } from "@playwright/test"
import registry from "../src/registry.json" with { type: "json" }

const registryIds = registry.map((piece) => piece.id)

// Scroll through the requested previews so tests can address their inner controls.
export async function visitPreviews(page: Page, first?: string, last?: string) {
  const cards = page.locator("article[data-piece]")
  await cards.first().waitFor()
  const ids = await cards.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-piece")),
  )
  // Named ranges describe the source registry, even when All is shuffled.
  const start = first ? registryIds.indexOf(first) : 0
  const end = last ? registryIds.indexOf(last) : registryIds.length - 1
  expect(start).toBeGreaterThanOrEqual(0)
  expect(end).toBeGreaterThanOrEqual(start)
  if (first) expect(ids).toContain(first)
  if (last) expect(ids).toContain(last)
  const selected = registryIds.slice(start, end + 1).filter((id) => ids.includes(id))
  // Wait until layout is stable before measuring rows for the lazy previews.
  await page.evaluate(() => document.fonts.ready)
  await cards.evaluateAll(async (nodes, ids) => {
    // These suites address multiple offscreen controls by locator. Interact with
    // the empty stage (never the inner buttons) so the preview retains its state.
    // activity.spec.ts exercises normal scrolling without retaining previews.
    for (const node of nodes) {
      if (ids.includes(node.getAttribute("data-piece"))) {
        node.querySelector(".stage")?.dispatchEvent(new MouseEvent("click", { bubbles: true }))
      }
    }
    let bottom = 0
    for (const node of nodes) {
      if (!ids.includes(node.getAttribute("data-piece"))) continue
      const y = node.getBoundingClientRect().top + scrollY
      if (y < bottom) continue
      node.scrollIntoView({ block: "start", behavior: "instant" })
      bottom = scrollY + innerHeight
      if (ids.length > 100) {
        // Give the observer time to mount this row even on software-rendered CI.
        const until = performance.now() + 1500
        while (!node.querySelector(".demo > div") && performance.now() < until) {
          await new Promise((resolve) => requestAnimationFrame(resolve))
        }
      }
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    }
    // A row near the viewport edge can shift when a font arrives. Visit any
    // missed tiles explicitly instead of waiting for an offscreen intersection.
    for (const node of nodes) {
      if (!ids.includes(node.getAttribute("data-piece")) || node.querySelector(".demo > div"))
        continue
      node.scrollIntoView({ block: "center", behavior: "instant" })
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    }
    scrollTo({ top: 0, behavior: "instant" })
  }, selected)
  await expect(
    page.locator(selected.map((id) => 'article[data-piece="' + id + '"] .demo > div').join(",")),
  ).toHaveCount(selected.length)
}

// Set a known language before interacting with a control by its English label.
export async function englishDemo(page: Page, id: string) {
  await page.locator('[data-piece="' + id + '"] .demoBadge select').selectOption("en")
}

export async function chooseSiteLanguage(page: Page, lang: string, touch = false) {
  const trigger = page.locator(".localeTrigger")
  const option = page.locator('[data-site-lang="' + lang + '"]')
  if (touch) {
    await trigger.tap()
    await option.tap()
  } else {
    await trigger.click()
    await option.click()
  }
  await expect(page.locator("html")).toHaveAttribute("lang", lang)
  await expect(page.locator(".localeFlight")).toHaveCount(0)
}
