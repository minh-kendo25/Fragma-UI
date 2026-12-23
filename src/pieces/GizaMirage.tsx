import { useState } from "react"
export default function GizaMirage({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-gizamirage" data-night={night} data-rest={paused}>
      <div className="night" />
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        {night && (
          <g>
            {Array.from({ length: 36 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 317) % 600}
                cy={5 + ((i * i * 71) % 185)}
                r={1 + (i % 3) * 0.45}
                fill="white"
              />
            ))}
          </g>
        )}
        <circle
          className="disc"
          cx="204"
          cy="140"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#fbd778"}
        />
        <path fill="#c06637" d="M20 285L171 147L325 285" />
        <path fill="#532d39" d="M171 147L187 285H325Z" />
        <path fill="#ffad3b" d="M123 314L360 101L595 314Z" />
        <path fill="#532d39" d="M360 101L416 314H595Z" />
        <path fill="#c06637" d="M0 290Q169 253 301 305T600 267V400H0" />
        <g className="drift">
          <path fill="#ffad3b" d="M-50 289Q195 368 395 318T670 302V400H-50" />
        </g>
        <path fill="#532d39" d="M0 325Q161 299 410 400H0" />
        <g className="drift">
          <path fill="none" stroke="#532d39" strokeWidth="2" d="M110 104q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#532d39" strokeWidth="2" d="M136 89q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#532d39" strokeWidth="2" d="M162 74q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#532d39" strokeWidth="2" d="M188 104q6 -3 9 4q4 -7 10 -5" />
        </g>
      </svg>
      <footer>
        <b>Giza Mirage</b>
        <span>Egypt</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Giza Mirage"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-gizamirage{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#e07942,#fbd778 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-gizamirage svg,.fg-gizamirage .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-gizamirage .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-gizamirage[data-night=true] .night{opacity:1}
.fg-gizamirage .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-gizamirage[data-night=true] .disc{translate:0 -15px}
.fg-gizamirage .drift{transform-origin:center;transform-box:fill-box;animation:GizaMirageDrift 8s ease-in-out infinite alternate}
.fg-gizamirage[data-rest=true] .drift{animation-play-state:paused}
.fg-gizamirage button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-gizamirage button:hover{background:#101325dd}
.fg-gizamirage button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-gizamirage footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-gizamirage b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-gizamirage span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes GizaMirageDrift{to{transform:translateX(-32px)}}
@media(prefers-reduced-motion:reduce){.fg-gizamirage *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
