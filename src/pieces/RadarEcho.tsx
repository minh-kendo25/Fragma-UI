import { useState, useId } from "react"
export default function RadarEcho({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-radarecho"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={uid + "grid"} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M0 25V0H25" fill="none" stroke="currentColor" opacity=".19" />
          </pattern>
          <linearGradient id={uid + "sweep"} x2="0" y2="1">
            <stop offset="0%" stopColor="#bcff7188" />
            <stop offset="100%" stopColor="#8cff6300" />
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + "grid)"} />
        <g className="scope">
          {Array.from({ length: 6 }, (_, i) => (
            <circle
              key={i}
              cx="300"
              cy="200"
              r={34 + i * 32}
              fill="none"
              stroke="var(--a)"
              opacity=".4"
              strokeDasharray={i % 2 ? "3 6" : "none"}
            />
          ))}
          <path d="M300 0V400M0 200H600" stroke="var(--a)" opacity=".45" />
          <g className="turn">
            <path d="M300 200L136 98A193 193 0 0 1 300 7Z" fill={"url(#" + uid + "sweep)"} />
            <path d="M300 200V7" stroke="var(--a)" strokeWidth="2" />
          </g>
          {Array.from({ length: 9 }, (_, i) => (
            <circle
              key={i}
              cx={207 + ((i * 47) % 186)}
              cy={68 + ((i * 83) % 253)}
              r={i % 2 ? 2 : 5}
              fill="var(--a)"
            />
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Expand the radar to a second range"
          title="Expand the radar to a second range"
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
      <style>{`.fg-radarecho{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#b3ff80);color:var(--a);background:radial-gradient(circle,#104641,#091b24 75%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .turn{transform-origin:300px 200px;animation:RadarEchoTurn calc(6s / var(--fg-rate,1)) linear infinite}
& .scope{transform-origin:center;transition:transform calc(.8s / var(--fg-rate,1))}
&[data-alt=true] .scope{transform:scale(1.48)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes RadarEchoTurn{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.fg-radarecho *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
