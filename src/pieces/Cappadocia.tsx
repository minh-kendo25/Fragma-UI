import { useState } from "react"
export default function Cappadocia({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-cappadocia" data-night={night} data-rest={paused}>
      <div className="night" />
      <svg aria-hidden="true" viewBox="-500 0 1600 400" preserveAspectRatio="xMidYMid meet">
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

        <path
          fill="#8f5155"
          d="M-500 260L50 211L182 311L356 236L448 271L539 194L1100 254V400H-500Z"
        />
        <path
          fill="#633b4b"
          d="M-500 224L30 292Q63 300 86 230L99 211L113 217L137 277L185 319L217 275L228 233L241 227L264 300L345 344L395 265L410 201L422 193L435 211L461 289L506 264L518 241L541 239L575 293L1100 254V400H-500Z"
        />
        <path
          fill="#e59468"
          d="M86 230L99 211L88 281L56 302ZM217 275L228 233L225 305L183 327ZM395 265L410 201L405 296L355 338Z"
        />
        <path fill="#442837" d="M-500 301Q110 334 273 364Q460 341 602 275L1100 319V400H-500Z" />
        <g className="drift">
          <g transform="translate(152 113) scale(1.88)">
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
          <g transform="translate(388 92) scale(1.2)">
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
.fg-cappadocia .drift{transform-origin:center;transform-box:fill-box;animation:CappadociaDrift calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-cappadocia[data-rest=true] .drift{animation-play-state:paused}
.fg-cappadocia button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-cappadocia button:hover{background:#101325dd}
.fg-cappadocia button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-cappadocia footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-cappadocia b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-cappadocia span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes CappadociaDrift{to{transform:translate(26px,-21px)}}
@media(prefers-reduced-motion:reduce){.fg-cappadocia *{transition:none!important;animation:none!important}}
.fg-cappadocia svg{left:50%;width:400cqh;transform:translateX(-50%)}

.fg-cappadocia footer{background:linear-gradient(transparent,#090a1add);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);flex-wrap:wrap;gap:.2em .8em}
.fg-cappadocia footer span{font-size:.75em}
.fg-cappadocia button{background:#101325c9}
@container (max-aspect-ratio: 4/5){.fg-cappadocia footer{display:grid;font-size:4.6cqw}}
`}</style>
    </div>
  )
}
