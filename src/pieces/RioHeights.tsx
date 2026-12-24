import { useState } from "react"
export default function RioHeights({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-rioheights" data-night={night} data-rest={paused}>
      <div className="night" />
      <svg aria-hidden="true" viewBox="-500 0 1600 400" preserveAspectRatio="none">
        {night &&
          Array.from({ length: 88 }, (_, i) => (
            <circle
              key={i}
              cx={-500 + ((i * 317) % 1600)}
              cy={5 + ((i * i * 71) % 185)}
              r={0.6 + (i % 3) * 0.42}
              fill="white"
              opacity=".78"
            />
          ))}
        <g className="disc">
          <circle cx="406" cy="140" r={night ? 38 : 76} fill={night ? "#fff8dc" : "#ffdf92"} />
          <circle cx="406" cy="140" r="84" stroke="#fffced" fill="none" opacity=".45" />
        </g>
        <path
          fill="#ffefc8"
          opacity={night ? 0.1 : 0.65}
          d="M-70 124H46Q67 92 99 117L169 124ZM327 166L415 162Q448 136 485 159L670 166Z"
        />
        <path
          fill={night ? "#344d70" : "#77aaa0"}
          d="M-500 210L26 175L77 206L163 171L225 218L344 220L451 188L521 213L572 167L666 221L1100 222V295H-500Z"
        />
        <path
          fill={night ? "#203456" : "#367478"}
          d="M-500 241L-6 189Q29 151 64 207L100 230L178 236L246 253L375 233Q399 228 414 189C431 134 456 137 469 181Q480 223 502 228L526 238L593 215L1100 236V275H-500Z"
        />
        <path fill="#adc6a0" opacity=".5" d="M405 220Q424 144 448 151Q436 161 431 186L427 179Z" />
        <path fill={night ? "#204463" : "#58b8b8"} d="M-500 246H1100V400H-500Z" />
        <path
          fill="#fdd886"
          opacity=".8"
          d="M342 246H470L411 250L436 253H378L406 256L347 259L452 261L402 264L438 269H366L411 273L387 277L418 279L385 282L417 285L403 291H420L398 295L471 296L446 290L461 282L432 276L464 271L449 265L490 260Z"
        />
        <path fill="#fff2c8" d="M503 269L517 246V269ZM518 269V252L526 269ZM111 271L120 257V271Z" />
        <path
          fill="#205464"
          d="M501 271H529L523 274H506ZM-500 278H42L94 289L151 280L235 297L424 320L509 287L555 281L603 263L1100 278V400H-500Z"
        />
        <path
          fill="#133949"
          d="M-500 344L28 315L87 310L164 283L205 260L235 251L248 237L311 237L353 260L384 299L436 321L528 330L630 314L1100 368V400H-500Z"
        />
        <path
          fill="#275c62"
          d="M253 244L200 274L166 306L204 288L233 279L219 298L274 244ZM283 246L261 294L282 275L301 301L292 246Z"
        />
        <path
          fill="none"
          stroke="#ffe3a3"
          strokeWidth="2"
          d="M93 279H132M482 273H543M510 279H551"
        />
        <g className="drift" fill="none" stroke="#133949" strokeWidth="2.3" strokeLinecap="round">
          <path d="M96 88Q104 86 107 94Q110 87 119 89M130 67Q136 66 138 71Q141 65 147 67M66 75Q71 73 74 78Q78 73 82 74" />
        </g>
        <g className="monument" fill="#133949">
          <path d="M238 241V234H248V213H243V207H318V213H313V234H321V241Z" />
          <path fill="#629595" d="M248 213H288V233H248ZM240 235H289V238H240Z" />
          <path d="M252 233V220H258V233ZM263 233V220H269V233ZM274 233V220H280V233Z" />
          {/* The hair, neck, mantle and hands share a continuous outline. */}
          <path d="M266 78L267 62Q269 50 280 50Q293 51 293 64L295 77L287 78V82L301 84L388 80L389 85L403 82L409 84L403 89L389 92L388 97L309 116L307 134L302 135L311 199L315 207H246L250 194L258 135L252 133L250 116L171 97L170 92L156 89L151 84L157 82L171 85L172 80L258 84L273 81V77Z" />
          <path
            fill="#82b9a6"
            d="M275 61L283 63L289 61L287 72L281 76L276 72ZM175 85L255 89L276 84L258 95ZM385 84L299 90L286 85L307 95ZM253 96L267 100L258 124ZM275 91L281 98L289 91L281 107ZM299 99L309 97L302 125ZM269 108L267 157L256 196L263 134Z"
          />
          <path
            fill="#40787a"
            d="M273 64L279 65L281 72L285 74L280 77L274 71ZM268 99L279 115L278 197L265 205L273 157ZM286 117L296 100L292 145L302 201L291 197ZM174 88L239 101L246 110L178 94ZM315 103L381 88L381 93L312 112Z"
          />
          <path
            fill="#ffdc9a"
            d="M388 85L402 83L396 87L388 89ZM288 63L290 60L290 71L286 75ZM308 115L383 96L310 119Z"
          />
        </g>
      </svg>
      <footer>
        <b>Rio Heights</b>
        <span>Brazil</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Rio Heights"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-rioheights{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#58cbbe,#fdd886 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-rioheights svg,.fg-rioheights .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-rioheights svg{left:50%;width:max(100%,400cqh);transform:translateX(-50%)}
.fg-rioheights .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-rioheights[data-night=true] .night{opacity:1}
.fg-rioheights .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-rioheights[data-night=true] .disc{translate:0 -15px}
.fg-rioheights .drift{transform-origin:center;transform-box:fill-box;animation:RioHeightsDrift calc(8s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-rioheights[data-rest=true] .drift{animation-play-state:paused}
.fg-rioheights button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-rioheights button:hover{background:#101325dd}
.fg-rioheights button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-rioheights footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);display:flex;flex-wrap:wrap;align-items:baseline;gap:.3em 1em;font-size:min(3.15cqw,5cqh)}
.fg-rioheights b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-rioheights span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@container (max-aspect-ratio: 4/5){.fg-rioheights .monument{transform-box:fill-box;transform-origin:center bottom;transform:translateX(7.75%) scale(.66)}}
@keyframes RioHeightsDrift{to{transform:translate(44px,-12px)}}
@media(prefers-reduced-motion:reduce){.fg-rioheights *{transition:none!important;animation:none!important}}
.fg-rioheights footer{background:linear-gradient(transparent,#090a1add);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);flex-wrap:wrap;gap:.2em .8em}
.fg-rioheights footer span{font-size:.75em}
.fg-rioheights button{background:#101325c9}
@container (max-aspect-ratio: 4/5){.fg-rioheights footer{display:grid;font-size:4.6cqw}}
`}</style>
    </div>
  )
}
