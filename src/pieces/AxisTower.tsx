import { useState, useId } from "react"
export default function AxisTower({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-axistower"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={uid + "grid"} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M0 25V0H25" fill="none" stroke="currentColor" opacity=".19" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill={"url(#" + uid + "grid)"} />
        <circle cx="383" cy="124" r="97" fill="#f86940" />
        <g transform="translate(300 340) scale(1 .42)">
          {Array.from({ length: 25 }, (_, i) => (
            <g key={i} transform={"translate(0 " + -i * 28 + ")"}>
              <rect
                className="floor"
                x="-95"
                y="-95"
                width="190"
                height="190"
                fill="#f6efe3"
                stroke="var(--a)"
                strokeWidth="3"
                style={
                  { "--angle": i * 3 + "deg", "--other": -i * 4 + "deg" } as React.CSSProperties
                }
              />
            </g>
          ))}
        </g>
        <path className="trace" stroke="#f86940" strokeWidth="2" d="M125 410V-15M475 410V-15" />
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Twist the tower floor plates"
          title="Twist the tower floor plates"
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
      <style>{`.fg-axistower{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#2a323a);color:var(--a);background:linear-gradient(#dbdedc,#fdf8ef);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .trace{stroke-dasharray:50 650;animation:AxisTowerTrace calc(5s / var(--fg-rate,1)) linear infinite}
& .floor{transform:rotate(var(--angle));transition:transform calc(1.6s / var(--fg-rate,1))}
&[data-alt=true] .floor{transform:rotate(var(--other))}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes AxisTowerTrace{to{stroke-dashoffset:-700}}
@media(prefers-reduced-motion:reduce){.fg-axistower *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
