import { useState } from "react"
export default function DeskHorizon({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-deskhorizon"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <circle cx="410" cy="137" r="72" fill="var(--a)" />
        {Array.from({ length: 17 }, (_, i) => (
          <rect
            key={i}
            x={i * 38}
            y={205 + ((i * 73) % 117)}
            width="42"
            height="220"
            fill="#694869"
            opacity=".5"
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={"translate(" + i * 53 + " " + (245 + ((i * 127) % 96)) + ")"}>
            <rect width="54" height="158" fill="#394b75" />
            <path
              d="M8 10h35M8 22h35M8 34h35"
              stroke="var(--a)"
              strokeWidth="4"
              strokeDasharray="6 4"
            />
          </g>
        ))}
        <g className="bob">
          {Array.from({ length: 24 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 157) % 600}
              cy={(i * 61) % 400}
              r={(i % 3) + 0.5}
              fill="#ffffff"
              opacity=".6"
            />
          ))}
        </g>
        <path stroke="#24263a" strokeWidth="15" d="M160 0V400M456 0V400M0 92H600M0 372H600" />
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Dim the skyline at sundown"
          title="Dim the skyline at sundown"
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
      <style>{`.fg-deskhorizon{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#ffedbd);color:var(--a);background:linear-gradient(#7578ac,#ffa677 55%,#fff4c4);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:DeskHorizonBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
&[data-alt=true]{background:#1d2355}
& circle{transition:transform calc(1.3s / var(--fg-rate,1))}
&[data-alt=true] circle:first-child{transform:translateY(350px)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes DeskHorizonBob{to{transform:translateY(-12px)}}
@media(prefers-reduced-motion:reduce){.fg-deskhorizon *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
