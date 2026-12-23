import { useState } from "react"
export default function LondonChimes({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-londonchimes" data-night={night} data-rest={paused}>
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
          cx="403"
          cy="148"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#ffc99e"}
        />
        <rect x="0" y="240" width="18" height="125" fill="#776378" />
        <rect x="4" y="250" width="6" height="3" fill="#ffc99e" />
        <rect x="17" y="213" width="18" height="125" fill="#776378" />
        <rect x="21" y="223" width="6" height="3" fill="#ffc99e" />
        <rect x="34" y="186" width="18" height="125" fill="#776378" />
        <rect x="38" y="196" width="6" height="3" fill="#ffc99e" />
        <rect x="51" y="216" width="18" height="125" fill="#776378" />
        <rect x="55" y="226" width="6" height="3" fill="#ffc99e" />
        <rect x="68" y="189" width="18" height="125" fill="#776378" />
        <rect x="72" y="199" width="6" height="3" fill="#ffc99e" />
        <rect x="85" y="219" width="18" height="125" fill="#776378" />
        <rect x="89" y="229" width="6" height="3" fill="#ffc99e" />
        <rect x="102" y="192" width="18" height="125" fill="#776378" />
        <rect x="106" y="202" width="6" height="3" fill="#ffc99e" />
        <rect x="119" y="222" width="18" height="125" fill="#776378" />
        <rect x="123" y="232" width="6" height="3" fill="#ffc99e" />
        <rect x="136" y="195" width="18" height="125" fill="#776378" />
        <rect x="140" y="205" width="6" height="3" fill="#ffc99e" />
        <rect x="153" y="225" width="18" height="125" fill="#776378" />
        <rect x="157" y="235" width="6" height="3" fill="#ffc99e" />
        <rect x="170" y="198" width="18" height="125" fill="#776378" />
        <rect x="174" y="208" width="6" height="3" fill="#ffc99e" />
        <rect x="187" y="228" width="18" height="125" fill="#776378" />
        <rect x="191" y="238" width="6" height="3" fill="#ffc99e" />
        <rect x="204" y="201" width="18" height="125" fill="#776378" />
        <rect x="208" y="211" width="6" height="3" fill="#ffc99e" />
        <rect x="221" y="231" width="18" height="125" fill="#776378" />
        <rect x="225" y="241" width="6" height="3" fill="#ffc99e" />
        <rect x="238" y="204" width="18" height="125" fill="#776378" />
        <rect x="242" y="214" width="6" height="3" fill="#ffc99e" />
        <rect x="255" y="234" width="18" height="125" fill="#776378" />
        <rect x="259" y="244" width="6" height="3" fill="#ffc99e" />
        <rect x="272" y="207" width="18" height="125" fill="#776378" />
        <rect x="276" y="217" width="6" height="3" fill="#ffc99e" />
        <rect x="289" y="237" width="18" height="125" fill="#776378" />
        <rect x="293" y="247" width="6" height="3" fill="#ffc99e" />
        <rect x="306" y="210" width="18" height="125" fill="#776378" />
        <rect x="310" y="220" width="6" height="3" fill="#ffc99e" />
        <rect x="323" y="240" width="18" height="125" fill="#776378" />
        <rect x="327" y="250" width="6" height="3" fill="#ffc99e" />
        <rect x="340" y="213" width="18" height="125" fill="#776378" />
        <rect x="344" y="223" width="6" height="3" fill="#ffc99e" />
        <rect x="357" y="186" width="18" height="125" fill="#776378" />
        <rect x="361" y="196" width="6" height="3" fill="#ffc99e" />
        <rect x="374" y="216" width="18" height="125" fill="#776378" />
        <rect x="378" y="226" width="6" height="3" fill="#ffc99e" />
        <rect x="391" y="189" width="18" height="125" fill="#776378" />
        <rect x="395" y="199" width="6" height="3" fill="#ffc99e" />
        <rect x="408" y="219" width="18" height="125" fill="#776378" />
        <rect x="412" y="229" width="6" height="3" fill="#ffc99e" />
        <rect x="425" y="192" width="18" height="125" fill="#776378" />
        <rect x="429" y="202" width="6" height="3" fill="#ffc99e" />
        <rect x="442" y="222" width="18" height="125" fill="#776378" />
        <rect x="446" y="232" width="6" height="3" fill="#ffc99e" />
        <rect x="459" y="195" width="18" height="125" fill="#776378" />
        <rect x="463" y="205" width="6" height="3" fill="#ffc99e" />
        <rect x="476" y="225" width="18" height="125" fill="#776378" />
        <rect x="480" y="235" width="6" height="3" fill="#ffc99e" />
        <rect x="493" y="198" width="18" height="125" fill="#776378" />
        <rect x="497" y="208" width="6" height="3" fill="#ffc99e" />
        <rect x="510" y="228" width="18" height="125" fill="#776378" />
        <rect x="514" y="238" width="6" height="3" fill="#ffc99e" />
        <rect x="527" y="201" width="18" height="125" fill="#776378" />
        <rect x="531" y="211" width="6" height="3" fill="#ffc99e" />
        <rect x="544" y="231" width="18" height="125" fill="#776378" />
        <rect x="548" y="241" width="6" height="3" fill="#ffc99e" />
        <rect x="561" y="204" width="18" height="125" fill="#776378" />
        <rect x="565" y="214" width="6" height="3" fill="#ffc99e" />
        <rect x="578" y="234" width="18" height="125" fill="#776378" />
        <rect x="582" y="244" width="6" height="3" fill="#ffc99e" />
        <rect x="595" y="207" width="18" height="125" fill="#776378" />
        <rect x="599" y="217" width="6" height="3" fill="#ffc99e" />
        <rect x="612" y="237" width="18" height="125" fill="#776378" />
        <rect x="616" y="247" width="6" height="3" fill="#ffc99e" />
        <rect x="0" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M0 245l12 -32 12 32" />
        <rect x="8" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="26" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M26 245l12 -32 12 32" />
        <rect x="34" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="52" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M52 245l12 -32 12 32" />
        <rect x="60" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="78" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M78 245l12 -32 12 32" />
        <rect x="86" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="104" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M104 245l12 -32 12 32" />
        <rect x="112" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="130" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M130 245l12 -32 12 32" />
        <rect x="138" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="156" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M156 245l12 -32 12 32" />
        <rect x="164" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="182" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M182 245l12 -32 12 32" />
        <rect x="190" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="208" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M208 245l12 -32 12 32" />
        <rect x="216" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="234" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M234 245l12 -32 12 32" />
        <rect x="242" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="260" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M260 245l12 -32 12 32" />
        <rect x="268" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="286" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M286 245l12 -32 12 32" />
        <rect x="294" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="312" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M312 245l12 -32 12 32" />
        <rect x="320" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="338" y="244" width="24" height="64" fill="#202642" />
        <path fill="#202642" d="M338 245l12 -32 12 32" />
        <rect x="346" y="250" width="5" height="31" fill="#ffc76a" />
        <rect x="351" y="134" width="72" height="181" fill="#202642" />
        <path fill="#202642" d="M345 134L376 76L387 18L397 76L429 134" />
        <circle cx="387" cy="173" r="26" fill="#ffc99e" />
        <path fill="none" stroke="#202642" strokeWidth="4" d="M387 155V173L399 180" />
        <rect x="362" y="214" width="5" height="80" fill="#776378" />
        <rect x="373" y="214" width="5" height="80" fill="#776378" />
        <rect x="384" y="214" width="5" height="80" fill="#776378" />
        <rect x="395" y="214" width="5" height="80" fill="#776378" />
        <rect x="406" y="214" width="5" height="80" fill="#776378" />
        <rect x="0" y="302" width="600" height="98" fill="#776378" />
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
.fg-londonchimes .drift{transform-origin:center;transform-box:fill-box;animation:LondonChimesDrift 9s ease-in-out infinite alternate}
.fg-londonchimes[data-rest=true] .drift{animation-play-state:paused}
.fg-londonchimes button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-londonchimes button:hover{background:#101325dd}
.fg-londonchimes button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-londonchimes footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-londonchimes b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-londonchimes span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes LondonChimesDrift{to{transform:translateX(96px)}}
@media(prefers-reduced-motion:reduce){.fg-londonchimes *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
