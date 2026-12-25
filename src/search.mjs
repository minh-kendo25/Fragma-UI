const clean = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replaceAll("đ", "d")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()

// Rank matched concepts across metadata, with higher weight for rare words.
const phrases = [
  [/\bflow\b/g, "workflow"],
  [/\bto[ -]?do(?:list)?\b/g, "todo"],
  [/thanh dieu huong|thanh menu|navigation bar|bottom nav|tab bar/g, "dock"],
  [/kinh mo|thuy tinh|glassmorphism|frosted glass/g, "glass"],
  [/dang tai|cho tai|\bloaders?\b|loading screen/g, "loading"],
  [/xac thuc|ma xac minh|one time password|verification code/g, "otp"],
  [/khong tim thay|not found|missing page/g, "404"],
  [/giang sinh|noel|xmas/g, "christmas"],
  [/hinh nen|anh nen|phong nen/g, "background"],
  [/chan trang/g, "footer"],
  [/dau trang/g, "header"],
  [/vong tron/g, "spinner"],
  [/\btim kiem/g, "search"],
  [/thong bao/g, "notification"],
  [/dang nhap/g, "login"],
  [/am nhac|nghe nhac/g, "music"],
  [/keo tha/g, "drag"],
  [/dien thoai/g, "mobile"],
  [/toi gian/g, "minimal"],
  [/mau xanh duong/g, "blue"],
  [/hieu ung/g, " "],
]
const stop = new Set(
  "a an the it find want i for with and show please me that on in to my like ui react component components design page style tim cho minh muon mot cai kieu co voi va mau giup can toi dung lam nay de cua bang duoc giao dien".split(
    " ",
  ),
)
function tokens(s) {
  let text = clean(s)
  for (const [pattern, value] of phrases) text = text.replace(pattern, value)
  return new Set(text.split(/\s+/).filter((t) => t && !stop.has(t)))
}
const index = new WeakMap()
export function searchPieces(pieces, query, taxonomy) {
  if (!clean(query)) return []
  let rows = index.get(pieces)
  if (!rows) {
    rows = pieces.map((p) => {
      const labels = [
        taxonomy.parts[p.part],
        taxonomy.kinds[p.kind],
        ...p.features.map((k) => taxonomy.features[k]),
        ...p.themes.map((k) => taxonomy.themes[k]),
      ]
      const tags = tokens(
        [
          p.id,
          ...(p.edition === 26 ? ["productivity business erp rc26 doanh nghiệp quản lý"] : []),
          p.name,
          p.part,
          p.kind,
          ...p.features,
          ...p.themes,
          ...p.devices,
          ...Object.keys(p.palette),
          ...labels.flatMap((x) => Object.values(x)),
        ].join(" "),
      )
      return { p, tags, all: new Set([...tags, ...tokens(p.behavior + " " + p.vi)]) }
    })
    index.set(pieces, rows)
  }
  const words = [...tokens(query)].slice(0, 24)
  const weights = words.map((w) =>
    Math.log(1 + rows.length / (1 + rows.filter((row) => row.all.has(w)).length)),
  )
  const result = []
  for (const { p, tags, all } of rows) {
    let score = 0,
      hits = 0
    if (clean(p.name) === clean(query) || clean(p.id) === clean(query)) score = 1000
    words.forEach((w, i) => {
      if (!all.has(w)) return
      hits++
      score += weights[i] * (tags.has(w) ? 2 : 1)
    })
    if (score >= 1000 || (hits && hits >= Math.ceil(words.length / 2)))
      result.push({ p, score: score * Math.max(hits, 1) })
  }
  return result.sort((a, b) => b.score - a.score).map((x) => x.p)
}
