import { useState } from "react"
export default function SaharaGate({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-saharagate" data-night={night} data-rest={paused}>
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
          cx="310"
          cy="168"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#ffe7b0"}
        />
        <path fill="#bd593c" d="M0 400V126H600V400H380V242Q380 167 300 152Q220 167 220 242V400Z" />
        <path fill="#372337" d="M0 400V72H600V400H421V228Q421 126 300 102Q179 126 179 228V400Z" />
        <rect x="0" y="43" width="28" height="33" fill="#372337" />
        <rect x="53" y="43" width="28" height="33" fill="#372337" />
        <rect x="106" y="43" width="28" height="33" fill="#372337" />
        <rect x="159" y="43" width="28" height="33" fill="#372337" />
        <rect x="212" y="43" width="28" height="33" fill="#372337" />
        <rect x="265" y="43" width="28" height="33" fill="#372337" />
        <rect x="318" y="43" width="28" height="33" fill="#372337" />
        <rect x="371" y="43" width="28" height="33" fill="#372337" />
        <rect x="424" y="43" width="28" height="33" fill="#372337" />
        <rect x="477" y="43" width="28" height="33" fill="#372337" />
        <rect x="530" y="43" width="28" height="33" fill="#372337" />
        <rect x="583" y="43" width="28" height="33" fill="#372337" />
        <path
          fill="none"
          stroke="#ffe7b0"
          strokeWidth="2"
          d="M130 400V220Q130 108 300 79Q470 108 470 220V400"
        />
        <path
          fill="none"
          stroke="#108781"
          strokeWidth="2"
          d="M135 400V220Q135 108 300 84Q465 108 465 220V400"
        />
        <path
          fill="none"
          stroke="#ffe7b0"
          strokeWidth="2"
          d="M140 400V220Q140 108 300 89Q460 108 460 220V400"
        />
        <path
          fill="none"
          stroke="#108781"
          strokeWidth="2"
          d="M145 400V220Q145 108 300 94Q455 108 455 220V400"
        />
        <path
          fill="none"
          stroke="#ffe7b0"
          strokeWidth="2"
          d="M150 400V220Q150 108 300 99Q450 108 450 220V400"
        />
        <path
          fill="none"
          stroke="#108781"
          strokeWidth="2"
          d="M155 400V220Q155 108 300 104Q445 108 445 220V400"
        />
        <path
          fill="none"
          stroke="#ffe7b0"
          strokeWidth="2"
          d="M160 400V220Q160 108 300 109Q440 108 440 220V400"
        />
        <path
          fill="none"
          stroke="#108781"
          strokeWidth="2"
          d="M165 400V220Q165 108 300 114Q435 108 435 220V400"
        />
        <g className="drift">
          <circle cx="246" cy="222" r="3" fill="#ffe7b0" />
          <circle cx="267" cy="250" r="3" fill="#ffe7b0" />
          <circle cx="288" cy="278" r="3" fill="#ffe7b0" />
          <circle cx="309" cy="222" r="3" fill="#ffe7b0" />
          <circle cx="330" cy="250" r="3" fill="#ffe7b0" />
          <circle cx="351" cy="278" r="3" fill="#ffe7b0" />
        </g>
      </svg>
      <footer>
        <b>Sahara Gate</b>
        <span>Morocco</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Sahara Gate"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-saharagate{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#ff9a59,#ffe7b0 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-saharagate svg,.fg-saharagate .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-saharagate .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-saharagate[data-night=true] .night{opacity:1}
.fg-saharagate .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-saharagate[data-night=true] .disc{translate:0 -15px}
.fg-saharagate .drift{transform-origin:center;transform-box:fill-box;animation:SaharaGateDrift 10s ease-in-out infinite alternate}
.fg-saharagate[data-rest=true] .drift{animation-play-state:paused}
.fg-saharagate button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-saharagate button:hover{background:#101325dd}
.fg-saharagate button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-saharagate footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-saharagate b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-saharagate span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes SaharaGateDrift{to{transform:translateY(-17px)}}
@media(prefers-reduced-motion:reduce){.fg-saharagate *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
