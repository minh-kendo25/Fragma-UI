import { useState } from "react"
export default function AngkorLotus({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-angkorlotus" data-night={night} data-rest={paused}>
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
          cx="288"
          cy="172"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#ffe288"}
        />
        <path
          fill="#703449"
          d="M-500 190Q32 166 148 224L299 240L468 208Q560 133 1100 213V289H-500Z"
        />
        <g transform="translate(125 260) scale(0.65)">
          <rect x="-47" y="0" width="94" height="17" fill="#332038" />
          <rect x="-43.1" y="-14" width="86.2" height="17" fill="#332038" />
          <rect x="-39.2" y="-28" width="78.4" height="17" fill="#332038" />
          <rect x="-35.3" y="-42" width="70.6" height="17" fill="#332038" />
          <rect x="-31.4" y="-56" width="62.8" height="17" fill="#332038" />
          <rect x="-27.5" y="-70" width="55" height="17" fill="#332038" />
          <rect x="-23.6" y="-84" width="47.2" height="17" fill="#332038" />
          <rect x="-19.7" y="-98" width="39.4" height="17" fill="#332038" />
          <rect x="-15.8" y="-112" width="31.6" height="17" fill="#332038" />
          <rect
            x="-11.899999999999999"
            y="-126"
            width="23.799999999999997"
            height="17"
            fill="#332038"
          />
          <rect x="-8" y="-140" width="16" height="17" fill="#332038" />
          <rect
            x="-4.100000000000001"
            y="-154"
            width="8.200000000000003"
            height="17"
            fill="#332038"
          />
          <path fill="#332038" d="M-11 -145L0 -184L11 -145" />
        </g>
        <g transform="translate(212 260) scale(0.89)">
          <rect x="-47" y="0" width="94" height="17" fill="#332038" />
          <rect x="-43.1" y="-14" width="86.2" height="17" fill="#332038" />
          <rect x="-39.2" y="-28" width="78.4" height="17" fill="#332038" />
          <rect x="-35.3" y="-42" width="70.6" height="17" fill="#332038" />
          <rect x="-31.4" y="-56" width="62.8" height="17" fill="#332038" />
          <rect x="-27.5" y="-70" width="55" height="17" fill="#332038" />
          <rect x="-23.6" y="-84" width="47.2" height="17" fill="#332038" />
          <rect x="-19.7" y="-98" width="39.4" height="17" fill="#332038" />
          <rect x="-15.8" y="-112" width="31.6" height="17" fill="#332038" />
          <rect
            x="-11.899999999999999"
            y="-126"
            width="23.799999999999997"
            height="17"
            fill="#332038"
          />
          <rect x="-8" y="-140" width="16" height="17" fill="#332038" />
          <rect
            x="-4.100000000000001"
            y="-154"
            width="8.200000000000003"
            height="17"
            fill="#332038"
          />
          <path fill="#332038" d="M-11 -145L0 -184L11 -145" />
        </g>
        <g transform="translate(299 260) scale(1.26)">
          <rect x="-47" y="0" width="94" height="17" fill="#332038" />
          <rect x="-43.1" y="-14" width="86.2" height="17" fill="#332038" />
          <rect x="-39.2" y="-28" width="78.4" height="17" fill="#332038" />
          <rect x="-35.3" y="-42" width="70.6" height="17" fill="#332038" />
          <rect x="-31.4" y="-56" width="62.8" height="17" fill="#332038" />
          <rect x="-27.5" y="-70" width="55" height="17" fill="#332038" />
          <rect x="-23.6" y="-84" width="47.2" height="17" fill="#332038" />
          <rect x="-19.7" y="-98" width="39.4" height="17" fill="#332038" />
          <rect x="-15.8" y="-112" width="31.6" height="17" fill="#332038" />
          <rect
            x="-11.899999999999999"
            y="-126"
            width="23.799999999999997"
            height="17"
            fill="#332038"
          />
          <rect x="-8" y="-140" width="16" height="17" fill="#332038" />
          <rect
            x="-4.100000000000001"
            y="-154"
            width="8.200000000000003"
            height="17"
            fill="#332038"
          />
          <path fill="#332038" d="M-11 -145L0 -184L11 -145" />
        </g>
        <g transform="translate(386 260) scale(0.89)">
          <rect x="-47" y="0" width="94" height="17" fill="#332038" />
          <rect x="-43.1" y="-14" width="86.2" height="17" fill="#332038" />
          <rect x="-39.2" y="-28" width="78.4" height="17" fill="#332038" />
          <rect x="-35.3" y="-42" width="70.6" height="17" fill="#332038" />
          <rect x="-31.4" y="-56" width="62.8" height="17" fill="#332038" />
          <rect x="-27.5" y="-70" width="55" height="17" fill="#332038" />
          <rect x="-23.6" y="-84" width="47.2" height="17" fill="#332038" />
          <rect x="-19.7" y="-98" width="39.4" height="17" fill="#332038" />
          <rect x="-15.8" y="-112" width="31.6" height="17" fill="#332038" />
          <rect
            x="-11.899999999999999"
            y="-126"
            width="23.799999999999997"
            height="17"
            fill="#332038"
          />
          <rect x="-8" y="-140" width="16" height="17" fill="#332038" />
          <rect
            x="-4.100000000000001"
            y="-154"
            width="8.200000000000003"
            height="17"
            fill="#332038"
          />
          <path fill="#332038" d="M-11 -145L0 -184L11 -145" />
        </g>
        <g transform="translate(473 260) scale(0.65)">
          <rect x="-47" y="0" width="94" height="17" fill="#332038" />
          <rect x="-43.1" y="-14" width="86.2" height="17" fill="#332038" />
          <rect x="-39.2" y="-28" width="78.4" height="17" fill="#332038" />
          <rect x="-35.3" y="-42" width="70.6" height="17" fill="#332038" />
          <rect x="-31.4" y="-56" width="62.8" height="17" fill="#332038" />
          <rect x="-27.5" y="-70" width="55" height="17" fill="#332038" />
          <rect x="-23.6" y="-84" width="47.2" height="17" fill="#332038" />
          <rect x="-19.7" y="-98" width="39.4" height="17" fill="#332038" />
          <rect x="-15.8" y="-112" width="31.6" height="17" fill="#332038" />
          <rect
            x="-11.899999999999999"
            y="-126"
            width="23.799999999999997"
            height="17"
            fill="#332038"
          />
          <rect x="-8" y="-140" width="16" height="17" fill="#332038" />
          <rect
            x="-4.100000000000001"
            y="-154"
            width="8.200000000000003"
            height="17"
            fill="#332038"
          />
          <path fill="#332038" d="M-11 -145L0 -184L11 -145" />
        </g>
        <rect x="34" y="243" width="532" height="55" fill="#332038" />
        <rect x="52" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="76" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="100" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="124" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="148" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="172" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="196" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="220" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="244" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="268" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="292" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="316" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="340" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="364" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="388" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="412" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="436" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="460" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="484" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="508" y="252" width="9" height="28" fill="#f6a144" />
        <rect x="532" y="252" width="9" height="28" fill="#f6a144" />
        <path fill={night ? "#19233e" : "#b55753"} d="M-500 291H1100V400H-500Z" />
        <path fill="#332038" d="M-500 295H1100V284H-500Z" />
        {[125, 212, 299, 386, 473].map((x, i) => (
          <path
            key={x}
            fill="#342846"
            opacity=".6"
            d={
              "M" +
              (x - 42) +
              " 295h84l-22 26 -17 " +
              (18 + (2 - Math.abs(2 - i)) * 16) +
              " -9 -13Z"
            }
          />
        ))}
        <path
          stroke="#ffbd73"
          fill="none"
          strokeWidth="3"
          d="M195 303h164m-90 11h70m-98 9h57m-34 15h56m-31 12h55"
        />
        <rect x="0" y="295" width="10" height="1.6" fill="#ffe288" />
        <rect x="83" y="312" width="17" height="1.6" fill="#332038" />
        <rect x="166" y="329" width="24" height="1.6" fill="#332038" />
        <rect x="249" y="346" width="31" height="1.6" fill="#332038" />
        <rect x="332" y="363" width="38" height="1.6" fill="#ffe288" />
        <rect x="415" y="380" width="45" height="1.6" fill="#332038" />
        <rect x="498" y="397" width="52" height="1.6" fill="#332038" />
        <rect x="581" y="311" width="59" height="1.6" fill="#332038" />
        <rect x="64" y="328" width="11" height="1.6" fill="#ffe288" />
        <rect x="147" y="345" width="18" height="1.6" fill="#332038" />
        <rect x="230" y="362" width="25" height="1.6" fill="#332038" />
        <rect x="313" y="379" width="32" height="1.6" fill="#332038" />
        <rect x="396" y="396" width="39" height="1.6" fill="#ffe288" />
        <rect x="479" y="310" width="46" height="1.6" fill="#332038" />
        <rect x="562" y="327" width="53" height="1.6" fill="#332038" />
        <rect x="45" y="344" width="60" height="1.6" fill="#332038" />
        <rect x="128" y="361" width="12" height="1.6" fill="#ffe288" />
        <rect x="211" y="378" width="19" height="1.6" fill="#332038" />
        <rect x="294" y="395" width="26" height="1.6" fill="#332038" />
        <rect x="377" y="309" width="33" height="1.6" fill="#332038" />
        <rect x="460" y="326" width="40" height="1.6" fill="#ffe288" />
        <rect x="543" y="343" width="47" height="1.6" fill="#332038" />
        <rect x="26" y="360" width="54" height="1.6" fill="#332038" />
        <rect x="109" y="377" width="61" height="1.6" fill="#332038" />
        <rect x="192" y="394" width="13" height="1.6" fill="#ffe288" />
        <rect x="275" y="308" width="20" height="1.6" fill="#332038" />
        <rect x="358" y="325" width="27" height="1.6" fill="#332038" />
        <rect x="441" y="342" width="34" height="1.6" fill="#332038" />
        <rect x="524" y="359" width="41" height="1.6" fill="#ffe288" />
        <rect x="7" y="376" width="48" height="1.6" fill="#332038" />
        <rect x="90" y="393" width="55" height="1.6" fill="#332038" />
        <g className="drift">
          <g transform="translate(86 320) scale(0.85)">
            <path fill="#ffe288" d="M0 0Q-24 0 -28 -15L-10 -11L0 -27L10 -11L28 -15Q25 0 0 0" />
          </g>

          <g transform="translate(258 320) scale(0.85)">
            <path fill="#ffe288" d="M0 0Q-24 0 -28 -15L-10 -11L0 -27L10 -11L28 -15Q25 0 0 0" />
          </g>
          <g transform="translate(344 344) scale(0.85)">
            <path fill="#ffe288" d="M0 0Q-24 0 -28 -15L-10 -11L0 -27L10 -11L28 -15Q25 0 0 0" />
          </g>
          <g transform="translate(430 320) scale(0.85)">
            <path fill="#ffe288" d="M0 0Q-24 0 -28 -15L-10 -11L0 -27L10 -11L28 -15Q25 0 0 0" />
          </g>
          <g transform="translate(516 353) scale(0.85)">
            <path fill="#ffe288" d="M0 0Q-24 0 -28 -15L-10 -11L0 -27L10 -11L28 -15Q25 0 0 0" />
          </g>
        </g>
      </svg>
      <footer>
        <b>Angkor Lotus</b>
        <span>Cambodia</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Angkor Lotus"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-angkorlotus{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#e27762,#ffe288 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-angkorlotus svg,.fg-angkorlotus .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-angkorlotus .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-angkorlotus[data-night=true] .night{opacity:1}
.fg-angkorlotus .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-angkorlotus[data-night=true] .disc{translate:0 -15px}
.fg-angkorlotus .drift{transform-origin:center;transform-box:fill-box;animation:AngkorLotusDrift calc(7s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-angkorlotus[data-rest=true] .drift{animation-play-state:paused}
.fg-angkorlotus button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-angkorlotus button:hover{background:#101325dd}
.fg-angkorlotus button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-angkorlotus footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-angkorlotus b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-angkorlotus span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes AngkorLotusDrift{to{transform:translateY(5px)}}
@media(prefers-reduced-motion:reduce){.fg-angkorlotus *{transition:none!important;animation:none!important}}
.fg-angkorlotus svg{left:50%;width:400cqh;transform:translateX(-50%)}

.fg-angkorlotus footer{background:linear-gradient(transparent,#090a1add);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);flex-wrap:wrap;gap:.2em .8em}
.fg-angkorlotus footer span{font-size:.75em}
.fg-angkorlotus button{background:#101325c9}
@container (max-aspect-ratio: 4/5){.fg-angkorlotus footer{display:grid;font-size:4.6cqw}}
`}</style>
    </div>
  )
}
