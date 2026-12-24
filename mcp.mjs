import { Server } from "@modelcontextprotocol/sdk/server/index.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js"

const text = (value) => ({ content: [{ type: "text", text: JSON.stringify(value) }] })
export async function serve({ search, slug, registry, exportPiece, formats }) {
  const server = new Server(
    { name: "fragma-ui", version: "1.0.0" },
    { capabilities: { tools: {} } },
  )
  const summary = (p) => ({
    slug: slug(p),
    name: p.name,
    description: p.behavior,
    preview: "https://fragmaui.io.vn/components/" + slug(p) + "/",
    themes: p.themes,
    size: p.size,
  })
  const tools = [
    {
      name: "search_components",
      description:
        "Find Fragma UI by name or description. Translate intent to concise English or Vietnamese design keywords. Show preview URLs before choosing.",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string", minLength: 1, maxLength: 500 } },
        required: ["query"],
        additionalProperties: false,
      },
    },
    {
      name: "get_component",
      description:
        "Get MIT React source and installation command. For portable formats, run the returned command in the project to generate a bundled iframe or mobile WebView adapter. Pass settings copied from Playground.",
      inputSchema: {
        type: "object",
        properties: {
          slug: { type: "string" },
          target: { type: "string", enum: formats },
          lang: { type: "string", enum: ["en", "vi", "ja", "ko", "zh-Hans", "zh-Hant"] },
          settings: {
            type: "string",
            description: "Base64url token after --settings in the gallery command",
          },
        },
        required: ["slug"],
        additionalProperties: false,
      },
    },
  ]
  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: tools.map((tool) => ({ ...tool, annotations: { readOnlyHint: true } })),
  }))
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    try {
      const { query, slug: id, target = "react", lang, settings } = params.arguments ?? {}
      if (
        params.name === "search_components" &&
        typeof query === "string" &&
        query.trim() &&
        query.length <= 500
      )
        return text(search(query).slice(0, 8).map(summary))
      const piece = registry.find((p) => slug(p) === id)
      if (params.name !== "get_component" || !piece || !formats.includes(target))
        throw Error("Check the tool arguments and use a slug from search_components")
      if (lang !== undefined && !["en", "vi", "ja", "ko", "zh-Hans", "zh-Hant"].includes(lang))
        throw Error("Invalid language")
      if (
        settings !== undefined &&
        (typeof settings !== "string" || !/^[\w-]{1,2048}$/.test(settings))
      )
        throw Error("Invalid settings")
      const output = await exportPiece(piece, { lang, settings })
      const command = [
        "npx",
        "https://fragmaui.io.vn/fragma-ui-1.0.0.tgz",
        "add",
        id,
        "--target",
        target,
      ]
      if (lang) command.push("--lang", lang)
      if (settings) command.push("--settings", settings)
      return text({
        ...summary(piece),
        command: command.join(" "),
        requires:
          target === "react"
            ? output.requires
            : target === "flutter"
              ? "flutter pub add webview_flutter"
              : target === "react-native"
                ? "npm i react-native-webview"
                : "Embedded web bundle",
        reactSource: output.code,
      })
    } catch (error) {
      return { ...text({ error: error.message }), isError: true }
    }
  })
  await server.connect(new StdioServerTransport())
}
