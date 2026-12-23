import { useState } from "react"
export default function TorontoSound({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-torontosound" data-night={night} data-rest={paused}>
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
          cx="391"
          cy="123"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#ffc8a0"}
        />
        <rect x="0" y="240" width="18" height="125" fill="#607eab" />
        <rect x="4" y="250" width="6" height="3" fill="#ffc8a0" />
        <rect x="17" y="213" width="18" height="125" fill="#607eab" />
        <rect x="21" y="223" width="6" height="3" fill="#ffc8a0" />
        <rect x="34" y="186" width="18" height="125" fill="#607eab" />
        <rect x="38" y="196" width="6" height="3" fill="#ffc8a0" />
        <rect x="51" y="216" width="18" height="125" fill="#607eab" />
        <rect x="55" y="226" width="6" height="3" fill="#ffc8a0" />
        <rect x="68" y="189" width="18" height="125" fill="#607eab" />
        <rect x="72" y="199" width="6" height="3" fill="#ffc8a0" />
        <rect x="85" y="219" width="18" height="125" fill="#607eab" />
        <rect x="89" y="229" width="6" height="3" fill="#ffc8a0" />
        <rect x="102" y="192" width="18" height="125" fill="#607eab" />
        <rect x="106" y="202" width="6" height="3" fill="#ffc8a0" />
        <rect x="119" y="222" width="18" height="125" fill="#607eab" />
        <rect x="123" y="232" width="6" height="3" fill="#ffc8a0" />
        <rect x="136" y="195" width="18" height="125" fill="#607eab" />
        <rect x="140" y="205" width="6" height="3" fill="#ffc8a0" />
        <rect x="153" y="225" width="18" height="125" fill="#607eab" />
        <rect x="157" y="235" width="6" height="3" fill="#ffc8a0" />
        <rect x="170" y="198" width="18" height="125" fill="#607eab" />
        <rect x="174" y="208" width="6" height="3" fill="#ffc8a0" />
        <rect x="187" y="228" width="18" height="125" fill="#607eab" />
        <rect x="191" y="238" width="6" height="3" fill="#ffc8a0" />
        <rect x="204" y="201" width="18" height="125" fill="#607eab" />
        <rect x="208" y="211" width="6" height="3" fill="#ffc8a0" />
        <rect x="221" y="231" width="18" height="125" fill="#607eab" />
        <rect x="225" y="241" width="6" height="3" fill="#ffc8a0" />
        <rect x="238" y="204" width="18" height="125" fill="#607eab" />
        <rect x="242" y="214" width="6" height="3" fill="#ffc8a0" />
        <rect x="255" y="234" width="18" height="125" fill="#607eab" />
        <rect x="259" y="244" width="6" height="3" fill="#ffc8a0" />
        <rect x="272" y="207" width="18" height="125" fill="#607eab" />
        <rect x="276" y="217" width="6" height="3" fill="#ffc8a0" />
        <rect x="289" y="237" width="18" height="125" fill="#607eab" />
        <rect x="293" y="247" width="6" height="3" fill="#ffc8a0" />
        <rect x="306" y="210" width="18" height="125" fill="#607eab" />
        <rect x="310" y="220" width="6" height="3" fill="#ffc8a0" />
        <rect x="323" y="240" width="18" height="125" fill="#607eab" />
        <rect x="327" y="250" width="6" height="3" fill="#ffc8a0" />
        <rect x="340" y="213" width="18" height="125" fill="#607eab" />
        <rect x="344" y="223" width="6" height="3" fill="#ffc8a0" />
        <rect x="357" y="186" width="18" height="125" fill="#607eab" />
        <rect x="361" y="196" width="6" height="3" fill="#ffc8a0" />
        <rect x="374" y="216" width="18" height="125" fill="#607eab" />
        <rect x="378" y="226" width="6" height="3" fill="#ffc8a0" />
        <rect x="391" y="189" width="18" height="125" fill="#607eab" />
        <rect x="395" y="199" width="6" height="3" fill="#ffc8a0" />
        <rect x="408" y="219" width="18" height="125" fill="#607eab" />
        <rect x="412" y="229" width="6" height="3" fill="#ffc8a0" />
        <rect x="425" y="192" width="18" height="125" fill="#607eab" />
        <rect x="429" y="202" width="6" height="3" fill="#ffc8a0" />
        <rect x="442" y="222" width="18" height="125" fill="#607eab" />
        <rect x="446" y="232" width="6" height="3" fill="#ffc8a0" />
        <rect x="459" y="195" width="18" height="125" fill="#607eab" />
        <rect x="463" y="205" width="6" height="3" fill="#ffc8a0" />
        <rect x="476" y="225" width="18" height="125" fill="#607eab" />
        <rect x="480" y="235" width="6" height="3" fill="#ffc8a0" />
        <rect x="493" y="198" width="18" height="125" fill="#607eab" />
        <rect x="497" y="208" width="6" height="3" fill="#ffc8a0" />
        <rect x="510" y="228" width="18" height="125" fill="#607eab" />
        <rect x="514" y="238" width="6" height="3" fill="#ffc8a0" />
        <rect x="527" y="201" width="18" height="125" fill="#607eab" />
        <rect x="531" y="211" width="6" height="3" fill="#ffc8a0" />
        <rect x="544" y="231" width="18" height="125" fill="#607eab" />
        <rect x="548" y="241" width="6" height="3" fill="#ffc8a0" />
        <rect x="561" y="204" width="18" height="125" fill="#607eab" />
        <rect x="565" y="214" width="6" height="3" fill="#ffc8a0" />
        <rect x="578" y="234" width="18" height="125" fill="#607eab" />
        <rect x="582" y="244" width="6" height="3" fill="#ffc8a0" />
        <rect x="595" y="207" width="18" height="125" fill="#607eab" />
        <rect x="599" y="217" width="6" height="3" fill="#ffc8a0" />
        <rect x="612" y="237" width="18" height="125" fill="#607eab" />
        <rect x="616" y="247" width="6" height="3" fill="#ffc8a0" />
        <g transform="translate(211 296) scale(1)">
          <path fill="#192e56" d="M-21 0L-5 -184H5L21 0Z" />
          <rect x="-2" y="-256" width="4" height="96" fill="#192e56" />
          <rect x="-27" y="-190" width="54" height="16" fill="#192e56" />
          <rect x="-34" y="-182" width="68" height="5" fill="#f97246" />
        </g>
        <path fill="#192e56" d="M0 308V258H257Q343 157 441 258H600V308Z" />
        <rect x="0" y="290" width="600" height="110" fill="#607eab" />
        <rect x="0" y="294" width="10" height="1.6" fill="#ffc8a0" />
        <rect x="83" y="311" width="17" height="1.6" fill="#192e56" />
        <rect x="166" y="328" width="24" height="1.6" fill="#192e56" />
        <rect x="249" y="345" width="31" height="1.6" fill="#192e56" />
        <rect x="332" y="362" width="38" height="1.6" fill="#ffc8a0" />
        <rect x="415" y="379" width="45" height="1.6" fill="#192e56" />
        <rect x="498" y="396" width="52" height="1.6" fill="#192e56" />
        <rect x="581" y="309" width="59" height="1.6" fill="#192e56" />
        <rect x="64" y="326" width="11" height="1.6" fill="#ffc8a0" />
        <rect x="147" y="343" width="18" height="1.6" fill="#192e56" />
        <rect x="230" y="360" width="25" height="1.6" fill="#192e56" />
        <rect x="313" y="377" width="32" height="1.6" fill="#192e56" />
        <rect x="396" y="394" width="39" height="1.6" fill="#ffc8a0" />
        <rect x="479" y="307" width="46" height="1.6" fill="#192e56" />
        <rect x="562" y="324" width="53" height="1.6" fill="#192e56" />
        <rect x="45" y="341" width="60" height="1.6" fill="#192e56" />
        <rect x="128" y="358" width="12" height="1.6" fill="#ffc8a0" />
        <rect x="211" y="375" width="19" height="1.6" fill="#192e56" />
        <rect x="294" y="392" width="26" height="1.6" fill="#192e56" />
        <rect x="377" y="305" width="33" height="1.6" fill="#192e56" />
        <rect x="460" y="322" width="40" height="1.6" fill="#ffc8a0" />
        <rect x="543" y="339" width="47" height="1.6" fill="#192e56" />
        <rect x="26" y="356" width="54" height="1.6" fill="#192e56" />
        <rect x="109" y="373" width="61" height="1.6" fill="#192e56" />
        <rect x="192" y="390" width="13" height="1.6" fill="#ffc8a0" />
        <rect x="275" y="303" width="20" height="1.6" fill="#192e56" />
        <rect x="358" y="320" width="27" height="1.6" fill="#192e56" />
        <rect x="441" y="337" width="34" height="1.6" fill="#192e56" />
        <rect x="524" y="354" width="41" height="1.6" fill="#ffc8a0" />
        <rect x="7" y="371" width="48" height="1.6" fill="#192e56" />
        <rect x="90" y="388" width="55" height="1.6" fill="#192e56" />
        <g className="drift">
          <g transform="translate(335 339) scale(1)">
            <path fill="#192e56" d="M0 0H64L52 10H11Z" />
            <path fill="#ffc8a0" d="M34 -4V-62L4 -4Z" />
            <path fill="#f97246" d="M38 -5V-41L59 -5Z" />
          </g>
        </g>
      </svg>
      <footer>
        <b>Toronto Sound</b>
        <span>Canada</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Toronto Sound"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-torontosound{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#57a6cc,#ffc8a0 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-torontosound svg,.fg-torontosound .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-torontosound .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-torontosound[data-night=true] .night{opacity:1}
.fg-torontosound .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-torontosound[data-night=true] .disc{translate:0 -15px}
.fg-torontosound .drift{transform-origin:center;transform-box:fill-box;animation:TorontoSoundDrift 9s ease-in-out infinite alternate}
.fg-torontosound[data-rest=true] .drift{animation-play-state:paused}
.fg-torontosound button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-torontosound button:hover{background:#101325dd}
.fg-torontosound button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-torontosound footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-torontosound b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-torontosound span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes TorontoSoundDrift{to{transform:translateX(-90px)}}
@media(prefers-reduced-motion:reduce){.fg-torontosound *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
