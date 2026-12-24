import { useState } from "react"
export default function SeoulTower({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-seoultower" data-night={night} data-rest={paused}>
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
          cx="175"
          cy="128"
          r={night ? 32 : 77}
          fill={night ? "#fff8dc" : "#ffbe99"}
        />

        <g fill="none" stroke="#ffd7be" strokeWidth="2" opacity=".58">
          <path d="M0 86h129m-45 10h145M40 145h177m-60 8h133M415 130h185" />
        </g>
        <path
          fill={night ? "#423965" : "#b56d93"}
          d="M0 190l54-25 51 9 42 28 35-14 18 6 35-17 89 47 65-19 81 19 81-54 49 4v226H0Z"
        />
        <path fill="#77588c" d="M0 196l78 9 83 34 74-30 88 28 62 1 92-41 38 13 85-39v229H0Z" />
        <g fill="#291e48">
          <path d="M355 43h4v77h-4zm-3 61h10v24h-10zm0 36h10l6 93h-22z" />
          <path d="M335 117h44l-6 27h-32zM339 110h36v5h-36z" />
          <path
            fill={night ? "#90e8ff" : "#ffd79d"}
            d="M338 122h38l-1 5h-36zm3 11h32v3h-32zM356 149h2v61h-2z"
          />
          <path stroke="#f99bb9" strokeWidth="5" strokeDasharray="7 6" d="M357 49v43" />
          <circle cx="357" cy="41" r="4" fill="#ff6857" />
        </g>
        <path
          fill="#382855"
          d="M0 301Q138 316 277 234L316 214L336 216L353 205L387 210L425 226Q495 268 600 253V400H0Z"
        />
        <path fill="#211a3e" d="M0 308Q115 334 274 273T478 257L600 275V400H0Z" />
        <path
          fill="none"
          stroke="#191735"
          strokeWidth="2"
          d="M-10 273Q191 267 332 183L356 182M-10 278Q191 272 332 188L356 187"
        />
        <g className="drift">
          <path fill="#17162e" d="M145 253h6v15h-6z" />
          <rect x="123" y="265" width="49" height="31" rx="7" fill="#fa604a" />
          <path
            fill={night ? "#ffe59b" : "#342249"}
            d="M127 270h11v15h-11zm14 0h12v15h-12zm15 0h12v15h-12z"
          />
        </g>
        <path fill="#131329" d="M0 320Q130 370 350 309Q502 267 600 288V400H0Z" />
        {Array.from({ length: 36 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 79) % 600}
            cy={312 + ((i * 13) % 40)}
            r={(i % 3) + 1}
            fill="#ffe59b"
            opacity={night ? 0.95 : 0.28}
          />
        ))}
      </svg>
      <footer>
        <b>Seoul Tower</b>
        <span>South Korea</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Seoul Tower"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-seoultower{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#464897,#f99bb9 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-seoultower svg,.fg-seoultower .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-seoultower .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-seoultower[data-night=true] .night{opacity:1}
.fg-seoultower .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-seoultower[data-night=true] .disc{translate:0 -15px}
.fg-seoultower .drift{transform-origin:center;transform-box:fill-box;animation:SeoulTowerDrift calc(8s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-seoultower[data-rest=true] .drift{animation-play-state:paused}
.fg-seoultower button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-seoultower button:hover{background:#101325dd}
.fg-seoultower button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-seoultower footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-seoultower b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-seoultower span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes SeoulTowerDrift{50%{transform:translate(56px,-15px)}to{transform:translate(108px,-34px)}}
@media(prefers-reduced-motion:reduce){.fg-seoultower *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
