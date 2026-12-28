// The gallery, CLI and MCP share this local index. Keep names and category phrases
// intact until after normalization so short words cannot span unrelated fields.
export const normalizeSearch = (text) =>
  text
    .normalize("NFKC")
    .replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))
    .toLowerCase()
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replaceAll("đ", "d")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()

// Multiword aliases are parsed longest first. Use the same vocabulary for
// the query and the catalog, including Vietnamese without diacritics.
const concepts = {
  productcards: "product cards|product card|the san pham|card san pham|the card san pham|the mua hang|ecommerce cards|rc29",
  background:
    "hinh nen dong|nen dong|anh nen|phong nen|hinh nen|nen|backgrounds|animated backgrounds|animated background|wallpaper|backdrop|bg",
  technology:
    "ky thuat so|dan cong nghe|cong nghe|lap trinh vien|lap trinh|dan it|tech|developer|programmer|coder|developers|programmers|coding|techie",
  office: "van phong|cong so|cong ty|corporate",
  engineering:
    "kien truc su|ky su|kien truc|ky thuat|cong trinh|xay dung|architecture|architect|engineer|engineers|architects",
  darkmode: "dark mode|night mode|che do toi|che do dem|sang toi|ngay dem",
  revenue: "doanh thu|sales chart",
  train: "tau hoa|xe lua|doan tau|con tau|tau",
  clock: "dong ho|timepiece",
  download: "tai xuong|tai ve",
  password: "mat khau|passcode",
  portfolio:
    "ho so ca nhan|ho so|gioi thieu ban than|trang ca nhan|ca nhan|personal profile|about me|pofolio|porfolio|profile|portfolios",
  glass:
    "kinh trong suot|kinh long|kinh mo|kinh|thuy tinh|liquid glass|frosted glass|glassmorphism|liquidglass|liquid",
  menu: "thanh dieu huong|thanh menu|navigation bar|dieu huong|navbar|navigation|nav",
  bottom: "thanh duoi|duoi cung|bottom nav|bottom bar|tab bar|dock",
  sidebar: "thanh ben|menu ben|side bar",
  header: "dau trang|thanh tren|top bar|topbar",
  footer: "chan trang|cuoi trang",
  button: "nut bam|nut nhan|nut|buttons|butom|btn",
  switches: "cong tac|bat tat|toggle|switch|slider switch",
  map: "ban do|maps|dia diem",
  filter: "bo loc|loc du lieu",
  upload:
    "tai len|tai tep len|file upload|upload file|upload files|chon file|keo tha file|tai file len",
  avatar: "anh dai dien|hinh dai dien|profile picture|profile photo",
  cart: "gio hang|shopping cart|bag",
  sheet: "popup|pop up|modal|bottom sheet|dialog",
  product: "san pham",
  transitions: "chuyen trang|chuyen canh|page transition|transition",
  chat: "nhan tin|tro chuyen|hop chat",
  files: "tep tin|tap tin|quan ly file|file manager",
  login: "dang nhap|dangnhap|log in|sign in|signin",
  register: "dang ky|dang ki|sign up|signup|registration",
  otp: "ma xac thuc|ma xac minh|ma otp|xac thuc|xac minh|nhap ma|one time password|verification code|2fa",
  resetpassword: "quen mat khau|dat lai mat khau|forgot password|reset password",
  loading: "man hinh cho|dang tai|cho tai|tai trang|loaders|loader|preloader|loading screen",
  spinner: "vong tron|vong xoay|xoay tron",
  progress: "thanh tien trinh|thanh tai|tien do|phan tram|progress bar",
  404: "khong tim thay trang|khong tim thay|not found|notfound|missing page|trang loi|page error",
  christmas: "giang sinh|noel|xmas|mua dong|holiday",
  snow: "tuyet roi|tuyet|snowfall",
  search: "thanh tim kiem|o tim kiem|tim kiem|timkiem|tim nhanh",
  notifications: "thong bao|notification|alerts|chuong",
  music: "am nhac|nghe nhac|phat nhac|nhac|music player|audio",
  mail: "hop thu|thu dien tu|email",
  like: "tha tim|tym|trai tim|yeu thich|heart|favorite",
  drag: "keo tha|drag and drop|draggable|keo",
  mobile: "dien thoai|phone|smartphone",
  minimal: "toi gian|don gian|minimalist|simple",
  blue: "mau xanh duong|xanh duong|xanh bien",
  green: "xanh la|xanh luc",
  cosmos: "vu tru|khong gian|space|galaxy",
  light: "anh sang|phat sang|glow",
  language:
    "tieng nhat|tieng viet|tieng anh|doi tieng|doi ngon ngu|chuyen ngon ngu|ngon ngu|language switch|locale",
  workflow: "luong cong viec|quy trinh|flow|work flow",
  todo: "danh sach viec can lam|danh sach cong viec|viec can lam|to do list|todo list|todolist|to do|checklist",
  kanban:
    "bang cong viec|quan ly cong viec|task board|trello|task management|quan ly task|task manager",
  hrm: "quan ly nhan su|nhan su|human resources",
  chart: "bieu do|do thi|graph|charts",
  calendar: "lich hen|lich|datepicker|date picker",
  pricing: "bang gia|goi gia|price|plans",
  carousel: "trinh chieu|slideshow|slide show|slider anh",
  contact: "lien he|lien lac",
  copy: "sao chep|clipboard",
  resume: "so yeu ly lich|xin viec|cv",
  lanyard: "the deo|day deo|the nhan vien|the ten|the id|id badge|name badge",
  passport: "ho chieu|dong dau",
  vinyl: "dia than|dia nhac|may hat|record player|turntable",
  project: "du an|projects",
  photo: "hinh anh|anh chup|photos|picture|image",
  animation: "chuyen dong|hieu ung|vfx|motion|animations",
  bigtype: "chu lon|chu to|big type|typography",
}
const alias = new Map(
  Object.entries(concepts).flatMap(([key, values]) =>
    values.split("|").map((value) => [value, key]),
  ),
)
const pattern = new RegExp(
  "\\b(?:" + [...alias.keys()].sort((a, b) => b.length - a.length).join("|") + ")\\b",
  "g",
)
const words = (text) =>
  normalizeSearch(text)
    .replace(pattern, (match) => alias.get(match))
    .split(" ")
    .filter(Boolean)
const stop = new Set(
  "a an the find want i for with and show please me that on in to my ui react component components design page style it can you get need give looking would lets something some is of tim cho minh muon mot cai kieu co voi va mau giup toi dung lam nay de cua bang duoc giao dien nao giong nhu dep hay may ban xem nhung gi phan loai them la em nhe di xin nguoi form trong tu chay ra hinh bam nhan dan".split(
    " ",
  ),
)
const aliasesByPiece = {
  DropManifest: "upload file upload files",
  StockGrid: "product",
  DuskRelay: "darkmode theme toggle",
  MarbleSwitch: "darkmode theme",
  RevenueLine: "chart revenue",
  DealOdds: "revenue",
  LanyardID: "day the nhan vien name tag badge lo xo elastic spring drag dan hoi giat vat ly",
  PassportProfile: "stamp travel lat trang du lich",
  ResumeFold: "tai xuong download text tear xe giay xe phieu",
  VinylProfile: "music dj scratch",
  PocketBio: "vi dung the tab wallet",
  ProjectDeck: "swipe vuot the",
  ProjectIndex: "gallery trien lam",
  FloatingGallery: "gallery trien lam 3d vuot swipe",
  BentoProfile: "bio gioi thieu ban than grid",
  GlassIdentity: "danh thiep name card",
  SkillOrbit: "ky nang skills avatar",
  MidnightExpress: "tau hoa xe lua train",
  CodeMonsoon: "matrix mua code hacker rain",
  SiliconPulse: "chip bo mach dien circuit cpu",
  AxisTower: "toa nha cao tang chung cu",
  FloorPlan: "cad ban ve mat bang blueprint",
  WindArray: "dien gio quat gio",
  SpanStudy: "cau treo cay cau",
  CraneYard: "can cau cong truong",
  RadarEcho: "may quet",
  DeskHorizon: "hoang hon cua so",
  OliveWindow: "cay xanh canh la",
  AmberBlinds: "rem cua anh nang",
  SnowGlobe: "qua cau tuyet",
  VaultSlip: "receipt bien lai hoa don may in",
  TrashTray: "thung rac xoa tep",
}
const cache = new WeakMap()
function build(pieces, taxonomy, extras) {
  const vocabulary = new Map(),
    exact = new Map()
  const rows = pieces.map((p) => {
    const title = normalizeSearch(p.name)
    const details = extras?.get(p.id) ?? {}
    for (const key of [title, normalizeSearch(p.id), normalizeSearch(details.title ?? "")])
      if (key) exact.set(key, p)
    const labels = [
      taxonomy.parts[p.part],
      taxonomy.kinds[p.kind],
      ...p.features.map((k) => taxonomy.features[k]),
      ...p.themes.map((k) => taxonomy.themes[k]),
      ...Object.keys(p.palette).map((k) => taxonomy.colors?.[k]),
    ]
    const fields = [
      [p.name, details.title],
      [
        p.part,
        p.kind,
        ...p.features,
        ...p.themes,
        ...Object.keys(p.palette),
        ...p.devices,
        ...labels.filter(Boolean).flatMap((label) => Object.values(label)),
        p.edition === 26 ? "productivity business erp rc26 doanh nghiệp quản lý" : "",
        p.edition === 25 ? "language animation" : "",
        p.part === "background" ? "animation" : "",
        p.features.includes("portfolio-scenes") ? "portfolio" : "",
        aliasesByPiece[p.id],
        details.tags,
      ],
      [p.behavior, p.vi],
    ]
    const terms = new Map()
    fields.forEach((field, i) => {
      for (const value of field)
        if (value)
          for (const token of words(value)) {
            if (!terms.has(token)) terms.set(token, [8, 5, 2][i])
          }
    })
    for (const term of terms.keys()) vocabulary.set(term, (vocabulary.get(term) ?? 0) + 1)
    return {
      p,
      title,
      id: normalizeSearch(p.id),
      terms,
      raw: normalizeSearch(fields.flat().filter(Boolean).join(" ")),
    }
  })
  return { rows, exact, vocabulary, extras, taxonomy }
}

// Bounded edit distance, including adjacent transpositions. Skip short words,
// acronyms and numeric IDs so an OTP search cannot drift into unrelated results.
function close(a, b) {
  const limit = a.length >= 8 ? 2 : 1
  if (Math.abs(a.length - b.length) > limit) return false
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i),
    older
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      let cost = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + Number(a[i - 1] !== b[j - 1]))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        cost = Math.min(cost, older[j - 2] + 1)
      row.push(cost)
      best = Math.min(best, cost)
    }
    if (best > limit) return false
    older = prev
    prev = row
  }
  return prev[b.length] <= limit
}

export function searchPieces(pieces, query, taxonomy, extras) {
  const q = normalizeSearch(query)
  if (!q) return []
  let data = cache.get(pieces)
  if (!data || data.extras !== extras || data.taxonomy !== taxonomy) {
    data = build(pieces, taxonomy, extras)
    cache.set(pieces, data)
  }
  const { rows, exact, vocabulary } = data
  const named = exact.get(q)
  if (named) return [named]
  const tokens = [...new Set(words(q))].slice(0, 20)
  const useful = tokens.filter((w) => !stop.has(w))
  const requested = useful.length ? useful : tokens
  if (q === "it") requested[0] = "technology"
  if (
    requested.length === 1 &&
    !vocabulary.has(requested[0]) &&
    /^[a-z]{4,32}$/.test(requested[0])
  ) {
    const similar = rows.filter((row) => close(requested[0], row.id))
    if (similar.length) return similar.map((row) => row.p)
    const corrections = Object.keys(concepts).filter(
      (key) => key.length >= 4 && close(requested[0], key),
    )
    if (corrections.length === 1) requested[0] = corrections[0]
  }
  if (requested.length === 1) {
    const [key] = requested
    if (["loading", "background", "header", "footer"].includes(key))
      return pieces.filter((p) => p.part === key)
    if (key === "productcards") return pieces.filter((p) => p.features.includes("product-cards"))
    if (key === "portfolio")
      return pieces.filter(
        (p) => p.features.includes("portfolio") || p.features.includes("portfolio-scenes"),
      )
    if (key === "404") return pieces.filter((p) => p.part === "not-found")
    if (key === "button") return pieces.filter((p) => p.kind === "button")
    if (
      [
        "otp",
        "sheet",
        "cart",
        "transitions",
        "kanban",
        "todo",
        "hrm",
        "workflow",
        "login",
        "register",
        "technology",
        "engineering",
        "office",
      ].includes(key)
    )
      return pieces.filter((p) => p.features.includes(key))
    if (["glass", "christmas"].includes(key)) return pieces.filter((p) => p.themes.includes(key))
  }
  const partial = requested.map((word) => {
    const targets = new Map([[word, 1]])
    const known = vocabulary.has(word)
    if (!known && /^[a-z]{4,32}$/.test(word)) {
      for (const key of vocabulary.keys()) {
        if (key.startsWith(word)) targets.set(key, 0.82)
        else if (key.length >= 4 && close(word, key)) targets.set(key, 0.68)
      }
    }
    const frequency = vocabulary.get(word) ?? 0
    return { word, targets, known, weight: 1 + Math.log((rows.length + 1) / (frequency + 1)) }
  })
  const result = []
  const anchors = requested.filter(
    (w) =>
      Object.hasOwn(concepts, w) &&
      !["animation", "button", "minimal", "light", "mobile", "drag"].includes(w),
  )
  for (const { p, title, id, terms, raw } of rows) {
    let hits = 0,
      score = 0
    for (const { word, targets, known, weight } of partial) {
      let best = 0
      for (const [term, factor] of targets) best = Math.max(best, (terms.get(term) ?? 0) * factor)
      if (!best && (id.startsWith(word) || title.startsWith(word))) best = 5
      if (!best && !known && (/[^\x00-\x7f]/.test(word) || word.length <= 3) && raw.includes(word))
        best = 1
      if (best) {
        hits++
        score += weight * best
      }
    }
    if (!hits) continue
    if (
      hits < Math.ceil(requested.length * 0.6) &&
      (!anchors.length || !anchors.every((w) => terms.has(w)))
    )
      continue
    result.push({ p, hits, score: score + (title.startsWith(q) ? 16 : 0) })
  }
  result.sort((a, b) => b.hits - a.hits || b.score - a.score)
  const best = result[0]?.hits
  return result.filter((row) => row.hits === best).map((entry) => entry.p)
}
