import { useState, useId } from "react"
export default function SiliconPulse({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-siliconpulse"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={uid + "grid"} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M0 25V0H25" fill="none" stroke="currentColor" opacity=".19" />
          </pattern>
          <linearGradient id={uid + "chip"} x2="0" y2="1">
            <stop offset="0%" stopColor="#365a5f" />
            <stop offset="50%" stopColor="#122c34" />
            <stop offset="100%" stopColor="#070f14" />
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + "grid)"} />
        <g fill="none" stroke="#358881">
          {Array.from({ length: 4 }, (_, i) => (
            <g key={i} transform={"rotate(" + i * 90 + " 300 200)"}>
              {Array.from({ length: 11 }, (_, i) => (
                <path key={i} d={"M" + (238 + i * 12) + " 154v-46l" + (i - 5) * 22 + " -53v-140"} />
              ))}
              <path
                d="M274 149v-41l-44-53v-140M334 149v-41l65-53v-140"
                stroke="var(--a)"
                strokeWidth="3"
                className="trace"
              />
            </g>
          ))}
        </g>
        <rect
          x="221"
          y="121"
          width="158"
          height="158"
          rx="18"
          fill="#081c24"
          stroke="#67989c"
          strokeWidth="4"
        />
        <rect x="236" y="136" width="128" height="128" rx="12" fill={"url(#" + uid + "chip)"} />
        <g className="core" fill="var(--a)">
          {Array.from({ length: 3 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + -7 * i + " " + i * 17 + ")"}
              d="M289 176h56l-7 13h-56Z"
            />
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Energize the processor grid"
          title="Energize the processor grid"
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
      <style>{`.fg-siliconpulse{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#8affca);color:var(--a);background:radial-gradient(circle,#165456,#061e23 65%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .trace{stroke-dasharray:50 650;animation:SiliconPulseTrace calc(5s / var(--fg-rate,1)) linear infinite}
& .core{transition:transform calc(.7s / var(--fg-rate,1));transform-origin:center}
&[data-alt=true] .core{transform:rotate(180deg)}
&[data-alt=true] .trace{stroke-dasharray:120 36}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes SiliconPulseTrace{to{stroke-dashoffset:-700}}
@media(prefers-reduced-motion:reduce){.fg-siliconpulse *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
