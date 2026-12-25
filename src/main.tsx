import { PieceTitle, pieceLabel, japaneseName } from "./PieceTitle"
import taxonomy from "./taxonomy.json"
import { searchPieces } from "./search.mjs"
import { BackToTop } from "./BackToTop"
import { translator, type Language, siteLanguage } from "./siteText"
import { LanguageSwitch } from "./LanguageSwitch"
import { DemoPicker } from "./DemoPicker"
import { headlineDemos, type DemoSelection } from "./demoLanguages"
import { chooseDemo, initialDemos, useDemo, useDemoRotation } from "./demoRotation"
import { fontRules } from "./fonts.mjs"
import {
  createContext,
  useContext,
  useCallback,
  lazy,
  memo,
  Suspense,
  useState,
  useEffect,
  useRef,
} from "react"
import { createRoot } from "react-dom/client"
import { Analytics } from "@vercel/analytics/react"
import {
  LockKeyhole,
  Terminal,
  TreePine,
  Bookmark,
  LayoutGrid,
  Moon,
  Sun,
  Search,
  X,
  CodeXml,
  Expand,
  ArrowLeft,
  MonitorSmartphone,
  PanelTop,
  PanelsTopLeft,
  PanelBottom,
  Menu,
  LoaderCircle,
  FileQuestionMark,
  SlidersHorizontal,
  Image as Landscape,
  Check,
  Layers,
  Eclipse,
  Sparkles,
  Square,
  Newspaper,
  Radio,
  Smile,
  Leaf,
  ChevronDown,
  RotateCcw,
} from "lucide-react"
import "@fontsource-variable/fraunces"
import "@fontsource-variable/inter"
import "@fontsource-variable/jetbrains-mono"
import {
  parts,
  themes,
  kinds,
  features,
  type Feature,
  type Part,
  colors,
  type Color,
  type Theme,
  type Kind,
  pieces,
  loadPiece,
  type LoadedPiece,
  type Piece,
} from "./catalog"
import { PrivateGrid } from "./PrivateGrid"
import { lockLabel } from "./PreviewGate"
import { ProjectLinks } from "./ProjectLinks"
import type DetailView from "./Detail"
import { Stage } from "./Stage"
import "./style.css"
import "./studio.css"
import { Footer, InfoPage, infoName, home, piecePath } from "./Site"
import "./site.css"

const PiecePage = lazy(() => import("./PiecePage"))
const offline = location.protocol === "file:"
const normalizedPath = location.pathname.endsWith("/") ? location.pathname : location.pathname + "/"
const directPiece = offline ? undefined : pieces.find((p) => piecePath(p.slug) === normalizedPath)
const route = () => (offline ? location.hash : normalizedPath)
function initialPart() {
  const key = offline ? location.hash.slice(6) : new URL(location.href).searchParams.get("part")
  return partIds.find((id) => id === key) ?? ""
}

function useStored<T>(key: string, initial: T) {
  const [value, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* In private mode the current session still works. */
    }
  }, [key, value])
  return [value, set] as const
}

const icons = {
  header: PanelTop,
  content: PanelsTopLeft,
  footer: PanelBottom,
  menu: Menu,
  access: SlidersHorizontal,
  background: Landscape,
  loading: LoaderCircle,
  "not-found": FileQuestionMark,
}
const partIds = Object.keys(parts) as Part[]
const themeIcons = {
  christmas: TreePine,
  glass: Layers,
  cosmos: Eclipse,
  light: Sparkles,
  minimal: Square,
  editorial: Newspaper,
  retro: Radio,
  playful: Smile,
  nature: Leaf,
}
const colorIds = Object.keys(colors) as Color[]
const themeIds = Object.keys(themes) as Theme[]
const featureIds = Object.keys(features) as Feature[]
const kindIds = Object.keys(kinds) as Kind[]
const terms = ({ en, vi, ja, ko, "zh-Hans": cn, "zh-Hant": tw }: Record<Language, string>) => [
  en,
  vi,
  ja,
  ko,
  cn,
  tw,
]
const normalize = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/[ぁ-ゖ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) + 0x60))
    .toLowerCase()
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC")
    .replaceAll("đ", "d")
const keywords = new Map(
  pieces.map((p) => [
    p.id,
    normalize(
      [
        p.name,
        japaneseName(p),
        headlineDemos.has(p.id) ? "bigtype chữ lớn big type typography" : "",
        p.behavior,
        p.vi,
        ...p.devices,
        ...terms(parts[p.part]),
        ...(p.kind === "account"
          ? ["account tài khoản", ...terms(kinds[p.kind]).slice(2)]
          : terms(kinds[p.kind])),
        ...p.features.flatMap((id) => terms(features[id])),
        ...p.themes.flatMap((t) => terms(themes[t])),
        p.features.includes("todo") ? "todo todolist" : "",
        p.features.includes("workflow") ? "flow luồng" : "",
        p.edition === 26 ? "rc26 productivity business erp doanh nghiệp quản lý" : "",
        p.edition === 25 ? "rc25 language switch transition đổi ngôn ngữ" : "",
        p.edition === 24 ? "rc24 everyday utilities tiện ích thực tế" : "",
        p.edition === 23 ? "rc23 liquid glass kính lỏng" : "",
        p.edition === 22 ? "rc22" : "",
        p.edition === 21 ? "rc21" : "",
        p.edition === 16 ? "snow tuyết snowfall rc16" : "",
        p.themes.includes("christmas") ? "noel xmas holiday mùa đông" : "",
        p.edition === 14 ? "spectrum rc14" : "",
        p.edition === 12 ? "kinetic rc12 vfx animation transition hiệu ứng chuyển cảnh" : "",
        p.edition === 11 || p.id === "CipherOtp" ? "keylight rc11" : "",
        p.edition === 9
          ? "stellar rc9"
          : p.edition === 7
            ? "reworked thiết kế lại rc7"
            : p.edition === 6
              ? "rc6"
              : "",
        p.part === "loading" ? "loader preloader loading screen màn hình chờ" : "",
        p.part === "not-found"
          ? "404 not found not-found notfound page error lỗi không tìm thấy trang"
          : "",
        p.part === "menu" ? "navigation điều hướng" : "",
        p.kind === "button"
          ? "button butom nút bấm"
          : p.kind === "dock"
            ? "bottom nav thanh dưới"
            : "",
        p.part === "access" ? "controls điều khiển phụ kiện" : "",
        p.themes.includes("glass") ? "liquid soft chất lỏng" : "",
        p.part === "background" ? "motion vfx chuyển động nền" : "",
        p.webgl ? "webgl" : "",
        p.cssOnly ? "css only" : "",
        p.rust ? "rust dioxus" : "",
      ].join(" "),
    ),
  ]),
)
type Selection = { piece: Piece; tab: number }
function currentSelection(): Selection | null {
  const slug =
    offline && location.hash.startsWith("#piece-")
      ? location.hash.slice(7)
      : new URL(location.href).searchParams.get("piece")
  const piece = pieces.find((item) => item.slug === slug)
  return piece ? { piece, tab: history.state?.fragmaTab === 1 ? 1 : 0 } : null
}

function Inspector({
  piece,
  ...props
}: Omit<Parameters<typeof DetailView>[0], "piece"> & { piece: Piece }) {
  const [result, setLoaded] = useState<{ loaded: LoadedPiece; Detail: typeof DetailView }>()
  const [failed, fail] = useState(false)
  const [attempt, retry] = useState(0)
  const t = translator(props.lang)
  const pending = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    let active = true
    const opener = document.activeElement
    const show = window.setTimeout(() => pending.current?.showModal(), 180)
    Promise.all([loadPiece(piece), import("./Detail")]).then(
      ([loaded, { default: Detail }]) => {
        if (active) {
          clearTimeout(show)
          pending.current?.close()
          setLoaded({ loaded, Detail })
        }
      },
      () => {
        if (active) fail(true)
      },
    )
    return () => {
      active = false
      clearTimeout(show)
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [piece, attempt])
  if (result) {
    const { loaded, Detail } = result
    // Export the same initial state as the Logout preview, including prompt references.
    const preview = props.startSignedIn
      ? {
          ...loaded,
          source: loaded.source.replace("startSignedIn = false", "startSignedIn = true"),
          behavior:
            "Start signed in to a local demo. Sign out to return to the entry screen. " +
            loaded.behavior,
          vi: "Mở sẵn phiên mô phỏng. Đăng xuất để trở về màn hình ban đầu. " + loaded.vi,
        }
      : loaded
    return <Detail piece={preview} {...props} />
  }
  return (
    <dialog
      ref={pending}
      className="pending"
      onCancel={props.close}
      aria-label={pieceLabel(piece, props.lang)}
    >
      <span role="status">{failed ? t("Could not load source") : t("Loading…")}</span>
      {failed && (
        <button
          onClick={() => {
            fail(false)
            retry(attempt + 1)
          }}
        >
          {t("Retry")}
        </button>
      )}
      <button aria-label={t("Close")} onClick={props.close}>
        <X />
      </button>
    </dialog>
  )
}
// Choose the discovery order once per page load. Keep the registry order for filters and saved items.
function mixGallery(demos: DemoSelection) {
  const remaining = pieces.slice()
  for (let i = remaining.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[remaining[i], remaining[j]] = [remaining[j], remaining[i]]
  }

  // Lead with a different large, localized word each visit. Keep the remaining mix varied.
  const first = remaining.findIndex((p) => headlineDemos.has(p.id) && demos[p.id] !== "en")
  const mixed = first < 0 ? [] : remaining.splice(first, 1)
  while (remaining.length) {
    const recent = mixed.slice(-2)
    const differentTheme = (piece: Piece) =>
      (mixed.length >= 3 || !piece.themes.includes("christmas")) &&
      recent.every((other) => other.themes[0] !== piece.themes[0])
    // Prefer a different UI section too, while there are enough choices.
    let index = remaining.findIndex(
      (piece) => differentTheme(piece) && recent.every((other) => other.part !== piece.part),
    )
    if (index < 0) index = remaining.findIndex(differentTheme)
    mixed.push(remaining.splice(Math.max(0, index), 1)[0])
  }
  return mixed
}

const GalleryStage = memo(function GalleryStage(props: Parameters<typeof Stage>[0]) {
  const demo = useDemo(props.piece.id)
  const paused = useContext(GalleryPaused)
  return (
    <Stage
      {...props}
      paused={props.paused ?? paused}
      demoLang={demo?.lang}
      autoLanguage={demo?.auto}
    />
  )
})

function LanguageBadge({ piece, lang }: { piece: Piece; lang: Language }) {
  const demo = useDemo(piece.id)
  if (!demo) return null
  return (
    <DemoPicker
      card={pieceLabel(piece, lang)}
      lang={lang}
      value={demo.lang}
      automatic={demo.auto}
      resume={() => chooseDemo(piece.id, "auto")}
      change={(value) => chooseDemo(piece.id, value)}
    />
  )
}

const GalleryPaused = createContext(false)
const GalleryCard = memo(function GalleryCard({
  piece,
  marked,
  lang,
  style,
  startSignedIn,
  open,
  toggle,
}: {
  piece: Piece
  marked: boolean
  lang: Language
  style: Theme | ""
  startSignedIn: boolean
  open: (next: Selection) => void
  toggle: (id: string) => void
}) {
  const t = translator(lang)
  const shell = piece.edition !== undefined || piece.background === "immersive"
  const enlarge = (
    <button
      className={piece.edition !== undefined ? "icon previewAction" : "float expand"}
      aria-label={t("Preview") + " " + pieceLabel(piece, lang)}
      onClick={() => open({ piece, tab: 0 })}
    >
      <Expand />
    </button>
  )
  const bookmark = (
    <button
      className={shell ? "icon mark" : "float mark"}
      aria-label={t("Save ") + pieceLabel(piece, lang)}
      aria-pressed={marked}
      onClick={() => toggle(piece.id)}
    >
      <Bookmark fill={marked ? "currentColor" : "none"} />
    </button>
  )
  return (
    <article data-piece={piece.id}>
      <div className="frame">
        <GalleryStage startSignedIn={startSignedIn} piece={piece} />
        {!shell && bookmark}
        {piece.edition === undefined && enlarge}
      </div>
      <div className="meta">
        <div className="cardName">
          <h2>
            <a
              className="title"
              href={offline ? "#piece-" + piece.slug : piecePath(piece.slug)}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
                event.preventDefault()
                open({ piece, tab: 0 })
              }}
            >
              <PieceTitle piece={piece} lang={lang} />
            </a>
          </h2>
          <small>
            {parts[piece.part][lang]}
            <span className="swatches14">
              {(Object.keys(piece.palette) as Color[]).map((id) => (
                <i
                  key={id}
                  style={{ backgroundColor: piece.palette[id] }}
                  title={colors[id][lang] + " · " + piece.palette[id]}
                  aria-label={colors[id][lang]}
                  role="img"
                />
              ))}
            </span>
            {themes[style || piece.themes[0]][lang]}
            {initialDemos[piece.id] && <LanguageBadge piece={piece} lang={lang} />}
          </small>
        </div>
        {piece.edition !== undefined && enlarge}
        {shell && bookmark}
        <button
          className="icon source"
          aria-label={t("Code") + " " + pieceLabel(piece, lang)}
          onClick={() => open({ piece, tab: 1 })}
        >
          <CodeXml />
        </button>
      </div>
    </article>
  )
})

function App() {
  const [drafts, setDrafts] = useState("")
  const [privateTab, setPrivateTab] = useState(false)
  const dev = !!drafts && privateTab
  const [direct, setDirect] = useState(directPiece)
  const devButton = useRef<HTMLButtonElement>(null)
  const [draftQuery, filterDrafts] = useState("")
  useEffect(() => {
    if (dev) devButton.current?.focus({ preventScroll: true })
  }, [dev])
  function enterDeveloper(html: string) {
    if (!offline) history.replaceState(null, "", home)
    setDirect(undefined)
    setInfo(undefined)
    select(null)
    setDrafts(html)
    showDrafts()
    window.scrollTo({ top: 0, behavior: "instant" })
  }
  function showDrafts() {
    browse(false)
    filterDrafts("")
    setPrivateTab(true)
  }
  function lock() {
    setDrafts("")
    filterDrafts("")
    setPrivateTab(false)
    document.querySelector<HTMLButtonElement>(".aboutLink")?.focus({ preventScroll: true })
  }
  const [discovery] = useState(() => mixGallery(initialDemos))
  const [stored, localize] = useStored<Language>("fragma.lang", "en")
  const lang = siteLanguage(stored)
  const [light, theme] = useStored("fragma.light", false)
  const [saved, save] = useStored<string[]>("fragma.saved", [])
  const [info, setInfo] = useState(() => infoName(route()))
  const [onlySaved, filterSaved] = useState(
    () => !offline && new URL(location.href).searchParams.has("saved"),
  )
  const [device, platform] = useState("")
  const [part, setPart] = useState<Part | "">(initialPart)
  const [kind, setKind] = useState<Kind | "">("")
  const [feature, setFeature] = useState<Feature | "">("")
  const [expanded, expand] = useState(false)
  const [color, setColor] = useState<Color | "">("")
  const [style, changeTheme] = useState<Theme | "">(() => {
    const initial = new URL(location.href).searchParams.get("theme")
    return themeIds.find((id) => id === initial) ?? ""
  })
  function setStyle(next: Theme | "") {
    changeTheme(next)
    if (location.protocol === "file:") return
    const url = new URL(location.href)
    if (next) url.searchParams.set("theme", next)
    else url.searchParams.delete("theme")
    history.replaceState(history.state, "", url)
  }
  // Only the curated shortcut is shareable. Never put free-form searches in the URL.
  const [query, setQuery] = useState(() =>
    new URL(location.href).searchParams.get("q") === "bigtype" ? "bigtype" : "",
  )
  function search(next: string) {
    setQuery(next)
    if (offline || (next !== "bigtype" && query !== "bigtype")) return
    const url = new URL(location.href)
    if (next === "bigtype") url.searchParams.set("q", next)
    else url.searchParams.delete("q")
    history.replaceState(history.state, "", url)
  }
  const [technology, setTechnology] = useState("")
  const [detail, select] = useState(currentSelection)
  const selectedDemo = useDemo(detail?.piece.id)
  useDemoRotation(!!detail || !!info || dev)
  useEffect(() => {
    const sync = () => select(currentSelection())
    function changePage() {
      if (!offline) return
      setInfo(infoName(route()))
      browse(location.hash === "#saved")
      setPart(initialPart())
      if (location.hash === "#christmas") changeTheme("christmas")
      sync()
      window.scrollTo(0, 0)
    }
    window.addEventListener("hashchange", changePage)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("popstate", sync)
      window.removeEventListener("hashchange", changePage)
    }
  }, [])
  const open = useCallback((next: Selection) => {
    if (location.protocol !== "file:") {
      const url = new URL(location.href)
      url.searchParams.set("piece", next.piece.slug)
      history.pushState({ fragmaTab: next.tab }, "", url)
    }
    select(next)
  }, [])
  function close() {
    if (history.state?.fragmaTab !== undefined) {
      history.back()
      return
    }
    if (location.protocol !== "file:") {
      const url = new URL(location.href)
      url.searchParams.delete("piece")
      history.replaceState(history.state, "", url)
    }
    if (offline && location.hash.startsWith("#piece-")) location.hash = "library"
    select(null)
  }
  const field = useRef<HTMLInputElement>(null)
  const t = translator(lang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => {
    function focus(e: KeyboardEvent) {
      if (
        detail ||
        document.querySelector(".projectInfo[open]") ||
        (e.target instanceof HTMLElement &&
          e.target.matches("input,textarea,select,[contenteditable]")) ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return
      if (e.key === "/") {
        e.preventDefault()
        field.current?.focus()
      }
    }
    window.addEventListener("keydown", focus)
    return () => window.removeEventListener("keydown", focus)
  }, [detail])
  const toggle = useCallback(
    (id: string) => {
      save((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
    },
    [save],
  )
  function browse(bookmarks: boolean) {
    filterSaved(bookmarks)
    if (!offline) {
      const url = new URL(location.href)
      if (bookmarks) url.searchParams.set("saved", "1")
      else url.searchParams.delete("saved")
      history.replaceState(history.state, "", url)
    }
    resetFilters()
  }
  function choosePart(id: Part | "") {
    setPrivateTab(false)
    if (!offline) {
      const url = new URL(location.href)
      if (id) url.searchParams.set("part", id)
      else url.searchParams.delete("part")
      history.replaceState(history.state, "", url)
    }
    setPart(id)
    setKind("")
    setFeature("")
    expand(false)
  }
  function chooseKind(id: Kind | "") {
    setKind(id)
    if (id && feature && !pieces.some((p) => p.kind === id && p.features.includes(feature)))
      setFeature("")
    expand(false)
  }
  function resetFilters() {
    platform("")
    setTechnology("")
    choosePart("")
    setColor("")
    setStyle("")
    search("")
  }
  const normalized = normalize(query.trim())
  const buttonQuery = [
    "button",
    "buttons",
    "butom",
    "nut bam",
    "ボタン",
    "버튼",
    "按钮",
    "按鈕",
  ].includes(normalized)
  const words = normalized.split(/\s+/)
  const active = !!(part || style || color || device || technology || query)
  const collection = dev ? [] : active || onlySaved ? pieces : discovery
  // Match ID prefixes without joining unrelated words (e.g. SpOTPickup).
  const matches = (p: Piece) =>
    words.every((word) => keywords.get(p.id)!.includes(word) || p.id.toLowerCase().startsWith(word))
  const ranked =
    words.length > 1 && !buttonQuery && !collection.some(matches)
      ? searchPieces(pieces, query, taxonomy)
      : null
  const candidates = (ranked ?? collection).filter(
    (p) =>
      (!technology ||
        (technology === "rust" ? p.rust : technology === "webgl" ? p.webgl : p.cssOnly)) &&
      (!device || p.devices.includes(device)) &&
      (!onlySaved || saved.includes(p.id)) &&
      (!part || part === p.part) &&
      (!kind || kind === p.kind) &&
      (!color || p.palette[color]) &&
      (!style || p.themes.includes(style)) &&
      (buttonQuery ? p.kind === "button" : ranked !== null || matches(p)),
  )
  // Exclude the current function from the counts so users can switch directly.
  const counts = new Map<Feature, number>()
  if (part)
    for (const p of candidates)
      for (const id of p.features) counts.set(id, (counts.get(id) ?? 0) + 1)
  const choices = part
    ? featureIds.filter(
        (id) =>
          features[id].part === part &&
          (!kind || pieces.some((p) => p.kind === kind && p.features.includes(id))),
      )
    : []
  const limit = 6
  const shownFeatures = choices.filter((id, i) => expanded || i < limit || id === feature)
  const visible = dev
    ? []
    : feature
      ? candidates.filter((p) => p.features.includes(feature))
      : candidates
  const startSignedIn = feature === "logout"
  const buttonScope = feature === "buttons" || kind === "button" || buttonQuery
  const allButtons = pieces.filter((p) => p.kind === "button").length
  function showAllButtons() {
    browse(false)
    choosePart("access")
    setFeature("buttons")
  }
  function goHome(savedOnly: boolean) {
    if (direct || info) {
      location.href = savedOnly ? (offline ? "#saved" : "/?saved=1") : home
    } else browse(savedOnly)
  }
  const savedLabel = t("Saved")
  return (
    <div className={"app" + (light ? " light" : "")}>
      <style>{fontRules(".demo")}</style>
      <header className="bar">
        <div className="wrap">
          <button className="brand" aria-label="Fragma UI" onClick={() => goHome(false)}>
            <img src="/mark.svg" alt="" />
            Fragma <span>UI</span>
          </button>
          <nav>
            <button aria-pressed={!direct && !info && !onlySaved} onClick={() => goHome(false)}>
              <LayoutGrid />
              {t("Explore")}
            </button>
            <button aria-pressed={onlySaved} onClick={() => goHome(!onlySaved)}>
              <Bookmark />
              {savedLabel}
              {saved.length > 0 && <small>{saved.length}</small>}
            </button>
          </nav>
          <ProjectLinks lang={lang} gallery={!direct && !info && !drafts} unlock={enterDeveloper} />
          <LanguageSwitch lang={lang} change={localize} />
          <button
            className="icon theme"
            aria-label={t(light ? "Dark mode" : "Light mode")}
            onClick={() => theme(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
        </div>
      </header>
      {info ? (
        <InfoPage name={info} lang={lang} />
      ) : direct ? (
        <Suspense
          fallback={
            <main className="wrap piecePage" aria-busy="true">
              {t("Loading…")}
            </main>
          }
        >
          <PiecePage
            piece={direct}
            lang={lang}
            preview={<GalleryStage piece={direct} wide paused={!!detail} />}
            open={(tab) => open({ piece: direct, tab })}
            saved={saved.includes(direct.id)}
            toggle={() => toggle(direct.id)}
          />
        </Suspense>
      ) : (
        <main className="wrap" data-developer={drafts ? (dev ? "new" : "public") : undefined}>
          <div className="intro">
            <div>
              <h1>
                {onlySaved ? (
                  savedLabel
                ) : drafts ? (
                  <span className="devTitle" lang="en">
                    <span>Developer</span> <span>Mode</span>
                  </span>
                ) : (
                  t("Components")
                )}
                <em>.</em>
              </h1>
              {drafts && (
                <button type="button" className="devLock" onClick={lock}>
                  <LockKeyhole />
                  {lockLabel(lang)}
                </button>
              )}
              <p hidden={dev}>
                {onlySaved ? (
                  t("Your collection in this browser.")
                ) : (
                  <>
                    <strong>{pieces.length}</strong>{" "}
                    {t("interactive React components with code and AI prompts.")}
                  </>
                )}
              </p>
            </div>
            <div className="find">
              <label className="search">
                <Search />
                <input
                  type="text"
                  ref={field}
                  value={dev ? draftQuery : query}
                  placeholder={t("Search components…")}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") (dev ? filterDrafts : search)("")
                  }}
                  onChange={(e) => (dev ? filterDrafts : search)(e.target.value)}
                />
                {(dev ? draftQuery : query) ? (
                  <button aria-label={t("Clear")} onClick={() => (dev ? filterDrafts : search)("")}>
                    <X />
                  </button>
                ) : (
                  <kbd>/</kbd>
                )}
              </label>
              <label
                className="platform technology"
                title={t("CSS effects use no JS handlers. Exports are React components.")}
              >
                <CodeXml />
                <select
                  aria-label={t("Technology")}
                  value={technology}
                  onChange={(e) => setTechnology(e.target.value)}
                >
                  <option value="">{t("Technology")}</option>
                  <option value="rust">{t("Rust ready")}</option>
                  <option value="webgl">WebGL</option>
                  <option value="css">{t("CSS effects")}</option>
                </select>
              </label>
              <label className="platform">
                <MonitorSmartphone />
                <select
                  aria-label={t("Platform")}
                  value={device}
                  onChange={(e) => platform(e.target.value)}
                >
                  <option value="">{t("All platforms")}</option>
                  <option value="Mobile">{t("Mobile")}</option>
                  <option value="Desktop">{t("Desktop")}</option>
                  <option>Web</option>
                </select>
              </label>
            </div>
          </div>
          <div className="browsePanel">
            <div className="filterRow">
              <b id="partLabel">{t("UI part")}</b>
              <div className="filters partFilters" role="group" aria-labelledby="partLabel">
                {drafts && (
                  <button
                    ref={devButton}
                    className="devNew"
                    aria-pressed={dev}
                    onClick={showDrafts}
                  >
                    <Terminal />
                    Dev New
                  </button>
                )}
                <button aria-pressed={!dev && !part} onClick={() => choosePart("")}>
                  <LayoutGrid />
                  {t("All")}
                </button>
                {partIds.map((id) => {
                  const Icon = icons[id]
                  return (
                    <button
                      key={id}
                      aria-pressed={part === id}
                      onClick={() => choosePart(id === part ? "" : id)}
                    >
                      <Icon />
                      {parts[id][lang]}
                    </button>
                  )
                })}
              </div>
            </div>
            {part && (
              <div className="filterRow featureRow">
                <b id="featureLabel">{t("Function")}</b>
                <div className="filters featureFilters" role="group" aria-labelledby="featureLabel">
                  <button aria-pressed={!feature} onClick={() => setFeature("")}>
                    {t("All")}
                  </button>
                  {shownFeatures.map((id) => {
                    const count = counts.get(id) ?? 0
                    return (
                      <button
                        key={id}
                        aria-pressed={feature === id}
                        aria-label={features[id][lang]}
                        disabled={count === 0 && feature !== id}
                        onClick={() => setFeature(feature === id ? "" : id)}
                      >
                        {features[id][lang]}
                        <span aria-hidden="true">{count}</span>
                      </button>
                    )
                  })}
                  {choices.length > limit && (
                    <button
                      className="moreFeatures"
                      aria-expanded={expanded}
                      onClick={() => expand(!expanded)}
                    >
                      {expanded ? t("Less") : t("More")}
                      <ChevronDown aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}
            <div className="filterRow">
              <b id="themeLabel">{t("Theme")}</b>
              <div className="filters themeFilters" role="group" aria-labelledby="themeLabel">
                <button aria-pressed={!style} onClick={() => setStyle("")}>
                  {t("All")}
                </button>
                {themeIds.map((id) => {
                  const Icon = themeIcons[id]
                  return (
                    <button
                      key={id}
                      aria-pressed={style === id}
                      onClick={() => setStyle(id === style ? "" : id)}
                    >
                      <Icon aria-hidden="true" className="themeIcon14" />
                      {themes[id][lang]}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="filterRow paletteRow">
              <b id="paletteLabel">{t("Color")}</b>
              <div className="paletteFilters" role="group" aria-labelledby="paletteLabel">
                <button aria-pressed={!color} onClick={() => setColor("")}>
                  {t("All")}
                </button>
                {colorIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={id === color}
                    aria-label={colors[id][lang]}
                    title={colors[id][lang]}
                    onClick={() => setColor(id === color ? "" : id)}
                  >
                    <i style={{ background: colors[id].hex }} />
                    {id === color && <Check aria-hidden="true" />}
                  </button>
                ))}
                {color && <span>{colors[color][lang]}</span>}
              </div>
            </div>
            {active && (
              <div className="filterSummary">
                {part && (
                  <select
                    aria-label={t("Component type")}
                    value={kind}
                    onChange={(e) => chooseKind(e.target.value as Kind | "")}
                  >
                    <option value="">{t("All types")}</option>
                    {kindIds
                      .filter((k) => kinds[k].part === part)
                      .map((k) => (
                        <option value={k} key={k}>
                          {kinds[k][lang]}
                        </option>
                      ))}
                  </select>
                )}
                <span role="status">
                  {visible.length} {t(visible.length === 1 ? "result" : "results")}
                </span>
                {buttonScope && visible.length < allButtons && (
                  <button className="clearExtras14" onClick={showAllButtons}>
                    {t("Show all {n} buttons").replace("{n}", String(allButtons))}
                  </button>
                )}
                <button onClick={resetFilters}>
                  <RotateCcw />
                  {t("Reset filters")}
                </button>
              </div>
            )}
          </div>
          {dev && (
            <PrivateGrid
              html={drafts}
              query={draftQuery}
              light={light}
              empty={t("No matching components")}
            />
          )}
          <div className="grid">
            <GalleryPaused.Provider value={!!detail}>
              {visible.map((piece) => (
                <GalleryCard
                  key={piece.id}
                  piece={piece}
                  marked={saved.includes(piece.id)}
                  lang={lang}
                  style={style}
                  startSignedIn={startSignedIn}
                  open={open}
                  toggle={toggle}
                />
              ))}
            </GalleryPaused.Provider>
          </div>
          {!dev && !visible.length && (
            <section className="empty">
              <h2>
                {onlySaved && !saved.length
                  ? t("No saved components yet")
                  : t("No matching components")}
              </h2>
              <button
                className="cta"
                onClick={() => (onlySaved && saved.length ? resetFilters() : browse(false))}
              >
                <ArrowLeft />
                {onlySaved && saved.length ? t("View saved") : t("Browse all")}
              </button>
            </section>
          )}
        </main>
      )}
      <Footer
        lang={lang}
        filter={
          info || direct
            ? undefined
            : (id) => {
                browse(false)
                choosePart(id)
              }
        }
      />
      <BackToTop label={t("Back to top")} />
      {detail && (
        <Inspector
          key={detail.piece.id}
          piece={detail.piece}
          startSignedIn={startSignedIn}
          initial={detail.tab}
          demoLang={selectedDemo?.lang}
          setDemoLang={(value) => chooseDemo(detail.piece.id, value)}
          lang={lang}
          close={close}
          saved={saved.includes(detail.piece.id)}
          toggle={() => toggle(detail.piece.id)}
        />
      )}
    </div>
  )
}
createRoot(document.getElementById("root")!).render(
  <>
    <App />
    {import.meta.env.PROD && location.origin === "https://fragmaui.io.vn" && (
      <Analytics
        beforeSend={(event) => {
          const url = new URL(event.url)
          url.search = ""
          url.hash = ""
          return { ...event, url: url.href }
        }}
      />
    )}
  </>,
)
