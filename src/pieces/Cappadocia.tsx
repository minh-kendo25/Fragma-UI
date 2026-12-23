import { useState } from "react"
export default function Cappadocia({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-cappadocia" data-night={night} data-rest={paused}>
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
          cx="451"
          cy="171"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#f5b18c"}
        />
        <path fill="#bc7166" d="M0 219L76 188L185 245L267 190L355 217L483 177L600 242V400H0" />
        <path fill="#633b4b" d="M-40 400l40 -100 42 232Z" />
        <path fill="#633b4b" d="M3 400l40 -131 42 232Z" />
        <path fill="#633b4b" d="M46 400l40 -162 42 232Z" />
        <path fill="#633b4b" d="M89 400l40 -193 42 232Z" />
        <path fill="#633b4b" d="M132 400l40 -104 42 232Z" />
        <path fill="#633b4b" d="M175 400l40 -135 42 232Z" />
        <path fill="#633b4b" d="M218 400l40 -166 42 232Z" />
        <path fill="#633b4b" d="M261 400l40 -197 42 232Z" />
        <path fill="#633b4b" d="M304 400l40 -108 42 232Z" />
        <path fill="#633b4b" d="M347 400l40 -139 42 232Z" />
        <path fill="#633b4b" d="M390 400l40 -170 42 232Z" />
        <path fill="#633b4b" d="M433 400l40 -201 42 232Z" />
        <path fill="#633b4b" d="M476 400l40 -112 42 232Z" />
        <path fill="#633b4b" d="M519 400l40 -143 42 232Z" />
        <path fill="#633b4b" d="M562 400l40 -174 42 232Z" />
        <path fill="#633b4b" d="M605 400l40 -205 42 232Z" />
        <g className="drift">
          <g transform="translate(135 109) scale(1.88)">
            <circle cx="0" cy="0" r="25" fill="#e34335" />
            <path fill="#e34335" d="M-24 7L-5 35H5L24 7Z" />
            <path fill="#f5b18c" d="M0 -25Q-20 -20 -2 35H2Q20 -20 0 -25" />
            <rect x="-5" y="38" width="10" height="7" fill="#633b4b" />
          </g>
          <g transform="translate(273 160) scale(0.93)">
            <circle cx="0" cy="0" r="25" fill="#e34335" />
            <path fill="#e34335" d="M-24 7L-5 35H5L24 7Z" />
            <path fill="#f5b18c" d="M0 -25Q-20 -20 -2 35H2Q20 -20 0 -25" />
            <rect x="-5" y="38" width="10" height="7" fill="#633b4b" />
          </g>
          <g transform="translate(388 79) scale(1.2)">
            <circle cx="0" cy="0" r="25" fill="#e34335" />
            <path fill="#e34335" d="M-24 7L-5 35H5L24 7Z" />
            <path fill="#f5b18c" d="M0 -25Q-20 -20 -2 35H2Q20 -20 0 -25" />
            <rect x="-5" y="38" width="10" height="7" fill="#633b4b" />
          </g>
          <g transform="translate(510 150) scale(0.56)">
            <circle cx="0" cy="0" r="25" fill="#e34335" />
            <path fill="#e34335" d="M-24 7L-5 35H5L24 7Z" />
            <path fill="#f5b18c" d="M0 -25Q-20 -20 -2 35H2Q20 -20 0 -25" />
            <rect x="-5" y="38" width="10" height="7" fill="#633b4b" />
          </g>
        </g>
      </svg>
      <footer>
        <b>Cappadocia</b>
        <span>Türkiye</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Cappadocia"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-cappadocia{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#94b9df,#f5b18c 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-cappadocia svg,.fg-cappadocia .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-cappadocia .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-cappadocia[data-night=true] .night{opacity:1}
.fg-cappadocia .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-cappadocia[data-night=true] .disc{translate:0 -15px}
.fg-cappadocia .drift{transform-origin:center;transform-box:fill-box;animation:CappadociaDrift 6s ease-in-out infinite alternate}
.fg-cappadocia[data-rest=true] .drift{animation-play-state:paused}
.fg-cappadocia button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-cappadocia button:hover{background:#101325dd}
.fg-cappadocia button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-cappadocia footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-cappadocia b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-cappadocia span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes CappadociaDrift{to{transform:translateY(-21px)}}
@media(prefers-reduced-motion:reduce){.fg-cappadocia *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
