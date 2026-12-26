import { useState, useId } from "react"
export default function CloudLayers({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-cloudlayers"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={uid + "grid"} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M0 25V0H25" fill="none" stroke="currentColor" opacity=".19" />
          </pattern>
          <linearGradient id={uid + "side"} x2="0" y2="1">
            <stop offset="0%" stopColor="#a780ff" />
            <stop offset="100%" stopColor="#191c5a" />
          </linearGradient>
          <linearGradient id={uid + "glass"} x2="0" y2="1">
            <stop offset="0%" stopColor="#79fffddd" />
            <stop offset="50%" stopColor="#7b60ffd0" />
            <stop offset="100%" stopColor="#4088efaa" />
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + "grid)"} />
        <g className="hover">
          {Array.from({ length: 4 }, (_, i) => (
            <g key={i} transform={"translate(0 " + (i * -40 + 60) + ")"}>
              <g
                className="rack"
                style={{ "--shift": (1.5 - i) * 30 + "px" } as React.CSSProperties}
              >
                <path
                  d="M145 200L300 128L455 200V218L300 290L145 218Z"
                  fill={"url(#" + uid + "side)"}
                  stroke="#7fa5ff"
                />
                <path
                  d="M145 200L300 128L455 200L300 272Z"
                  fill={"url(#" + uid + "glass)"}
                  stroke="var(--a)"
                  strokeWidth="2"
                />
                <circle cx="171" cy="220" r="3" fill="white" />
              </g>
            </g>
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Unstack the floating glass servers"
          title="Unstack the floating glass servers"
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
      <style>{`.fg-cloudlayers{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#63ffed);color:var(--a);background:radial-gradient(ellipse at 50% 90%,#5642a4,#102550 75%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .hover{animation:CloudLayersFloat calc(4s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .rack{transition:transform calc(.8s / var(--fg-rate,1))}
&[data-alt=true] .rack{transform:translateY(var(--shift))}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes CloudLayersFloat{to{transform:translateY(-13px)}}
@media(prefers-reduced-motion:reduce){.fg-cloudlayers *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
