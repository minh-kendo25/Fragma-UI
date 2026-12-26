import { useState, useRef } from "react"
export default function ProjectDeck() {
  const [n, set] = useState(0)
  const next = () => set((i) => (i + 1) % 3)
  const projects = ["Forma", "Tidal", "Index"],
    types = ["Brand identity", "Digital product", "Art direction"]
  const start = useRef(0)
  return (
    <div className="fg-projectdeck">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          <path d="M-10 326H610M-10 336H610M48 420L65 44H78L91 420M504 420L521 44H534L547 420 M0 220L71 56Q300 416 528 56L600 220M0 20H600M0 40H600M0 380H600" />
          {Array.from({ length: 25 }, (_, i) => (
            <path key={i} d={"M" + (72 + i * 19) + " " + (56 + 1.25 * i * (24 - i)) + "V326"} />
          ))}
          <path className="trace" d="M0 220L71 56Q300 416 528 56L600 220 M0 336H600" />
        </svg>
      </div>
      <section>
        <div
          className="stack"
          onPointerDown={(e) => {
            start.current = e.clientX
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerUp={(e) => {
            const dx = e.clientX - start.current
            if (Math.abs(dx) > 24) set((n + (dx > 0 ? 2 : 1)) % 3)
          }}
        >
          <div className="fx" key={n}>
            <span className="art" data-art={n}>
              <i />
              <i />
              <i />
            </span>
            <div className="row">
              <strong>{projects[n]}</strong>
              {types[n]}
            </div>
          </div>
        </div>
        <div className="row">
          <small>SELECTED / 0{n + 1}</small>
          <button type="button" className="step" onClick={next} aria-label="Next">
            ↗
          </button>
        </div>
      </section>
      <style>{`.fg-projectdeck{--paper:#deded9;--ink:#141417;--a:var(--fg-accent,#ff8238);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:linear-gradient(90deg,currentColor 1px,transparent 1px) 0 0/5cqw 5cqw,linear-gradient(currentColor 1px,transparent 1px) 0 0/5cqw 5cqw;color:color-mix(in srgb,var(--ink) 5%,transparent)}
& .scenery svg{width:100%;height:100%;color:color-mix(in srgb,var(--ink) 24%,transparent);transform:scaleX(-1)}
& .trace{stroke:var(--a);stroke-width:2;stroke-dasharray:82 720;animation:ProjectDeckPlot calc(8s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{width:28em;height:18em;position:relative;display:grid;align-content:center;gap:.65em;font:550 min(3.33cqw,5.1cqh,32px)/1.2 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.03em;overflow-wrap:anywhere;perspective:55em}
& button,& a,& input{font:inherit;color:inherit;letter-spacing:inherit}
& button,& a{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;transition:scale .2s,background-color .25s,color .25s,transform .35s}
& button:hover,& a:hover{scale:1.025}
& button:active{scale:.96}
& :focus-visible{outline:2px solid currentColor;outline-offset:-3px;box-shadow:inset 0 0 0 4px #888}
& strong{display:block;font:bold 2.5em/1.05 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.065em;overflow-wrap:anywhere}
& small{font:700 .82em/1.24 monospace;text-transform:uppercase;letter-spacing:.04em}
& .row{display:flex;align-items:center;justify-content:space-between;gap:.6em}
& .fx{animation:ProjectDeckReveal calc(560ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.18,.8,.22,1)) both}
& .art{display:block;position:relative;overflow:hidden;background:#f95132;isolation:isolate}
& .art i{position:absolute;inset:10% 22%;background:repeating-radial-gradient(ellipse at center,#28192c 0 7%,#ffd19c 8% 13%);border-radius:50%;rotate:-31deg}
& .art i+i{translate:32% 18%;mix-blend-mode:difference}
& .art i:last-child{translate:-32% -18%}
& .art[data-art="1"]{background:#1425ac}
& .art[data-art="1"] i{background:linear-gradient(155deg,#fafaff,#65e0ff 32%,#170795 60%,#f16bca 90%);border-radius:70% 30%;mix-blend-mode:normal}
& .art[data-art="2"]{background:#ededc6}
& .art[data-art="2"] i{background:repeating-linear-gradient(90deg,#113d2c 0 6%,#bef93d 6% 10%);border-radius:0;rotate:33deg;mix-blend-mode:multiply}
& .step{background:var(--ink);color:var(--paper);font-size:1.6em;width:1.7em;height:1.7em;text-align:center;border-radius:50%}
& .step:hover{transform:rotate(45deg)}
& section{width:21em;gap:1.2em}
& .stack{touch-action:pan-y;user-select:none;cursor:grab;position:relative}
& .stack:before,& .stack:after{position:absolute;content:"";inset:0;background:#111;rotate:5deg;border-radius:1em;z-index:-1}
& .stack:after{background:var(--a);rotate:-5deg}
& .fx{background:white;padding:.5em;border-radius:1em}
& .art{height:9em;border-radius:.5em}
& .art[data-art="0"]{background:#0c3731;& i{background:linear-gradient(120deg,#caf060,#14633c);border-radius:100% 0;rotate:15deg}
& i+i{mix-blend-mode:screen;rotate:70deg}
& i:last-child{rotate:130deg}}
& .stack{isolation:isolate}
}
@keyframes ProjectDeckReveal{from{transform:translateX(26%) rotateY(-22deg);opacity:0}}
@keyframes ProjectDeckPlot{to{stroke-dashoffset:-802}}
@media(prefers-reduced-motion:reduce){.fg-projectdeck *, .fg-projectdeck *::before, .fg-projectdeck *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
