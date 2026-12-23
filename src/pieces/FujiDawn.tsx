import { useState } from "react"
export default function FujiDawn({ paused = false }: { paused?: boolean } = {}) {
  const [night, setNight] = useState(false)
  return (
    <div className="fg-fujidawn" data-night={night} data-rest={paused}>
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
          cx="190"
          cy="128"
          r={night ? 31 : 63}
          fill={night ? "#fff8dc" : "#fff2db"}
        />
        <path fill="#9b708a" d="M-20 326Q215 242 297 110L343 110Q433 248 620 292V400H0" />
        <path
          fill="#fff2db"
          d="M237 186L297 110H343L407 192L351 158L342 182L319 149L279 192L282 163Z"
        />
        <path fill="#282447" d="M0 249Q162 311 269 271T600 236V400H0" />
        <g transform="translate(477 140) scale(1)">
          <rect x="-26" y="0" width="52" height="42" fill="#282447" />
          <path fill="#282447" d="M-57 0Q-22 -5 0 -36Q22 -5 57 0Z" />
          <rect x="-18" y="10" width="36" height="4" fill="#fc544b" />
        </g>
        <g transform="translate(477 179) scale(1.19)">
          <rect x="-26" y="0" width="52" height="42" fill="#282447" />
          <path fill="#282447" d="M-57 0Q-22 -5 0 -36Q22 -5 57 0Z" />
          <rect x="-18" y="10" width="36" height="4" fill="#fc544b" />
        </g>
        <g transform="translate(477 218) scale(1.38)">
          <rect x="-26" y="0" width="52" height="42" fill="#282447" />
          <path fill="#282447" d="M-57 0Q-22 -5 0 -36Q22 -5 57 0Z" />
          <rect x="-18" y="10" width="36" height="4" fill="#fc544b" />
        </g>
        <g transform="translate(477 257) scale(1.57)">
          <rect x="-26" y="0" width="52" height="42" fill="#282447" />
          <path fill="#282447" d="M-57 0Q-22 -5 0 -36Q22 -5 57 0Z" />
          <rect x="-18" y="10" width="36" height="4" fill="#fc544b" />
        </g>
        <rect x="475" y="67" width="4" height="64" fill="#282447" />
        <g className="drift">
          <circle cx="0" cy="0" r="2" fill="#fc544b" />
          <circle cx="137" cy="79" r="3" fill="#fc544b" />
          <circle cx="274" cy="158" r="4" fill="#fc544b" />
          <circle cx="411" cy="237" r="5" fill="#fc544b" />
          <circle cx="548" cy="316" r="2" fill="#fc544b" />
          <circle cx="105" cy="35" r="3" fill="#fc544b" />
          <circle cx="242" cy="114" r="4" fill="#fc544b" />
          <circle cx="379" cy="193" r="5" fill="#fc544b" />
          <circle cx="516" cy="272" r="2" fill="#fc544b" />
          <circle cx="73" cy="351" r="3" fill="#fc544b" />
          <circle cx="210" cy="70" r="4" fill="#fc544b" />
          <circle cx="347" cy="149" r="5" fill="#fc544b" />
          <circle cx="484" cy="228" r="2" fill="#fc544b" />
          <circle cx="41" cy="307" r="3" fill="#fc544b" />
          <circle cx="178" cy="26" r="4" fill="#fc544b" />
          <circle cx="315" cy="105" r="5" fill="#fc544b" />
          <circle cx="452" cy="184" r="2" fill="#fc544b" />
          <circle cx="9" cy="263" r="3" fill="#fc544b" />
          <circle cx="146" cy="342" r="4" fill="#fc544b" />
          <circle cx="283" cy="61" r="5" fill="#fc544b" />
          <circle cx="420" cy="140" r="2" fill="#fc544b" />
        </g>
      </svg>
      <footer>
        <b>Fuji Dawn</b>
        <span>Japan</span>
      </footer>
      <button
        type="button"
        aria-label="Night mode · Fuji Dawn"
        aria-pressed={night}
        onClick={() => setNight(!night)}
      >
        {night ? "☀" : "☾"}
      </button>
      <style>{`.fg-fujidawn{position:relative;isolation:isolate;width:100%;height:100%;min-height:180px;overflow:hidden;container-type:size;background:linear-gradient(#fad0bf,#fff2db 79%);color:white;font:600 14px/1.2 var(--fg-sans,system-ui)}
.fg-fujidawn svg,.fg-fujidawn .night{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fg-fujidawn .night{background:linear-gradient(#171746,#563d81aa,transparent);opacity:0;transition:opacity .7s}
.fg-fujidawn[data-night=true] .night{opacity:1}
.fg-fujidawn .disc{transition:translate .75s cubic-bezier(.2,.7,.3,1)}
.fg-fujidawn[data-night=true] .disc{translate:0 -15px}
.fg-fujidawn .drift{transform-origin:center;transform-box:fill-box;animation:FujiDawnDrift 6s ease-in-out infinite alternate}
.fg-fujidawn[data-rest=true] .drift{animation-play-state:paused}
.fg-fujidawn button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-fujidawn button:hover{background:#101325dd}
.fg-fujidawn button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-fujidawn footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-fujidawn b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-fujidawn span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes FujiDawnDrift{to{transform:translate(-30px,45px)}}
@media(prefers-reduced-motion:reduce){.fg-fujidawn *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
