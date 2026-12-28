#!/usr/bin/env node
import { searchPieces } from "./src/search.mjs"
import { addFontRules, fontPackages, selectFont } from "./src/fonts.mjs"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join, resolve } from "node:path"
import { parseArgs } from "node:util"

const read = (path) => readFile(new URL(path, import.meta.url), "utf8")
const registry = JSON.parse(await read("./src/registry.json"))
const slug = (piece) => piece.name.toLowerCase().replaceAll(" ", "-")
const formats = ["react", "vue", "svelte", "html", "flutter", "react-native"]
const taxonomy = JSON.parse(await read("./src/taxonomy.json"))
const search = (query) => searchPieces(registry, query, taxonomy)
const help = `fragma-ui list
fragma-ui search <description>
fragma-ui mcp
fragma-ui info <component>
fragma-ui add <component> [--dir src/components] [--font auto|vi|ja|ko|zh-Hans|zh-Hant] [--rust] [--lang en|vi|ja|ko|zh-Hans|zh-Hant] [--target react|html|svelte|vue|flutter|react-native]
fragma-ui add sliding-tabs --rust --dir src`

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      target: { type: "string" },
      lang: { type: "string" },
      settings: { type: "string" },
      dir: { type: "string", short: "d" },
      font: { type: "string" },
      rust: { type: "boolean" },
      help: { type: "boolean", short: "h" },
    },
  })
  const [action, name] = positionals
  if (values.help || !action) {
    console.log(help)
    return
  }
  if (action === "mcp") {
    const { serve } = await import("./mcp.mjs")
    return serve({ search, slug, registry, exportPiece, formats })
  }
  if (action === "search" && name) {
    for (const p of search(positionals.slice(1).join(" ")).slice(0, 10))
      console.log(slug(p) + " · " + p.behavior)
    return
  }
  if (action === "list" && positionals.length === 1) {
    console.log(
      registry.map((piece) => slug(piece).padEnd(24) + piece.devices.join(", ")).join("\n"),
    )
    return
  }
  if (!["info", "add"].includes(action) || positionals.length !== 2) throw new Error(help)
  const piece = registry.find(
    (p) => slug(p) === name.toLowerCase() || p.id.toLowerCase() === name.toLowerCase(),
  )
  if (!piece) throw new Error("Unknown component. Run fragma-ui list.")
  if (action === "info") {
    console.log(JSON.stringify(piece, null, 2))
    return
  }

  const { code, filename, requires } = await exportPiece(piece, values)
  const directory = resolve(
    values.dir ?? (values.rust ? "src" : values.target === "flutter" ? "lib" : "src/components"),
  )
  const file = join(directory, filename)
  await mkdir(directory, { recursive: true })
  try {
    await writeFile(file, code, { flag: "wx" })
  } catch (error) {
    if (error.code === "EEXIST") throw new Error("File already exists: " + file)
    throw error
  }
  console.log("Added " + file)

  if (requires) console.log(requires)
  if (piece.background === "immersive") console.log("Give the parent a height, for example 320px.")
}
function validate(opts, defaults) {
  if (!opts || typeof opts !== "object" || Array.isArray(opts)) throw Error("Invalid settings")
  for (const [key, val] of Object.entries(opts)) {
    if (
      !Object.hasOwn(defaults, key) ||
      typeof val !== typeof defaults[key] ||
      (typeof val === "number" && (!Number.isFinite(val) || val < 0 || val > 2000)) ||
      (key === "accent" && val !== "" && !/^#[0-9a-f]{6}$/i.test(val)) ||
      (key === "wordmark" && val.length > 100)
    )
      throw Error("Invalid setting " + key)
  }
}
async function exportPiece(piece, values) {
  if (values.rust && !/^[a-z][a-z0-9_]*\.rs$/.test(piece.rust ?? ""))
    throw new Error("No Rust export for " + piece.name + ".")
  const filename = values.rust ? piece.rust : piece.id + ".tsx"
  let code = values.rust
    ? await read("./rust/src/" + filename)
    : (await read("./src/pieces/" + filename)).replace(
        /\/images\/([\w-]+)\.webp/g,
        "https://images.unsplash.com/photo-$1?w=900&q=85&fit=crop&fm=jpg",
      )
  code = code.replaceAll('"/products/', '"https://fragmaui.io.vn/products/')
  if (code.includes("../fx/Snowfall")) {
    const snow = await read("./src/fx/Snowfall.tsx")
    code = code.replace(/^import .* from ["']\.\.\/fx\/Snowfall["']$/m, () => snow)
  }
  if (code.includes("../fx/Observatory")) {
    const sky = await read("./src/fx/Observatory.tsx")
    code = code.replace(/^import .* from ["']\.\.\/fx\/Observatory["']$/m, () => sky)
  }
  if (code.includes("../fx/DemoCode")) {
    const helper = await read("./src/fx/DemoCode.tsx")
    code = code.replace(/^import .* from ["']\.\.\/fx\/DemoCode["']$/m, () => helper)
  }
  if (code.includes("../fx/Surface")) {
    const surface = await read("./src/fx/Surface.tsx")
    code = code.replace(/import \{ Surface \} from ["']\.\.\/fx\/Surface["']/, () => surface)
  }
  if (code.includes("../fx/Optic")) {
    const optic = await read("./src/fx/Optic.tsx")
    code = code.replace(/import \{ Optic \} from ["']\.\.\/fx\/Optic["']/, () => optic)
  }
  if (values.rust && values.font) throw new Error("--font is for React components only.")
  const locale = values.font ?? "auto"
  const format = values.target ?? "react"
  if (!formats.includes(format)) throw Error("Unknown target: " + format)
  if (values.rust && (values.target || values.settings || values.lang))
    throw Error("Rust takes no web options")
  if (!values.rust) {
    code = addFontRules(code, piece.id)
    if (values.settings || values.lang) {
      const { tuned, defaults } = await import("./src/tuning.ts")
      const { demoSource, demoLanguages } = await import("./src/demoLanguages.ts")
      if (values.lang && !Object.hasOwn(demoLanguages, values.lang)) throw Error("Unknown language")
      const opts = values.settings
        ? JSON.parse(Buffer.from(values.settings, "base64url").toString())
        : {}
      validate(opts, defaults)
      code = tuned(
        { id: piece.id, source: demoSource(code, piece.id, values.lang) },
        { ...defaults, ...opts },
      )
    }
    code = selectFont(code, piece.id, locale, values.lang)
  }
  const license = await read("./LICENSE")

  if (format !== "react") {
    if (locale !== "auto") throw Error("--font requires React")
    const { portable } = await import("./portable.mjs")
    return portable(piece, code, format, license)
  }
  const deps = [...fontPackages(locale, code)]
  if (code.includes("lucide-react")) deps.push("lucide-react")
  return {
    filename,
    code: "/*\n" + license + "*/\n" + code,
    requires: values.rust ? "Requires Dioxus 0.7" : deps.length ? "npm i " + deps.join(" ") : "",
  }
}
main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
