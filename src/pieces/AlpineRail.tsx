import { useState } from "react"
export default function AlpineRail({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-alpinerail" data-night={night} data-rest={paused}>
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
          cx="400"
          cy="105"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#fff4da"}
        />
        <path fill="#7299af" d="M0 295L200 178L273 41L308 72L370 189L600 262V400H0" />
        <path
          fill="#fff4da"
          d="M44 267L200 178L273 41L308 72L318 121L279 92L251 183L219 156L218 208Z"
        />
        <path fill="#193e4d" d="M0 229L200 279L600 209V400H0" />
        <path fill="none" stroke="#193e4d" strokeWidth="3" d="M0 105L600 207" />
        <g className="drift">
          <g transform="translate(338 162) scale(1)">
            <path fill="none" stroke="#193e4d" strokeWidth="6" d="M0 0V32" />
            <rect x="-39" y="30" width="78" height="53" fill="#d74636" />
            <rect x="-32" y="38" width="64" height="23" fill="#193e4d" />
            <rect x="-2" y="37" width="4" height="26" fill="#d74636" />
          </g>
        </g>
        <path fill="#193e4d" d="M0 400l16 -35 18 100Z" />
        <path fill="#193e4d" d="M25 400l16 -56 18 100Z" />
        <path fill="#193e4d" d="M50 400l16 -77 18 100Z" />
        <path fill="#193e4d" d="M75 400l16 -98 18 100Z" />
        <path fill="#193e4d" d="M100 400l16 -54 18 100Z" />
        <path fill="#193e4d" d="M125 400l16 -75 18 100Z" />
        <path fill="#193e4d" d="M150 400l16 -96 18 100Z" />
        <path fill="#193e4d" d="M175 400l16 -52 18 100Z" />
        <path fill="#193e4d" d="M200 400l16 -73 18 100Z" />
        <path fill="#193e4d" d="M225 400l16 -94 18 100Z" />
        <path fill="#193e4d" d="M250 400l16 -50 18 100Z" />
        <path fill="#193e4d" d="M275 400l16 -71 18 100Z" />
        <path fill="#193e4d" d="M300 400l16 -92 18 100Z" />
        <path fill="#193e4d" d="M325 400l16 -48 18 100Z" />
        <path fill="#193e4d" d="M350 400l16 -69 18 100Z" />
        <path fill="#193e4d" d="M375 400l16 -90 18 100Z" />
        <path fill="#193e4d" d="M400 400l16 -46 18 100Z" />
        <path fill="#193e4d" d="M425 400l16 -67 18 100Z" />
        <path fill="#193e4d" d="M450 400l16 -88 18 100Z" />
        <path fill="#193e4d" d="M475 400l16 -44 18 100Z" />
        <path fill="#193e4d" d="M500 400l16 -65 18 100Z" />
        <path fill="#193e4d" d="M525 400l16 -86 18 100Z" />
        <path fill="#193e4d" d="M550 400l16 -42 18 100Z" />
        <path fill="#193e4d" d="M575 400l16 -63 18 100Z" />
        <path fill="#193e4d" d="M600 400l16 -84 18 100Z" />
        <path fill="#193e4d" d="M625 400l16 -40 18 100Z" />
      </svg>
      <footer>
        <b>Alpine Rail</b>
        <span>Switzerland</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Alpine Rail"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-alpinerail{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#c5edfb,#fff4da 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-alpinerail svg,.fg-alpinerail .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-alpinerail .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-alpinerail[data-night=true] .night{opacity:1}
.fg-alpinerail .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-alpinerail[data-night=true] .disc{translate:0 -15px}
.fg-alpinerail .drift{transform-origin:center;transform-box:fill-box;animation:AlpineRailDrift 8s ease-in-out infinite alternate}
.fg-alpinerail[data-rest=true] .drift{animation-play-state:paused}
.fg-alpinerail button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-alpinerail button:hover{background:#101325dd}
.fg-alpinerail button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-alpinerail footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-alpinerail b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-alpinerail span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes AlpineRailDrift{to{transform:translate(96px,16.32px)}}
@media(prefers-reduced-motion:reduce){.fg-alpinerail *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
