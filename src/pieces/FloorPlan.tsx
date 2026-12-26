import { useState, useId } from "react"
export default function FloorPlan({
  paused = false,
  interactive = true,
}: { paused?: boolean; interactive?: boolean } = {}) {
  const [alt, toggle] = useState(false)
  const uid = useId()
  return (
    <div
      className="fg-floorplan"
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
        <g fill="none" stroke="currentColor">
          <path
            d="M70 56H525V337H70ZM70 196H202M235 196H293V56M293 196H346M394 196H525M293 196V270M293 307V337"
            strokeWidth="7"
          />
          <path d="M90 74H214V169H90ZM90 96H214M428 222H503V301H428ZM318 74H504V107H318Z" />
          <g className="measure" stroke="#fff">
            <path d="M202 196V163A33 33 0 0 1 235 196M394 196V148A48 48 0 0 0 346 196M293 270H330A37 37 0 0 1 293 307M70 44V19M525 44V19M70 30H525M45 56V337M34 56H55M34 337H55" />
            <text x="274" y="22" fill="white" stroke="none" fontSize="14">
              8.40 m
            </text>
          </g>
          <path className="trace" d="M70 56H525V337H70Z" strokeWidth="5" stroke="#fff" />
        </g>
      </svg>
      {interactive && (
        <button
          type="button"
          aria-label="Reveal room dimensions and door swings"
          title="Reveal room dimensions and door swings"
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
      <style>{`.fg-floorplan{position:relative;isolation:isolate;overflow:hidden;width:100%;height:100%;container-type:size;--a:var(--fg-accent,#83e7ef);color:var(--a);background:linear-gradient(150deg,#103c66,#072044);
& >svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
& button{display:grid;place-items:center;position:absolute;bottom:5%;right:4%;color:#fff;background:#0c1129ac;border:1px solid #ffffff75;width:clamp(34px,8cqw,46px);aspect-ratio:1;border-radius:50%;padding:0;cursor:pointer;transition:transform calc(.4s / var(--fg-rate,1)),background calc(.3s / var(--fg-rate,1))}
& button:hover{background:#111729}
& button[aria-pressed=true]{transform:rotate(90deg)}
& button:focus-visible{outline:3px solid white;box-shadow:0 0 0 5px #111}
& .trace{stroke-dasharray:50 650;animation:FloorPlanTrace calc(5s / var(--fg-rate,1)) linear infinite}
& .measure{opacity:.08;transition:opacity calc(.8s / var(--fg-rate,1))}
&[data-alt=true] .measure{opacity:1}
&[data-rest=true] *{animation-play-state:paused!important}}
@keyframes FloorPlanTrace{to{stroke-dashoffset:-700}}
@media(prefers-reduced-motion:reduce){.fg-floorplan *{transition:none!important;animation:none!important}}`}</style>
    </div>
  )
}
