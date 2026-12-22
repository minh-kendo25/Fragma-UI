import { ArrowLeft } from "lucide-react"

const defaultLabels = { message: "Page not found", back: "Back home", scene: "JURASSIC VALLEY" }

export default function LastRoar({
  homeHref = "/",
  labels = defaultLabels,
}: { homeHref?: string; labels?: typeof defaultLabels } = {}) {
  return (
    <div className="fg-lastroar">
      <div className="art">
        <div className="sun" aria-hidden="true" />
        <svg className="ridge" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
          <path
            fill="#c95237"
            d="M0 170L38 133L57 136L92 115L122 142L168 130L200 153L252 110L285 123L322 93L400 47V200H0Z"
          />
          <path fill="#852832" d="M0 155L96 177L153 152L209 169L300 134L350 138L400 101V200H0Z" />
          <g fill="#341d21">
            <path d="M102 158 Q165 157 214 126 Q251 102 286 112 Q304 116 314 84 L326 38 Q328 25 339 24 Q344 18 355 26 Q368 27 365 34 Q364 40 346 39 Q340 41 338 58 L333 101 Q331 133 309 144 L311 177 H296 L289 147 L256 149 L247 177 H232 L237 141 Q200 145 173 155 Q130 165 102 158Z" />
            <circle cx="344" cy="29" r="1.3" fill="#ffd76b" />
            <path d="M0 177Q92 155 180 173T400 150V200H0Z" />
          </g>
          <path
            className="flock"
            d="M213 55q6 -2 11 4q1 -6 9 -8 M244 41q5 -2 9 3q3 -5 7 -6 M262 67q4 -1 8 3q2 -5 6 -6"
            fill="none"
            stroke="#532416"
            strokeWidth="2"
          />
        </svg>
        <div className="triassic">
          <small>{labels.scene}</small>
          <strong>404</strong>
          <b>{labels.message}</b>
          <a href={homeHref}>
            <ArrowLeft />
            {labels.back}
          </a>
        </div>
      </div>
      <style>{`
.fg-lastroar{
  position:relative;isolation:isolate;width:100%;height:100%;overflow:hidden;container-type:size;
  background:linear-gradient(#fbc26a,#f87742 62%,#ab3028);color:#422018;
  & *,& *::before,& *::after{box-sizing:border-box}
  & .art{position:absolute;inset:0;display:grid;place-items:center;font:520 min(3.125cqw,4.6cqh)/1.3 var(--fg-sans, "Inter Variable",system-ui,sans-serif);letter-spacing:-.025em;--rate:var(--fg-rate,1)}
  & :is(a,button,input){color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;background:none;border:0;padding:0;min-width:0}
  & :is(button,a){display:inline-flex;align-items:center;justify-content:center;gap:.55em;cursor:pointer}
  & :is(button,a):active{scale:.96}
  & :focus-visible{outline:2px solid currentColor;outline-offset:3px}
  & svg.lucide{width:1.2em;height:1.2em;flex:none}
& .sun{position:absolute;width:43%;aspect-ratio:1;right:4%;top:14%;background:#fff4a3;border-radius:50%;box-shadow:0 0 4em #ffde696e}
& .ridge{position:absolute;width:100%;height:79%;bottom:0;left:0}
& .flock{animation:fgFlock calc(7s / var(--rate)) ease-in-out infinite alternate}
& .triassic{position:absolute;left:7%;top:10%;display:grid;justify-items:start}
& small{font:800 .76em var(--fg-mono, monospace);letter-spacing:.18em}
& strong{font:950 8em/1 var(--fg-sans, "Inter Variable",sans-serif);letter-spacing:-.09em}
& b{font-size:1.35em}
& a{background:#371a1d;color:#ffe7b4;border-radius:3em;padding:.69em 1.2em;margin-top:.94em;font-weight:760}
& a:hover{background:#612728}
@container (aspect-ratio < 1/1){& .ridge{height:56cqw}& .sun{top:auto;bottom:11cqw}& .triassic{top:12%;font-size:1.22em}}
}
@keyframes fgFlock{to{transform:translate(-38px,-12px)}}
@media(prefers-reduced-motion:reduce){.fg-lastroar *,.fg-lastroar *::before,.fg-lastroar *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
