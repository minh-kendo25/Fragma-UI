import { useState, useId } from "react"
export default function GildedPond({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-gildedpond"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "pearl"} x2="0" y2="1">
            <stop offset="0%" stopColor="#fffde9" />
            <stop offset="50%" stopColor="#d7b270" />
            <stop offset="100%" stopColor="#966a37" />
          </linearGradient>
        </defs>
        <circle cx="420" cy="164" r="114" fill={"url(#" + uid + "pearl)"} />
        <g fill="none" stroke="var(--a)">
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse
              key={i}
              className="ripple"
              cx="417"
              cy="252"
              rx={46 + i * 27}
              ry={7 + i * 8}
              opacity={1 - i * 0.058}
              style={
                { animationDelay: -i * 0.46 + "s", "--dx": -i * 14 + "px" } as React.CSSProperties
              }
            />
          ))}
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Scatter the gold ripples"
          title="Scatter the gold ripples"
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
      <style>{`.fg-gildedpond{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#ac8445);color:var(--a);background:linear-gradient(125deg,#f9f6e9 40%,#becfb9);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .ripple{animation:GildedPondExpand calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate;transform-origin:417px 252px;transition:translate calc(1s / var(--fg-rate,1))}
&[data-alt=true] .ripple{translate:var(--dx) 0}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes GildedPondExpand{to{transform:scale(1.34)}}
@media(prefers-reduced-motion:reduce){.fg-gildedpond *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
