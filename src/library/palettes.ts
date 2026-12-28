export const families = {
  Sans: "Inter, system-ui, sans-serif",
  Serif: 'Georgia, "Times New Roman", serif',
  Mono: '"SFMono-Regular", Consolas, monospace',
}
export const shadows = {
  Flat: "none",
  Soft: "0 12px 36px #0002",
  Deep: "0 24px 52px -12px #0006",
  Print: "5px 5px 0 var(--fr-ink)",
}
export const tones = ["base", "surface", "ink", "accent", "detail"] as const
export type Palette = Record<(typeof tones)[number], string> & {
  name: string
  group: string
  font: keyof typeof families
  shadow: keyof typeof shadows
  radius: number
}
function swatches(group: string, rows: string): Palette[] {
  return rows
    .trim()
    .split("\n")
    .map((line) => {
      const [title, values] = line.split("|")
      const [base, surface, ink, accent, detail, font, shadow, radius] = values.trim().split(/\s+/)
      return {
        name: title.trim(),
        group,
        base: "#" + base,
        surface: "#" + surface,
        ink: "#" + ink,
        accent: "#" + accent,
        detail: "#" + detail,
        font: font as Palette["font"],
        shadow: shadow as Palette["shadow"],
        radius: Number(radius),
      }
    })
}
export const palettes = [
  ...swatches(
    "Dark",
    `
Acid Press |121511 20251c f6f9e9 c0fa69 849673 Sans Soft 16
Deep Space |110f24 211d3b f3f2ff b6a5ff 6c6592 Serif Deep 20
Carbon |121417 1e2229 f2f6ff 74defe 8a9caf Mono Flat 5
Oxide |231815 31211d fff1e5 ff774d b88365 Sans Soft 8
Black Cherry |220f20 361c32 fff3fa ff91bb 9c6587 Serif Deep 28
Blue Hour |091831 102648 f5fafe 6e9dff 7091b7 Sans Deep 12
Jade Ink |091e1a 133128 f0fff3 51e1aa 77a389 Serif Flat 2
Forge |191810 27251b fcf8e8 ffc857 928565 Mono Soft 9`,
  ),
  ...swatches(
    "Light",
    `
Field Notes |f6f0df fffdf5 23312c 18604d 958d67 Serif Soft 6
Ultramarine |edf2ff ffffff 13214d 254ae5 7786b7 Sans Deep 18
Morning Post |f4f2ed fffefa 24211c c43722 928875 Serif Flat 0
Marble |e8ebec f9fbfb 14252d 235468 7292a1 Sans Soft 24
Drafting |f1f3f3 ffffff 141414 171717 959595 Mono Print 1
Letterpress |f9edde fffaf2 3f1d15 924435 c28a69 Serif Flat 0
Vineyard |f0f4e9 fdfefa 1b3627 386434 869e72 Sans Soft 10
Paper Rose |fdf0f0 fffafa 2f1725 ad2757 c08898 Serif Deep 15`,
  ),
  ...swatches(
    "Pastel",
    `
Lilac Fog |e5dffe f6f3ff 301c53 b29afa 776392 Serif Soft 26
Mochi |f9ded4 fff1e9 401723 ff9da5 a35555 Sans Print 30
Mint Chip |c6f1df ecfff7 183228 77daa7 497d67 Mono Flat 6
Sorbet |ffe6bd fff6e4 3e2417 ff9966 b06e37 Sans Soft 20
Salt Air |cfedff ecf9ff 12283e 8bcfff 4a7492 Serif Deep 26
Lemon Milk |faf4bc fffde6 2e2c1c f8dc58 887228 Sans Print 10
Blush |f5d8e9 fff0f7 461736 ed9fd8 935483 Serif Flat 32
Matcha |d7e4b9 f6f8dc 26381c 99bf64 697e42 Sans Soft 18`,
  ),
  ...swatches(
    "Vivid",
    `
Signal |ff5a24 ffede1 241209 f8501c 9c351d Sans Print 4
Hyper Blue |243be0 121f9e f6fbff 92f9ff a0acff Mono Deep 7
Tennis Club |ccec46 f8fcd6 17281c 204c36 788e27 Serif Print 24
Bubblegum |fd91d8 ffeef8 341629 f942ad 953066 Sans Print 14
Sun Spot |ffce13 fff3ae 251a0b ee5822 996924 Mono Flat 0
After Party |7124ce 431580 fdf5ff ffc642 d7a2fe Sans Deep 28
Lagoon |0dcdb4 cefff2 051f22 004e52 087366 Sans Print 6
Velvet |ac1638 710e23 fff2ea ffc584 fe8496 Serif Soft 12`,
  ),
]
export function readable(hex: string) {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.179 ? "#090909" : "#ffffff"
}
export function tokens(p: Palette) {
  return [
    ...tones.map((k) => "  --fr-" + k + ": " + p[k] + ";"),
    "  --fr-on: " + readable(p.accent) + ";",
    "  --fr-radius: " + p.radius + "px;",
    "  --fr-font: " + families[p.font] + ";",
    "  --fr-shadow: " + shadows[p.shadow] + ";",
  ].join("\n")
}
export function tailwind(p: Palette) {
  return (
    '@import "tailwindcss";\n\n:root {\n' +
    tokens(p) +
    "\n}\n\n@theme inline {\n" +
    [...tones, "on"].map((k) => "  --color-" + k + ": var(--fr-" + k + ");").join("\n") +
    "\n  --font-display: var(--fr-font);\n  --radius-panel: var(--fr-radius);\n  --shadow-panel: var(--fr-shadow);\n}"
  )
}
