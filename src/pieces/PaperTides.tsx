import { useState } from "react"
export default function PaperTides({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-papertides"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <circle cx="410" cy="137" r="72" fill="var(--a)" />
        <g className="bob">
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              d={
                "M-30 " +
                (135 + i * 39) +
                " Q130 " +
                (55 + i * 63) +
                " 308 " +
                (192 + i * 35) +
                " T650 " +
                (80 + i * 38) +
                "V560H-30Z"
              }
              fill={
                ["#eae4ca", "#c5cdb3", "#aebb97", "#84aa94", "#548978", "#36685b", "#234c4c"][i]
              }
              stroke="#ffffff90"
              strokeWidth="2"
              style={{ "--lift": -i * 13 + "px" } as React.CSSProperties}
            />
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Lift the layers of cut paper"
          title="Lift the layers of cut paper"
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
      <style>{`.fg-papertides{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#548978);color:var(--a);background:linear-gradient(#fbf6e9,#dfdabe);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:PaperTidesBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
& path{transition:transform calc(1s / var(--fg-rate,1))}
&[data-alt=true] path{transform:translateY(var(--lift))}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes PaperTidesBob{to{transform:translateY(-12px)}}
@media(prefers-reduced-motion:reduce){.fg-papertides *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
