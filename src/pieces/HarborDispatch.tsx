import { useState, useId } from "react"
import { Package, Navigation, ArrowRight, RotateCcw } from "lucide-react"
const route = [
  { x: 129, y: 221, place: "Depot", time: "08:00" },
  { x: 174, y: 194, place: "Port Market", time: "08:16" },
  { x: 302, y: 148, place: "River House", time: "08:31" },
  { x: 412, y: 109, place: "Hill Lane", time: "08:45" },
  { x: 467, y: 176, place: "East Pier", time: "09:02" },
]
export default function HarborDispatch() {
  const [stop, arrive] = useState(1),
    uid = useId()
  const current = route[stop],
    done = stop === route.length - 1
  const points = route.map((r) => r.x + "," + r.y)
  const marker = "translate(" + current.x + "px," + current.y + "px)"
  return (
    <div className="fg-harbordispatch">
      <div className="db" lang="en">
        <svg
          className="hd-map"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid meet"
          aria-label="Delivery route across the harbor"
          role="img"
        >
          <defs>
            <pattern
              id={uid}
              width="90"
              height="70"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-19)"
            >
              <rect width="90" height="70" fill="#faf7e7" />
              <path d="M3 3H87V27H3ZM3 32H30V66H3ZM35 32H87V66H35Z" fill="#e5dfc9" />
              <path d="M40 36H82V50H40ZM9 7H39V23H9Z" fill="#d8d2bf" />
            </pattern>
          </defs>
          <rect x="-1000" y="-1000" width="2600" height="2400" fill={"url(#" + uid + ")"} />
          <path
            d="M0 98Q110 64 210 0H0ZM480 320L541 264 620 301V400H502ZM0 234L95 200 123 283 10 326Z"
            fill="#a5ce95"
          />
          <path
            d="M-600 260L-5 320C108 390 230 315 240 214S260 35 389 68 500 120 620 -2L1250 -190"
            stroke="#8bcadd"
            strokeWidth="61"
            fill="none"
          />
          <path
            d="M-20 261L600 42M106 -10L249 412M436 -10L400 210 480 410M0 21L600 276"
            stroke="#fffbed"
            strokeWidth="11"
            fill="none"
          />
          <g fontSize="11" fontWeight="700" fill="#796f5a" letterSpacing="2">
            <text x="102" y="126">
              OLD PORT
            </text>
            <text x="365" y="236">
              EAST BANK
            </text>
          </g>
          <polyline
            points={points.join(" ")}
            fill="none"
            stroke="#fff"
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <polyline
            points={points.join(" ")}
            fill="none"
            stroke="#142c41"
            strokeWidth="7"
            strokeLinejoin="round"
            strokeDasharray="8 4"
          />
          <polyline
            points={points.slice(0, stop + 1).join(" ")}
            fill="none"
            stroke="#1366ed"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          {route.map(({ x, y }, i) => (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r="10"
                fill={i <= stop ? "#1366ed" : "#142c41"}
                stroke="white"
                strokeWidth="3"
              />
            </g>
          ))}
          <g style={{ transform: marker }} className="hd-truck">
            <circle r="34" fill="#ff592e45" />
            <circle r="21" fill="#ff592e" stroke="#fff" strokeWidth="3" />
            <Navigation x="-11" y="-11" width="22" height="22" fill="white" color="white" />
          </g>
        </svg>
        <div className="hd-top">
          <b>
            <Package /> Coastline
          </b>
          <span className="code">VAN 07 / {stop} OF 4</span>
        </div>
        <div className="hd-panel">
          <div aria-live="polite">
            <span className="code">{done ? "COMPLETE" : current.time + " · ARRIVED"}</span>
            <strong>{current.place}</strong>
          </div>
          <button type="button" onClick={() => arrive(done ? 0 : stop + 1)}>
            {done ? (
              <>
                Reset <RotateCcw />
              </>
            ) : (
              <>
                Next stop <ArrowRight />
              </>
            )}
          </button>
        </div>
      </div>
      <style>{`.fg-harbordispatch{
position:relative;width:100%;height:100%;container-type:size;contain-intrinsic-height:440px;isolation:isolate;overflow:hidden;text-align:left;font-variant-numeric:tabular-nums;
& *{box-sizing:border-box}
& .db{position:relative;height:100%;display:flex;flex-direction:column;font:520 min(3.5cqw,6.15cqh,32px)/1.22 var(--fg-sans,Inter,Arial,sans-serif);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
& button{font:inherit;letter-spacing:inherit;border:0;padding:0;background:none;color:inherit;cursor:pointer;touch-action:manipulation}
& button:disabled{opacity:.45;cursor:default}
& button:active:enabled{scale:.97}
& :focus-visible{outline:2px solid currentColor;outline-offset:-2px;box-shadow:0 0 0 2px #808080}
& .lucide{width:1.15em;height:1.15em;flex:none;vertical-align:middle}
& .code{font:600 .76em/1.35 var(--fg-mono,ui-monospace,monospace);letter-spacing:.04em}
@container (aspect-ratio < 1){& .db{font-size:min(4cqw,3.72cqh,27px)}}
background:#e5dfc9;color:#142c41;
& .db{padding:1em;justify-content:space-between}
& .hd-map{position:absolute;left:50%;top:55%;translate:-50% -50%;width:135%;height:124%;z-index:-1;overflow:visible}
& .hd-truck{transition:transform calc(.7s / var(--fg-rate,1)) cubic-bezier(.35,.04,.13,1)}
& .hd-map .lucide{width:22px;height:22px}
& .hd-top,& .hd-panel{display:flex;justify-content:space-between;align-items:center;gap:1em}
& .hd-top>*{padding:.62em .85em;background:#fffdf4;border-radius:2em;box-shadow:0 .12em .4em #4f5c4a28}
& .hd-panel{background:#112b42;color:white;border-radius:.84em;padding:.65em .7em .65em 1em;box-shadow:0 .3em .9em #1b385348}
& strong{display:block;font-size:1.18em}
& .hd-panel .code{color:#bcd5f7;font-size:.68em}
& .hd-panel button{font-weight:700;background:#ffc646;color:#172b39;border-radius:.58em;padding:.8em 1em}
@container (aspect-ratio < 1){& .hd-map{height:100%;top:53%;width:139%}& .hd-panel{flex-wrap:wrap}& .hd-panel button{flex:1}}
}
@media(prefers-reduced-motion:reduce){.fg-harbordispatch *,.fg-harbordispatch *::before,.fg-harbordispatch *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
