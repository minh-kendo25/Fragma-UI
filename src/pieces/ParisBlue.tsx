import { useState } from "react"
export default function ParisBlue({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-parisblue" data-night={night} data-rest={paused}>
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
          cx="390"
          cy="160"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#f7ab94"}
        />

        <path
          fill={night ? "#433761" : "#a26789"}
          d="M-500 199H50V157L60 139H136L146 157V219H192V180H226V254H337V212H404V166H431Q455 96 479 166H510V230H528V145L543 124H615V221H1100V400H-500Z"
        />
        <path
          fill="#45365c"
          d="M-500 280H-5V215L13 182H84L101 215V242H139V216L152 198H201L214 221V271H422V242L442 203H512L530 242H1100V400H-500Z"
        />
        {[12, 35, 58, 155, 178, 447, 470, 493, 550, 573].map((x) => (
          <path
            key={x}
            stroke={night ? "#ffeab2" : "#da8c91"}
            strokeWidth="7"
            strokeDasharray="12 9"
            d={"M" + x + " 230v60"}
          />
        ))}
        <path fill="#28284d" d="M-500 294Q10 257 183 288L271 299H315Q455 271 1100 277V400H-500Z" />
        <path fill="#1b2043" d="M198 332Q288 217 289 66H297Q301 227 389 332H349Q294 230 236 332Z" />
        <path fill="#a26789" d="M277 234L293 168L309 234Z" />
        <rect x="286" y="60" width="14" height="12" fill="#1b2043" />
        <rect x="292" y="31" width="2" height="34" fill="#1b2043" />
        <rect x="262" y="183" width="62" height="8" fill="#1b2043" />
        <rect x="240" y="241" width="106" height="11" fill="#1b2043" />
        <path fill="none" stroke="#1b2043" strokeWidth="12" d="M-500 311H1100" />
        <path fill={night ? "#19233e" : "#643b65"} d="M-500 328H1100V400H-500Z" />
        <path
          fill="#1b2043"
          d="M-500 305H1100V360H741Q668 285 606 360H553Q495 284 418 358H372Q292 275 209 358H165Q94 284 38 359H-7Q-80 282 -146 359H-500Z"
        />
        {[19, 184, 392, 577].map((x) => (
          <g key={x}>
            <path stroke="#191e39" strokeWidth="4" d={"M" + x + " 309v-47"} />
            <circle fill="#ffd489" cx={x} cy="261" r="6" />
          </g>
        ))}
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
          <path fill="none" stroke="#f7ab94" strokeWidth="2" d="M293 62L745 7" />
          <path fill="none" stroke="#f7ab94" strokeWidth="1" d="M293 62L742 71" />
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
.fg-parisblue .drift{transform-origin:0% 84%;transform-box:fill-box;animation:ParisBlueDrift calc(7s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-parisblue[data-rest=true] .drift{animation-play-state:paused}
.fg-parisblue button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-parisblue button:hover{background:#101325dd}
.fg-parisblue button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-parisblue footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-parisblue b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-parisblue span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes ParisBlueDrift{to{transform:rotate(12deg)}}
@media(prefers-reduced-motion:reduce){.fg-parisblue *{transition:none!important;animation:none!important}}
.fg-parisblue svg{left:50%;width:400cqh;transform:translateX(-50%)}

.fg-parisblue footer{background:linear-gradient(transparent,#090a1add);padding:min(10cqw,12cqh) 5% min(4cqw,5cqh);flex-wrap:wrap;gap:.2em .8em}
.fg-parisblue footer span{font-size:.75em}
.fg-parisblue button{background:#101325c9}
@container (max-aspect-ratio: 4/5){.fg-parisblue footer{display:grid;font-size:4.6cqw}}
`}</style>
    </div>
  )
}
