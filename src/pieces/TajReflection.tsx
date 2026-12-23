import { useState } from "react"
export default function TajReflection({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-tajreflection" data-night={night} data-rest={paused}>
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
          cx="300"
          cy="133"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#fff0cf"}
        />
        <g transform="translate(93 145) scale(1)">
          <rect x="-9" y="0" width="18" height="130" fill="#fff0cf" />
          <circle cx="0" cy="-7" r="13" fill="#fff0cf" />
          <rect x="-14" y="33" width="28" height="5" fill="#fff0cf" />
          <rect x="-14" y="74" width="28" height="5" fill="#fff0cf" />
        </g>
        <g transform="translate(155 167) scale(1)">
          <rect x="-9" y="0" width="18" height="130" fill="#fff0cf" />
          <circle cx="0" cy="-7" r="13" fill="#fff0cf" />
          <rect x="-14" y="33" width="28" height="5" fill="#fff0cf" />
          <rect x="-14" y="74" width="28" height="5" fill="#fff0cf" />
        </g>
        <g transform="translate(445 145) scale(1)">
          <rect x="-9" y="0" width="18" height="130" fill="#fff0cf" />
          <circle cx="0" cy="-7" r="13" fill="#fff0cf" />
          <rect x="-14" y="33" width="28" height="5" fill="#fff0cf" />
          <rect x="-14" y="74" width="28" height="5" fill="#fff0cf" />
        </g>
        <g transform="translate(507 167) scale(1)">
          <rect x="-9" y="0" width="18" height="130" fill="#fff0cf" />
          <circle cx="0" cy="-7" r="13" fill="#fff0cf" />
          <rect x="-14" y="33" width="28" height="5" fill="#fff0cf" />
          <rect x="-14" y="74" width="28" height="5" fill="#fff0cf" />
        </g>
        <path fill="#fff0cf" d="M228 174Q204 123 267 95L300 61L333 95Q396 123 372 174Z" />
        <rect x="298" y="39" width="4" height="37" fill="#fff0cf" />
        <rect x="174" y="171" width="252" height="105" fill="#fff0cf" />
        <g transform="translate(205 273) scale(0.72)">
          <path fill="#522e52" d="M-19 0V-42Q-17 -54 0 -59Q17 -54 19 -42V0Z" />
        </g>
        <g transform="translate(252.5 273) scale(0.72)">
          <path fill="#522e52" d="M-19 0V-42Q-17 -54 0 -59Q17 -54 19 -42V0Z" />
        </g>
        <g transform="translate(300 273) scale(1.67)">
          <path fill="#522e52" d="M-19 0V-42Q-17 -54 0 -59Q17 -54 19 -42V0Z" />
        </g>
        <g transform="translate(347.5 273) scale(0.72)">
          <path fill="#522e52" d="M-19 0V-42Q-17 -54 0 -59Q17 -54 19 -42V0Z" />
        </g>
        <g transform="translate(395 273) scale(0.72)">
          <path fill="#522e52" d="M-19 0V-42Q-17 -54 0 -59Q17 -54 19 -42V0Z" />
        </g>
        <rect x="0" y="273" width="600" height="127" fill="#522e52" />
        <path fill="#b36f85" d="M257 281H343L468 400H132Z" />
        <g className="drift">
          <rect x="261" y="288" width="53" height="2" fill="#fff0cf" />
          <rect x="264" y="296" width="54" height="2" fill="#fff0cf" />
          <rect x="267" y="304" width="55" height="2" fill="#fff0cf" />
          <rect x="270" y="312" width="56" height="2" fill="#fff0cf" />
          <rect x="273" y="320" width="57" height="2" fill="#fff0cf" />
          <rect x="276" y="328" width="58" height="2" fill="#fff0cf" />
          <rect x="262" y="336" width="59" height="2" fill="#fff0cf" />
          <rect x="265" y="344" width="60" height="2" fill="#fff0cf" />
          <rect x="268" y="352" width="61" height="2" fill="#fff0cf" />
          <rect x="271" y="360" width="62" height="2" fill="#fff0cf" />
          <rect x="274" y="368" width="63" height="2" fill="#fff0cf" />
        </g>
      </svg>
      <footer>
        <b>Taj Reflection</b>
        <span>India</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Taj Reflection"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-tajreflection{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#da94aa,#fff0cf 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-tajreflection svg,.fg-tajreflection .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-tajreflection .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-tajreflection[data-night=true] .night{opacity:1}
.fg-tajreflection .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-tajreflection[data-night=true] .disc{translate:0 -15px}
.fg-tajreflection .drift{transform-origin:center;transform-box:fill-box;animation:TajReflectionDrift 9s ease-in-out infinite alternate}
.fg-tajreflection[data-rest=true] .drift{animation-play-state:paused}
.fg-tajreflection button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-tajreflection button:hover{background:#101325dd}
.fg-tajreflection button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-tajreflection footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-tajreflection b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-tajreflection span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes TajReflectionDrift{to{transform:translateX(-9px)}}
@media(prefers-reduced-motion:reduce){.fg-tajreflection *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
