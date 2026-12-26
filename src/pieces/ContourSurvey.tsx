import { useState, useId } from "react"
export default function ContourSurvey({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-contoursurvey"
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
        <g className="land" fill="none" stroke="var(--a)">
          {Array.from({ length: 24 }, (_, i) => (
            <path
              key={i}
              transform={
                "translate(312 182) scale(" + (0.25 + i * 0.082) + ") rotate(" + i * 3 + ")"
              }
              d="M-181 9Q-202 -121 -87 -96C-20 -92 75 -218 174 -95S108 32 79 94S-133 176 -181 9Z"
              strokeWidth={i % 4 ? 0.65 : 2}
            />
          ))}
        </g>
        <g stroke="#de663c" strokeWidth="2" fill="none">
          <path className="trace" d="M0 344L187 174L330 236L458 89L600 93" />
          <circle cx="458" cy="89" r="14" />
          <path d="M458 65V112M435 89H481" />
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Shift the survey contour lines"
          title="Shift the survey contour lines"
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
      <style>{`.fg-contoursurvey{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#286859);color:var(--a);background:#efeed8;
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .trace{stroke-dasharray:50 650;animation:ContourSurveyTrace calc(5s / var(--fg-rate,1)) linear infinite}
& .land{transition:transform calc(1.5s / var(--fg-rate,1));transform-origin:center}
&[data-alt=true] .land{transform:scale(1.45) rotate(46deg)}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes ContourSurveyTrace{to{stroke-dashoffset:-700}}
@media(prefers-reduced-motion:reduce){.fg-contoursurvey *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
