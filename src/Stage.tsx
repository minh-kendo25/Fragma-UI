import { translator, siteLanguage } from "./siteText"
import { demoLabels, type DemoLocale } from "./demoLanguages"
import { liftDemo } from "./demoMotion"
import {
  Component,
  type ReactNode,
  Suspense,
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

// Share a single prefetch margin and a single visibility observer across the gallery.
// Keep visited controls mounted so scrolling never discards edits or user choices.
const previews = new WeakMap<Element, { load: () => void; visible: (value: boolean) => void }>()
let preload: IntersectionObserver
let viewport: IntersectionObserver

function watchPreview(node: HTMLElement, load: () => void, visible: (value: boolean) => void) {
  preload ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        preload.unobserve(entry.target)
        previews.get(entry.target)?.load()
        viewport.observe(entry.target)
      }
    },
    { rootMargin: "320px 0px" },
  )
  viewport ??= new IntersectionObserver((entries) => {
    for (const entry of entries) previews.get(entry.target)?.visible(entry.isIntersecting)
  })
  previews.set(node, { load, visible })
  preload.observe(node)
  return () => {
    previews.delete(node)
    preload.unobserve(node)
    viewport.unobserve(node)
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
  wordmark?: string
  demoLang?: DemoLocale
  autoLanguage?: boolean
}) {
  const [ready, mount] = useState(wide || typeof IntersectionObserver === "undefined")
  const [event, report] = useState("")
  const canvas = useRef<HTMLDivElement>(null)
  const nearby = useRef(ready)
  const [frozen, freeze] = useState<{ lang?: DemoLocale } | null>(null)
  const previousLang = useRef(demoLang)
  useLayoutEffect(() => {
    const changed = previousLang.current !== demoLang
    previousLang.current = demoLang
    if (changed && autoLanguage && nearby.current && !paused && canvas.current) {
      return liftDemo(canvas.current, piece)
    }
  }, [demoLang, autoLanguage, paused, piece])
  useEffect(() => {
    if (wide || typeof IntersectionObserver === "undefined") return
    const node = canvas.current!
    return watchPreview(
      node,
      () => mount(true),
      (visible) => {
        nearby.current = visible
        node.toggleAttribute("data-resting", !visible)
        if (previousLang.current) freeze(visible ? null : { lang: previousLang.current })
      },
    )
  }, [wide])
  useEffect(() => {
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
  const renderedLang = autoLanguage && frozen ? frozen.lang : demoLang
  const preview = useMemo(() => {
    if (!ready) return null
    const props =
      piece.id === "SearchHeader" || piece.features.includes("site-search")
        ? {
            onSearch: (q: string) =>
              report(translator(siteLanguage(document.documentElement.lang))("Search") + " · " + q),
          }
        : {}

    return (
      <piece.View
        key={String(startSignedIn)}
        startSignedIn={startSignedIn}
        {...props}
        paused={paused}
        speed={speed}
        bend={bend}
        bounce={bounce}
        intensity={intensity}
        wordmark={wordmark}
        labels={demoLabels(piece.id, renderedLang)}
      />
    )
  }, [ready, piece, startSignedIn, paused, speed, bend, bounce, intensity, wordmark, renderedLang])
  return (
    <div
      ref={canvas}
      className={"stage " + piece.background}
      onClick={(e) => {
        const link = (e.target as Element).closest("a")
        if (link) {
          e.preventDefault()
          const href = link.getAttribute("href") || ""
          report(piece.part === "not-found" ? link.textContent + " · " + href : href)
        }
      }}
    >
      <div className="demo" lang={demoLang}>
        <PreviewBoundary>
          <Suspense fallback={<span aria-busy="true" />}>{preview}</Suspense>
        </PreviewBoundary>
      </div>
      {event && <output>{event}</output>}
    </div>
  )
}
