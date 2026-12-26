import { useState } from "react"
export default function MagneticDrift({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-magneticdrift"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <g className="field" fill="none" strokeLinecap="round">
          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i}
              d={
                "M-100 " +
                i * 15 +
                "C175 " +
                (550 - i * 6) +
                " 370 " +
                (-235 + i * 17) +
                " 700 " +
                (250 + i * 10)
              }
              stroke={i % 4 ? "var(--a)" : "#f77321"}
              strokeWidth={(i % 4) + 1}
              strokeDasharray="1 13"
            />
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Invert the magnetic field"
          title="Invert the magnetic field"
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
      <style>{`.fg-magneticdrift{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#ffdd67);color:var(--a);background:radial-gradient(ellipse at 76% 60%,#542519,#100f11 65%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .field{animation:MagneticDriftFlow calc(6s / var(--fg-rate,1)) linear infinite;transition:transform calc(1.3s / var(--fg-rate,1));transform-origin:center}
&[data-alt=true] .field{transform:rotate(180deg)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes MagneticDriftFlow{from{stroke-dashoffset:0}to{stroke-dashoffset:-70}}
@media(prefers-reduced-motion:reduce){.fg-magneticdrift *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
