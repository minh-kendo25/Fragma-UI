import { useRef, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

const defaultLabels = {
  tonic: "Tonic",
  melon: "Melon",
  fig: "Fig",
  guava: "Guava",
  cove: "Cove",
  stone: "Stone",
  tide: "Tide",
  coral: "Coral",
  frame: "Frame",
  focal: "Focal",
  red: "Red",
  light: "Light",
  show: "Show tracklist",
  prev: "Previous record",
  next: "Next record",
  side: "SIDE A",
}

export default function VinylCrate({
  labels = defaultLabels,
}: { labels?: typeof defaultLabels } = {}) {
  const [n, set] = useState(0),
    [open, pull] = useState(false)
  const drag = useRef<{ id: number; x: number; moved: boolean } | null>(null)
  const discs = [
    [labels.tonic, "#ff6738", labels.melon, labels.fig, labels.guava],
    [labels.cove, "#a9e2ee", labels.stone, labels.tide, labels.coral],
    [labels.frame, "#dded83", labels.focal, labels.red, labels.light],
  ]
  const [title, hue, ...tracks] = discs[n]
  function step(k: number) {
    set((current) => (current + k + 3) % 3)
    pull(false)
  }

  return (
    <div className="fg-vinylcrate">
      <section
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault()
            step(e.key === "ArrowLeft" ? -1 : 1)
          }
        }}
      >
        <button
          type="button"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { id: e.pointerId, x: e.clientX, moved: false }
          }}
          onPointerMove={(e) => {
            const start = drag.current
            if (
              !start ||
              start.id !== e.pointerId ||
              !e.currentTarget.hasPointerCapture(e.pointerId)
            )
              return
            const dx = e.clientX - start.x
            if (Math.abs(dx) > 6) start.moved = true
            if (!start.moved) return
            const amount = (open ? 70 : 46) + (100 * dx) / e.currentTarget.offsetWidth
            e.currentTarget.style.setProperty("--pull", Math.max(41, Math.min(73, amount)) + "%")
          }}
          onLostPointerCapture={(e) => {
            if (drag.current?.id === e.pointerId) e.currentTarget.style.removeProperty("--pull")
          }}
          onPointerUp={(e) => {
            const start = drag.current
            if (start?.id === e.pointerId && start.moved)
              pull(Math.abs(e.clientX - start.x) < 12 ? open : e.clientX - start.x > 0)
          }}
          onPointerCancel={(e) => {
            e.currentTarget.style.removeProperty("--pull")
            drag.current = null
          }}
          aria-label={labels.show}
          aria-expanded={open}
          onClick={(e) => {
            if (!e.detail || !drag.current?.moved) pull(!open)
            drag.current = null
          }}
        >
          <i aria-hidden="true" style={{ backgroundColor: hue }} />
          <div key={n} style={{ backgroundColor: hue }}>
            <strong>{title}</strong>
            {open ? (
              tracks.map((t, i) => (
                <span key={t}>
                  0{i + 1} / {t}
                </span>
              ))
            ) : (
              <b style={{ rotate: n * 35 + "deg" }} />
            )}
          </div>
        </button>
        <nav>
          <button type="button" aria-label={labels.prev} onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <small aria-live="polite">
            {labels.side} · 0{n + 1} / 03
          </small>
          <button type="button" aria-label={labels.next} onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </nav>
      </section>
      <style>{`
.fg-vinylcrate {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  color: #fff;
  font:
    500 14px/1.3 var(--fg-sans, "Inter Variable",
    system-ui,
    sans-serif);
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    gap: 0.5em;
    transition:
      transform calc(0.28s / var(--fg-rate,1)),
      background-color 0.22s,
      color 0.22s;
  }
  & button:active {
    transform: scale(0.96);
  }
  & button:disabled {
    cursor: default;
    opacity: 0.48;
  }
  & :focus-visible {
    outline: 2px solid #438dff;
    outline-offset: 2px;
  }
  & svg.lucide {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  & > section {
    position: relative;
    font-size: clamp(9px, min(3.35cqw, 5cqh), 22px);
  }
  background: #e3decf;
  color: #151513;
  & section {
    width: 22em;
  }
  & section > button {
    margin-left: 1em;
    position: relative;
    width: 13em;
    height: 13em;
    touch-action:pan-y pinch-zoom;user-select:none;cursor:grab;
    &:active{cursor:grabbing;transform:none}
    &:active i{transition:none}
  }
  & i,
  & section > button div {
    position: absolute;
    inset: 0;
    box-shadow: 0 0.6em 1.1em #19151055;
  }
  & i {
    border-radius: 50%;
    background:
      radial-gradient(circle, #101012 3%, transparent 3.6% 21%, #101014 22% 24%, transparent 25%),
      conic-gradient(transparent 24%, #ffffff50, transparent 39% 72%, #ffffff38, transparent 95%);
    translate:var(--pull,46%);
    transition: rotate .62s ease-out, translate calc(0.66s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(0.17, 1.17, 0.33, 1));
  }
  & i:after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: repeating-radial-gradient(#161615 0 2px, #353534 2px 3px);
    mask-image: radial-gradient(transparent 23%, black 24%);
    z-index: -1;
  }
  & [aria-expanded="true"] i {
    translate:var(--pull,70%);
    rotate: -24deg;
  }
  & section > button div {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    overflow: hidden;
    padding: 1em;
    animation: vinylIn calc(.42s / var(--fg-rate,1)) cubic-bezier(.18,.86,.26,1);
    background-image:linear-gradient(110deg,#fff2,transparent 45%),linear-gradient(90deg,#0002,transparent 3%,transparent 97%,#0001);
    box-shadow:inset 0 1px #fff6,0 .55em 1em #19151045;
  }
  & strong {
    font-size: 2.95em; line-height: 1.15;
    letter-spacing: -0.065em;white-space:nowrap;
  }
  & span {
    width:100%;text-align:left;border-top:1px solid #17161366;line-height: 2;
    animation:vinylList calc(.32s / var(--fg-rate,1)) ease-out both;
    &:nth-child(3){animation-delay:45ms}
    &:nth-child(4){animation-delay:90ms}
  }
  & b {
    background: repeating-radial-gradient(ellipse at center, #171613 0 0.51em, transparent 0.55em 0.99em);
    width: 14em;
    height: 12em;
    position: absolute;
    top: 5.5em;
    left: 2em;
  }
  & nav {
    margin-top: 1.4em;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  & nav button {
    width: max(36px,3em);
    height: max(32px,2.55em);
    border: 1px solid;
    border-radius: 2em;
  }
  & small {
    letter-spacing: 0.12em;
  }
}
@keyframes vinylIn {
  from {
    transform:translateX(-1em) rotate(-3deg);
    opacity: 0;
  }
}
@keyframes vinylList{from{transform:translateY(.5em);opacity:0}}
@media (prefers-reduced-motion: reduce) {
  .fg-vinylcrate *,
  .fg-vinylcrate *::before,
  .fg-vinylcrate *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
