// Used by the preview, React export and the standalone Node CLI.
// Prefer the regional face for shared Han characters before generic system fallback.
export const fontProfiles = {
  vi: {
    name: "Tiếng Việt",
    sample: "Tiếng Việt · Nguyễn Thị Ánh Tuyết",
    sans: '"Inter Variable", Inter, "Segoe UI", Arial',
    serif: '"Fraunces Variable", Georgia, "Times New Roman"',
    mono: '"JetBrains Mono Variable", Consolas',
  },
  ja: {
    name: "日本語",
    sample: "日本語 · 新しいメッセージ",
    sans: '"Noto Sans JP Variable", "Hiragino Sans", "Yu Gothic UI", Meiryo, "Noto Sans JP", "Noto Sans CJK JP"',
    serif: '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK JP"',
    pack: "noto-sans-jp",
  },
  ko: {
    name: "한국어",
    sample: "한국어 · 새 메시지가 도착했습니다",
    sans: '"Noto Sans KR Variable", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Noto Sans CJK KR"',
    serif: 'Batang, "AppleMyungjo", "Noto Serif CJK KR"',
    pack: "noto-sans-kr",
  },
  "zh-Hans": {
    name: "简体中文",
    sample: "简体中文 · 欢迎使用组件库",
    sans: '"Noto Sans SC Variable", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Noto Sans CJK SC"',
    serif: '"Songti SC", SimSun, "Noto Serif CJK SC"',
    pack: "noto-sans-sc",
  },
  "zh-Hant": {
    name: "繁體中文",
    sample: "繁體中文 · 歡迎使用元件庫",
    sans: '"Noto Sans TC Variable", "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", "Noto Sans CJK TC"',
    serif: '"Songti TC", PMingLiU, "Noto Serif CJK TC"',
    pack: "noto-sans-tc",
  },
}

export function fontPackages(locale, source) {
  if (locale === "auto") return []
  if (!Object.hasOwn(fontProfiles, locale)) throw new Error("Unknown font option: " + locale)
  const packs =
    locale === "vi"
      ? [
          "inter",
          ...(source.includes("--fg-serif") ? ["fraunces"] : []),
          ...(source.includes("--fg-mono") ? ["jetbrains-mono"] : []),
        ]
      : [fontProfiles[locale].pack]
  return packs.map((name) => "@fontsource-variable/" + name)
}

export function fontRules(root, source = "--fg-serif --fg-mono") {
  return Object.entries(fontProfiles)
    .map(([lang, face]) => {
      const match =
        lang === "zh-Hans" ? "zh" : lang === "zh-Hant" ? "zh-Hant,zh-TW,zh-HK,zh-MO" : lang
      const sans = face.sans + ", system-ui, sans-serif"
      const rules = ["--fg-sans: " + sans]
      if (source.includes("--fg-serif"))
        rules.push("--fg-serif: " + face.serif + ", var(--fg-sans)")
      if (source.includes("--fg-mono"))
        rules.push("--fg-mono: " + (face.mono || "ui-monospace, Consolas") + ", var(--fg-sans)")
      const selectors = match
        .split(",")
        .map((tag) => root + ":lang(" + tag + ")")
        .join(", ")
      return ":where(" + selectors + ") { " + rules.join("; ") + "; font-family: var(--fg-sans); }"
    })
    .join("\n")
}

// Source files keep one scoped style tag per component. Include the same rules
// in copies so that they follow the host language outside the gallery too.
export function addFontRules(source, id) {
  const end = source.lastIndexOf("`}</style>")
  if (end < 0) throw new Error("Missing component stylesheet in " + id)
  return (
    source.slice(0, end) +
    "\n" +
    fontRules(".fg-" + id.toLowerCase(), source) +
    "\n" +
    source.slice(end)
  )
}

export function selectFont(source, id, locale, demoLang) {
  const packages = fontPackages(locale, source)
  if (!packages.length && !demoLang) return source
  const root = 'className="fg-' + id.toLowerCase() + '"'
  if (!source.includes(root)) throw new Error("Missing component root in " + id)
  if (!packages.length) {
    if (demoLang !== "en" && !Object.hasOwn(fontProfiles, demoLang))
      throw new Error("Invalid demo language")
    return source.replace(root, root + ' lang="' + demoLang + '"')
  }
  const imports = packages.map((name) => 'import "' + name + '/index.css"').join("\n")
  const start = source.startsWith("/*") ? source.indexOf("*/") + 2 : 0
  return (
    source.slice(0, start) +
    "\n// npm i " +
    packages.join(" ") +
    "\n" +
    imports +
    "\n" +
    source.slice(start).replace(root, root + ' lang="' + locale + '"')
  )
}
