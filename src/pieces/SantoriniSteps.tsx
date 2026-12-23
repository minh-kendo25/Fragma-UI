import { useState } from "react"
export default function SantoriniSteps({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-santorinisteps" data-night={night} data-rest={paused}>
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
          cx="152"
          cy="105"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#fffce5"}
        />
        <rect x="0" y="215" width="600" height="185" fill="#2576ad" />
        <rect x="0" y="219" width="10" height="1.6" fill="#fffce5" />
        <rect x="83" y="236" width="17" height="1.6" fill="#123061" />
        <rect x="166" y="253" width="24" height="1.6" fill="#123061" />
        <rect x="249" y="270" width="31" height="1.6" fill="#123061" />
        <rect x="332" y="287" width="38" height="1.6" fill="#fffce5" />
        <rect x="415" y="304" width="45" height="1.6" fill="#123061" />
        <rect x="498" y="321" width="52" height="1.6" fill="#123061" />
        <rect x="581" y="338" width="59" height="1.6" fill="#123061" />
        <rect x="64" y="355" width="11" height="1.6" fill="#fffce5" />
        <rect x="147" y="372" width="18" height="1.6" fill="#123061" />
        <rect x="230" y="389" width="25" height="1.6" fill="#123061" />
        <rect x="313" y="227" width="32" height="1.6" fill="#123061" />
        <rect x="396" y="244" width="39" height="1.6" fill="#fffce5" />
        <rect x="479" y="261" width="46" height="1.6" fill="#123061" />
        <rect x="562" y="278" width="53" height="1.6" fill="#123061" />
        <rect x="45" y="295" width="60" height="1.6" fill="#123061" />
        <rect x="128" y="312" width="12" height="1.6" fill="#fffce5" />
        <rect x="211" y="329" width="19" height="1.6" fill="#123061" />
        <rect x="294" y="346" width="26" height="1.6" fill="#123061" />
        <rect x="377" y="363" width="33" height="1.6" fill="#123061" />
        <rect x="460" y="380" width="40" height="1.6" fill="#fffce5" />
        <rect x="543" y="397" width="47" height="1.6" fill="#123061" />
        <rect x="26" y="235" width="54" height="1.6" fill="#123061" />
        <rect x="109" y="252" width="61" height="1.6" fill="#123061" />
        <rect x="192" y="269" width="13" height="1.6" fill="#fffce5" />
        <rect x="275" y="286" width="20" height="1.6" fill="#123061" />
        <rect x="358" y="303" width="27" height="1.6" fill="#123061" />
        <rect x="441" y="320" width="34" height="1.6" fill="#123061" />
        <rect x="524" y="337" width="41" height="1.6" fill="#fffce5" />
        <rect x="7" y="354" width="48" height="1.6" fill="#123061" />
        <rect x="90" y="371" width="55" height="1.6" fill="#123061" />
        <g transform="translate(65 280) scale(1)">
          <rect x="-66" y="0" width="143" height="172" fill="#fffce5" />
          <rect x="-66" y="0" width="27" height="166" fill="#2576ad" />
          <rect x="-12" y="26" width="33" height="79" fill="#123061" />
          <rect x="32" y="27" width="19" height="27" fill="#2576ad" />
        </g>
        <g transform="translate(159 254) scale(1)">
          <rect x="-66" y="0" width="143" height="172" fill="#fffce5" />
          <rect x="-66" y="0" width="27" height="166" fill="#2576ad" />
          <rect x="-12" y="26" width="33" height="79" fill="#123061" />
          <rect x="32" y="27" width="19" height="27" fill="#2576ad" />
        </g>
        <g transform="translate(253 228) scale(1)">
          <rect x="-66" y="0" width="143" height="172" fill="#fffce5" />
          <rect x="-66" y="0" width="27" height="166" fill="#2576ad" />
          <rect x="-12" y="26" width="33" height="79" fill="#123061" />
          <rect x="32" y="27" width="19" height="27" fill="#2576ad" />
        </g>
        <g transform="translate(347 202) scale(1)">
          <rect x="-66" y="0" width="143" height="172" fill="#fffce5" />
          <rect x="-66" y="0" width="27" height="166" fill="#2576ad" />
          <rect x="-12" y="26" width="33" height="79" fill="#123061" />
          <rect x="32" y="27" width="19" height="27" fill="#2576ad" />
        </g>
        <g transform="translate(441 176) scale(1)">
          <rect x="-66" y="0" width="143" height="172" fill="#fffce5" />
          <rect x="-66" y="0" width="27" height="166" fill="#2576ad" />
          <rect x="-12" y="26" width="33" height="79" fill="#123061" />
          <rect x="32" y="27" width="19" height="27" fill="#2576ad" />
        </g>
        <g transform="translate(535 150) scale(1)">
          <rect x="-66" y="0" width="143" height="172" fill="#fffce5" />
          <rect x="-66" y="0" width="27" height="166" fill="#2576ad" />
          <rect x="-12" y="26" width="33" height="79" fill="#123061" />
          <rect x="32" y="27" width="19" height="27" fill="#2576ad" />
        </g>
        <g transform="translate(385 185) scale(1)">
          <circle cx="0" cy="0" r="70" fill="#2576ad" />
          <rect x="-70" y="0" width="140" height="95" fill="#fffce5" />
          <path fill="none" stroke="#123061" strokeWidth="6" d="M0 -68V-99M-12 -86H12" />
          <rect x="-16" y="21" width="32" height="50" fill="#2576ad" />
        </g>
        <g className="drift">
          <path fill="none" stroke="#123061" strokeWidth="2" d="M110 104q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#123061" strokeWidth="2" d="M136 89q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#123061" strokeWidth="2" d="M162 74q6 -3 9 4q4 -7 10 -5" />
          <path fill="none" stroke="#123061" strokeWidth="2" d="M188 104q6 -3 9 4q4 -7 10 -5" />
        </g>
      </svg>
      <footer>
        <b>Santorini Steps</b>
        <span>Greece</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Santorini Steps"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-santorinisteps{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#52bfdc,#fffce5 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-santorinisteps svg,.fg-santorinisteps .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-santorinisteps .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-santorinisteps[data-night=true] .night{opacity:1}
.fg-santorinisteps .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-santorinisteps[data-night=true] .disc{translate:0 -15px}
.fg-santorinisteps .drift{transform-origin:center;transform-box:fill-box;animation:SantoriniStepsDrift 7s ease-in-out infinite alternate}
.fg-santorinisteps[data-rest=true] .drift{animation-play-state:paused}
.fg-santorinisteps button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-santorinisteps button:hover{background:#101325dd}
.fg-santorinisteps button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-santorinisteps footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-santorinisteps b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-santorinisteps span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes SantoriniStepsDrift{to{transform:translateX(60px)}}
@media(prefers-reduced-motion:reduce){.fg-santorinisteps *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
