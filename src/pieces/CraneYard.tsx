import { useState } from "react"
export default function CraneYard({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  return (
    <div
      className="fg-craneyard"
      data-alt={alt}
      data-rest={paused}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
        <circle cx="410" cy="137" r="72" fill="var(--a)" />
        {Array.from({ length: 18 }, (_, i) => (
          <rect
            key={i}
            x={i * 35}
            y={268 + ((i * 43) % 77)}
            width="38"
            height="150"
            fill="#432f4a"
            opacity=".68"
          />
        ))}
        <g fill="none" stroke="#292944">
          <path strokeWidth="6" d="M153 400V38L179 87V400 M42 110H539V90H42Z" />
          <path strokeWidth="3" d="M43 91L153 38L498 90M68 91L152 38L344 90" />
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={"M153 " + (114 + 26 * i) + "l26 26h-26l26 -26Z"} />
          ))}
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} d={"M" + (44 + 24 * i) + " 110l12 -20l12 20"} />
          ))}
          <g className="lift">
            <path d="M395 -120V203M409 -120V203" strokeWidth="2" />
            <path d="M388 203H416L406 223H398Z" fill="#292944" />
            <path d="M402 220V244L349 265H455L402 244M343 270H461" strokeWidth="6" />
          </g>
          <rect x="54" y="106" width="62" height="42" fill="#292944" />
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Lower the crane hook over the skyline"
          title="Lower the crane hook over the skyline"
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
      <style>{`.fg-craneyard{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#ffe397);color:var(--a);background:linear-gradient(#bb5160,#ffae68 68%,#ffdd84);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .lift{animation:CraneYardSway calc(4s / var(--fg-rate,1)) ease-in-out infinite alternate;transform-origin:402px 108px;transition:translate calc(1.5s / var(--fg-rate,1))}
&[data-alt=true] .lift{translate:0 89px}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes CraneYardSway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@media(prefers-reduced-motion:reduce){.fg-craneyard *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
