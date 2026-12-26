import { useState } from "react"

const identity = { name: "Mika Ito" }
export default function ProjectIndex({ profile }: { profile?: Record<string, string> } = {}) {
  const { name } = { ...identity, ...profile }

  const [n, set] = useState(0)
  const projects = ["Forma", "Tidal", "Index"],
    types = ["Brand identity", "Digital product", "Art direction"]

  return (
    <div className="fg-projectindex">
      <div aria-hidden="true" className="scenery">
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
        >
          <g transform="translate(411 44)">
            <path d="M-52 68L122 -20L303 70 M-62 216L120 123L314 220 M-52 376L120 288L300 376M0 16V396 M122 -42V400 M240 0V390" />
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                transform={"translate(0 " + i * 32 + ")"}
                d="M0 50L122 0L236 50L116 100Z M116 100V132 M0 50V82"
              />
            ))}
          </g>
          <path d="M-10 124L84 168V410M84 168L191 114V404 M0 202L84 246L191 192L262 226V404 M-10 308L84 352L191 298L262 332L407 260M30 0V400M0 35H600" />
          <path
            className="trace"
            d="M0 202L84 246L191 192L262 226V404 M411 400V94L533 44V400 M0 35H600"
          />
        </svg>
      </div>
      <section>
        <div className="list">
          <small>WORK / {name}</small>
          {projects.map((p, i) => (
            <button
              type="button"
              key={p}
              aria-pressed={i === n}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") set(i)
              }}
              onFocus={() => set(i)}
              onClick={() => set(i)}
            >
              {p}
              <span>↗</span>
            </button>
          ))}
        </div>
        <div className="proof">
          <div className="triptych" key={n}>
            {[0, 1, 2].map((k) => (
              <span className="slicePanel" key={k} style={{ animationDelay: k * 85 + "ms" }}>
                <span className="print" data-print={n} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <small>0{n + 1} / 26</small>
                </span>
              </span>
            ))}
          </div>
          <div className="label" aria-live="polite" key={types[n]}>
            {types[n]} / 0{n + 1}
          </div>
        </div>
      </section>
      <style>{`.fg-projectindex{--paper:#fff1d7;--ink:#141417;--a:var(--fg-accent,#ff442e);background:var(--paper);color:var(--ink);width:100%;height:100%;container-type:size;position:relative;display:grid;place-items:center;overflow:hidden;isolation:isolate;
& .scenery{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;color:var(--ink)}
& .scenery{background:linear-gradient(90deg,currentColor 1px,transparent 1px) 0 0/5cqw 5cqw,linear-gradient(currentColor 1px,transparent 1px) 0 0/5cqw 5cqw;color:color-mix(in srgb,var(--ink) 5%,transparent)}
& .scenery svg{width:100%;height:100%;color:color-mix(in srgb,var(--ink) 24%,transparent);transform:scaleX(-1)}
& .trace{stroke:var(--a);stroke-width:2;stroke-dasharray:82 720;animation:ProjectIndexPlot calc(8s / var(--fg-rate,1)) linear infinite}
& *{box-sizing:border-box;min-width:0}
& section{position:relative;width:28em;height:18em;font:540 min(3.33cqw,5.1cqh,32px)/1.22 var(--fg-sans,system-ui,sans-serif);letter-spacing:-.025em;overflow-wrap:anywhere}
& button,& a{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
& :focus-visible{outline:.16em solid currentColor;outline-offset:.12em;box-shadow:0 0 0 .16em #888}
& small{font:700 .8em/1.2 monospace;letter-spacing:.06em}
& strong{display:block;font-weight:800;line-height:1.02;letter-spacing:-.055em}

& section{display:grid;grid-template-columns:1fr 1fr;gap:1.4em;align-items:center}
& button{display:flex;justify-content:space-between;align-items:center;font:italic 2em/1.85 Georgia;width:100%;border-bottom:1px solid #21170f88;position:relative;transition:padding calc(400ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1)),color calc(300ms / var(--fg-rate,1))}
& button span{font:normal .74em Arial;transition:transform calc(460ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1))}
& button[aria-pressed=true]{padding-left:.34em;color:#ba301c}
& button[aria-pressed=true] span{transform:rotate(45deg)}
& button:after{content:"";position:absolute;bottom:-1px;left:0;width:100%;height:2px;background:var(--a);transform-origin:left;transform:scaleX(0);transition:transform calc(480ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1))}
& button[aria-pressed=true]:after{transform:scaleX(1)}
& .triptych{display:flex;height:13em;perspective:26em;rotate:4deg;box-shadow:.45em .65em 1em #5127131c}
& .slicePanel{display:block;width:33.333%;overflow:hidden;transform-origin:left;animation:ProjectIndexUnfold calc(620ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1)) backwards}
& .slicePanel:nth-child(2){transform-origin:right}
& .slicePanel .print{width:300%;max-width:none}
& .slicePanel:nth-child(2) .print{translate:-33.333% 0}
& .slicePanel:nth-child(3) .print{translate:-66.666% 0}
& .label{margin-top:1em;font-size:.93em;animation:ProjectIndexLegend calc(460ms / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.76,.19,1))}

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
@keyframes ProjectIndexUnfold{from{transform:rotateY(93deg) translateY(-.7em);opacity:0}68%{transform:rotateY(-7deg)}}@keyframes ProjectIndexLegend{from{opacity:0;transform:translateX(-1em)}}
@keyframes ProjectIndexPlot{to{stroke-dashoffset:-802}}
@media(prefers-reduced-motion:reduce){.fg-projectindex *,.fg-projectindex *::before,.fg-projectindex *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
