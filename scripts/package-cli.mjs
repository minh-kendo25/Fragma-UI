import { transform } from "esbuild"
import { cp, readFile, writeFile, copyFile, mkdir, chmod } from "node:fs/promises"
import { dirname, join } from "node:path"
const { version, dependencies, devDependencies } = JSON.parse(
  await readFile("package.json", "utf8"),
)
const registry = JSON.parse(await readFile("src/registry.json", "utf8"))
const target = "work/cli"
const files = [
  "cli.mjs",
  "portable.mjs",
  "mcp.mjs",
  "src/search.mjs",
  "LICENSE",
  "README.md",
  "docs",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "CHANGELOG.md",
  "THIRD_PARTY.md",
  "src/registry.json",
  "src/fonts.mjs",
  "src/taxonomy.json",
  "src/fx/Snowfall.tsx",
  "src/fx/Surface.tsx",
  "src/fx/Observatory.tsx",
  "src/fx/DemoCode.tsx",
  "src/fx/Optic.tsx",
  ...registry.flatMap((p) => (p.rust ? ["rust/src/" + p.rust] : [])),
  ...registry.map((p) => "src/pieces/" + p.id + ".tsx"),
]
for (const file of files) {
  if (file === "docs") continue
  const dest = join(target, file)
  await mkdir(dirname(dest), { recursive: true })
  await copyFile(file, dest)
}
await cp("docs", join(target, "docs"), { recursive: true })
for (const name of ["tuning", "demoLanguages"]) {
  const path = "src/" + name
  const { code } = await transform(await readFile(path + ".ts", "utf8"), { loader: "ts" })
  await writeFile(join(target, path + ".mjs"), code)
  files.push(path + ".mjs")
}
const cli = await readFile("cli.mjs", "utf8")
await writeFile(
  join(target, "cli.mjs"),
  cli.replace(/(src\/(?:tuning|demoLanguages))\.ts/g, "$1.mjs"),
)
await chmod(join(target, "cli.mjs"), 0o755)
await writeFile(
  join(target, "package.json"),
  JSON.stringify(
    {
      name: "fragma-ui",
      version,
      private: true,
      license: "MIT",
      type: "module",
      bin: { "fragma-ui": "cli.mjs" },
      engines: { node: ">=22.12" },
      dependencies: Object.fromEntries(
        ["react", "react-dom", "lucide-react", "esbuild", "@modelcontextprotocol/sdk"].map(
          (name) => [name, devDependencies[name] ?? dependencies[name].replace("^", "")],
        ),
      ),
      files,
    },
    null,
    2,
  ),
)
await mkdir("dist", { recursive: true })
