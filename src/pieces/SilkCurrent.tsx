import { useState, useId } from "react"
export default function SilkCurrent({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-silkcurrent"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={uid + "silk"} x2="0" y2="1">
            <stop offset="0%" stopColor="#fff9ee" />
            <stop offset="33.333333333333336%" stopColor="#c27eae44" />
            <stop offset="66.66666666666667%" stopColor="#fff5dcbb" />
            <stop offset="100%" stopColor="#7352a977" />
          </linearGradient>
        </defs>
        <g className="veil" stroke={"url(#" + uid + "silk)"} fill="none">
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              d={
                "M-90 " +
                (120 + i * 5) +
                "C 196 " +
                (640 - i * 19) +
                " 312 " +
                (-120 + i * 16) +
                " 700 " +
                (72 + i * 4)
              }
              strokeWidth="3"
            />
          ))}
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
          aria-label="Cross the silk ribbons"
          title="Cross the silk ribbons"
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
      <style>{`.fg-silkcurrent{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#fff4dc);color:var(--a);background:linear-gradient(135deg,#fff4dc,#f3c2c3,#b2b4e4);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .bob{animation:SilkCurrentBob calc(6s / var(--fg-rate,1)) ease-in-out infinite alternate}
& .veil{transform-origin:center;animation:SilkCurrentSway calc(8s / var(--fg-rate,1)) ease-in-out infinite alternate;transition:rotate calc(1.5s / var(--fg-rate,1))}
&[data-alt=true] .veil{rotate:-40deg}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes SilkCurrentBob{to{transform:translateY(-12px)}}@keyframes SilkCurrentSway{to{transform:scale(1.15) rotate(7deg)}}
@media(prefers-reduced-motion:reduce){.fg-silkcurrent *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
