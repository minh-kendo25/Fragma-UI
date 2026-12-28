import { PieceTitle, pieceLabel, japaneseName } from "./PieceTitle"
import taxonomy from "./taxonomy.json"
import { limitedDevice } from "./previewPool"
import newPicks from "./newPicks.json"
import { normalizeSearch as normalize, searchPieces } from "./search.mjs"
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
  useMemo,
  lazy,
  memo,
  Suspense,
  useState,
  useEffect,
  useLayoutEffect,
  useDeferredValue,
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
  LayoutDashboard,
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
import { NewReel, ReelControls, useReel } from "./NewReel"
import { Footer, InfoPage, infoName, home, piecePath } from "./Site"
import "./site.css"
import { Blend } from "lucide-react"
import { currentLibrary, sections, Shift, type Section } from "./library/Switch"
import "./library/nav.css"

const ResourceLibrary = lazy(() => import("./library/Library"))

const PiecePage = lazy(() => import("./PiecePage"))
const offline = location.protocol === "file:"
const normalizedPath = location.pathname.endsWith("/") ? location.pathname : location.pathname + "/"
const directPiece = offline ? undefined : pieces.find((p) => piecePath(p.slug) === normalizedPath)
const route = () => (offline ? location.hash : normalizedPath)
type PartFilter = Part | "" | "new" | "dashboard"
// Each pair is one pick per lane. Interleave them for the grid and keep
// the same Piece references for search, bookmarks and the inspector.
const piecesById = new Map(pieces.map((piece) => [piece.id, piece]))
const featured = newPicks
  .flat()
  .map((id) => piecesById.get(id))
  .filter((piece) => piece !== undefined)
const dashboards = pieces.filter((p) => (p.edition ?? 0) >= 30 && p.features.includes("dashboard"))
function initialPart(): PartFilter {
  const key = offline ? location.hash.slice(6) : new URL(location.href).searchParams.get("part")
  if (key === "new" || key === "dashboard") return key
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
const shareableSearches = new Set(["bigtype", "product-cards", "dashboard"])
const featureIds = Object.keys(features) as Feature[]
const kindIds = Object.keys(kinds) as Kind[]
const keywords = new Map(
  pieces.map((p) => [
    p.id,
    {
      title: japaneseName(p),
      tags: [
        headlineDemos.has(p.id) ? "bigtype chữ lớn big type typography" : "",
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
    },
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
  const [result, setLoaded] = useState<{
    loaded: LoadedPiece
    Detail: typeof DetailView
  }>()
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
  rolling,
  marked,
  lang,
  style,
  startSignedIn,
  open,
  toggle,
}: {
  piece: Piece
  rolling: boolean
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
        {rolling ? (
          <>
            <div inert>
              <GalleryStage startSignedIn={startSignedIn} piece={piece} />
            </div>
            <button
              type="button"
              className="reelOpen"
              tabIndex={-1}
              aria-label={t("Preview") + " " + pieceLabel(piece, lang)}
              onClick={() => open({ piece, tab: 0 })}
            />
          </>
        ) : (
          <GalleryStage startSignedIn={startSignedIn} piece={piece} />
        )}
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
        {!rolling && piece.edition !== undefined && enlarge}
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
  const [library, setLibrary] = useState(currentLibrary)
  const [mixOnOpen, setMixOnOpen] = useState(false)
  const [flight, setFlight] = useState<Section | null>(null)
  const endFlight = useCallback(() => setFlight(null), [])
  const [assets, setAssets] = useStored<string[]>("fragma.library.saved", [])
  const [assetFilter, showAssets] = useState(false)
  const [direct, setDirect] = useState(directPiece)
  const devButton = useRef<HTMLButtonElement>(null)
  const [draftQuery, filterDrafts] = useState("")
  useEffect(() => {
    if (dev) devButton.current?.focus({ preventScroll: true })
  }, [dev])
  function enterDeveloper(html: string) {
    if (!offline) history.replaceState(null, "", home)
    if (offline) history.replaceState(null, "", "#library")
    setLibrary("components")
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
  const [part, setPart] = useState<PartFilter>(initialPart)
  const reel = useReel()
  const [refineNew, setRefineNew] = useState(() => new URL(location.href).searchParams.has("theme"))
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
  // Only curated shortcuts are shareable. Never put free-form searches in the URL.
  const [query, setQuery] = useState(() => {
    const shortcut = new URL(location.href).searchParams.get("q") ?? ""
    return shareableSearches.has(shortcut) ? shortcut : ""
  })
  function search(next: string) {
    setQuery(next)
    if (offline || (!shareableSearches.has(next) && !shareableSearches.has(query))) return
    const url = new URL(location.href)
    if (shareableSearches.has(next)) url.searchParams.set("q", next)
    else url.searchParams.delete("q")
    history.replaceState(history.state, "", url)
  }
  const [technology, setTechnology] = useState("")
  const [detail, select] = useState(currentSelection)
  const selectedDemo = useDemo(detail?.piece.id)
  useDemoRotation(!!detail || !!info || dev || library !== "components")
  useEffect(() => {
    const sync = () => {
      select(currentSelection())
      setLibrary(currentLibrary())
      setMixOnOpen(false)
      showAssets(false)
    }
    function changePage() {
      if (!offline) return
      setInfo(infoName(route()))
      if (location.hash.startsWith("#lib-")) {
        sync()
        return
      }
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
  useLayoutEffect(() => {
    function focus(e: KeyboardEvent) {
      if (
        detail ||
        document.querySelector("dialog[open]") ||
        (e.target instanceof HTMLElement &&
          e.target.matches("input,textarea,select,[contenteditable]")) ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return
      if (e.key === "/") {
        e.preventDefault()
        ;(field.current ?? document.querySelector<HTMLInputElement>(".lab .search input"))?.focus()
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
  const panelRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (
      part !== "new" ||
      library !== "components" ||
      !panelRef.current ||
      document.querySelector("dialog[open]")
    )
      return
    const panel = panelRef.current
    if (panel.getBoundingClientRect().top > 54)
      panel.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      })
  }, [part, library])
  function choosePart(id: PartFilter) {
    setPrivateTab(false)
    if (!offline) {
      const url = new URL(location.href)
      if (id) url.searchParams.set("part", id)
      else url.searchParams.delete("part")
      history.replaceState(history.state, "", url)
    }
    setPart(id)
    if (id === "new") setRefineNew(!!style || !!color)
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
  // Keep typing responsive while React filters and reconciles the preview grid.
  const deferredQuery = useDeferredValue(query)
  const normalized = normalize(deferredQuery.trim())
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

  const active = !!(part || style || color || device || technology || deferredQuery)
  const special = part === "new" ? featured : part === "dashboard" ? dashboards : null
  const basePart = special ? "" : part
  const collection = dev ? [] : (special ?? (active || onlySaved ? pieces : discovery))
  const ranked = useMemo(
    () =>
      dev || !normalized || buttonQuery
        ? null
        : normalized === "bigtype"
          ? pieces.filter((p) => headlineDemos.has(p.id))
          : searchPieces(pieces, normalized, taxonomy, keywords),
    [dev, normalized, buttonQuery],
  )
  const candidates = (ranked ?? collection).filter(
    (p) =>
      (!technology ||
        (technology === "rust" ? p.rust : technology === "webgl" ? p.webgl : p.cssOnly)) &&
      (!device || p.devices.includes(device)) &&
      (!onlySaved || saved.includes(p.id)) &&
      (!special || !ranked || special.includes(p)) &&
      (!basePart || basePart === p.part) &&
      (!kind || kind === p.kind) &&
      (!color || p.palette[color]) &&
      (!style || p.themes.includes(style)) &&
      (!buttonQuery || p.kind === "button"),
  )
  // Exclude the current function from the counts so users can switch directly.
  const counts = new Map<Feature, number>()
  if (basePart)
    for (const p of candidates)
      for (const id of p.features) counts.set(id, (counts.get(id) ?? 0) + 1)
  const choices = basePart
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
  function switchLibrary(next: Section, mix = false) {
    if (info || direct) {
      location.href = next === "components" ? home : offline ? "#lib-" + next : "/?library=" + next
      return
    }
    if (next === library) {
      if (next === "components") browse(false)
      else showAssets(false)
    } else {
      const url = new URL(location.href)
      if (offline) url.hash = next === "components" ? "library" : "lib-" + next
      else if (next === "components") url.searchParams.delete("library")
      else url.searchParams.set("library", next)
      history.pushState(null, "", url)
      setPrivateTab(false)
      setLibrary(next)
      showAssets(false)
      setMixOnOpen(mix)
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setFlight(next)
    }
    window.scrollTo({ top: 0, behavior: "instant" })
  }
  function goHome(savedOnly: boolean) {
    if (!direct && !info && library !== "components") switchLibrary("components")
    if (direct || info) {
      location.href = savedOnly ? (offline ? "#saved" : "/?saved=1") : home
    } else browse(savedOnly)
  }
  const canRoll = part === "new" && !dev && visible.length >= 6
  const rolling = canRoll && !reel.grid
  const cards =
    direct || info || library !== "components"
      ? []
      : visible.map((piece) => (
          <GalleryCard
            rolling={rolling}
            key={piece.id}
            piece={piece}
            marked={saved.includes(piece.id)}
            lang={lang}
            style={style}
            startSignedIn={startSignedIn}
            open={open}
            toggle={toggle}
          />
        ))
  const savedLabel = t("Saved")
  const inAssets = !direct && !info && library !== "components"
  const viewingSaved = inAssets ? assetFilter : onlySaved
  const bookmarkCount = inAssets
    ? assets.filter((k) => k.startsWith(library + "/")).length
    : saved.length
  return (
    <div className={"app" + (light ? " light" : "")}>
      <style>{fontRules(".demo")}</style>
      {flight && (
        <Shift
          key={flight}
          name={flight}
          label={t(sections.find(([id]) => id === flight)![1])}
          done={endFlight}
        />
      )}
      <header className="bar">
        <div className="wrap">
          <button className="brand" aria-label="Fragma UI" onClick={() => goHome(false)}>
            <img src="/mark.svg" alt="" />
            Fragma <span>UI</span>
          </button>
          <nav>
            {sections.map(([id, name, Icon]) => (
              <button
                key={id}
                data-library={id}
                aria-pressed={!info && !direct && !viewingSaved && id === library}
                onClick={() => switchLibrary(id)}
              >
                <Icon />
                {t(name)}
              </button>
            ))}
            <button
              aria-pressed={viewingSaved}
              aria-label={savedLabel}
              title={savedLabel}
              onClick={() => (inAssets ? showAssets(!assetFilter) : goHome(!onlySaved))}
            >
              <Bookmark />
              <span className="frSavedLabel">{savedLabel}</span>
              {bookmarkCount > 0 && <small>{bookmarkCount}</small>}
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
      ) : library !== "components" ? (
        <Suspense
          fallback={
            <main className="wrap" aria-busy="true">
              {t("Loading…")}
            </main>
          }
        >
          <ResourceLibrary
            key={library}
            section={library}
            lang={lang}
            saved={assets}
            onlySaved={assetFilter}
            mixOnOpen={mixOnOpen}
            onBrowse={() => showAssets(false)}
            toggle={(id) =>
              setAssets((prev) =>
                prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
              )
            }
          />
        </Suspense>
      ) : (
        <main
          className={rolling ? undefined : "wrap"}
          data-developer={drafts ? (dev ? "new" : "public") : undefined}
        >
          <div className={rolling ? "intro wrap" : "intro"}>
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
                    {t("interactive React components with code and AI prompts.")}{" "}
                    <button
                      className="frMixLink"
                      title={t(
                        "Pick a component, then try a theme, icon and motion together. Open React to copy the code.",
                      )}
                      onClick={() => switchLibrary("themes", true)}
                    >
                      <Blend /> {t("Mix")}
                    </button>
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
                  aria-label={t("Search components…")}
                  placeholder={dev ? t("Search components…") : t("Search by idea, e.g. CV, landing page…")}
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
          <div
            ref={panelRef}
            className={rolling ? "browsePanel wrap" : "browsePanel"}
            data-new={part === "new" && !dev ? (refineNew ? "expanded" : "compact") : undefined}
          >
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
                <button
                  className="newPart"
                  title={t("Handpicked from recent releases")}
                  aria-pressed={part === "new"}
                  onClick={() => choosePart(part === "new" ? "" : "new")}
                >
                  <Sparkles aria-hidden="true" />
                  {t("New")}
                </button>
                <button
                  className="dashboardPart"
                  aria-pressed={part === "dashboard"}
                  onClick={() => choosePart(part === "dashboard" ? "" : "dashboard")}
                >
                  <LayoutDashboard aria-hidden="true" />
                  {features.dashboard[lang]}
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
            {basePart && (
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
                {basePart && (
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
                  {part === "new" && visible.length === featured.length ? (
                    t("{n} picks").replace("{n}", String(visible.length))
                  ) : (
                    <>
                      {visible.length} {t(visible.length === 1 ? "result" : "results")}
                    </>
                  )}
                </span>
                {part === "new" && !dev && (
                  <button
                    className="reelFilter"
                    aria-expanded={refineNew}
                    onClick={() => setRefineNew(!refineNew)}
                  >
                    <SlidersHorizontal />
                    {t("Filters")}
                    {(!!style || !!color) && " · " + (Number(!!style) + Number(!!color))}
                  </button>
                )}
                {canRoll && <ReelControls settings={reel} lang={lang} />}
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
          {/* On small devices only the belts animate. Opening a pick still runs the full demo. */}
          <GalleryPaused.Provider value={!!detail || (rolling && limitedDevice())}>
            {rolling ? (
              <NewReel settings={reel} blocked={!!detail}>
                {cards}
              </NewReel>
            ) : (
              <div
                className="grid"
                data-products={
                  visible.every((p) => p.features.includes("product-cards")) || undefined
                }
              >
                {cards}
              </div>
            )}
          </GalleryPaused.Provider>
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
                if (inAssets) switchLibrary("components")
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
