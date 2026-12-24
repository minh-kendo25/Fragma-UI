import { build } from "esbuild"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL(".", import.meta.url))
async function documentFor(piece, code, license) {
  const fluid = piece.background === "immersive"
  const { outputFiles } = await build({
    stdin: { contents: code, loader: "tsx", resolveDir: root },
    absWorkingDir: root,
    write: false,
    format: "iife",
    globalName: "FragmaPiece",
    bundle: true,
    minify: true,
    jsx: "automatic",
    legalComments: "inline",
    target: "es2020",
    define: { "process.env.NODE_ENV": '"production"' },
    footer: { js: "FragmaPiece.mount()" },
    banner: { js: "/*" + license + "*/" },
  })
  const js = outputFiles[0].text.replace(/<\/script/gi, "<\\/script")
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${piece.name}</title>
<style>*{box-sizing:border-box}body{margin:0;font:16px system-ui;display:grid;place-items:center;height:100dvh;overflow:hidden;background:${fluid ? "transparent" : "#202024"}}#app{${fluid ? "width:100%;height:100%;min-height:0;min-width:0;container-type:size" : "width:max-content;transform:scale(min(1,tan(atan2(100vw,350px)),tan(atan2(100vh,244px))))"}}button,input,select{font:inherit}</style>
<div id="app"></div><script>${js}</script></html>`
}
export async function portable(piece, source, format, license) {
  const entry =
    source +
    `
import { createRoot as createFragmaRoot } from "react-dom/client"
export function mount(){
  createFragmaRoot(document.getElementById("app")).render(<${piece.id} />)
  document.addEventListener("click", event => {
    if (event.target.closest?.("a[href^='#']")) event.preventDefault()
  })
}`
  const html = await documentFor(piece, entry, license)
  const name = piece.id
  if (format === "html")
    return { filename: name + ".html", code: html, requires: "Open in a browser" }
  const literal = JSON.stringify(html).replaceAll("<", "\\u003c")
  if (format === "vue" || format === "svelte") {
    const vue = format === "vue"
    const frame =
      '<iframe title="' +
      piece.name +
      '" ' +
      (vue ? ':srcdoc="html"' : "srcdoc={html}") +
      ' style="width:100%;height:100%;min-height:240px;border:0;display:block"></iframe>'
    return {
      filename: name + (vue ? ".vue" : ".svelte"),
      requires: vue ? "Vue 3" : "Svelte",
      code:
        (vue ? "<script setup>" : "<script>") +
        "\nconst html = " +
        literal +
        "\n</script>\n" +
        (vue ? "<template>" + frame + "</template>" : frame),
    }
  }
  if (format === "react-native")
    return {
      filename: name + "Native.tsx",
      requires: "npm i react-native-webview",
      code: `import { WebView } from "react-native-webview"
const source = { html: ${literal} }
export default function ${name}Native({height=320}={}) {
  return <WebView originWhitelist={["*"]} source={source} scrollEnabled={false}
    onShouldStartLoadWithRequest={({url}) => url==="about:blank" || url.startsWith("data:text/html")}
    style={{height,flex:0}} containerStyle={{height,flex:0}} />
}
`,
    }
  return {
    filename: name.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase() + ".dart",
    requires: "flutter pub add webview_flutter",
    code: `import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

class ${name} extends StatefulWidget {
  const ${name}({super.key, this.height = 320});
  final double height;
  @override
  State<${name}> createState() => _${name}State();
}
class _${name}State extends State<${name}> {
  late final WebViewController controller;
  @override
  void initState() {
    super.initState();
    controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..loadHtmlString(utf8.decode(base64Decode(_document)));
  }
  @override
  Widget build(BuildContext context) => SizedBox(
    height: widget.height, child: WebViewWidget(controller: controller));
}
const _document = '${Buffer.from(html).toString("base64")}';
`,
  }
}
