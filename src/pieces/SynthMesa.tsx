import { useState, useId } from "react"
export default function SynthMesa({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-synthmesa"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "sun"} x2="0" y2="1">
            <stop offset="0%" stopColor="#ffeb9c" />
            <stop offset="100%" stopColor="#ff5789" />
          </linearGradient>
        </defs>
        {Array.from({ length: 52 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 179 + 31) % 600}
            cy={(i * i * 83 + 7 * i) % 400}
            r={i % 5 === 0 ? 1.4 : 0.65}
            fill="white"
            opacity={0.2 + (i % 6) * 0.12}
          />
        ))}
        <g className="set">
          <circle cx="300" cy="189" r="90" fill={"url(#" + uid + "sun)"} />
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              d={"M210 " + (186 + i * 10) + "h180"}
              stroke="#b65581"
              strokeWidth={1 + i}
            />
          ))}
        </g>
        <path
          fill="#422164"
          d="M0 165L140 213L203 188L275 241L418 194L455 205L531 166L600 200V400H0Z"
        />
        <path fill="#140d32" d="M0 191L186 245L362 252L600 184V400H0Z" />
        <g stroke="#897cff" fill="none">
          {Array.from({ length: 27 }, (_, i) => (
            <path key={i} d={"M300 236L" + (i * 66 - 560) + " 430"} />
          ))}
          {Array.from({ length: 17 }, (_, i) => (
            <path key={i} d={"M0 " + (246 + i * i * 0.67) + "H600"} />
          ))}
          <path className="scan" stroke="var(--a)" strokeWidth="3" d="M0 252H600" />
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Move the sun below the digital horizon"
          title="Move the sun below the digital horizon"
          aria-pressed={alt}
          onClick={() => toggle(!alt)}
        >
          <svg
            width="54%"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
          </svg>
        </button>
      )}
      <style>{`.fg-synthmesa{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#ff84ac);color:var(--a);background:linear-gradient(#171236,#6c3475 44%,#ff9199 60%,#251444);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .set{transition:transform calc(1.6s / var(--fg-rate,1))}
&[data-alt=true] .set{transform:translateY(165px)}
& .scan{animation:SynthMesaDrive calc(3s / var(--fg-rate,1)) ease-in infinite}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes SynthMesaDrive{from{opacity:0}40%{opacity:1}to{transform:translateY(154px)}}
@media(prefers-reduced-motion:reduce){.fg-synthmesa *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
