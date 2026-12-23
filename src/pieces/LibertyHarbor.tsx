import { useState } from "react"
export default function LibertyHarbor({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-libertyharbor" data-night={night} data-rest={paused}>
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
          cx="244"
          cy="131"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#faddae"}
        />
        <rect x="0" y="240" width="18" height="125" fill="#62868d" />
        <rect x="4" y="250" width="6" height="3" fill="#faddae" />
        <rect x="17" y="213" width="18" height="125" fill="#62868d" />
        <rect x="21" y="223" width="6" height="3" fill="#faddae" />
        <rect x="34" y="186" width="18" height="125" fill="#62868d" />
        <rect x="38" y="196" width="6" height="3" fill="#faddae" />
        <rect x="51" y="216" width="18" height="125" fill="#62868d" />
        <rect x="55" y="226" width="6" height="3" fill="#faddae" />
        <rect x="68" y="189" width="18" height="125" fill="#62868d" />
        <rect x="72" y="199" width="6" height="3" fill="#faddae" />
        <rect x="85" y="219" width="18" height="125" fill="#62868d" />
        <rect x="89" y="229" width="6" height="3" fill="#faddae" />
        <rect x="102" y="192" width="18" height="125" fill="#62868d" />
        <rect x="106" y="202" width="6" height="3" fill="#faddae" />
        <rect x="119" y="222" width="18" height="125" fill="#62868d" />
        <rect x="123" y="232" width="6" height="3" fill="#faddae" />
        <rect x="136" y="195" width="18" height="125" fill="#62868d" />
        <rect x="140" y="205" width="6" height="3" fill="#faddae" />
        <rect x="153" y="225" width="18" height="125" fill="#62868d" />
        <rect x="157" y="235" width="6" height="3" fill="#faddae" />
        <rect x="170" y="198" width="18" height="125" fill="#62868d" />
        <rect x="174" y="208" width="6" height="3" fill="#faddae" />
        <rect x="187" y="228" width="18" height="125" fill="#62868d" />
        <rect x="191" y="238" width="6" height="3" fill="#faddae" />
        <rect x="204" y="201" width="18" height="125" fill="#62868d" />
        <rect x="208" y="211" width="6" height="3" fill="#faddae" />
        <rect x="221" y="231" width="18" height="125" fill="#62868d" />
        <rect x="225" y="241" width="6" height="3" fill="#faddae" />
        <rect x="238" y="204" width="18" height="125" fill="#62868d" />
        <rect x="242" y="214" width="6" height="3" fill="#faddae" />
        <rect x="255" y="234" width="18" height="125" fill="#62868d" />
        <rect x="259" y="244" width="6" height="3" fill="#faddae" />
        <rect x="272" y="207" width="18" height="125" fill="#62868d" />
        <rect x="276" y="217" width="6" height="3" fill="#faddae" />
        <rect x="289" y="237" width="18" height="125" fill="#62868d" />
        <rect x="293" y="247" width="6" height="3" fill="#faddae" />
        <rect x="306" y="210" width="18" height="125" fill="#62868d" />
        <rect x="310" y="220" width="6" height="3" fill="#faddae" />
        <rect x="323" y="240" width="18" height="125" fill="#62868d" />
        <rect x="327" y="250" width="6" height="3" fill="#faddae" />
        <rect x="340" y="213" width="18" height="125" fill="#62868d" />
        <rect x="344" y="223" width="6" height="3" fill="#faddae" />
        <rect x="357" y="186" width="18" height="125" fill="#62868d" />
        <rect x="361" y="196" width="6" height="3" fill="#faddae" />
        <rect x="374" y="216" width="18" height="125" fill="#62868d" />
        <rect x="378" y="226" width="6" height="3" fill="#faddae" />
        <rect x="391" y="189" width="18" height="125" fill="#62868d" />
        <rect x="395" y="199" width="6" height="3" fill="#faddae" />
        <rect x="408" y="219" width="18" height="125" fill="#62868d" />
        <rect x="412" y="229" width="6" height="3" fill="#faddae" />
        <rect x="425" y="192" width="18" height="125" fill="#62868d" />
        <rect x="429" y="202" width="6" height="3" fill="#faddae" />
        <rect x="442" y="222" width="18" height="125" fill="#62868d" />
        <rect x="446" y="232" width="6" height="3" fill="#faddae" />
        <rect x="459" y="195" width="18" height="125" fill="#62868d" />
        <rect x="463" y="205" width="6" height="3" fill="#faddae" />
        <rect x="476" y="225" width="18" height="125" fill="#62868d" />
        <rect x="480" y="235" width="6" height="3" fill="#faddae" />
        <rect x="493" y="198" width="18" height="125" fill="#62868d" />
        <rect x="497" y="208" width="6" height="3" fill="#faddae" />
        <rect x="510" y="228" width="18" height="125" fill="#62868d" />
        <rect x="514" y="238" width="6" height="3" fill="#faddae" />
        <rect x="527" y="201" width="18" height="125" fill="#62868d" />
        <rect x="531" y="211" width="6" height="3" fill="#faddae" />
        <rect x="544" y="231" width="18" height="125" fill="#62868d" />
        <rect x="548" y="241" width="6" height="3" fill="#faddae" />
        <rect x="561" y="204" width="18" height="125" fill="#62868d" />
        <rect x="565" y="214" width="6" height="3" fill="#faddae" />
        <rect x="578" y="234" width="18" height="125" fill="#62868d" />
        <rect x="582" y="244" width="6" height="3" fill="#faddae" />
        <rect x="595" y="207" width="18" height="125" fill="#62868d" />
        <rect x="599" y="217" width="6" height="3" fill="#faddae" />
        <rect x="612" y="237" width="18" height="125" fill="#62868d" />
        <rect x="616" y="247" width="6" height="3" fill="#faddae" />
        <rect x="0" y="306" width="600" height="94" fill="#62868d" />
        <rect x="0" y="310" width="10" height="1.6" fill="#faddae" />
        <rect x="83" y="327" width="17" height="1.6" fill="#123747" />
        <rect x="166" y="344" width="24" height="1.6" fill="#123747" />
        <rect x="249" y="361" width="31" height="1.6" fill="#123747" />
        <rect x="332" y="378" width="38" height="1.6" fill="#faddae" />
        <rect x="415" y="395" width="45" height="1.6" fill="#123747" />
        <rect x="498" y="324" width="52" height="1.6" fill="#123747" />
        <rect x="581" y="341" width="59" height="1.6" fill="#123747" />
        <rect x="64" y="358" width="11" height="1.6" fill="#faddae" />
        <rect x="147" y="375" width="18" height="1.6" fill="#123747" />
        <rect x="230" y="392" width="25" height="1.6" fill="#123747" />
        <rect x="313" y="321" width="32" height="1.6" fill="#123747" />
        <rect x="396" y="338" width="39" height="1.6" fill="#faddae" />
        <rect x="479" y="355" width="46" height="1.6" fill="#123747" />
        <rect x="562" y="372" width="53" height="1.6" fill="#123747" />
        <rect x="45" y="389" width="60" height="1.6" fill="#123747" />
        <rect x="128" y="318" width="12" height="1.6" fill="#faddae" />
        <rect x="211" y="335" width="19" height="1.6" fill="#123747" />
        <rect x="294" y="352" width="26" height="1.6" fill="#123747" />
        <rect x="377" y="369" width="33" height="1.6" fill="#123747" />
        <rect x="460" y="386" width="40" height="1.6" fill="#faddae" />
        <rect x="543" y="315" width="47" height="1.6" fill="#123747" />
        <rect x="26" y="332" width="54" height="1.6" fill="#123747" />
        <rect x="109" y="349" width="61" height="1.6" fill="#123747" />
        <rect x="192" y="366" width="13" height="1.6" fill="#faddae" />
        <rect x="275" y="383" width="20" height="1.6" fill="#123747" />
        <rect x="358" y="312" width="27" height="1.6" fill="#123747" />
        <rect x="441" y="329" width="34" height="1.6" fill="#123747" />
        <rect x="524" y="346" width="41" height="1.6" fill="#faddae" />
        <rect x="7" y="363" width="48" height="1.6" fill="#123747" />
        <rect x="90" y="380" width="55" height="1.6" fill="#123747" />
        <path fill="#123747" d="M158 351H345L320 323V287H185V323Z" />
        <path
          fill="#123747"
          d="M185 288L217 157L172 78L182 67L242 129L279 136L308 188L290 219L313 288Z"
        />
        <circle cx="251" cy="118" r="22" fill="#123747" />
        <path fill="none" stroke="#123747" strokeWidth="5" d="M251 116L203 115" />
        <path
          fill="none"
          stroke="#123747"
          strokeWidth="5"
          d="M251 116L209.34467937547282 92.1435136591881"
        />
        <path
          fill="none"
          stroke="#123747"
          strokeWidth="5"
          d="M251 116L226.70142765282662 75.32940554680644"
        />
        <path
          fill="none"
          stroke="#123747"
          strokeWidth="5"
          d="M251 116L250.48178638120316 69.00268086942155"
        />
        <path
          fill="none"
          stroke="#123747"
          strokeWidth="5"
          d="M251 116L274.39914091204923 74.83588294265425"
        />
        <path
          fill="none"
          stroke="#123747"
          strokeWidth="5"
          d="M251 116L292.13066016170944 91.28693689621265"
        />
        <path
          fill="none"
          stroke="#123747"
          strokeWidth="5"
          d="M251 116L298.9888106102206 114.00681511659958"
        />
        <path fill="#123747" d="M167 77H187L197 59H157Z" />
        <g className="drift">
          <path fill="#ff803d" d="M171 59Q151 40 183 18Q177 28 186 40Q195 55 171 59" />
        </g>
        <path
          fill="none"
          stroke="#62868d"
          strokeWidth="4"
          d="M226 266L251 162L265 276M280 171L295 225"
        />
      </svg>
      <footer>
        <b>Liberty Harbor</b>
        <span>United States</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Liberty Harbor"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-libertyharbor{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#ed986e,#faddae 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-libertyharbor svg,.fg-libertyharbor .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-libertyharbor .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-libertyharbor[data-night=true] .night{opacity:1}
.fg-libertyharbor .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-libertyharbor[data-night=true] .disc{translate:0 -15px}
.fg-libertyharbor .drift{transform-origin:center;transform-box:fill-box;animation:LibertyHarborDrift 5s ease-in-out infinite alternate}
.fg-libertyharbor[data-rest=true] .drift{animation-play-state:paused}
.fg-libertyharbor button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-libertyharbor button:hover{background:#101325dd}
.fg-libertyharbor button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-libertyharbor footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-libertyharbor b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-libertyharbor span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes LibertyHarborDrift{to{transform:translateY(-7px)}}
@media(prefers-reduced-motion:reduce){.fg-libertyharbor *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
