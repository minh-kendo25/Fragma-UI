import { expect, test } from "@playwright/test"
import { readFileSync } from "node:fs"
import catalog from "../src/registry.json" with { type: "json" }
import { defaults, design, prompt } from "../src/design"
import type { LoadedPiece } from "../src/catalog"

test("every prompt has matching references and the card integration follows the selected sections", () => {
  for (const entry of catalog) {
    const piece = {
      ...entry,
      slug: entry.name.toLowerCase().replaceAll(" ", "-"),
      source: readFileSync("src/pieces/" + entry.id + ".tsx", "utf8"),
    } as LoadedPiece
    const spec = design(piece, defaults, "en")
    expect(spec.dimensions.length, entry.id).toBeGreaterThan(0)
    const isCard = piece.features.includes("product-cards")
    const image = piece.source.match(/"(\/products\/\w+\.webp)"/)?.[1]
    const languages = isCard ? (["vi", "en", "ja", "ko", "zh-Hans", "zh-Hant"] as const) : (["en"] as const)
    for (const language of languages) {
      const text = prompt(piece, defaults, language, "React", [true, true, true, true])
      expect(text).toContain("/components/" + piece.slug + "/")
      expect(text).toContain("/src/pieces/" + entry.id + ".tsx")
      if (!isCard) continue
      expect(text).toContain("onAdd(name, variant, price)")
      if (image) expect(text).toContain("https://fragmaui.io.vn" + image)
      const motion = prompt(piece, defaults, language, "Vue", [false, true, false, false])
      expect(motion).not.toContain("onAdd(name, variant, price)")
      expect(motion).not.toContain("/products/")
    }
  }
})
