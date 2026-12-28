import { useEffect, useLayoutEffect, useRef, useState, type ReactElement } from "react"
import { ChevronLeft, ChevronRight, Pause, Play, LayoutGrid, GalleryHorizontal } from "lucide-react"
import { translator, type Language } from "./siteText"
import "./newReel.css"

export function useReel() {
  const [paused, pause] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [grid, showGrid] = useState(false)
  const [speed, setSpeed] = useState(1)
  const step = useRef<(amount: number) => void>(() => {})
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    function respectMotion() {
      if (preference.matches) pause(true)
    }
    preference.addEventListener("change", respectMotion)
    return () => preference.removeEventListener("change", respectMotion)
  }, [])
  return { paused, pause, grid, showGrid, speed, setSpeed, step }
}
type ReelSettings = ReturnType<typeof useReel>
export function ReelControls({ settings, lang }: { settings: ReelSettings; lang: Language }) {
  const t = translator(lang)
  const { grid, showGrid, paused, pause, speed, setSpeed, step } = settings
  const toggle = paused ? t("Play reel") : t("Pause reel")
  const mode = grid ? t("Rolling view") : t("Grid view")
  return (
    <div className="reelControls" role="group" aria-label={t("Rolling view")}>
      {!grid && (
        <>
          <button
            type="button"
            title={t("Previous cards")}
            aria-label={t("Previous cards")}
            onClick={() => step.current(-1)}
          >
            <ChevronLeft />
          </button>
          <button type="button" title={toggle} aria-label={toggle} onClick={() => pause(!paused)}>
            {paused ? <Play /> : <Pause />}
          </button>
          <button
            type="button"
            title={t("Next cards")}
            aria-label={t("Next cards")}
            onClick={() => step.current(1)}
          >
            <ChevronRight />
          </button>
          <button
            type="button"
            title={t("Speed")}
            aria-label={t("Speed") + " " + speed + "×"}
            onClick={() => setSpeed(speed === 1 ? 1.5 : speed === 1.5 ? 2 : speed === 2 ? 0.5 : 1)}
          >
            {speed}×
          </button>
        </>
      )}
      <button type="button" title={mode} aria-label={mode} onClick={() => showGrid(!grid)}>
        {grid ? <GalleryHorizontal /> : <LayoutGrid />}
        <span>{mode}</span>
      </button>
    </div>
  )
}

// Move one belt per row. Reorder only at a tile boundary. No duplicate demos,
// focus targets, IDs or canvases when a row loops back to its beginning.
function belt(node: HTMLElement) {
  const track = node.firstElementChild as HTMLElement
  const items = Array.from(track.children) as HTMLElement[]
  const direction = Number(node.dataset.sign)
  const state = { position: 0, step: 0, hovered: false, focused: false, dragging: false }
  track.style.setProperty("--tiles", String(items.length))
  const labels = items.map((item) => item.querySelector<HTMLElement>(".meta")!)
  let first = -1
  let single = false
  let centered: HTMLElement | undefined
  function centerLabel(label: HTMLElement | undefined) {
    if (centered === label) return
    if (centered) {
      centered.removeAttribute("data-centered")
      centered.style.transform = ""
    }
    centered = label
    centered?.setAttribute("data-centered", "")
  }
  function paint() {
    if (!state.step) return
    const n = items.length
    state.position = ((state.position % n) + n) % n
    const index = Math.floor(state.position)
    if (index !== first) {
      // Keep one tile in the leading gutter so it can leave the screen
      // completely before the next wrap, in either direction.
      const start = (index + n - 1) % n
      for (let i = 0; i < n; i++) {
        const order = i < start ? "1" : ""
        if (items[i].style.order !== order) items[i].style.order = order
      }
      first = index
    }
    track.style.transform =
      "translate3d(" + -direction * state.step * (state.position - first) + "px,0,0)"
    // On a phone both previews can be cropped. Keep one stable, usable
    // caption under the row, owned by the card nearest the middle.
    if (single) {
      const nearest = Math.round(state.position)
      const label = labels[nearest % n]
      centerLabel(label)
      label.style.transform =
        "translate3d(" + direction * state.step * (state.position - nearest) + "px,0,0)"
    }
  }
  function measure() {
    state.step =
      items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)
    track.style.left = -direction * state.step + "px"
    single = state.step * 2 > node.clientWidth
    node.toggleAttribute("data-single", single)
    if (!single) centerLabel(undefined)
    paint()
  }
  // At wide sizes a preview can peek in at either edge. Reveal the caption
  // and both actions together once the entire card is inside the lane.
  const captions = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        entry.target.toggleAttribute("data-clipped", entry.intersectionRatio < 0.999)
    },
    { root: node, threshold: 0.999 },
  )
  items.forEach((item) => captions.observe(item))
  const resize = new ResizeObserver(measure)
  resize.observe(node)
  measure()
  const events = new AbortController()
  const { signal } = events
  let pointer: number | undefined,
    origin = 0,
    start = 0,
    moved = false
  let from = 0,
    distance = 0,
    since = 0
  function advance(amount: number) {
    // Finish a manual step at a full tile, even when started mid-roll.
    from = state.position
    distance = (amount > 0 ? Math.floor(from + 0.02) + 1 : Math.ceil(from - 0.02) - 1) - from
    since = performance.now()
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.position += distance
      distance = 0
      paint()
    }
  }
  function hover(value: boolean) {
    if (state.hovered === value) return
    state.hovered = value
    node.toggleAttribute("data-hover", value)
  }
  node.addEventListener("pointerleave", () => hover(false), { signal })
  node.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary) return
      moved = false
      if (e.button !== 0 || (e.target as Element).closest(".meta")) return
      pointer = e.pointerId
      state.dragging = true
      distance = 0
      origin = e.clientX
      start = state.position
    },
    { signal },
  )
  node.addEventListener(
    "pointermove",
    (e) => {
      // Scrolling the selected filter to the top can place the row under a stationary mouse.
      // Stop only when the user actually moves over this row.
      if (e.pointerType === "mouse" && !state.dragging) hover(true)
      if (pointer !== e.pointerId || !state.step) return
      const dx = e.clientX - origin
      if (!moved && Math.abs(dx) < 6) return
      if (!moved) {
        node.setPointerCapture(e.pointerId)
        moved = true
      }
      state.position = start - (direction * dx) / state.step
      paint()
    },
    { signal },
  )
  function release(e: PointerEvent) {
    if (pointer !== e.pointerId) return
    state.dragging = false
    pointer = undefined
  }
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"] as const)
    window.addEventListener(event, release, { signal })
  node.addEventListener(
    "click",
    (e) => {
      if (moved && e.detail) {
        e.preventDefault()
        e.stopPropagation()
        moved = false
      }
    },
    { signal, capture: true },
  )
  node.addEventListener(
    "focusin",
    (e) => {
      const el = e.target as HTMLElement
      if (!el.matches(":focus-visible")) return
      state.focused = true
      const card = el.closest("article")
      if (!card) return
      const box = card.getBoundingClientRect(),
        edge = node.getBoundingClientRect()
      const inset = parseFloat(getComputedStyle(node).paddingLeft)
      if (box.left < edge.left + inset - 1 || box.right > edge.right - inset + 1) {
        distance = 0
        state.position = items.indexOf(card)
        paint()
      }
    },
    { signal },
  )
  node.addEventListener(
    "focusout",
    () => {
      state.focused = false
    },
    { signal },
  )
  return {
    advance,
    tick(now: number, elapsed: number, rate: number) {
      if (distance) {
        const progress = Math.min(1, Math.max(0, (now - since) / 340))
        state.position = from + distance * (1 - (1 - progress) ** 3)
        if (progress === 1) distance = 0
      } else {
        if (!rate || state.hovered || state.focused || state.dragging || !state.step) return
        state.position += (elapsed * rate) / state.step
      }
      paint()
    },
    dispose() {
      events.abort()
      resize.disconnect()
      captions.disconnect()
      centerLabel(undefined)
      node.removeAttribute("data-single")
      items.forEach((item) => item.removeAttribute("data-clipped"))
      hover(false)
    },
  }
}

export function NewReel({
  settings,
  blocked,
  children,
}: {
  settings: ReelSettings
  blocked: boolean
  children: ReactElement[]
}) {
  const root = useRef<HTMLDivElement>(null)
  const { speed, paused, step } = settings
  const rate = useRef(0)
  const refresh = useRef(() => {})
  useLayoutEffect(() => {
    rate.current = paused || blocked ? 0 : speed * 32
    refresh.current()
  }, [paused, blocked, speed])
  const ids = children.map((el) => el.key).join("/")
  useLayoutEffect(() => {
    const host = root.current!
    const rows = Array.from(host.children, (el) => belt(el as HTMLElement))
    let active = false,
      frame = 0,
      last = 0,
      until = 0
    let modal = document.querySelector("dialog[open]")
    function checkModal() {
      modal = document.querySelector("dialog[open]")
      schedule()
    }
    function update(now: number) {
      frame = 0
      const dt = last ? Math.min(now - last, 48) / 1000 : 0
      last = now
      rows.forEach((row) => row.tick(now, dt, rate.current))
      schedule()
    }
    function schedule() {
      const show = active && !document.hidden && !modal?.isConnected
      if (show && (rate.current || until > performance.now())) {
        if (!frame) frame = requestAnimationFrame(update)
      } else {
        cancelAnimationFrame(frame)
        frame = last = 0
      }
    }
    refresh.current = checkModal
    step.current = (amount) => {
      rows.forEach((row) => row.advance(amount))
      until = performance.now() + 400
      schedule()
    }
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      schedule()
    })
    observer.observe(host)
    document.addEventListener("visibilitychange", schedule)
    document.addEventListener("toggle", checkModal, true)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", schedule)
      document.removeEventListener("toggle", checkModal, true)
      cancelAnimationFrame(frame)
      rows.forEach((row) => row.dispose())
      step.current = refresh.current = () => {}
    }
  }, [ids, step])
  const rows = children.length >= 12 ? 2 : 1
  return (
    <div className="grid newReel" ref={root}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="reelLane" data-sign={i === 0 ? 1 : -1}>
          <div className="reelTrack">{children.filter((_, j) => j % rows === i)}</div>
        </div>
      ))}
    </div>
  )
}
