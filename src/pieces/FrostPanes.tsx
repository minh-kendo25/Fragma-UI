import { useState, useId } from "react"
export default function FrostPanes({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-frostpanes"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "pearl"} x2="0" y2="1">
            <stop offset="0%" stopColor="#fff7e1" />
            <stop offset="50%" stopColor="#faafb8" />
            <stop offset="100%" stopColor="#aa9ddd" />
          </linearGradient>
          <linearGradient id={uid + "glass"}>
            <stop stopColor="#fff9" />
            <stop offset=".5" stopColor="#fff2" />
            <stop offset="1" stopColor="#694b8e44" />
          </linearGradient>
        </defs>
        <g className="bob">
          <circle cx="220" cy="197" r="129" fill={"url(#" + uid + "pearl)"} />
        </g>
        <g transform="skewX(-18)">
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              className="pane"
              x={i * 87 - 32}
              y="-10"
              width="83"
              height="440"
              rx="28"
              fill={"url(#" + uid + "glass)"}
              stroke="#ffffff77"
              style={{ "--slide": (i - 4) * 60 + "px" } as React.CSSProperties}
            />
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Open the frosted partitions"
          title="Open the frosted partitions"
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
      <style>{`.fg-frostpanes{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#ffffff);color:var(--a);background:radial-gradient(circle at 32% 80%,#ffcfb9,transparent 50%),linear-gradient(130deg,#e5faf8,#a6c7f3,#aea1da);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:FrostPanesBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .pane{transition:transform calc(1.4s / var(--fg-rate,1))}
&[data-alt=true] .pane{transform:translateX(var(--slide))}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes FrostPanesBob{to{transform:translateY(-12px)}}
@media(prefers-reduced-motion:reduce){.fg-frostpanes *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
