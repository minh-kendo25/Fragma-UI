import { useState } from "react"
export default function LondonChimes({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-londonchimes" data-night={night} data-rest={paused}>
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
          cx="403"
          cy="148"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#ffc99e"}
        />

        <path
          fill={night ? "#463a57" : "#897080"}
          d="M-500 283L0 230 64 215 115 243 181 209 265 222 329 195 434 216 477 211 535 223 610 195 1100 256V320H-500Z"
        />
        <g stroke="#62556a" fill="none">
          <circle cx="140" cy="181" r="84" strokeWidth="4" />
          {Array.from({ length: 20 }, (_, i) => (
            <g key={i} transform={"rotate(" + i * 18 + " 140 181)"}>
              <path d="M140 181V97" />
              <circle cx="140" cy="96" r="4" fill={night ? "#ffc76a" : "#62556a"} />
            </g>
          ))}
          <path strokeWidth="6" d="M105 276L140 181L174 276" />
        </g>
        <path
          fill="#202642"
          d="M-500 273H200V227L215 202L230 227V249H265V194L272 172L280 194V224H450V181L465 150L480 181V227H530V198L541 176L552 198V245H1100V310H-500Z"
        />
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            fill={night ? "#ffcf82" : "#af8076"}
            d={"M" + (210 + i * 16) + " 255l4-9 4 9v30h-8Z"}
          />
        ))}
        <path fill="#312b46" d="M-500 250H232V304H207Q170 236 134 304H104Q65 236 26 304H-500Z" />
        <path stroke="#ffcf82" strokeWidth="3" d="M0 252H232" />
        <rect x="351" y="134" width="72" height="181" fill="#202642" />
        <path fill="#202642" d="M345 134L376 76L387 18L397 76L429 134" />
        <path stroke="#ffc76a" strokeWidth="3" d="M350 133H424M348 207H426M367 100H407" />
        <circle cx="387" cy="173" r="26" fill="#ffc99e" />
        <path fill="none" stroke="#202642" strokeWidth="4" d="M387 155V173L399 180" />
        <rect x="362" y="214" width="5" height="80" fill="#776378" />
        <rect x="373" y="214" width="5" height="80" fill="#776378" />
        <rect x="384" y="214" width="5" height="80" fill="#776378" />
        <rect x="395" y="214" width="5" height="80" fill="#776378" />
        <rect x="406" y="214" width="5" height="80" fill="#776378" />
        <path fill={night ? "#19233e" : "#776378"} d="M-500 302H1100V400H-500Z" />
        <rect x="0" y="306" width="10" height="1.6" fill="#ffc99e" />
        <rect x="83" y="323" width="17" height="1.6" fill="#202642" />
        <rect x="166" y="340" width="24" height="1.6" fill="#202642" />
        <rect x="249" y="357" width="31" height="1.6" fill="#202642" />
        <rect x="332" y="374" width="38" height="1.6" fill="#ffc99e" />
        <rect x="415" y="391" width="45" height="1.6" fill="#202642" />
        <rect x="498" y="316" width="52" height="1.6" fill="#202642" />
        <rect x="581" y="333" width="59" height="1.6" fill="#202642" />
        <rect x="64" y="350" width="11" height="1.6" fill="#ffc99e" />
        <rect x="147" y="367" width="18" height="1.6" fill="#202642" />
        <rect x="230" y="384" width="25" height="1.6" fill="#202642" />
        <rect x="313" y="309" width="32" height="1.6" fill="#202642" />
        <rect x="396" y="326" width="39" height="1.6" fill="#ffc99e" />
        <rect x="479" y="343" width="46" height="1.6" fill="#202642" />
        <rect x="562" y="360" width="53" height="1.6" fill="#202642" />
        <rect x="45" y="377" width="60" height="1.6" fill="#202642" />
        <rect x="128" y="394" width="12" height="1.6" fill="#ffc99e" />
        <rect x="211" y="319" width="19" height="1.6" fill="#202642" />
        <rect x="294" y="336" width="26" height="1.6" fill="#202642" />
        <rect x="377" y="353" width="33" height="1.6" fill="#202642" />
        <rect x="460" y="370" width="40" height="1.6" fill="#ffc99e" />
        <rect x="543" y="387" width="47" height="1.6" fill="#202642" />
        <rect x="26" y="312" width="54" height="1.6" fill="#202642" />
        <rect x="109" y="329" width="61" height="1.6" fill="#202642" />
        <rect x="192" y="346" width="13" height="1.6" fill="#ffc99e" />
        <rect x="275" y="363" width="20" height="1.6" fill="#202642" />
        <rect x="358" y="380" width="27" height="1.6" fill="#202642" />
        <rect x="441" y="397" width="34" height="1.6" fill="#202642" />
        <rect x="524" y="322" width="41" height="1.6" fill="#ffc99e" />
        <rect x="7" y="339" width="48" height="1.6" fill="#202642" />
        <rect x="90" y="356" width="55" height="1.6" fill="#202642" />
        <g className="drift">
          <path fill="#202642" d="M89 332h119l-18 14h-83Z" />
          <rect x="112" y="321" width="72" height="11" fill="#ffc76a" />
        </g>
      </svg>
      <footer>
        <b>London Chimes</b>
        <span>United Kingdom</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · London Chimes"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-londonchimes{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#728caa,#ffc99e 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-londonchimes svg,.fg-londonchimes .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-londonchimes .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-londonchimes[data-night=true] .night{opacity:1}
.fg-londonchimes .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-londonchimes[data-night=true] .disc{translate:0 -15px}
.fg-londonchimes .drift{transform-origin:center;transform-box:fill-box;animation:LondonChimesDrift calc(9s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-londonchimes[data-rest=true] .drift{animation-play-state:paused}
.fg-londonchimes button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-londonchimes button:hover{background:#101325dd}
.fg-londonchimes button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-londonchimes footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-londonchimes b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-londonchimes span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes LondonChimesDrift{to{transform:translateX(96px)}}
@media(prefers-reduced-motion:reduce){.fg-londonchimes *{transition:none!important;animation:none!important}}
.fg-londonchimes svg{left:50%;width:400cqh;transform:translateX(-50%)}

.fg-londonchimes footer{background:linear-gradient(transparent,#090a1add);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);flex-wrap:wrap;gap:.2em .8em}
.fg-londonchimes footer span{font-size:.75em}
.fg-londonchimes button{background:#101325c9}
@container (max-aspect-ratio: 4/5){.fg-londonchimes footer{display:grid;font-size:4.6cqw}}
`}</style>
    </div>
  )
}
