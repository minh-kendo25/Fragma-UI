import { useState, useId } from "react"
export default function GravityDisc({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-gravitydisc"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={uid + "glow"}>
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#ffdf95" />
            <stop offset="100%" stopColor="#ff8d3411" />
          </radialGradient>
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
        <circle cx="300" cy="200" r="136" fill={"url(#" + uid + "glow)"} />
        <circle cx="300" cy="200" r="90" fill="#040311" stroke="#fff6be" strokeWidth="2" />
        <g className="disc" fill="none">
          {Array.from({ length: 19 }, (_, i) => (
            <ellipse
              key={i}
              cx="300"
              cy="200"
              rx={112 + i * 9}
              ry={13 + i * 2}
              opacity={1 - i * 0.044}
              stroke={i % 3 ? "var(--a)" : "#fffada"}
              strokeWidth={i % 4 ? 1 : 3}
            />
          ))}
          <ellipse
            className="trace"
            cx="300"
            cy="200"
            rx="215"
            ry="33"
            stroke="white"
            strokeWidth="3"
          />
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Tilt the accretion rings"
          title="Tilt the accretion rings"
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
      <style>{`.fg-gravitydisc{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#ffaf67);color:var(--a);background:radial-gradient(circle,#59372c,#110e20 47%,#050617);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .trace{stroke-dasharray:50 650;animation:GravityDiscTrace calc(5s / var(--fg-rate,1)) linear infinite}
& .disc{transform-origin:center;transform:rotate(-20deg);transition:transform calc(1.4s / var(--fg-rate,1))}
&[data-alt=true] .disc{transform:rotate(30deg) scaleY(1.6)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes GravityDiscTrace{to{stroke-dashoffset:-700}}
@media(prefers-reduced-motion:reduce){.fg-gravitydisc *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
