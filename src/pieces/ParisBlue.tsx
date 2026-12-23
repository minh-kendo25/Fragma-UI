import { useState } from "react"
export default function ParisBlue({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-parisblue" data-night={night} data-rest={paused}>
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
          cx="390"
          cy="160"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#f7ab94"}
        />
        <rect x="0" y="240" width="18" height="125" fill="#a26789" />
        <rect x="4" y="250" width="6" height="3" fill="#f7ab94" />
        <rect x="17" y="213" width="18" height="125" fill="#a26789" />
        <rect x="21" y="223" width="6" height="3" fill="#f7ab94" />
        <rect x="34" y="186" width="18" height="125" fill="#a26789" />
        <rect x="38" y="196" width="6" height="3" fill="#f7ab94" />
        <rect x="51" y="216" width="18" height="125" fill="#a26789" />
        <rect x="55" y="226" width="6" height="3" fill="#f7ab94" />
        <rect x="68" y="189" width="18" height="125" fill="#a26789" />
        <rect x="72" y="199" width="6" height="3" fill="#f7ab94" />
        <rect x="85" y="219" width="18" height="125" fill="#a26789" />
        <rect x="89" y="229" width="6" height="3" fill="#f7ab94" />
        <rect x="102" y="192" width="18" height="125" fill="#a26789" />
        <rect x="106" y="202" width="6" height="3" fill="#f7ab94" />
        <rect x="119" y="222" width="18" height="125" fill="#a26789" />
        <rect x="123" y="232" width="6" height="3" fill="#f7ab94" />
        <rect x="136" y="195" width="18" height="125" fill="#a26789" />
        <rect x="140" y="205" width="6" height="3" fill="#f7ab94" />
        <rect x="153" y="225" width="18" height="125" fill="#a26789" />
        <rect x="157" y="235" width="6" height="3" fill="#f7ab94" />
        <rect x="170" y="198" width="18" height="125" fill="#a26789" />
        <rect x="174" y="208" width="6" height="3" fill="#f7ab94" />
        <rect x="187" y="228" width="18" height="125" fill="#a26789" />
        <rect x="191" y="238" width="6" height="3" fill="#f7ab94" />
        <rect x="204" y="201" width="18" height="125" fill="#a26789" />
        <rect x="208" y="211" width="6" height="3" fill="#f7ab94" />
        <rect x="221" y="231" width="18" height="125" fill="#a26789" />
        <rect x="225" y="241" width="6" height="3" fill="#f7ab94" />
        <rect x="238" y="204" width="18" height="125" fill="#a26789" />
        <rect x="242" y="214" width="6" height="3" fill="#f7ab94" />
        <rect x="255" y="234" width="18" height="125" fill="#a26789" />
        <rect x="259" y="244" width="6" height="3" fill="#f7ab94" />
        <rect x="272" y="207" width="18" height="125" fill="#a26789" />
        <rect x="276" y="217" width="6" height="3" fill="#f7ab94" />
        <rect x="289" y="237" width="18" height="125" fill="#a26789" />
        <rect x="293" y="247" width="6" height="3" fill="#f7ab94" />
        <rect x="306" y="210" width="18" height="125" fill="#a26789" />
        <rect x="310" y="220" width="6" height="3" fill="#f7ab94" />
        <rect x="323" y="240" width="18" height="125" fill="#a26789" />
        <rect x="327" y="250" width="6" height="3" fill="#f7ab94" />
        <rect x="340" y="213" width="18" height="125" fill="#a26789" />
        <rect x="344" y="223" width="6" height="3" fill="#f7ab94" />
        <rect x="357" y="186" width="18" height="125" fill="#a26789" />
        <rect x="361" y="196" width="6" height="3" fill="#f7ab94" />
        <rect x="374" y="216" width="18" height="125" fill="#a26789" />
        <rect x="378" y="226" width="6" height="3" fill="#f7ab94" />
        <rect x="391" y="189" width="18" height="125" fill="#a26789" />
        <rect x="395" y="199" width="6" height="3" fill="#f7ab94" />
        <rect x="408" y="219" width="18" height="125" fill="#a26789" />
        <rect x="412" y="229" width="6" height="3" fill="#f7ab94" />
        <rect x="425" y="192" width="18" height="125" fill="#a26789" />
        <rect x="429" y="202" width="6" height="3" fill="#f7ab94" />
        <rect x="442" y="222" width="18" height="125" fill="#a26789" />
        <rect x="446" y="232" width="6" height="3" fill="#f7ab94" />
        <rect x="459" y="195" width="18" height="125" fill="#a26789" />
        <rect x="463" y="205" width="6" height="3" fill="#f7ab94" />
        <rect x="476" y="225" width="18" height="125" fill="#a26789" />
        <rect x="480" y="235" width="6" height="3" fill="#f7ab94" />
        <rect x="493" y="198" width="18" height="125" fill="#a26789" />
        <rect x="497" y="208" width="6" height="3" fill="#f7ab94" />
        <rect x="510" y="228" width="18" height="125" fill="#a26789" />
        <rect x="514" y="238" width="6" height="3" fill="#f7ab94" />
        <rect x="527" y="201" width="18" height="125" fill="#a26789" />
        <rect x="531" y="211" width="6" height="3" fill="#f7ab94" />
        <rect x="544" y="231" width="18" height="125" fill="#a26789" />
        <rect x="548" y="241" width="6" height="3" fill="#f7ab94" />
        <rect x="561" y="204" width="18" height="125" fill="#a26789" />
        <rect x="565" y="214" width="6" height="3" fill="#f7ab94" />
        <rect x="578" y="234" width="18" height="125" fill="#a26789" />
        <rect x="582" y="244" width="6" height="3" fill="#f7ab94" />
        <rect x="595" y="207" width="18" height="125" fill="#a26789" />
        <rect x="599" y="217" width="6" height="3" fill="#f7ab94" />
        <rect x="612" y="237" width="18" height="125" fill="#a26789" />
        <rect x="616" y="247" width="6" height="3" fill="#f7ab94" />
        <path fill="#1b2043" d="M198 332Q288 217 289 66H297Q301 227 389 332H349Q294 230 236 332Z" />
        <path fill="#a26789" d="M277 234L293 168L309 234Z" />
        <rect x="286" y="60" width="14" height="12" fill="#1b2043" />
        <rect x="292" y="31" width="2" height="34" fill="#1b2043" />
        <rect x="262" y="183" width="62" height="8" fill="#1b2043" />
        <rect x="240" y="241" width="106" height="11" fill="#1b2043" />
        <rect x="0" y="328" width="600" height="72" fill="#1b2043" />
        <circle cx="294" cy="84" r="1.5" fill="#ffc869" />
        <circle cx="295.9476952617564" cy="92" r="1.5" fill="#ffc869" />
        <circle cx="292.2299182268206" cy="100" r="1.5" fill="#ffc869" />
        <circle cx="289.3634130746641" cy="108" r="1.5" fill="#ffc869" />
        <circle cx="300.3493429107932" cy="116" r="1.5" fill="#ffc869" />
        <circle cx="298.12118485241757" cy="124" r="1.5" fill="#ffc869" />
        <circle cx="282.2287652392021" cy="132" r="1.5" fill="#ffc869" />
        <circle cx="294.4707226610959" cy="140" r="1.5" fill="#ffc869" />
        <circle cx="309.45052442478845" cy="148" r="1.5" fill="#ffc869" />
        <circle cx="285.4964042448276" cy="156" r="1.5" fill="#ffc869" />
        <circle cx="278.98025506456645" cy="164" r="1.5" fill="#ffc869" />
        <circle cx="311.90082222515633" cy="172" r="1.5" fill="#ffc869" />
        <circle cx="303.1500117997186" cy="180" r="1.5" fill="#ffc869" />
        <circle cx="268.3401954888631" cy="188" r="1.5" fill="#ffc869" />
        <circle cx="295.8818260307133" cy="196" r="1.5" fill="#ffc869" />
        <circle cx="322.6912778521351" cy="204" r="1.5" fill="#ffc869" />
        <circle cx="277.9427423673416" cy="212" r="1.5" fill="#ffc869" />
        <circle cx="269.2357338937258" cy="220" r="1.5" fill="#ffc869" />
        <circle cx="323.9793414710801" cy="228" r="1.5" fill="#ffc869" />
        <circle cx="307.29815202035314" cy="236" r="1.5" fill="#ffc869" />
        <circle cx="254.3288458622754" cy="244" r="1.5" fill="#ffc869" />
        <circle cx="298.23011807368533" cy="252" r="1.5" fill="#ffc869" />
        <circle cx="335.62455363558394" cy="260" r="1.5" fill="#ffc869" />
        <g className="drift">
          <path fill="none" stroke="#f7ab94" strokeWidth="2" d="M293 55L580 22" />
          <path fill="none" stroke="#f7ab94" strokeWidth="1" d="M293 55L576 61" />
        </g>
      </svg>
      <footer>
        <b>Paris Blue</b>
        <span>France</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Paris Blue"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-parisblue{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#5064be,#f7ab94 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-parisblue svg,.fg-parisblue .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-parisblue .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-parisblue[data-night=true] .night{opacity:1}
.fg-parisblue .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-parisblue[data-night=true] .disc{translate:0 -15px}
.fg-parisblue .drift{transform-origin:center;transform-box:fill-box;animation:ParisBlueDrift 7s ease-in-out infinite alternate}
.fg-parisblue[data-rest=true] .drift{animation-play-state:paused}
.fg-parisblue button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-parisblue button:hover{background:#101325dd}
.fg-parisblue button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-parisblue footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-parisblue b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-parisblue span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes ParisBlueDrift{to{transform:rotate(12deg)}}
@media(prefers-reduced-motion:reduce){.fg-parisblue *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
