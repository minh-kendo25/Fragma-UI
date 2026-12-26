import { useState, useId } from "react"
export default function Spillway({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-spillway"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "water"} x2="0" y2="1">
            <stop offset="0%" stopColor="#71a6ba" />
            <stop offset="100%" stopColor="#f2fbff" />
          </linearGradient>
        </defs>
        <path d="M0 168L99 76L196 147L380 52L453 103L600 9V300H0Z" fill="#59838b" />
        <path d="M0 90L194 180L405 166L600 97V400H0Z" fill="#204753" />
        <path d="M0 144Q300 216 600 144V400H0Z" fill="#c3c5b8" />
        {Array.from({ length: 6 }, (_, i) => (
          <g
            key={i}
            transform={"translate(" + (50 + 86 * i) + " " + (172 + Math.sin(i * 0.63) * 28) + ")"}
          >
            <rect width="68" height="172" rx="8" fill="#193e50" />
            <g className="water">
              <path d="M0 37H68L82 184H-14Z" fill={"url(#" + uid + "water)"} />
              <path
                d="M17 38L3 155M38 40L47 174M55 42L71 190"
                stroke="white"
                strokeWidth="3"
                strokeDasharray="17 16"
                className="jet"
              />
            </g>
          </g>
        ))}
        <path d="M0 357Q233 342 600 353V400H0Z" fill="#6db6bc" />
        <path d="M0 369Q100 349 290 367T600 368" stroke="#fff" strokeWidth="4" fill="none" />
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Open the dam spillways"
          title="Open the dam spillways"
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
      <style>{`.fg-spillway{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#f2fbff);color:var(--a);background:linear-gradient(#80afbd,#f6dab4 56%);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .water{transition:transform calc(.9s / var(--fg-rate,1));transform-origin:0 164px;transform:scaleY(.66)}
&[data-alt=true] .water{transform:scaleY(1)}
& .jet{animation:SpillwayJet calc(1s / var(--fg-rate,1)) linear infinite}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes SpillwayJet{to{stroke-dashoffset:-132}}
@media(prefers-reduced-motion:reduce){.fg-spillway *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
