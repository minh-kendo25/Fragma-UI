import { useState, useId } from "react"
export default function AmberBlinds({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-amberblinds"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "shade"} x2="0" y2="1">
            <stop offset="0%" stopColor="#66351d00" />
            <stop offset="33.333333333333336%" stopColor="#60352e30" />
            <stop offset="66.66666666666667%" stopColor="#60352e55" />
            <stop offset="100%" stopColor="#66351d00" />
          </linearGradient>
        </defs>
        <g className="shutters" transform="skewY(-19)" fill={"url(#" + uid + "shade)"}>
          {Array.from({ length: 17 }, (_, i) => (
            <rect key={i} width="800" y={i * 40} height="28" />
          ))}
          <rect x="115" width="19" height="740" opacity=".65" />
        </g>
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
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Open the blinds for afternoon light"
          title="Open the blinds for afternoon light"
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
      <style>{`.fg-amberblinds{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#efad64);color:var(--a);background:linear-gradient(135deg,#fff0d4,#efc39a 55%,#ac6d57);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:AmberBlindsBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .shutters rect{transform-box:fill-box;transform-origin:center;transition:transform calc(1.2s / var(--fg-rate,1))}
&[data-alt=true] .shutters rect{transform:scaleY(.19)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes AmberBlindsBob{to{transform:translateY(-12px)}}
@media(prefers-reduced-motion:reduce){.fg-amberblinds *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
