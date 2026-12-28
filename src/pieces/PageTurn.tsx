import { useEffect, useRef, useState, type PointerEvent } from "react"
import { BookOpen, PanelLeft, Sun, Moon, ArrowLeft, ArrowRight } from "lucide-react"

const defaultLabels = {
  reef: "The reef",
  wind: "Salt wind",
  pools: "Tide pools",
  dawn: "At dawn the sea was glass. Under the skiff, a city of coral woke to a narrow shaft of gold.",
  map: "A gust lifted the map from my lap. It drew a small white arc before it settled on the waves.",
  sky: "On the last day we found a second sky in the rocks. Tiny shells moved among the clouds.",
  contents: "Contents",
  notes: "Field notes",
  night: "Night reading",
  chapter: "CHAPTER",
  next: "Next",
  previousChapter: "Previous chapter",
  nextChapter: "Next chapter",
}

type Leaf = { from: number; to: number; direction: number; top: boolean }
type Pull = {
  id: number
  x: number
  y: number
  width: number
  corner: boolean
  progress: number
  leaf?: Leaf
}

// The crease bisects the segment from the resting corner to the lifted corner.
// Reflect the peeled part about that line, including the ink showing through it.
function curl(paper: HTMLElement, leaf: Leaf, progress: number) {
  const w = paper.clientWidth,
    h = paper.clientHeight
  if (!w || !h) return
  const { direction, top } = leaf
  const slope = 0.76 * Math.min(1, h / w) * (1 - progress)
  const near = w * (1 - progress * (1 + slope * slope))
  const far = near + h * slope
  const across = (x: number) => (direction > 0 ? x : w - x)
  const a = across(top ? near : far),
    b = across(top ? far : near)
  const nx = direction / Math.hypot(1, slope),
    ny = (top ? -1 : 1) * slope * Math.abs(nx)
  const xx = 2 * nx * nx,
    xy = 2 * nx * ny
  const css = paper.style
  css.setProperty("--crease", `${a}px 0, ${b}px 100%`)
  css.setProperty("--spine", direction > 0 ? "0%" : "100%")
  css.setProperty("--edge", direction > 0 ? "100%" : "0%")
  css.setProperty("--reflection", `matrix(${1 - xx},${-xy},${-xy},${xx - 1},${a * xx},${a * xy})`)
  css.setProperty("--light", `${90 + (Math.atan2(ny, nx) * 180) / Math.PI}deg`)
  css.setProperty("--line", `${far * Math.abs(nx)}px`)
  css.setProperty("--lift", String(Math.sin(progress * Math.PI)))
}

export default function PageTurn({
  labels = defaultLabels,
  speed = 1,
  paused = false,
}: { labels?: typeof defaultLabels; speed?: number; paused?: boolean } = {}) {
  const [page, setPage] = useState(0)
  const [dark, shade] = useState(false)
  const [menu, fold] = useState(true)
  const [leaf, setLeaf] = useState<Leaf | null>(null)
  const paper = useRef<HTMLDivElement>(null)
  const pull = useRef<Pull | null>(null)
  const frame = useRef(0)
  const names = [labels.reef, labels.wind, labels.pools]
  const text = [labels.dawn, labels.map, labels.sky]
  const wrap = (index: number) => (index + names.length) % names.length
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

  function stop() {
    cancelAnimationFrame(frame.current)
    pull.current = null
    setLeaf(null)
  }

  useEffect(() => {
    if (paused) stop()
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const surface = paper.current
    // A fast horizontal swipe can start a browser fling that swallows the next tap.
    // Claim only the single-finger page pull. Leave vertical scroll and pinch zoom alone.
    const preventFling = (event: TouchEvent) => {
      if (event.cancelable && event.touches.length === 1 && pull.current?.leaf)
        event.preventDefault()
    }
    surface?.addEventListener("touchmove", preventFling, { passive: false })
    motion.addEventListener("change", stop)
    window.addEventListener("blur", stop)
    return () => {
      surface?.removeEventListener("touchmove", preventFling)
      motion.removeEventListener("change", stop)
      window.removeEventListener("blur", stop)
      cancelAnimationFrame(frame.current)
    }
  }, [paused])

  function settle(sheet: Leaf, start: number, commit: boolean) {
    cancelAnimationFrame(frame.current)
    pull.current = null
    if (commit) setPage(sheet.to)
    if (paused || reduced() || !paper.current) return setLeaf(null)
    const end = commit ? 1 : 0
    const duration = (start === 0 ? 860 : 140 + 470 * Math.abs(end - start)) / speed
    const began = performance.now()
    setLeaf(sheet)
    curl(paper.current, sheet, start)
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - began) / duration))
      if (t === 1 || !paper.current) return setLeaf(null)
      const ease = start === 0 ? t * t * (3 - 2 * t) : 1 - (1 - t) ** 3
      curl(paper.current, sheet, start + (end - start) * ease)
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }

  function turn(to: number, direction = Math.sign(to - page)) {
    if (to !== page) settle({ from: page, to, direction, top: false }, 0, true)
  }

  function begin(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || pull.current || (e.target as Element).closest("button"))
      return
    const box = e.currentTarget.getBoundingClientRect()
    if (!box.width) return
    stop()
    e.currentTarget.focus({ preventScroll: true })
    e.currentTarget.setPointerCapture(e.pointerId)
    pull.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      width: box.width,
      progress: 0,
      corner:
        e.clientX > box.right - Math.min(box.width * 0.2, box.height * 0.22) &&
        e.clientY > box.bottom - box.height * 0.22,
    }
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const drag = pull.current
    if (!drag || e.pointerId !== drag.id) return
    const distance = drag.x - e.clientX
    if (!drag.leaf) {
      if (Math.abs(distance) < 4 || Math.abs(distance) < Math.abs(drag.y - e.clientY)) return
      const box = e.currentTarget.getBoundingClientRect()
      const direction = Math.sign(distance)
      drag.leaf = {
        from: page,
        to: wrap(page + direction),
        direction,
        top: drag.y < box.top + box.height / 2,
      }
      if (!reduced() && !paused) setLeaf(drag.leaf)
    }
    drag.progress = Math.max(0, Math.min(1, (distance * drag.leaf.direction) / (2 * drag.width)))
    if (!paused && !reduced()) curl(e.currentTarget, drag.leaf, drag.progress)
  }

  function release(e: PointerEvent<HTMLDivElement>, cancel = false) {
    const drag = pull.current
    if (!drag || e.pointerId !== drag.id) return
    pull.current = null
    if (drag.leaf && drag.progress > 0) {
      settle(drag.leaf, drag.progress, !cancel && drag.progress >= 0.14)
    } else if (
      !cancel &&
      !drag.leaf &&
      drag.corner &&
      Math.hypot(drag.x - e.clientX, drag.y - e.clientY) < 6
    ) {
      turn(wrap(page + 1), 1)
    } else stop()
  }

  function print(index: number, copy = false) {
    return (
      <>
        <span className="tiny">
          {labels.chapter} 0{index + 1}
        </span>
        <div className={copy ? "heading" : "heading title9"}>{names[index]}</div>
        <div className={copy ? "passage" : "passage story"}>{text[index]}</div>
        <div className="folio">
          {copy ? (
            <span>
              <ArrowLeft />
            </span>
          ) : (
            <button
              type="button"
              aria-label={labels.previousChapter}
              onClick={() => turn(wrap(page - 1), -1)}
            >
              <ArrowLeft />
            </button>
          )}
          <svg
            className="tide"
            viewBox="0 0 80 25"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M30 13a10 10 0 0 1 20 0M4 13h72M13 17h20m3 0h30M22 21h25m4 0h7" />
          </svg>
          {copy ? (
            <span>
              {labels.next}
              <ArrowRight />
            </span>
          ) : (
            <button
              type="button"
              aria-label={labels.nextChapter}
              onClick={() => turn(wrap(page + 1), 1)}
            >
              {labels.next}
              <ArrowRight />
            </button>
          )}
        </div>
      </>
    )
  }

  return (
    <div className="fg-pageturn">
      <div className="scene">
        <div
          className="window"
          data-night={dark}
          onKeyDown={(e) => {
            if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return
            if (e.key === "Escape" && pull.current) {
              e.preventDefault()
              e.stopPropagation()
              stop()
            }
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
            e.preventDefault()
            e.stopPropagation()
            const direction = e.key === "ArrowLeft" ? -1 : 1
            turn(wrap(page + direction), direction)
          }}
        >
          <div className="topline">
            <button
              type="button"
              aria-label={labels.contents}
              aria-pressed={menu}
              onClick={() => {
                stop()
                fold(!menu)
              }}
            >
              <PanelLeft />
            </button>
            <b>
              <BookOpen /> {labels.notes}
            </b>
            <button
              type="button"
              aria-label={labels.night}
              aria-pressed={dark}
              onClick={() => shade(!dark)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
          <div className="workspace">
            {menu && (
              <div className="rail">
                {names.map((v, i) => (
                  <button type="button" key={i} aria-pressed={i === page} onClick={() => turn(i)}>
                    <span>0{i + 1}</span>
                    {v}
                  </button>
                ))}
              </div>
            )}
            <div
              className="surface"
              ref={paper}
              role="group"
              aria-label={labels.notes}
              tabIndex={-1}
              onPointerDown={begin}
              onPointerMove={move}
              onPointerUp={(e) => release(e)}
              onPointerCancel={(e) => release(e, true)}
              onLostPointerCapture={(e) => release(e, true)}
            >
              <span className="announce" aria-live="polite" aria-atomic="true">
                {names[page]}
              </span>
              <div className="sheet">{print(leaf?.to ?? page)}</div>
              {leaf && (
                <div className="turn" aria-hidden="true">
                  <div className="sheet front">{print(leaf.from, true)}</div>
                  <div className="shadow">
                    <div className="sheet verso">{print(leaf.from, true)}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
.fg-pageturn {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;display:grid;place-items:center;font:500 min(3.1cqw,4.6cqh,32px)/1.32 var(--fg-sans, "Inter Variable",Inter,system-ui,sans-serif);letter-spacing:-.02em;
    background:repeating-linear-gradient(124deg,#356460 0 2.3em,#3c716c 2.3em 4.6em);--hot:var(--fg-accent,#16554f)}
  & .window{width:29.7em;height:18.8em;overflow:hidden;display:flex;flex-direction:column;border-radius:.92em;box-shadow:0 1em 2.5em #001e2052,0 .18em .22em #001e2030;
    --paper:#fff8e6;--reverse:#f6e9c9;--ink:#15372f;--rule:#7d92794d;--glint:#fffdf3ed;--umber:#6d431e;--cast:#3b260c;
    background:var(--paper);color:var(--ink)}
  & .window[data-night=true]{--paper:#162d30;--reverse:#2a4547;--ink:#eee8d4;--glint:#a3c4bd50;--umber:#030e10;--cast:#000}
  & button{font:inherit;color:inherit;letter-spacing:inherit;border:0;background:none;cursor:pointer;transition:background calc(.2s / var(--fg-rate,1)),transform calc(.2s / var(--fg-rate,1))}
  & button:hover{background:var(--rule)}
  & button:active{transform:scale(.95)}
  & button:focus-visible{outline:2px solid #669dff;outline-offset:-1px}
  & svg.lucide{width:1.25em;height:1.25em;flex:none}
  & .topline{display:flex;align-items:center;justify-content:space-between;flex:none;height:3.25em;padding:0 .64em;border-bottom:1px solid var(--rule)}
  & .topline b,& button,& .folio span{display:inline-flex;align-items:center;justify-content:center;gap:.5em}
  & button,& .folio span{border-radius:.52em;padding:0 .56em;min-height:2.62em;min-width:2.62em}
  & .workspace{display:flex;min-height:0;flex:1}
  & .rail{display:flex;flex-direction:column;gap:.35em;padding:.9em .63em;background:color-mix(in srgb,var(--paper),var(--umber) 5%);border-right:1px solid var(--rule);font-size:.87em;flex:0 0 9.7em}
  & .rail button{min-height:2.75em;justify-content:flex-start;gap:.63em;text-align:left;line-height:1.15}
  & .rail button span{font:600 .83em var(--fg-mono,monospace);opacity:.7}
  & .rail button[aria-pressed=true]{background:var(--hot);color:#fffcdf}
  & .surface{position:relative;flex:1;isolation:isolate;overflow:hidden;touch-action:pan-y pinch-zoom;user-select:none;cursor:grab}
  & .surface:active{cursor:grabbing}
  & .surface:focus-visible{outline:2px solid #669dff;outline-offset:-2px}
  & .announce{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
  & .sheet,& .turn,& .shadow{position:absolute;inset:0;overflow:hidden}
  & .sheet{padding:1.28em 1.38em;background:linear-gradient(90deg,#301d121f,transparent .24em,#2f180a07 .42em,transparent 1.2em),var(--paper)}
  & .sheet:not(.verso)::after{content:"";position:absolute;bottom:0;right:0;width:1.66em;height:1.66em;background:linear-gradient(135deg,transparent 36%,#41231120 49%,var(--glint) 50%,var(--reverse) 59%,color-mix(in srgb,var(--umber),var(--paper) 64%) 84%);pointer-events:none}
  & .tiny{display:block;font:600 .73em/1.3 var(--fg-mono,ui-monospace,monospace);letter-spacing:.12em;text-transform:uppercase;opacity:.77}
  & .heading{font:italic 2.06em/1.15 var(--fg-serif,Georgia,serif);letter-spacing:-.045em;margin:.14em 0 .24em}
  & .passage{font:1.06em/1.39 var(--fg-serif,Georgia,serif);letter-spacing:-.01em}
  & .folio{position:absolute;bottom:.64em;left:1em;right:2em;border-top:1px solid var(--rule);display:flex;align-items:center;justify-content:space-between;padding-top:.34em;font-size:.88em;font-weight:640}
  & .tide{position:absolute;left:50%;transform:translateX(-50%);width:4.6em;opacity:.65;stroke-width:1.4}
  & .turn{pointer-events:none;--roll:calc(.3em + var(--lift)*4em)}
  & .turn::before{content:"";position:absolute;inset:0;opacity:calc(var(--lift)*.39);background:linear-gradient(var(--light),var(--cast) var(--line),transparent calc(var(--line) + var(--roll)*.86))}
  & .front{clip-path:polygon(var(--spine) 0,var(--crease),var(--spine) 100%)}
  & .shadow{filter:drop-shadow(calc(-.26em * var(--lift)) calc(.4em * var(--lift)) calc(.48em * var(--lift)) #130e0959)}
  & .verso{clip-path:polygon(var(--edge) 0,var(--crease),var(--edge) 100%);transform-origin:0 0;transform:var(--reflection);background:var(--reverse);box-shadow:inset 0 0 0 1px var(--rule)}
  & .verso>*{opacity:.105}
  & .verso::after{content:"";position:absolute;inset:0;background:linear-gradient(var(--light),
    color-mix(in srgb,var(--umber),transparent 63%) var(--line),var(--glint) calc(var(--line) + var(--roll)*.19),
    transparent calc(var(--line) + var(--roll)*.8),color-mix(in srgb,var(--umber),transparent 82%) calc(var(--line) + var(--roll)*1.55),
    transparent calc(var(--line) + var(--roll)*3.7))}
}
@media(prefers-reduced-motion:reduce){.fg-pageturn button{transition:none}.fg-pageturn .turn{display:none}}`}</style>
    </div>
  )
}
