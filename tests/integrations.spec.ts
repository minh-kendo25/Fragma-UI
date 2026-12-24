import { test, expect } from "@playwright/test"
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"
import { execFileSync } from "node:child_process"
import { pathToFileURL } from "node:url"
import { join } from "node:path"

test("MCP finds glass navigation and returns tuned source without writing files", async () => {
  const client = new Client({ name: "fragma-test", version: "1" })
  await client.connect(
    new StdioClientTransport({ command: process.execPath, args: ["cli.mjs", "mcp"] }),
  )
  try {
    const result = await client.callTool({
      name: "search_components",
      arguments: { query: "tìm thanh điều hướng kính mờ kéo thả" },
    })
    const [first] = JSON.parse((result.content as { text: string }[])[0].text)
    expect(first.slug).toBe("liquid-dock")
    const settings = Buffer.from(JSON.stringify({ speed: 1.5 })).toString("base64url")
    const entry = await client.callTool({
      name: "get_component",
      arguments: { slug: "bare-arc", settings },
    })
    const data = JSON.parse((entry.content as { text: string }[])[0].text)
    expect(data.reactSource).toContain("var(--fg-rate,1.5)")
    expect(data.command).toContain("--settings " + settings)
    const bad = await client.callTool({ name: "get_component", arguments: { slug: "../test" } })
    expect(bad.isError).toBe(true)
  } finally {
    await client.close()
  }
})

test("gallery CLI selector and local HTML export keep interactive controls", async ({
  page,
}, info) => {
  await page.goto("/")
  await page.locator(".search input").fill("tìm thanh điều hướng kính mờ kéo thả")
  await expect(page.locator("article[data-piece]").first()).toHaveAttribute("data-piece", "LiquidDock")
  await page.goto("/?part=loading")
  await page.locator('[data-piece="BareArc"] .source').click()
  const dialog = page.locator("dialog[open]")
  await dialog.getByLabel("Framework").selectOption("html")
  await expect(dialog.locator(".formatChoice code")).toContainText("add bare-arc --target html")
  const dir = info.outputPath("html")
  execFileSync(process.execPath, ["cli.mjs", "add", "bare-arc", "--target", "html", "--dir", dir])
  await page.goto(pathToFileURL(join(dir, "BareArc.html")).href)
  await page.getByRole("button", { name: "Pause BareArc" }).click()
  await expect(page.getByRole("button", { name: "Resume BareArc" })).toBeVisible()
})
