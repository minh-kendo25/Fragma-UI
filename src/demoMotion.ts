import type { Piece } from "./catalog"

// Most posters use strong for the main lettering. Keep the effect inside the
// gallery, away from exported code, the card frame and existing control animations.
const lettering: Record<string, string> = {
  FluxGarden: ".hud .row b",
  PrismShift: ".hud .row b",
  StudioShell: ".poster > b",
  PageTurn: ".title9",
  VelvetParcel: "button > b",
  MercuryType: ".fallback, .fg-surface canvas",
  EchoHero: ".headline",
  SilkField: "button > span",
  NeonTrace: "[data-lit]",
  RippleType: ".pond canvas",
  InkProof: "b",
  SliceGallery: "h3",
  FolioFooter: "footer > button",
  FrostForecast: "button > span, button > small",
  LaunchButton: "a",
  AeroIsland: "button > span",
}

export function liftDemo(stage: HTMLElement, piece: Piece) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !stage.animate) return
  const selector =
    piece.part === "loading"
      ? ".loader > span"
      : piece.part === "not-found"
        ? "strong + b"
        : (lettering[piece.id] ?? ".face12 b, strong")

  const animations = Array.from(stage.querySelectorAll(selector), (node) => {
    // The two canvas posters bake the word into the image. A small overscan
    // keeps the edges covered even at the high point of the lift.
    const canvas = node.tagName === "CANVAS"
    return node.animate(
      [
        {
          transform: "none",
          easing: "cubic-bezier(.2,.7,.3,1)",
        },
        {
          transform: canvas ? "translateY(-1%) scale(1.022)" : "translateY(-4px) scale(1.012)",
          offset: 0.34,
          easing: "ease-in-out",
        },
        {
          transform: canvas ? "translateY(.15%) scale(1.004)" : "translateY(.6px) scale(.999)",
          offset: 0.76,
          easing: "ease-out",
        },
        { transform: "none" },
      ],
      { id: "demo-language-lift", duration: 480, composite: "add" },
    )
  })
  return () => animations.forEach((animation) => animation.cancel())
}
