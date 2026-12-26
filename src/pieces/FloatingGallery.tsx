import { useState, useRef } from "react"

export default function FloatingGallery() {
  const projects = ["Forma", "Tidal", "Index"],
    types = ["Brand identity", "Digital product", "Art direction"]
  const [turn, rotate] = useState(0)
  const index = ((turn % 3) + 3) % 3
  const drag = useRef({ id: -1, start: 0, dx: 0, width: 1 })
  function end(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (d.id !== e.pointerId) return
    d.id = -1
    if (e.type === "pointerup" && Math.abs(d.dx) > 0.06) rotate((t) => t - Math.sign(d.dx))
    e.currentTarget.removeAttribute("data-drag")
    e.currentTarget.style.removeProperty("--shift")
  }

  return (
    <div className="fg-floatinggallery">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={
                "M-50 " +
                (150 + i * 18) +
                " C 125 " +
                (45 - i * 9) +
                " 420 " +
                (520 - i * 15) +
                " 660 " +
                (138 + i * 12)
              }
            />
          ))}
          <path
            className="signal"
            d="M-50 168 C125 36 420 505 660 150 M-50 240 C125 0 420 445 660 198"
          />
        </svg>
      </div>
      <section>
        <div
          className="space"
          onPointerDown={(e) => {
            if (e.button !== 0 || drag.current.id !== -1) return
            const el = e.currentTarget
            drag.current = {
              id: e.pointerId,
              start: e.clientX,
              dx: 0,
              width: el.getBoundingClientRect().width,
            }
            el.dataset.drag = "yes"
            ;((e.target as Element).closest("button") || el).setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            const d = drag.current
            if (d.id !== e.pointerId) return
            d.dx = (e.clientX - d.start) / d.width
            e.currentTarget.style.setProperty(
              "--shift",
              Math.max(-115, Math.min(115, d.dx * 270)) + "deg",
            )
          }}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
              e.preventDefault()
              rotate((t) => t + (e.key === "ArrowRight" ? 1 : -1))
            }
          }}
        >
          {projects.map((p, i) => (
            <button
              type="button"
              key={p}
              aria-pressed={index === i}
              aria-label={p}
              style={
                {
                  "--angle": (i - turn) * 120 + "deg",
                  "--tilt": [0, -30, 30][(i - index + 3) % 3] + "deg",
                } as React.CSSProperties
              }
              onClick={(e) => {
                if (!e.detail || Math.abs(drag.current.dx) <= 0.06)
                  rotate((t) => t + (((i - index + 4) % 3) - 1))
              }}
            >
              <span className="print" data-print={i} aria-hidden="true">
                <i />
                <i />
                <i />
                <small>0{i + 1} / 26</small>
              </span>
            </button>
          ))}
        </div>
        <div className="caption" aria-live="polite">
          <strong key={turn}>{projects[index]}</strong>
          {types[index]}
          <small>0{index + 1} / 03</small>
        </div>
      </section>
      <style>{`.fg-floatinggallery{--paper:#141417;--ink:#ffffff;--a:var(--fg-accent,#ceb4ff);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:radial-gradient(#ff845c44 1px,transparent 1.2px) center/3.6cqw 3.6cqw;color:#ff845c36}
& .scenery svg{width:100%;height:100%;transform:scaleY(-1)}
& .signal{stroke:#ff845c;opacity:.76;stroke-linecap:round;stroke-width:2;stroke-dasharray:38 420;animation:FloatingGalleryPulse calc(6s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{position:relative;width:28em;height:18em;font:540 min(3.33cqw,5.1cqh,32px)/1.22 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em;overflow-wrap:anywhere}
& button,& a{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
& :focus-visible{outline:.16em solid currentColor;outline-offset:.12em;box-shadow:0 0 0 .16em #888}
& small{font:700 .8em/1.2 monospace;letter-spacing:.06em}
& strong{display:block;font-weight:800;line-height:1.02;letter-spacing:-.055em}

background:radial-gradient(ellipse at 50% 90%,#594d8a,transparent 65%),#111020;
& section{display:grid;align-content:end;gap:.6em}
& .space{height:13.4em;position:relative;transform-style:preserve-3d;perspective:31em;touch-action:pan-y;user-select:none}
& button{position:absolute;inset:2.35em 9.4em;transform:rotateY(calc(var(--angle) + var(--shift,0deg))) translateZ(10em) rotateY(calc(-1 * (var(--angle) + var(--shift,0deg)))) rotateY(var(--tilt));box-shadow:0 .6em 1.2em #0a092e88;background:#f5f0e5;border-radius:.32em;padding:.22em;transition:transform calc(760ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1));cursor:grab}
& .space[data-drag] button{transition:none;cursor:grabbing}
& .caption{display:flex;align-items:center;justify-content:space-between;height:3em}
& strong{font:italic 2.1em Georgia;color:var(--a);animation:FloatingGalleryTitle calc(530ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1))}

& .print{height:100%;width:100%;display:block;position:relative;overflow:hidden;background:linear-gradient(#ffc98c,#ff644a);isolation:isolate}
& .print small{position:absolute;bottom:6%;left:7%;color:white}
& .print i{position:absolute}
& .print[data-print="0"] i:first-child{background:#fff3c5;width:54%;aspect-ratio:1;border-radius:50%;right:8%;top:9%}
& .print[data-print="0"] i+i{inset:23% 0 0;background:repeating-linear-gradient(90deg,#552930 0 3%,#ee5d38 3% 5%);clip-path:polygon(0 28%,55% 0,100% 37%,100% 100%,0 100%)}
& .print[data-print="0"] i:nth-child(3){background:#341e2f;clip-path:polygon(0 28%,55% 0,55% 47%,100% 25%,100% 100%,0 100%)}
& .print[data-print="1"]{background:#16145c}
& .print[data-print="1"] i{inset:15% 8%;border-radius:20% 80%;rotate:-45deg;background:linear-gradient(160deg,#b8feff,#367dff 35%,#3d0793 65%,#fda1dc);box-shadow:0 0 1em #15087255}
& .print[data-print="1"] i:first-child{translate:-27% 8%}
& .print[data-print="1"] i:last-of-type{translate:27% -8%}
& .print[data-print="2"]{background:#c7ed82}
& .print[data-print="2"] i{inset:8% 22%;border-radius:50%;rotate:32deg;background:repeating-linear-gradient(90deg,#094434 0 4%,transparent 4% 7%)}
& .print[data-print="2"] i+i{rotate:90deg}
& .print[data-print="2"] i:last-of-type{rotate:-32deg}
& .print[data-print="2"] small{color:#09271f}

}
@keyframes FloatingGalleryTitle{from{opacity:0;transform:translateY(.4em)}}
@keyframes FloatingGalleryPulse{to{stroke-dashoffset:-458}}
@media(prefers-reduced-motion:reduce){.fg-floatinggallery *,.fg-floatinggallery *::before,.fg-floatinggallery *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
