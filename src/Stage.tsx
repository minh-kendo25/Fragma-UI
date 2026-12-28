import { watchPreview, watchCanvas, preservePreview } from "./previewPool"
import { translator, siteLanguage } from "./siteText"
import { demoLabels, type DemoLocale } from "./demoLanguages"
import { liftDemo } from "./demoMotion"
import {
  Component,
  type ReactNode,
  useMemo,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react"
import type { Piece } from "./catalog"
// A failed preview chunk should not unmount the rest of the gallery.
class PreviewBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <button onClick={() => location.reload()}>
        {translator(siteLanguage(document.documentElement.lang))("Reload page")}
      </button>
    ) : (
      this.props.children
    )
  }
}

export function Stage({
  piece,
  startSignedIn = false,
  wide = false,
  paused = false,
  bend = 32,
  speed = 1,
  bounce = 0.82,
  intensity = 1,
  profile,
  wordmark,
  demoLang,
  autoLanguage = false,
}: {
  piece: Piece
  startSignedIn?: boolean
  wide?: boolean
  paused?: boolean
  bend?: number
  speed?: number
  bounce?: number
  intensity?: number
  profile?: Record<string, string>
  wordmark?: string
  demoLang?: DemoLocale
  autoLanguage?: boolean
}) {
  const [view, setView] = useState<{
    load: Piece["loadView"]
    Component?: Awaited<ReturnType<Piece["loadView"]>>
  }>()
  const ready = view?.load === piece.loadView
  const [event, report] = useState("")
  const canvas = useRef<HTMLDivElement>(null)
  const nearby = useRef(wide || typeof IntersectionObserver === "undefined")
  const [frozen, freeze] = useState<{ lang?: DemoLocale } | null>(
    nearby.current ? null : { lang: demoLang },
  )
  const previousLang = useRef(demoLang)
  useLayoutEffect(() => {
    const changed = previousLang.current !== demoLang
    previousLang.current = demoLang
    if (changed && autoLanguage && nearby.current && !paused && canvas.current) {
      return liftDemo(canvas.current, piece)
    }
  }, [demoLang, autoLanguage, paused, piece])
  useEffect(() => {
    let generation = 0
    const load = piece.loadView
    // Import before rendering so each tile can appear as soon as its module
    // resolves, independently of pending React Suspense boundaries.
    const mount = () => {
      const current = ++generation
      load().then(
        (Component) => {
          if (current === generation) setView({ load, Component })
        },
        () => {
          if (current === generation) setView({ load })
        },
      )
    }
    let stop: (() => void) | undefined
    if (wide || typeof IntersectionObserver === "undefined") mount()
    else
      stop = watchPreview(canvas.current!, {
        webgl: !!piece.webgl,
        load: mount,
        release() {
          generation++
          setView(undefined)
        },
        visible(visible) {
          nearby.current = visible
          freeze((prev) => (visible ? null : (prev ?? { lang: previousLang.current })))
        },
      })
    return () => {
      generation++
      stop?.()
    }
  }, [wide, piece.loadView, piece.webgl])
  useLayoutEffect(() => {
    if (!ready || piece.background === "immersive") return
    const node = canvas.current!
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      node.style.setProperty(
        "--scale",
        String(Math.min(wide ? 1.18 : 1, width / 350, height / 244)),
      )
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [wide, ready, piece.background])
  useEffect(() => {
    if (!event) return
    const timer = setTimeout(() => report(""), 1800)
    return () => clearTimeout(timer)
  }, [event])
  // The clock still advances every badge. Only redraw visible demos on each tick.
  // Focusing a deferred preview wakes it immediately. Keep the text that the
  // user saw until blur so React doesn't replace the selection mid-edit.
  const [editingLang, setEditingLang] = useState<DemoLocale>()
  const renderedLang = autoLanguage ? (editingLang ?? frozen?.lang ?? demoLang) : demoLang
  const [blocked, setBlocked] = useState(false)
  const visible = ready && !wide && !frozen && !paused
  useEffect(() => {
    if (!visible || !canvas.current?.querySelector("canvas")) return
    return watchCanvas(canvas.current, setBlocked)
  }, [visible, piece.loadView])
  const resting = !!frozen || paused || (visible && blocked)
  const preview = useMemo(() => {
    if (!ready) return <span aria-busy="true" />
    const View = view.Component
    if (!View)
      return (
        <button onClick={() => location.reload()}>
          {translator(siteLanguage(document.documentElement.lang))("Reload page")}
        </button>
      )
    const props =
      piece.id === "SearchHeader" || piece.features.includes("site-search")
        ? {
            onSearch: (q: string) =>
              report(translator(siteLanguage(document.documentElement.lang))("Search") + " · " + q),
          }
        : {}

    return (
      <View
        key={String(startSignedIn)}
        startSignedIn={startSignedIn}
        {...props}
        paused={resting}
        speed={speed}
        bend={bend}
        bounce={bounce}
        intensity={intensity}
        profile={profile}
        wordmark={wordmark}
        labels={demoLabels(piece.id, renderedLang)}
      />
    )
  }, [
    ready,
    view,
    piece,
    startSignedIn,
    resting,
    speed,
    bend,
    bounce,
    intensity,
    profile,
    wordmark,
    renderedLang,
  ])
  return (
    <div
      ref={canvas}
      onClickCapture={(e) => preservePreview(e.currentTarget)}
      onInputCapture={(e) => preservePreview(e.currentTarget)}
      onFocusCapture={(e) => {
        if (autoLanguage && e.target.matches("input, textarea, [contenteditable]")) {
          setEditingLang(renderedLang)
        }
        preservePreview(e.currentTarget)
      }}
      onBlurCapture={() => setEditingLang(undefined)}
      data-resting={resting ? "" : undefined}
      className={"stage " + piece.background}
      data-product={piece.features.includes("product-cards") || undefined}
      onClick={(e) => {
        const link = (e.target as Element).closest("a")
        if (link && !(piece.id === "ResumeFold" && link.hasAttribute("download"))) {
          e.preventDefault()
          const href = link.getAttribute("href") || ""
          report(piece.part === "not-found" ? link.textContent + " · " + href : href)
        }
      }}
    >
      <div className="demo" lang={demoLang}>
        <PreviewBoundary>{preview}</PreviewBoundary>
      </div>
      {event && <output>{event}</output>}
    </div>
  )
}
