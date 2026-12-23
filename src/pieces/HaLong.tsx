import { useState } from "react"
export default function HaLong({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-halong" data-night={night} data-rest={paused}>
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
          cx="364"
          cy="126"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#ffc28c"}
        />
        <path
          fill="#579494"
          d="M0 280V204Q40 184 69 92L105 79L124 110L143 218L210 243L267 145L299 153L321 236L600 205V280"
        />
        <path
          fill="#103d45"
          d="M0 295V157L40 107L81 121L97 188L134 207L160 290M368 293L388 213L422 186L445 92L489 68L527 123L542 219L600 180V295"
        />
        <rect x="0" y="269" width="600" height="131" fill="#579494" />
        <rect x="0" y="273" width="10" height="1.6" fill="#ffc28c" />
        <rect x="83" y="290" width="17" height="1.6" fill="#103d45" />
        <rect x="166" y="307" width="24" height="1.6" fill="#103d45" />
        <rect x="249" y="324" width="31" height="1.6" fill="#103d45" />
        <rect x="332" y="341" width="38" height="1.6" fill="#ffc28c" />
        <rect x="415" y="358" width="45" height="1.6" fill="#103d45" />
        <rect x="498" y="375" width="52" height="1.6" fill="#103d45" />
        <rect x="581" y="392" width="59" height="1.6" fill="#103d45" />
        <rect x="64" y="284" width="11" height="1.6" fill="#ffc28c" />
        <rect x="147" y="301" width="18" height="1.6" fill="#103d45" />
        <rect x="230" y="318" width="25" height="1.6" fill="#103d45" />
        <rect x="313" y="335" width="32" height="1.6" fill="#103d45" />
        <rect x="396" y="352" width="39" height="1.6" fill="#ffc28c" />
        <rect x="479" y="369" width="46" height="1.6" fill="#103d45" />
        <rect x="562" y="386" width="53" height="1.6" fill="#103d45" />
        <rect x="45" y="278" width="60" height="1.6" fill="#103d45" />
        <rect x="128" y="295" width="12" height="1.6" fill="#ffc28c" />
        <rect x="211" y="312" width="19" height="1.6" fill="#103d45" />
        <rect x="294" y="329" width="26" height="1.6" fill="#103d45" />
        <rect x="377" y="346" width="33" height="1.6" fill="#103d45" />
        <rect x="460" y="363" width="40" height="1.6" fill="#ffc28c" />
        <rect x="543" y="380" width="47" height="1.6" fill="#103d45" />
        <rect x="26" y="397" width="54" height="1.6" fill="#103d45" />
        <rect x="109" y="289" width="61" height="1.6" fill="#103d45" />
        <rect x="192" y="306" width="13" height="1.6" fill="#ffc28c" />
        <rect x="275" y="323" width="20" height="1.6" fill="#103d45" />
        <rect x="358" y="340" width="27" height="1.6" fill="#103d45" />
        <rect x="441" y="357" width="34" height="1.6" fill="#103d45" />
        <rect x="524" y="374" width="41" height="1.6" fill="#ffc28c" />
        <rect x="7" y="391" width="48" height="1.6" fill="#103d45" />
        <rect x="90" y="283" width="55" height="1.6" fill="#103d45" />
        <g className="drift">
          <path fill="#103d45" d="M205 307h120l-19 11h-80Z" />
          <path fill="#ff744b" d="M265 304V209Q302 240 306 296Z M260 302L224 296L260 240Z" />
          <path fill="none" stroke="#103d45" strokeWidth="3" d="M263 305V197" />
        </g>
      </svg>
      <footer>
        <b>Ha Long</b>
        <span>Vietnam</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Ha Long"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-halong{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#8ddbd0,#ffc28c 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-halong svg,.fg-halong .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-halong .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-halong[data-night=true] .night{opacity:1}
.fg-halong .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-halong[data-night=true] .disc{translate:0 -15px}
.fg-halong .drift{transform-origin:center;transform-box:fill-box;animation:HaLongDrift 5s ease-in-out infinite alternate}
.fg-halong[data-rest=true] .drift{animation-play-state:paused}
.fg-halong button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-halong button:hover{background:#101325dd}
.fg-halong button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-halong footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-halong b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-halong span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes HaLongDrift{to{transform:translateX(46px)}}
@media(prefers-reduced-motion:reduce){.fg-halong *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
