import type { LoadedPiece as Piece } from "./catalog"
export const defaults = {
  speed: 1,
  frost: 16,
  bend: 32,
  intensity: 1,
  wordmark: "Fragma",
  accent: "",
  bounce: 0.82,
  stiffness: 210,
  damping: 20,
  spring: false,
}
export type Settings = typeof defaults

// Sample a damped unit-mass oscillator for CSS linear(). Pin both endpoints.
export function springCurve({ stiffness, damping }: Settings) {
  const points = [0]
  let x = 0,
    v = 0
  for (let i = 1; i <= 50; i++) {
    for (let j = 0; j < 5; j++) {
      v += (stiffness * (1 - x) - damping * v) / 250
      x += v / 250
    }
    points.push(i === 50 ? 1 : Number(x.toFixed(4)))
  }
  return "linear(" + points.join(",") + ")"
}
export function controls(piece: Piece) {
  const src = piece.source
  return {
    accent: src.match(/var\(--fg-accent,(#[\da-f]{6})\)/i)?.[1],
    rate:
      piece.id === "ReedGlass" || src.includes("--fg-rate") || src.includes("function Surface("),
    bend: src.includes("function Optic("),
    frost: src.includes("--fg-frost"),
    intensity: src.includes("function Surface("),
    curve: src.includes("--fg-curve"),
    bounce: piece.id === "GravityWell",
  }
}
export function tuned(piece: Piece, settings: Settings) {
  const { speed, accent, bounce, spring } = settings
  let src = piece.source.replaceAll(
    "var(--fg-frost,16px)",
    "var(--fg-frost," + settings.frost + "px)",
  )
  if (settings.bend !== 32) src = src.replace(/\b(power|bend)\s*=\s*32\b/g, "$1 = " + settings.bend)
  if (settings.intensity !== 1)
    src = src.replace(/\bintensity\s*=\s*1\b/, "intensity = " + settings.intensity)
  if (speed !== 1) {
    src = src
      .replaceAll("var(--fg-rate,1)", "var(--fg-rate," + speed + ")")
      .replace(/\bspeed\s*=\s*1\b/, "speed = " + speed)
  }
  if (bounce !== defaults.bounce) src = src.replace(/\bbounce\s*=\s*0?\.82/, "bounce = " + bounce)
  if (accent)
    src = src.replace(/var\(--fg-accent,#[\da-f]{6}\)/gi, "var(--fg-accent," + accent + ")")
  if (spring)
    src = src.replace(
      /var\(--fg-curve,cubic-bezier\([^)]*\)\)/g,
      "var(--fg-curve," + springCurve(settings) + ")",
    )
  if (piece.id === "SignalFlag")
    src = src.replace(
      /wordmark\s*=\s*"Fragma"/,
      () => "wordmark = " + JSON.stringify(settings.wordmark),
    )
  return src
}
