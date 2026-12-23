import { useState } from "react"
export default function SydneySails({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-sydneysails" data-night={night} data-rest={paused}>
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
          cx="424"
          cy="116"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#ffdaca"}
        />
        <rect x="0" y="240" width="18" height="125" fill="#30728b" />
        <rect x="4" y="250" width="6" height="3" fill="#ffdaca" />
        <rect x="17" y="213" width="18" height="125" fill="#30728b" />
        <rect x="21" y="223" width="6" height="3" fill="#ffdaca" />
        <rect x="34" y="186" width="18" height="125" fill="#30728b" />
        <rect x="38" y="196" width="6" height="3" fill="#ffdaca" />
        <rect x="51" y="216" width="18" height="125" fill="#30728b" />
        <rect x="55" y="226" width="6" height="3" fill="#ffdaca" />
        <rect x="68" y="189" width="18" height="125" fill="#30728b" />
        <rect x="72" y="199" width="6" height="3" fill="#ffdaca" />
        <rect x="85" y="219" width="18" height="125" fill="#30728b" />
        <rect x="89" y="229" width="6" height="3" fill="#ffdaca" />
        <rect x="102" y="192" width="18" height="125" fill="#30728b" />
        <rect x="106" y="202" width="6" height="3" fill="#ffdaca" />
        <rect x="119" y="222" width="18" height="125" fill="#30728b" />
        <rect x="123" y="232" width="6" height="3" fill="#ffdaca" />
        <rect x="136" y="195" width="18" height="125" fill="#30728b" />
        <rect x="140" y="205" width="6" height="3" fill="#ffdaca" />
        <rect x="153" y="225" width="18" height="125" fill="#30728b" />
        <rect x="157" y="235" width="6" height="3" fill="#ffdaca" />
        <rect x="170" y="198" width="18" height="125" fill="#30728b" />
        <rect x="174" y="208" width="6" height="3" fill="#ffdaca" />
        <rect x="187" y="228" width="18" height="125" fill="#30728b" />
        <rect x="191" y="238" width="6" height="3" fill="#ffdaca" />
        <rect x="204" y="201" width="18" height="125" fill="#30728b" />
        <rect x="208" y="211" width="6" height="3" fill="#ffdaca" />
        <rect x="221" y="231" width="18" height="125" fill="#30728b" />
        <rect x="225" y="241" width="6" height="3" fill="#ffdaca" />
        <rect x="238" y="204" width="18" height="125" fill="#30728b" />
        <rect x="242" y="214" width="6" height="3" fill="#ffdaca" />
        <rect x="255" y="234" width="18" height="125" fill="#30728b" />
        <rect x="259" y="244" width="6" height="3" fill="#ffdaca" />
        <rect x="272" y="207" width="18" height="125" fill="#30728b" />
        <rect x="276" y="217" width="6" height="3" fill="#ffdaca" />
        <rect x="289" y="237" width="18" height="125" fill="#30728b" />
        <rect x="293" y="247" width="6" height="3" fill="#ffdaca" />
        <rect x="306" y="210" width="18" height="125" fill="#30728b" />
        <rect x="310" y="220" width="6" height="3" fill="#ffdaca" />
        <rect x="323" y="240" width="18" height="125" fill="#30728b" />
        <rect x="327" y="250" width="6" height="3" fill="#ffdaca" />
        <rect x="340" y="213" width="18" height="125" fill="#30728b" />
        <rect x="344" y="223" width="6" height="3" fill="#ffdaca" />
        <rect x="357" y="186" width="18" height="125" fill="#30728b" />
        <rect x="361" y="196" width="6" height="3" fill="#ffdaca" />
        <rect x="374" y="216" width="18" height="125" fill="#30728b" />
        <rect x="378" y="226" width="6" height="3" fill="#ffdaca" />
        <rect x="391" y="189" width="18" height="125" fill="#30728b" />
        <rect x="395" y="199" width="6" height="3" fill="#ffdaca" />
        <rect x="408" y="219" width="18" height="125" fill="#30728b" />
        <rect x="412" y="229" width="6" height="3" fill="#ffdaca" />
        <rect x="425" y="192" width="18" height="125" fill="#30728b" />
        <rect x="429" y="202" width="6" height="3" fill="#ffdaca" />
        <rect x="442" y="222" width="18" height="125" fill="#30728b" />
        <rect x="446" y="232" width="6" height="3" fill="#ffdaca" />
        <rect x="459" y="195" width="18" height="125" fill="#30728b" />
        <rect x="463" y="205" width="6" height="3" fill="#ffdaca" />
        <rect x="476" y="225" width="18" height="125" fill="#30728b" />
        <rect x="480" y="235" width="6" height="3" fill="#ffdaca" />
        <rect x="493" y="198" width="18" height="125" fill="#30728b" />
        <rect x="497" y="208" width="6" height="3" fill="#ffdaca" />
        <rect x="510" y="228" width="18" height="125" fill="#30728b" />
        <rect x="514" y="238" width="6" height="3" fill="#ffdaca" />
        <rect x="527" y="201" width="18" height="125" fill="#30728b" />
        <rect x="531" y="211" width="6" height="3" fill="#ffdaca" />
        <rect x="544" y="231" width="18" height="125" fill="#30728b" />
        <rect x="548" y="241" width="6" height="3" fill="#ffdaca" />
        <rect x="561" y="204" width="18" height="125" fill="#30728b" />
        <rect x="565" y="214" width="6" height="3" fill="#ffdaca" />
        <rect x="578" y="234" width="18" height="125" fill="#30728b" />
        <rect x="582" y="244" width="6" height="3" fill="#ffdaca" />
        <rect x="595" y="207" width="18" height="125" fill="#30728b" />
        <rect x="599" y="217" width="6" height="3" fill="#ffdaca" />
        <rect x="612" y="237" width="18" height="125" fill="#30728b" />
        <rect x="616" y="247" width="6" height="3" fill="#ffdaca" />
        <rect x="0" y="272" width="600" height="128" fill="#30728b" />
        <rect x="0" y="276" width="10" height="1.6" fill="#ffdaca" />
        <rect x="83" y="293" width="17" height="1.6" fill="#132f4d" />
        <rect x="166" y="310" width="24" height="1.6" fill="#132f4d" />
        <rect x="249" y="327" width="31" height="1.6" fill="#132f4d" />
        <rect x="332" y="344" width="38" height="1.6" fill="#ffdaca" />
        <rect x="415" y="361" width="45" height="1.6" fill="#132f4d" />
        <rect x="498" y="378" width="52" height="1.6" fill="#132f4d" />
        <rect x="581" y="395" width="59" height="1.6" fill="#132f4d" />
        <rect x="64" y="290" width="11" height="1.6" fill="#ffdaca" />
        <rect x="147" y="307" width="18" height="1.6" fill="#132f4d" />
        <rect x="230" y="324" width="25" height="1.6" fill="#132f4d" />
        <rect x="313" y="341" width="32" height="1.6" fill="#132f4d" />
        <rect x="396" y="358" width="39" height="1.6" fill="#ffdaca" />
        <rect x="479" y="375" width="46" height="1.6" fill="#132f4d" />
        <rect x="562" y="392" width="53" height="1.6" fill="#132f4d" />
        <rect x="45" y="287" width="60" height="1.6" fill="#132f4d" />
        <rect x="128" y="304" width="12" height="1.6" fill="#ffdaca" />
        <rect x="211" y="321" width="19" height="1.6" fill="#132f4d" />
        <rect x="294" y="338" width="26" height="1.6" fill="#132f4d" />
        <rect x="377" y="355" width="33" height="1.6" fill="#132f4d" />
        <rect x="460" y="372" width="40" height="1.6" fill="#ffdaca" />
        <rect x="543" y="389" width="47" height="1.6" fill="#132f4d" />
        <rect x="26" y="284" width="54" height="1.6" fill="#132f4d" />
        <rect x="109" y="301" width="61" height="1.6" fill="#132f4d" />
        <rect x="192" y="318" width="13" height="1.6" fill="#ffdaca" />
        <rect x="275" y="335" width="20" height="1.6" fill="#132f4d" />
        <rect x="358" y="352" width="27" height="1.6" fill="#132f4d" />
        <rect x="441" y="369" width="34" height="1.6" fill="#132f4d" />
        <rect x="524" y="386" width="41" height="1.6" fill="#ffdaca" />
        <rect x="7" y="281" width="48" height="1.6" fill="#132f4d" />
        <rect x="90" y="298" width="55" height="1.6" fill="#132f4d" />
        <path fill="#132f4d" d="M78 273L118 242H496L536 273Z" />
        <g transform="translate(110 246) scale(0.85)">
          <path fill="#ffdaca" d="M0 0Q-11 -76 -64 -146Q74 -149 151 0Z" />
          <path fill="#30728b" d="M28 0Q54 -99 157 -98Q124 -52 116 0Z" />
          <path fill="none" stroke="#ff7545" strokeWidth="2" d="M26 0Q8 -84 -64 -146" />
        </g>
        <g transform="translate(192 246) scale(1)">
          <path fill="#ffdaca" d="M0 0Q-11 -76 -64 -146Q74 -149 151 0Z" />
          <path fill="#30728b" d="M28 0Q54 -99 157 -98Q124 -52 116 0Z" />
          <path fill="none" stroke="#ff7545" strokeWidth="2" d="M26 0Q8 -84 -64 -146" />
        </g>
        <g transform="translate(274 246) scale(0.85)">
          <path fill="#ffdaca" d="M0 0Q-11 -76 -64 -146Q74 -149 151 0Z" />
          <path fill="#30728b" d="M28 0Q54 -99 157 -98Q124 -52 116 0Z" />
          <path fill="none" stroke="#ff7545" strokeWidth="2" d="M26 0Q8 -84 -64 -146" />
        </g>
        <g transform="translate(356 246) scale(0.7)">
          <path fill="#ffdaca" d="M0 0Q-11 -76 -64 -146Q74 -149 151 0Z" />
          <path fill="#30728b" d="M28 0Q54 -99 157 -98Q124 -52 116 0Z" />
          <path fill="none" stroke="#ff7545" strokeWidth="2" d="M26 0Q8 -84 -64 -146" />
        </g>
        <g className="drift">
          <path fill="none" stroke="#132f4d" strokeWidth="2" d="M110 104q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#132f4d" strokeWidth="2" d="M136 89q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#132f4d" strokeWidth="2" d="M162 74q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#132f4d" strokeWidth="2" d="M188 104q6 -3 9 4q4 -7 10 -5" />
        </g>
      </svg>
      <footer>
        <b>Sydney Sails</b>
        <span>Australia</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Sydney Sails"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-sydneysails{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#459aca,#ffdaca 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-sydneysails svg,.fg-sydneysails .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-sydneysails .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-sydneysails[data-night=true] .night{opacity:1}
.fg-sydneysails .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-sydneysails[data-night=true] .disc{translate:0 -15px}
.fg-sydneysails .drift{transform-origin:center;transform-box:fill-box;animation:SydneySailsDrift 10s ease-in-out infinite alternate}
.fg-sydneysails[data-rest=true] .drift{animation-play-state:paused}
.fg-sydneysails button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-sydneysails button:hover{background:#101325dd}
.fg-sydneysails button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-sydneysails footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-sydneysails b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-sydneysails span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes SydneySailsDrift{to{transform:translate(66px,-12px)}}
@media(prefers-reduced-motion:reduce){.fg-sydneysails *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
