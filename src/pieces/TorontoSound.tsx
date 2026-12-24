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

        <path
          fill="#fff0da"
          opacity=".7"
          d="M0 138h63l24-9h49l38 9h-29l-9 4H0zm332 15h99l31-9h39l47 12H332z"
        />
        <path
          fill={night ? "#334469" : "#607eab"}
          d="M0 192h45v20h15v-68h32v44h12v-16h16v46h33v-18h46v20h63v-41h13v-36h32v68h43v-32h15v-29h19v68h42v-24h16v-27h17v37h30v-75h35v75h25v-29h51v108H0Z"
        />
        <path
          fill="#192e56"
          d="M0 211h23v-40h24v71h31v-37h49v24h22v-63h17v81h91v-34h17v32h41v-89h25v86h52v-36h20v-19h10v44h28v-43h25v43h29v-66h35v54h20v-19h41v82H0Z"
        />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            stroke={night ? "#ffcf96" : "#7799b8"}
            strokeDasharray="5 4"
            strokeWidth="3"
            d={`M26 ${180 + i * 7}h19m274 -12h18m172 4h26`}
          />
        ))}
        <g fill="#102347">
          <path d="M209 26h4v97h-4zM205 110h12l11 158h-34zM202 77h18v8h-18zM186 101h50l-6 17h-38z" />
          <path fill="#ea714d" d="M209 32h4v9h-4zm0 19h4v8h-4z" />
          <path fill={night ? "#ff755a" : "#ffc8a0"} d="M188 105h46v5h-46zM207 122h3l-2 139h-7z" />
          <path fill="#e5d6c5" d="M234 263a76 48 0 0 1 152 0z" />
          <path
            fill="none"
            stroke="#607eab"
            strokeWidth="3"
            d="M251 263q31-95 63 0m-28 0q24-95 65 0"
          />
          <path d="M0 260h600v13H0z" />
        </g>
        <path fill={night ? "#152746" : "#327e96"} d="M0 273h600v127H0z" />
        {Array.from({ length: 19 }, (_, i) => (
          <path
            key={i}
            d={`M${(i * 73) % 600} ${281 + i * 6}h${22 + (i % 5) * 14} M${385 - (i % 4) * 10} ${277 + i * 6}h${(i % 5) * 14 + 12}`}
            fill="none"
            stroke={night ? "#adcdfd" : "#ffdab4"}
            strokeWidth="3"
            opacity={1 - i / 22}
          />
        ))}
        <g className="drift">
          <path fill="#112046" d="M407 317h89l-16 14h-56z" />
          <path fill="#ffedcc" d="M458 311v-88l-46 88z" />
          <path fill="#f97246" d="M464 311v-61l28 61z" />
          <path fill="#ffedd5" d="M411 336h77v2h-77zm10 6h56v2h-56z" />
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
.fg-torontosound .drift{transform-origin:center;transform-box:fill-box;animation:TorontoSoundDrift calc(9s / var(--fg-rate,1)) ease-in-out infinite alternate}
.fg-torontosound[data-rest=true] .drift{animation-play-state:paused}
.fg-torontosound button{position:absolute;right:4%;top:6%;background:#10132599;color:white;border:1px solid #fff6;border-radius:100%;width:clamp(32px,9cqw,52px);aspect-ratio:1;cursor:pointer;font-size:clamp(17px,5cqw,26px);padding:0;line-height:1}
.fg-torontosound button:hover{background:#101325dd}
.fg-torontosound button:focus-visible{outline:3px solid white;outline-offset:2px}
.fg-torontosound footer{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#090a1abf);padding:10% 5% 4%;display:flex;align-items:baseline;gap:1em;font-size:min(3.15cqw,5cqh)}
.fg-torontosound b{font:600 1.65em var(--fg-serif,Georgia);letter-spacing:-.035em}
.fg-torontosound span{font-size:.68em;letter-spacing:.14em;text-transform:uppercase}
@keyframes TorontoSoundDrift{to{transform:translate(-106px,2px)}}
@media(prefers-reduced-motion:reduce){.fg-torontosound *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
