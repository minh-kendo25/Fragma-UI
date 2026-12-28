import { addFontRules } from "./fonts.mjs"
import license from "../LICENSE?raw"
import type { Piece } from "./catalog"

const sources = import.meta.glob<string>("./pieces/*.tsx", {
  query: "?raw",
  import: "default",
})
const rustSources = import.meta.glob<string>("../rust/src/*.rs", {
  query: "?raw",
  import: "default",
})
export async function loadPiece(piece: Piece) {
  const [raw, rustSource] = await Promise.all([
    sources["./pieces/" + piece.id + ".tsx"](),
    piece.rust ? rustSources["../rust/src/" + piece.rust]() : undefined,
  ])
  let source = raw
  if (raw.includes("../fx/Snowfall")) {
    const { default: snow } = await import("./fx/Snowfall.tsx?raw")
    source = source.replace(/^import .* from ["']\.\.\/fx\/Snowfall["']$/m, () => snow)
  }
  if (raw.includes("../fx/Observatory")) {
    const { default: sky } = await import("./fx/Observatory.tsx?raw")
    source = source.replace(/^import .* from ["']\.\.\/fx\/Observatory["']$/m, () => sky)
  }
  if (raw.includes("../fx/DemoCode")) {
    const { default: helper } = await import("./fx/DemoCode.tsx?raw")
    source = source.replace(/^import .* from ["']\.\.\/fx\/DemoCode["']$/m, () => helper)
  }
  if (raw.includes("../fx/Optic")) {
    const { default: optic } = await import("./fx/Optic.tsx?raw")
    source = source.replace(/import \{ Optic \} from ["']\.\.\/fx\/Optic["']/, () => optic)
  }
  if (raw.includes("../fx/Surface")) {
    const { default: surface } = await import("./fx/Surface.tsx?raw")
    source = source.replace(/import \{ Surface \} from ["']\.\.\/fx\/Surface["']/, () => surface)
  }
  source = source.replace(
    /\/images\/([\w-]+)\.webp/g,
    "https://images.unsplash.com/photo-$1?w=900&q=85&fit=crop&fm=jpg",
  )
  source = source.replaceAll('"/products/', '"https://fragmaui.io.vn/products/')
  const withNotice = (text: string) =>
    ("/*\n" + license.trim() + "\n*/\n" + text).replaceAll("\r\n", "\n")
  return {
    ...piece,
    source: withNotice(addFontRules(source, piece.id)),
    rustSource: rustSource && withNotice(rustSource),
  }
}
