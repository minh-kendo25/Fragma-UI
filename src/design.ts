import { dashboardNotes, guidance, productBrief, visualBrief } from "./promptGuide"
import { deviceName, translator, type Language } from "./siteText"
import { description } from "./descriptions"
import type { LoadedPiece as Piece } from "./catalog"

export const platforms = [
  "React + TypeScript",
  "Vue 3",
  "Svelte",
  "HTML + CSS + JS",
  "Flutter",
  "React Native",
  "SwiftUI",
  "Kotlin Compose",
  "Rust · Dioxus 0.7",
  "Tauri + React",
  "C# WPF",
  "Qt Quick",
]
import { controls, tuned, type Settings } from "./tuning"
export * from "./tuning"
export function design(piece: Piece, settings: Settings, lang: Language) {
  const source = tuned(piece, settings)
  const { accent, curve, bounce, rate } = controls(piece)
  const palette = [...new Set(source.match(/#[0-9a-f]{3,8}\b/gi))].slice(0, 8)
  const timing = [
    ...new Set(
      Array.from(
        source.matchAll(/(\d*\.?\d+)(ms|s)\b/g),
        (m) => Math.round((Number(m[1]) * (m[2] === "ms" ? 1 : 1000)) / settings.speed) + "ms",
      ),
    ),
  ].slice(0, 7)
  // Read complete declarations so fluid units, shorthands and clamp() survive export.
  const dimensions = new Set<string>()
  for (const [, css] of source.matchAll(/<style>\{\x60([\s\S]*?)\x60\}<\/style>/g)) {
    for (const [, prop, value] of css.matchAll(
      /(?:^|[;{])\s*((?:min-|max-)?(?:width|height)|aspect-ratio|padding(?:-[a-z-]+)?|(?:row-|column-)?gap|border-radius)\s*:\s*([^;{}]+)/g,
    )) {
      if (value.length <= 140) dimensions.add(prop + ": " + value.trim())
      if (dimensions.size >= 8) break
    }
  }
  return {
    name: piece.name,
    devices: piece.devices,
    reference: piece.size,
    behavior: description(piece, lang),
    palette,
    dimensions: [...dimensions],
    ...(accent ? { accent: settings.accent || accent } : {}),
    ...(controls(piece).bend ? { refraction: settings.bend } : {}),
    ...(controls(piece).frost ? { glassBlur: settings.frost + "px" } : {}),
    ...(rate ? { speed: settings.speed } : {}),
    ...(controls(piece).intensity ? { pointerGain: settings.intensity } : {}),
    ...(piece.id === "SignalFlag" ? { wordmark: settings.wordmark } : {}),
    ...(timing.length ? { timing } : {}),
    ...(curve
      ? {
          easing: settings.spring
            ? { stiffness: settings.stiffness, damping: settings.damping }
            : source.match(/cubic-bezier\([^)]+\)/)?.[0],
        }
      : {}),
    ...(bounce ? { restitution: settings.bounce } : {}),
  }
}

export const options = ["Layout", "Motion", "Accessibility", "Integration"] as const
export function prompt(
  piece: Piece,
  settings: Settings,
  lang: Language,
  stack: string,
  include: boolean[],
  reference = false,
  source = tuned(piece, settings),
) {
  const t = translator(lang)
  const spec = design(piece, settings, lang)
  const g = guidance[lang]
  const lines = [
    g.ask,
    g.mode,
    t("Implement {name} in {stack} in my current project.")
      .replace("{name}", piece.name)
      .replace("{stack}", stack),
    spec.behavior,
    include[3] && piece.features.includes("dashboard") && dashboardNotes[lang],
    piece.features.includes("product-cards") && productBrief(source, lang, include[0], include[3]),
    source.match(/const defaultLabels = \{[^}]+\}/)?.[0],
    g.inspect +
      "\nDemo · https://fragmaui.io.vn/components/" +
      piece.slug +
      "/\nGitHub · https://github.com/minh-kendo25/Fragma-UI/blob/main/src/pieces/" +
      piece.id +
      ".tsx",
    include[0] &&
      piece.id === "IndexHeader" &&
      [g.chapter, "01 → #fc5934 · 02 → #f0cf53 · 03 → #bc9bed · 04 → #aacabc"].join("\n"),
    spec.wordmark !== undefined && t("Flag text") + " " + JSON.stringify(spec.wordmark),
    include[0] &&
      [
        g.layout,
        spec.devices.map((d) => deviceName(d, lang)).join(" / "),
        spec.reference,
        spec.palette.join(" "),
        spec.refraction !== undefined && t("Refraction") + " " + spec.refraction,
        spec.glassBlur && t("Glass blur") + " " + spec.glassBlur,
        spec.accent && t("Accent") + " " + spec.accent,
      ]
        .filter(Boolean)
        .join("\n"),
    include[1] &&
      [
        g.motion,
        t("Respect reduced motion."),
        spec.speed && spec.speed + "×",
        spec.pointerGain !== undefined && t("Pointer gain") + " " + spec.pointerGain,
        spec.easing && JSON.stringify(spec.easing),
        spec.restitution && t("Restitution") + " " + spec.restitution,
      ]
        .filter(Boolean)
        .join("\n"),
    visualBrief(source, lang, include[0], include[1], piece.edition === 26 || piece.edition === 30),
    include[2] &&
      t(
        "Support touch, keyboard and screen readers. Preserve visible focus, meaningful labels and a logical tab order.",
      ),
    include[3] &&
      t(
        "Use existing data and navigation. Return runnable code, setup steps and an integration example. Check widths of 360, 768 and 1280px.",
      ),
    include[3] && g.check,
  ]
  if (reference)
    lines.push(
      t(
        "Use this React reference for state, props and interactions. Write the result in {stack}.",
      ).replace("{stack}", stack),
      "```tsx\n" + source + "\n```",
    )
  return lines.filter(Boolean).join("\n\n")
}
export function download(name: string, data: string) {
  const url = URL.createObjectURL(new Blob([data], { type: "text/plain;charset=utf-8" }))
  const a = document.createElement("a")
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
