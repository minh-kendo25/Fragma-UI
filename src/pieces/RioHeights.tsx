import { useState } from "react"
export default function RioHeights({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-rioheights" data-night={night} data-rest={paused}>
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
          cx="440"
          cy="126"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#fdd886"}
        />
        <rect x="0" y="241" width="600" height="159" fill="#43868a" />
        <rect x="0" y="245" width="10" height="1.6" fill="#fdd886" />
        <rect x="83" y="262" width="17" height="1.6" fill="#133949" />
        <rect x="166" y="279" width="24" height="1.6" fill="#133949" />
        <rect x="249" y="296" width="31" height="1.6" fill="#133949" />
        <rect x="332" y="313" width="38" height="1.6" fill="#fdd886" />
        <rect x="415" y="330" width="45" height="1.6" fill="#133949" />
        <rect x="498" y="347" width="52" height="1.6" fill="#133949" />
        <rect x="581" y="364" width="59" height="1.6" fill="#133949" />
        <rect x="64" y="381" width="11" height="1.6" fill="#fdd886" />
        <rect x="147" y="245" width="18" height="1.6" fill="#133949" />
        <rect x="230" y="262" width="25" height="1.6" fill="#133949" />
        <rect x="313" y="279" width="32" height="1.6" fill="#133949" />
        <rect x="396" y="296" width="39" height="1.6" fill="#fdd886" />
        <rect x="479" y="313" width="46" height="1.6" fill="#133949" />
        <rect x="562" y="330" width="53" height="1.6" fill="#133949" />
        <rect x="45" y="347" width="60" height="1.6" fill="#133949" />
        <rect x="128" y="364" width="12" height="1.6" fill="#fdd886" />
        <rect x="211" y="381" width="19" height="1.6" fill="#133949" />
        <rect x="294" y="245" width="26" height="1.6" fill="#133949" />
        <rect x="377" y="262" width="33" height="1.6" fill="#133949" />
        <rect x="460" y="279" width="40" height="1.6" fill="#fdd886" />
        <rect x="543" y="296" width="47" height="1.6" fill="#133949" />
        <rect x="26" y="313" width="54" height="1.6" fill="#133949" />
        <rect x="109" y="330" width="61" height="1.6" fill="#133949" />
        <rect x="192" y="347" width="13" height="1.6" fill="#fdd886" />
        <rect x="275" y="364" width="20" height="1.6" fill="#133949" />
        <rect x="358" y="381" width="27" height="1.6" fill="#133949" />
        <rect x="441" y="245" width="34" height="1.6" fill="#133949" />
        <rect x="524" y="262" width="41" height="1.6" fill="#fdd886" />
        <rect x="7" y="279" width="48" height="1.6" fill="#133949" />
        <rect x="90" y="296" width="55" height="1.6" fill="#133949" />
        <path fill="#43868a" d="M315 263L395 213Q435 104 492 224L600 260V304Z" />
        <path fill="#133949" d="M0 320Q165 215 236 200L326 293L600 361V400H0" />
        <g transform="translate(234 187) scale(1.3)">
          <path
            fill="#133949"
            d="M-23 20L-13 -56L-80 -74V-81L-10 -77H10L80 -81V-74L14 -56L23 20Z"
          />
          <circle cx="0" cy="-91" r="12" fill="#133949" />
          <path fill="none" stroke="#43868a" strokeWidth="2" d="M-9 -52L-14 9M5 -36V9" />
        </g>
        <g className="drift">
          <path fill="none" stroke="#133949" strokeWidth="2" d="M110 104q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#133949" strokeWidth="2" d="M136 89q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#133949" strokeWidth="2" d="M162 74q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#133949" strokeWidth="2" d="M188 104q6 -3 9 4q4 -7 10 -5" />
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
.fg-rioheights .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-rioheights[data-night=true] .night{opacity:1}
.fg-rioheights .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-rioheights[data-night=true] .disc{translate:0 -15px}
.fg-rioheights .drift{transform-origin:center;transform-box:fill-box;animation:RioHeightsDrift 5s ease-in-out infinite alternate}
.fg-rioheights[data-rest=true] .drift{animation-play-state:paused}
.fg-rioheights button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-rioheights button:hover{background:#101325dd}
.fg-rioheights button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-rioheights footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-rioheights b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-rioheights span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes RioHeightsDrift{to{transform:translate(34px,-16px)}}
@media(prefers-reduced-motion:reduce){.fg-rioheights *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
